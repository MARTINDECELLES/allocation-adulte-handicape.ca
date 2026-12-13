"""One-time logo asset audit for Aide Québec. Only use explicit logo assets.
No generic favicons, social preview photos, fabricated logos or third-party directory logos.
"""
import concurrent.futures as cf
import hashlib, io, ipaddress, json, re, socket, unicodedata
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import requests
from bs4 import BeautifulSoup
from PIL import Image
import cairosvg

ROOT=Path(__file__).resolve().parents[1]
JS=ROOT/"aq-organization-logos.js"
ASSETS=ROOT/"images"/"organization-logos"
ASSETS.mkdir(parents=True,exist_ok=True)
REPORT=ROOT/"data"/"logo-audit-results.json"
UA="AideQuebec-Directory-LogoAudit/1.0 (public organization identification)"
SHARED={"facebook.com","instagram.com","linkedin.com","procheaidance.quebec","aqriph.com","rabq.ca","alzheimer.ca","parkinsonquebec.ca","popotes.org","lappui.org","caap.quebec","aidechezsoi.com"}
def norm(s):
    return re.sub(r"[^a-z0-9]+"," ",''.join(c for c in unicodedata.normalize("NFD",s.lower()) if not unicodedata.combining(c))).strip()
def host(u):
    return (urlsplit(u).hostname or "").lower().removeprefix("www.")
def public_url(u):
    p=urlsplit(u)
    if p.scheme not in {"http","https"} or not p.hostname or p.username or p.password or p.port not in {None,80,443}: return False
    try: return all(ipaddress.ip_address(x[4][0]).is_global for x in socket.getaddrinfo(p.hostname,p.port or (443 if p.scheme=="https" else 80)))
    except (OSError,ValueError): return False
def fetch(url,limit=2_000_000):
    for _ in range(5):
        if not public_url(url): raise ValueError("Non-public URL")
        with requests.get(url,headers={"User-Agent":UA,"Accept":"*/*"},timeout=(5,10),stream=True,allow_redirects=False) as response:
            if response.is_redirect:
                url=urljoin(url,response.headers["Location"]); continue
            response.raise_for_status()
            data=bytearray()
            for chunk in response.iter_content(32768):
                data.extend(chunk)
                if len(data)>limit: raise ValueError("Asset too large")
            return bytes(data),response.url,response.headers.get("Content-Type","")
    raise ValueError("Too many redirects")
def image_data(url):
    raw,final,ct=fetch(url)
    if re.search(rb"<svg[\s>]",raw[:1000],re.I):
        # Reject scripts, external references and entities before rasterizing.
        if re.search(rb'<!DOCTYPE|<!ENTITY|<script|<foreignObject|(?:href|src)\s*=\s*["\x27](?!#|data:image/)|url\(\s*["\x27]?(?!#)',raw,re.I):
            raise ValueError("SVG with external/unsafe content")
        raw=cairosvg.svg2png(bytestring=raw,output_width=600)
    with Image.open(io.BytesIO(raw)) as im:
        if im.width<32 or im.height<16 or im.width*im.height>20_000_000: raise ValueError("Invalid logo dimensions")
        im=im.convert("RGBA")
        im.thumbnail((400,400))
        out=io.BytesIO();im.save(out,format="PNG",optimize=True)
        return out.getvalue(),final
def local_asset(url):
    data,final=image_data(url)
    ident=hashlib.sha256(data).hexdigest()[:20]
    p=ASSETS/(ident+".png")
    if not p.exists():p.write_bytes(data)
    return "/images/organization-logos/"+p.name,final
def candidates(site):
    html,final,ct=fetch(site,3_000_000)
    soup=BeautifulSoup(html,"html.parser")
    choices={}
    def add(u,score):
        if not isinstance(u,str) or not u or u.startswith("data:"):return
        u=urljoin(final,u)
        if re.search(r"favicon|sprite|placeholder|default[-_]logo|facebook|instagram|linkedin|twitter|youtube|partner|partenaire|commanditaire|sponsor",u,re.I):return
        choices[u]=max(score,choices.get(u,0))
    def structured(v):
        if isinstance(v,list):
            for x in v:structured(x)
        elif isinstance(v,dict):
            typ=v.get("@type",[])
            if isinstance(typ,str):typ=[typ]
            if any(t in {"Organization","LocalBusiness","Corporation","NGO","GovernmentOrganization","MedicalOrganization"} for t in typ):
                logo=v.get("logo")
                if isinstance(logo,dict):logo=logo.get("url") or logo.get("contentUrl")
                add(logo,100)
            if "@graph" in v:structured(v["@graph"])
    for tag in soup.find_all("script",type="application/ld+json"):
        try:structured(json.loads(tag.get_text()))
        except Exception:pass
    for im in soup.find_all("img"):
        src=im.get("data-src") or im.get("data-lazy-src") or im.get("src")
        if not src:continue
        attrs=" ".join([str(im.get("alt","")),str(im.get("id",""))," ".join(im.get("class",[])),src])
        parents=" ".join(str(p.get("id",""))+" "+" ".join(p.get("class",[])) for p in list(im.parents)[:3] if hasattr(p,"get"))
        in_header=im.find_parent("header") is not None or bool(re.search(r"site.header|navbar|masthead|header.logo|brand",parents,re.I))
        if re.search(r"partner|partenaire|sponsor|commanditaire|footer",attrs+" "+parents,re.I):continue
        if re.search(r"\blogo\b|logo[-_]|[-_]logo|custom.logo|site.logo",attrs,re.I):
            add(src,90 if in_header else 70)
        elif in_header and re.search(r"logo|brand",parents,re.I):add(src,85)
    for link in soup.select('link[itemprop="logo"]'):add(link.get("href"),100)
    return sorted(choices.items(),key=lambda x:(-x[1],x[0]))
