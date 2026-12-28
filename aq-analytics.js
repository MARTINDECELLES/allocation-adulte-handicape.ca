/* Aide Québec: optional, aggregate-only audience measurement. */
(function () {
  'use strict';
  const ID = 'G-WME9SXMJW8';
  const KEY = 'aq-analytics-consent-v1';
  const en = document.documentElement.lang.toLowerCase().startsWith('en');
  const t = en ? {
    heading:'Optional audience measurement', body:'With your permission, Google Analytics measures visits to the French and English homepages using cookies. Guides and regional resource pages are excluded from Analytics. Site searches and advertising measurement are disabled. You can refuse or change your choice at any time. All resources remain available.',
    accept:'Accept analytics', decline:'Refuse analytics', settings:'Privacy and analytics settings', google:'Google privacy information', saved:'Your choice is saved.'
  } : {
    heading:'Mesure d’audience facultative', body:'Avec votre accord, Google Analytics mesure les visites sur les pages d’accueil française et anglaise à l’aide de témoins. Les guides et les pages de ressources régionales sont exclus de la mesure. La mesure des recherches sur le site et la mesure publicitaire sont désactivées. Vous pouvez refuser ou modifier votre choix en tout temps. Toutes les ressources demeurent accessibles.',
    accept:'Accepter la mesure', decline:'Refuser la mesure', settings:'Confidentialité et paramètres de mesure', google:'Confidentialité chez Google', saved:'Votre choix est enregistré.'
  };
  function read() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return v && Date.now() < v.until && ['yes','no'].includes(v.choice) ? v.choice : null; } catch (_) { return null; }
  }
  function save(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({choice,until:Date.now()+15552000000})); } catch (_) {}
  }
  let choice = read(), loaded = false;
  function isHomepage(url) {
    return (url.pathname === '/' || url.pathname === '/en/') && !url.search && !url.hash;
  }
  function canMeasurePage() {
    const current = new URL(window.location.href);
    if (!isHomepage(current)) return false;
    if (!document.referrer) return true;
    try {
      const previous = new URL(document.referrer);
      // Keep Google’s script off pages where the browser can expose a resource URL as referrer.
      return previous.origin !== current.origin || isHomepage(previous);
    } catch (_) {
      return false;
    }
  }
  function start() {
    if (loaded || choice !== 'yes' || navigator.globalPrivacyControl === true || !canMeasurePage()) return;
    loaded = true;
    window['ga-disable-'+ID] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;
    const location = window.location.origin + (en ? '/en/' : '/');
    let referrer = '';
    try { const ref = new URL(document.referrer); if(ref.origin !== window.location.origin) referrer = ref.origin + '/'; } catch (_) {}
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    const privacy = {send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,allow_advertising_features:false,page_location:location,page_title:en?'Aide Québec — English':'Aide Québec — Français',page_referrer:referrer};
    gtag('set',privacy);
    gtag('config',ID,privacy);
    gtag('event','page_view',{page_location:location,page_title:privacy.page_title,page_referrer:referrer});
    const script = document.createElement('script');
    script.async=true; script.referrerPolicy='no-referrer'; script.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.append(script);
  }
  function stop() {
    window['ga-disable-'+ID]=true;
    if (loaded && typeof window.gtag==='function') window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    for (const cookie of document.cookie.split(';')) {
      const name=cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; domain='+window.location.hostname, '; domain=.allocation-adulte-handicape.ca']) document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax; Secure'+domain;
    }
  }
  const style=document.createElement('style');
  style.textContent='.aq-analytics-panel{position:fixed;z-index:10000;inset:auto 12px 12px;max-width:640px;margin:auto;background:#fff;color:#302044;border:2px solid #4b2875;border-radius:12px;box-shadow:0 4px 20px #0003;padding:16px;line-height:1.5;font:inherit}.aq-analytics-panel[hidden]{display:none!important}.aq-analytics-panel p{margin:8px 0}.aq-analytics-panel button,.aq-analytics-settings{font:inherit;min-height:44px;cursor:pointer;border:2px solid #4b2875;border-radius:6px;padding:8px 12px;color:#4b2875;background:white}.aq-analytics-panel button:focus-visible,.aq-analytics-settings:focus-visible{outline:3px solid #006d9c;outline-offset:3px}.aq-analytics-actions{display:flex;gap:8px;flex-wrap:wrap}.aq-analytics-settings{margin:12px 0}.aq-analytics-panel a{color:#006d9c}';
  document.head.append(style);
  const panel=document.createElement('aside');
  panel.className='aq-analytics-panel';panel.setAttribute('aria-label',t.heading);
  const heading=document.createElement('strong');heading.textContent=t.heading;
  const body=document.createElement('p');body.textContent=t.body;
  const google=document.createElement('a');google.href='https://policies.google.com/privacy';google.rel='noopener noreferrer';google.target='_blank';google.textContent=t.google;
  const actions=document.createElement('div');actions.className='aq-analytics-actions';
  const settings=document.createElement('button');settings.type='button';settings.className='aq-analytics-settings';settings.textContent=t.settings;
  const status=document.createElement('span');status.setAttribute('role','status');status.style.marginInlineStart='8px';
  function choose(value) {
    const wasLoaded=loaded; choice=value; save(value);panel.hidden=true;status.textContent=t.saved;
    if(value==='yes' && navigator.globalPrivacyControl!==true) {if(wasLoaded) window.location.reload(); else start();} else stop();
    settings.focus({preventScroll:true});
  }
  for(const [value,label] of [['no',t.decline],['yes',t.accept]]) {
    const button=document.createElement('button');button.type='button';button.textContent=label;button.addEventListener('click',()=>choose(value));actions.append(button);
  }
  panel.append(heading,body,google,actions);document.body.append(panel);
  const footer=document.querySelector('footer')||document.body;
  footer.append(settings,status);
  settings.addEventListener('click',()=>{panel.hidden=false;actions.querySelector('button').focus();});
  if(navigator.globalPrivacyControl===true){choice='no';stop();}
  panel.hidden=choice!==null;
  if(choice==='yes') start();
})();
