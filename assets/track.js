/* Rastreio Soft Life Planner: Pixel do Meta + UTMify + fbclid + cliques.
   Compra, InitiateCheckout e upsell sao enviados pela Cakto (pixel + API de conversoes), sem duplicar aqui. */
(function(w,d){
  var C=w.SL={
    PIXEL:'2525646797970641',                                // conjunto de dados "Soft Life Planner" (BM Carta da Vida, campanhas antigas)
    PIXEL2:'1882829886057622',                               // conjunto de dados "Soft Life Planner (BM Soft Life)" (campanhas novas)
    CK:'https://pay.cakto.com.br/ts568zz_1409559',          // checkout do Soft Life Essential (13,70)
    PRICE:13.70, CUR:'BRL', ID:'soft-life-essential-2027',
    LEAD_URL:'',
    WA:'5588997910423'
  };
  // Pixel
  if(/^\d+$/.test(C.PIXEL)){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(w,d,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',C.PIXEL);if(/^\d+$/.test(C.PIXEL2))fbq('init',C.PIXEL2);fbq('track','PageView');}
  C.fb=function(){try{if(w.fbq)fbq.apply(null,arguments)}catch(e){}};
  // UTMify (guarda as UTMs e repassa aos links)
  var u=d.createElement('script');u.src='https://cdn.utmify.com.br/scripts/utms/latest.js';u.async=true;u.defer=true;u.setAttribute('data-utmify-prevent-subids','');(d.head||d.documentElement).appendChild(u);

  // UTMs + fbclid da 1a visita ficam 7 dias (a pessoa volta sem clicar no anuncio e a venda continua atribuida)
  var K='sl_qs',D=7*864e5,now=Date.now(),cur={},keep={};
  new URLSearchParams(location.search).forEach(function(v,k){if(/^utm_|^fbclid$|^src$/.test(k))cur[k]=v});
  try{var s=JSON.parse(localStorage.getItem(K)||'null');if(s&&now-s.t<D)keep=s.v}catch(e){}
  if(Object.keys(cur).length){for(var k in cur)keep[k]=cur[k];try{localStorage.setItem(K,JSON.stringify({v:keep,t:now}))}catch(e){}}
  if(!keep.fbclid){var m=d.cookie.match(/(?:^|; )_fbc=fb\.\d+\.(\d+)\.([^;]+)/);if(m&&now-(+m[1])<D)keep.fbclid=decodeURIComponent(m[2])}
  C.qs=keep;
  C.withQs=function(href){try{var x=new URL(href,location.href);for(var k in keep)if(!x.searchParams.get(k))x.searchParams.set(k,keep[k]);return x.toString()}catch(e){return href}};
  function fix(a){
    if(a.hasAttribute('data-ck')&&/^http/.test(C.CK))a.href=C.CK;
    if(/pay\.cakto\.com\.br/.test(a.href)||a.hasAttribute('data-in'))a.href=C.withQs(a.href);
  }
  C.wire=function(root){(root||d).querySelectorAll('a[data-ck],a[data-in],a[href*="pay.cakto.com.br"]').forEach(fix)};
  d.addEventListener('DOMContentLoaded',function(){C.wire(d)});

  // Cada clique: evento custom "Clique" com o nome do elemento; checkout tambem gera "CliqueCheckout" com valor
  d.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a,button,[data-t]');if(!a)return;
    var name=a.getAttribute('data-t')||(a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,40);
    C.fb('trackCustom','Clique',{el:name,pagina:location.pathname});
    if(a.tagName==='A'&&(a.hasAttribute('data-ck')||/pay\.cakto\.com\.br/.test(a.href))){fix(a);C.fb('trackCustom','CliqueCheckout',{value:C.PRICE,currency:C.CUR,content_ids:[C.ID],origem:name})}
    if(a.tagName==='A'&&a.hasAttribute('data-in'))fix(a);
    if(a.tagName==='A'&&/wa\.me/.test(a.href))C.fb('track','Contact',{canal:'whatsapp'});
  },true);

  // ViewContent quando a oferta aparece na tela (uma vez por pagina)
  C.watchOffer=function(el){if(!el||C._vc)return;var go=function(){if(C._vc)return;C._vc=1;C.fb('track','ViewContent',{value:C.PRICE,currency:C.CUR,content_ids:[C.ID],content_type:'product',content_name:'Soft Life Planner 2027'})};
    if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){go();io.disconnect()}})},{threshold:.35});io.observe(el)}else go()};

  // Profundidade de leitura (25/50/75/100%)
  var sd={};w.addEventListener('scroll',function(){var h=d.documentElement,p=Math.round((h.scrollTop+w.innerHeight)/h.scrollHeight*100);[25,50,75,100].forEach(function(n){if(p>=n&&!sd[n]){sd[n]=1;C.fb('trackCustom','Scroll',{pct:n,pagina:location.pathname})}})},{passive:true});
  // Tempo na pagina
  [30,60,120].forEach(function(s){setTimeout(function(){if(!d.hidden)C.fb('trackCustom','Tempo',{seg:s,pagina:location.pathname})},s*1000)});
})(window,document);