def lookup_site(u):
    h=host(u)
    if h in SHARED or h.endswith((".gouv.qc.ca",".gc.ca",".canada.ca")) or h in {"canada.ca","quebec.ca"}:return None
    return u
text=JS.read_text()
hosts=json.loads(re.search(r"const logos=Object.freeze\((\{.*?\})\);",text,re.S).group(1))
aliases=json.loads(re.search(r"const logoAliases=(\{.*?\});",text,re.S).group(1))
existing=json.loads(re.search(r"const localLogos=Object.freeze\((\{.*?\})\);",text,re.S).group(1))
entries=[]
for path in sorted(ROOT.glob("ressources-*.html"))+[ROOT/"aides-et-services-quebec.html"]:
    soup=BeautifulSoup(path.read_text(),"html.parser")
    for card in soup.select("article.resource"):
        title=card.select_one("h3");link=card.select_one("a.action[href]")
        if not title or not link:continue
        name=title.get_text(" ",strip=True);u=link["href"];k=norm(name);h=host(u)
        im=card.select_one(".aq-org-mark img[src]")
        old=existing.get(k) or aliases.get(k) or (im["src"] if im else None) or (hosts.get(h) if h not in SHARED else None)
        entries.append((name,k,u,h,old,path.name))
PROVIDER_SOURCES = {"maison saint andre abitibi ouest":"https://maisonstandreao.ca/","aide chez soi moisson val d or":"https://www.aidechezsoivd.com","societe alzheimer abitibi temiscamingue":"https://alzheimer.ca/abitibi/fr/notre-organisme","societe alzheimer vallee de l or":"https://alzheimer.ca/abitibi/fr/notre-organisme"}
def process(job):
    name,k,u,h,old,page=job
    if old and old.startswith("/") and (ROOT/old.lstrip("/")).is_file():return {"name":name,"key":k,"page":page,"status":"cached","local":old}
    if old:
        try:
            local,source=local_asset(old)
            return {"name":name,"key":k,"page":page,"status":"existing-image-validated","local":local,"source":source}
        except Exception:pass
    if k in PROVIDER_SOURCES: u=PROVIDER_SOURCES[k]
    elif not lookup_site(u):return {"name":name,"key":k,"page":page,"status":"needs-exact-provider-source","website":u}
    try:
        for src,score in candidates(u):
            if score<85:continue
            try:
                local,source=local_asset(src)
                return {"name":name,"key":k,"page":page,"status":"explicit-logo-candidate","local":local,"source":source,"website":u}
            except Exception:pass
    except Exception:pass
    return {"name":name,"key":k,"page":page,"status":"unresolved","website":u}
# Deduplicate identical names and sources, so repeated listings do not cause repeated requests.
unique={}
for e in entries:unique.setdefault((e[1],e[3],e[4]),e)
with cf.ThreadPoolExecutor(max_workers=12) as pool:
    results=list(pool.map(process,unique.values()))
# Do not assign an alias where the same name identifies different images.
bykey={}
for item in results:
    if item.get("local"):bykey.setdefault(item["key"],set()).add(item["local"])
merged=dict(existing)
for key,values in bykey.items():
    if len(values)==1:merged[key]=next(iter(values))
text=re.sub(r"const localLogos=Object.freeze\(\{.*?\}\);",lambda _: "const localLogos=Object.freeze("+json.dumps(merged,ensure_ascii=False,sort_keys=True)+");",text,count=1,flags=re.S)
JS.write_text(text)
for path in [ROOT/"index.html",ROOT/"aides-et-services-quebec.html",*ROOT.glob("ressources-*.html"),*(ROOT/"en").glob("*.html")]:
    s=path.read_text()
    s=re.sub(r"(/aq-organization-logos\.(?:js|css))(?:\?v=[^\"' ]+)?",r"\1?v=20261213-logo-audit",s)
    path.write_text(s)
from collections import Counter
report={"entries":len(entries),"unique_entries":len(unique),"results_by_status":dict(Counter(x["status"] for x in results)),"cached_name_aliases":len(merged),"results":results,"note":"Downloaded assets are image-validated; discovered candidates use explicit website logo metadata or header markup. Visual identity review is still recommended."}
REPORT.write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps({k:v for k,v in report.items() if k!="results"},ensure_ascii=False))
