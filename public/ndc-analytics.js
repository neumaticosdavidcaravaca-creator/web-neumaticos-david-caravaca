(() => {
  'use strict';
  const ID = 'G-2F06C1LT8R';
  const KEY = 'ndc_analytics_consent_v1';
  const MAX_AGE = 365 * 86400000;
  let preference = null, started = false, banner, manage;
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && Date.now() - s.date < MAX_AGE && ['yes','no'].includes(s.value)) preference = s.value; } catch (_) {}
  const cleanLocation = location.origin + location.pathname;
  let cleanReferrer = ''; try { if (document.referrer) cleanReferrer = new URL(document.referrer).origin + '/'; } catch (_) {}
  function start() {
    if (started || preference !== 'yes') return;
    started = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
    window.gtag('js', new Date());
    window.gtag('config', ID, { send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false, cookie_expires:15552000, cookie_update:false, page_location:cleanLocation, page_referrer:cleanReferrer });
    const tag = document.createElement('script'); tag.async = true; tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(tag);
    track('page_view');
  }
  function track(event) { if (preference === 'yes' && started && typeof window.gtag === 'function') window.gtag('event', event, { send_to:ID, page_location:cleanLocation, page_referrer:cleanReferrer, page_title:document.title }); }
  function removeAnalyticsCookies() {
    document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>n === '_ga' || n.startsWith('_ga_')).forEach(n=>{
      document.cookie = n+'=; Max-Age=0; Path=/; SameSite=Lax';
      document.cookie = n+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; SameSite=Lax';
      document.cookie = n+'=; Max-Age=0; Path=/; Domain=.neumaticosdavidcaravaca.com; SameSite=Lax';
    });
  }
  function choose(v) {
    const wasStarted = started; preference = v;
    try { localStorage.setItem(KEY, JSON.stringify({value:v,date:Date.now()})); } catch (_) {}
    banner.hidden = true; manage.hidden = false;
    if (v === 'yes') start(); else { window['ga-disable-' + ID] = true; removeAnalyticsCookies(); if (wasStarted) location.reload(); }
  }
  function setup() {
    const css = document.createElement('style'); css.textContent = '#ndc-cookie-banner,#ndc-cookie-manage{font:14px/1.5 system-ui,sans-serif;box-sizing:border-box;z-index:9999;color:#eef6ec;background:#13212a;border:1px solid #52634d;box-shadow:0 6px 25px #0007}#ndc-cookie-banner[hidden],#ndc-cookie-manage[hidden]{display:none!important}#ndc-cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;max-width:620px;margin:auto;padding:18px;border-radius:14px}#ndc-cookie-banner h2{color:#a6e96a;font-size:18px;margin:0 0 7px}#ndc-cookie-banner p{margin:8px 0}#ndc-cookie-banner a{color:#a6e96a;text-decoration:underline}#ndc-cookie-banner .ndc-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}#ndc-cookie-banner button{flex:1;min-width:120px;padding:12px;font-weight:700;color:#101810;background:#92dc46;border:1px solid #92dc46;border-radius:8px;cursor:pointer}#ndc-cookie-banner button:focus-visible,#ndc-cookie-manage:focus-visible{outline:2px solid white;outline-offset:3px}#ndc-cookie-manage{position:fixed;bottom:16px;left:16px;padding:6px 10px;border-radius:8px;cursor:pointer}#ndc-cookie-banner details{margin-top:7px}#ndc-cookie-banner summary{cursor:pointer;color:#a6e96a}@media(max-width:700px){#ndc-cookie-banner,#ndc-cookie-manage{bottom:83px}#ndc-cookie-banner{max-height:70vh;overflow:auto}}'; document.head.appendChild(css);
    banner = document.createElement('section'); banner.id='ndc-cookie-banner'; banner.setAttribute('role','region'); banner.setAttribute('aria-label','Preferencias de cookies');
    banner.innerHTML = '<h2>Cookies y preferencias</h2><p>Usamos cookies analíticas de Google Analytics para conocer las visitas y los clics en los servicios, llamadas y WhatsApp. Son opcionales y no utilizamos esta medición para publicidad. Puedes aceptar o rechazar sin limitar el uso de la web.</p><details><summary>Más información sobre las cookies</summary><p>Responsable: Neumáticos David Caravaca. Preferencia guardada en almacenamiento local durante un año. Si aceptas, Google Analytics puede guardar las cookies _ga y _ga_… durante hasta 180 días para distinguir visitas y sesiones. Se registran páginas consultadas, clics de contacto y envíos confirmados de solicitudes, sin los datos de los formularios. Google puede tratar datos técnicos como proveedor de medición; consulta su <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad</a> y nuestra <a href="/?pagina=politica-privacidad">política de privacidad</a>. Puedes cambiar tu decisión mediante Preferencias de cookies.</p></details><div class="ndc-actions"><button type="button" data-choice="yes">Aceptar analíticas</button><button type="button" data-choice="no">Rechazar analíticas</button></div>';
    manage = document.createElement('button'); manage.type='button'; manage.id='ndc-cookie-manage'; manage.textContent='Preferencias de cookies'; manage.setAttribute('aria-controls',banner.id);
    document.body.append(banner,manage); banner.hidden = preference !== null; manage.hidden = preference === null;
    banner.querySelectorAll('button[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.choice)));
    manage.addEventListener('click',()=>{banner.hidden=false;manage.hidden=true;banner.querySelector('button').focus();});
    document.addEventListener('click',e=>{ const a=e.target instanceof Element ? e.target.closest('a[href]') : null; if(!a)return; const href=a.getAttribute('href')||''; if(/^tel:/i.test(href))track('phone_click'); else { try { const u=new URL(href,location.href); if(['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(u.hostname))track('whatsapp_click'); }catch(_){} } },true);
    window.addEventListener('ndc:lead-success',()=>track('generate_lead'));
    if(preference === 'yes')start(); else window['ga-disable-' + ID] = true;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
