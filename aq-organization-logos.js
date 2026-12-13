/* Aide Québec — logos sourced from organization websites, not endorsements. */
(function(){
"use strict";
const logos=Object.freeze({
  "lappui.org": "https://www.lappui.org/static/img/Logo_SiteWeb-01.svg",
  "petitsfreres.ca": "https://petitsfreres.ca/wp-content/uploads/2022/09/pf-mobile-logo.png",
  "caap.quebec": "https://caap.quebec/wp-content/uploads/2024/03/caap-logo.png",
  "cabhull.org": "https://cabhull.org/wp-content/uploads/2019/09/CABH_logo_couleur_tranps-w300-h74.png",
  "parkinsonquebec.ca": "https://parkinsonquebec.ca/images/logo-Parkinson-Quebec.svg",
  "parkinsonoutaouais.com": "https://parkinsonoutaouais.com/wp-content/uploads/2026/06/LOGO_Parkinson.svg",
  "transcollines.ca": "https://transcollines.ca/uploads/Desktop_479ba6cd8f.svg",
  "amicale.ca": "https://amicale.ca/wp-content/uploads/2025/11/crbst_LogoOfficiel_Amicale-trspt-1.png",
  "exo.quebec": "https://exo.quebec/uploads/logos/Logo-exo.svg",
  "popotes.org": "https://www.popotes.org/wp-content/uploads/2025/09/POP_Principal-couleur-1-300x178.jpg",
  "cabdurivage.org": "https://cabdurivage.org/wp-content/uploads/2023/09/CAB-logo-coul-300x175.png",
  "cabsherbrooke.org": "https://cabsherbrooke.org/wp-content/uploads/2025/05/cabs_logo-rgb.svg",
  "benevolern.com": "https://benevolern.com/client_file/themes/logos/logo_tag.jpg?rand=500105",
  "benevolatlaval.qc.ca": "https://benevolatlaval.qc.ca/wp-content/themes/module_base/assets/images/logo-laval.png",
  "parkinsonbsl.ca": "https://parkinsonbsl.ca/wp-content/uploads/2023/08/logo-parkinson-BSL-221x300.png",
  "alzheimerslsj.com": "https://www.alzheimerslsj.com/wp-content/uploads/2020/02/LOGO-SAS-1.jpg",
  "alzheimergranby.ca": "https://www.alzheimergranby.ca/wp-content/uploads/2025/02/Logo-SABMHY-1.webp",
  "parkinsonestrie.org": "https://parkinsonestrie.org/wp-content/themes/NGV/assets/src/img/logo-min.svg",
  "cabgatineau.com": "https://cabgatineau.com/client_file/themes/logos/logo_tag.png",
  "cabacces.ca": "https://www.cabacces.ca/client_file/themes/logos/logo_tag.jpg",
  "sto.ca": "https://www.sto.ca/site/assets/files/1042/sto_logo.svg"
});
const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function logoFor(href,title){
 let u;try{u=new URL(href,location.href);}catch(e){return "";}
 const host=u.hostname.toLowerCase().replace(/^www\./,""),name=normalize(title);
 if(host==="alzheimer.ca" && /federation/.test(name)&&/federationquebecoise/.test(u.pathname))return "https://alzheimer.ca/federationquebecoise/themes/custom/alz_base/logo--fr.png";
 if(host==="caap.quebec"&&!/\bcaap\b/.test(name))return "";
 if(host==="parkinsonquebec.ca"&&!/parkinson quebec/.test(name))return "";
 if(host==="popotes.org"&&!/popote|regroupement/.test(name))return "";
 if(host==="lappui.org"&&!/appui|info.aidant/.test(name))return "";
 return Object.prototype.hasOwnProperty.call(logos,host)?logos[host]:"";
}
const NS="http://www.w3.org/2000/svg";
function fallback(mark,href,title){
 const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","1.7");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");svg.setAttribute("aria-hidden","true");
 let path="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11Z";
 let host="";try{host=new URL(href,location.href).hostname;}catch(e){}
 if(/(?:gouv\.qc\.ca|quebec\.ca|canada\.ca)$/.test(host))path="M3 10 12 4l9 6H3Zm2 10h14M7 10v7m5-7v7m5-7v7M3 21h18";
 else if(/transport|mobilite|autobus/.test(normalize(title)))path="M5 17V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v10H5Zm0-6h14M7 17v3m10-3v3M8 14h.01M16 14h.01";
 else if(/rampe|equipement|fauteuil/.test(normalize(title)))path="M3 19h18M3 16 17 7h4M7 13v6M17 7v12";
 const p=document.createElementNS(NS,"path");p.setAttribute("d",path);svg.append(p);mark.append(svg);return svg;
}
const waiting=new WeakMap();
const observer="IntersectionObserver" in window?new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;observer.unobserve(entry.target);const task=waiting.get(entry.target);if(task){waiting.delete(entry.target);task();}}},{rootMargin:"0px"}):null;
function markFor(href,title){
 const mark=document.createElement("span");mark.className="aq-org-mark";mark.setAttribute("aria-hidden","true");const generic=fallback(mark,href,title);const src=logoFor(href,title);
 if(src){const load=()=>{const img=document.createElement("img");img.alt="";img.width=48;img.height=48;img.loading="eager";img.decoding="async";img.referrerPolicy="no-referrer";img.hidden=true;img.addEventListener("load",()=>{generic.hidden=true;generic.setAttribute("hidden","");img.hidden=false;},{once:true});img.addEventListener("error",()=>img.remove(),{once:true});mark.append(img);img.src=src;};if(observer){waiting.set(mark,load);observer.observe(mark);}else load();}
 return mark;
}
function enhance(card){
 if(card.dataset.aqOrgEnhanced)return;
 const isMap=card.classList.contains("aq-inline-resource");
 const title=isMap?card.querySelector(":scope > a"):card.querySelector("h3");
 const a=isMap?title:card.querySelector("a.action[href],a.lien[href]");
 if(!title||!a||!a.href||!/^https?:/.test(a.href))return;
 card.dataset.aqOrgEnhanced="true";const name=title.textContent.trim();
 const head=document.createElement("div");head.className="aq-org-heading";title.before(head);head.append(markFor(a.href,name),title);
}
const selector=".aq-inline-resource,.carte,.resource";
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches&&root.matches(selector))enhance(root);root.querySelectorAll(selector).forEach(enhance);}
scan(document);
new MutationObserver(records=>{for(const record of records){for(const node of record.addedNodes)scan(node);}}).observe(document.body,{childList:true,subtree:true});
})();