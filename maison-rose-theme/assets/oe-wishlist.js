(function(){
  var KEY='oe_fav';
  function get(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
  function set(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}update()}
  function has(h){return get().indexOf(h)>-1}
  function toggle(h){var a=get(),i=a.indexOf(h);if(i>-1)a.splice(i,1);else a.unshift(h);set(a)}
  var heart='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" fill="currentColor" stroke="currentColor" stroke-width="1.4"/></svg>';
  function btn(h){var b=document.createElement('button');b.type='button';b.className='oe-fav';b.dataset.handle=h;b.innerHTML=heart;
    b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();toggle(h)});return b}
  function update(){
    var a=get();
    document.querySelectorAll('.oe-fav').forEach(function(b){var on=a.indexOf(b.dataset.handle)>-1;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Quitar de favoritos':'Guardar en favoritos')});
    document.querySelectorAll('.oe-fav-count').forEach(function(c){c.textContent=a.length;c.hidden=!a.length});
  }
  function handleFromUrl(u){var m=(u||'').match(/\/products\/([^\/?#]+)/);return m?m[1]:null}
  function init(){
    // Producto: corazón en la esquina de la foto grande
    var h=handleFromUrl(location.pathname);
    if(h){var v=document.querySelector('media-gallery slider-component.slider-mobile-gutter:not(.thumbnail-slider)');if(v&&!v.querySelector('.oe-fav')){v.style.position='relative';v.appendChild(btn(h))}}
    // Tarjetas de producto
    document.querySelectorAll('.card-wrapper').forEach(function(c){if(c.querySelector('.oe-fav'))return;var a=c.querySelector('a[href*="/products/"]');var hh=a&&handleFromUrl(a.getAttribute('href'));var m=c.querySelector('.card__inner')||c;if(hh){m.style.position='relative';m.appendChild(btn(hh))}});
    document.querySelectorAll('.oe-pc__img').forEach(function(m){if(m.querySelector('.oe-fav'))return;var hh=handleFromUrl(m.getAttribute('href'));if(hh)m.appendChild(btn(hh))});
    // Cabecera: enlace a favoritos
    var icons=document.querySelector('.header__icons');
    if(icons&&!icons.querySelector('.oe-fav-link')){var l=document.createElement('a');l.href='/pages/favoritos';l.className='header__icon link focus-inset oe-fav-link';l.setAttribute('aria-label','Favoritos');l.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span class="oe-fav-count" hidden></span>';var cart=icons.querySelector('#cart-icon-bubble');icons.insertBefore(l,cart||null)}
    // Página de favoritos
    var list=document.getElementById('oe-fav-list');
    if(list){var a2=get();if(!a2.length){list.innerHTML='<p class="oe-fav-empty">Aún no has guardado nada. Pulsa el corazón de cualquier prenda para guardarla aquí.</p>'}else{
      Promise.all(a2.map(function(x){return fetch('/products/'+x+'.js').then(function(r){return r.ok?r.json():null}).catch(function(){return null})})).then(function(ps){
        list.innerHTML='';ps.forEach(function(p){if(!p)return;var el=document.createElement('a');el.className='oe-fav-item';el.href='/products/'+p.handle;
          var img=document.createElement('div');img.className='oe-fav-img';if(p.featured_image){var i=document.createElement('img');i.src=p.featured_image+(p.featured_image.indexOf('?')>-1?'&':'?')+'width=600';i.alt='';i.loading='lazy';img.appendChild(i)}
          var t=document.createElement('p');t.className='oe-fav-t';t.textContent=p.title;
          var pr=document.createElement('p');pr.className='oe-fav-p';pr.textContent=(p.price/100).toLocaleString('es-ES',{style:'currency',currency:'EUR'});
          el.appendChild(img);el.appendChild(t);el.appendChild(pr);var b=btn(p.handle);img.appendChild(b);list.appendChild(el)});update()})}}
    update();
  }
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
  document.addEventListener('shopify:section:load',init);
})();
/* Menú lateral estilo editorial */
(function(){
  function build(){
    var nav=document.querySelector('#menu-drawer .menu-drawer__navigation');
    if(!nav||nav.querySelector('.oe-md'))return;
    var d=document.createElement('div');d.className='oe-md';
    d.innerHTML='<a class="oe-md__promo" href="/#oe-unete" data-oe-gift><span><b>Un regalo para ti</b><small>10 % en tu primer pedido al unirte a Oréanne</small></span><i>→</i></a>'+
      '<div class="oe-md__cards">'+
      '<a class="oe-md__card" href="/collections/novedades" style="background-image:url(https://cdn.shopify.com/s/files/1/1110/1539/5662/files/oreanne-coche-punto.jpg?v=1796255128&width=600)"><span>Novedades</span></a>'+
      '<a class="oe-md__card" href="/collections/punto" style="background-image:url(https://cdn.shopify.com/s/files/1/1110/1539/5662/files/oreanne-hero-2.jpg?v=1796236319&width=600)"><span>La colección de punto</span></a>'+
      '</div><div class="oe-md__foot"><a href="/pages/ayuda">Ayuda</a><a href="/account">Iniciar sesión</a></div>';
    nav.appendChild(d);
  }
  if(document.readyState!=='loading')build();else document.addEventListener('DOMContentLoaded',build);
})();

/* Tarjeta regalo: abre el pop-up de Klaviyo si está activo; si no, lleva al formulario de la portada */
(function(){
  function goNews(){var n=document.querySelector('.oe-join, .newsletter, .email-signup-banner, [id*="__news"]');if(n){n.scrollIntoView({behavior:'smooth',block:'center'});var i=n.querySelector('input[type=email]');if(i)setTimeout(function(){i.focus()},600);return true}return false}
  document.addEventListener('click',function(e){var a=e.target.closest('[data-oe-gift]');if(!a)return;
    try{if(window._klOnsite){e.preventDefault();window._klOnsite.push(['openForm','UCsPLu']);var d=document.querySelector('menu-drawer details[open] summary');if(d)d.click();return}}catch(x){}
    if(location.pathname==='/'){e.preventDefault();var d2=document.querySelector('menu-drawer details[open] summary');if(d2)d2.click();setTimeout(goNews,300)}
  });
  if(location.hash==='#oe-unete')window.addEventListener('load',function(){setTimeout(goNews,400)});
})();
/* Vistos recientemente */
(function(){
  var K='oe_recent';
  function get(){try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return[]}}
  var m=location.pathname.match(/\/products\/([^\/?#]+)/),cur=m?m[1]:null;
  if(cur){var a=get().filter(function(h){return h!==cur});a.unshift(cur);try{localStorage.setItem(K,JSON.stringify(a.slice(0,12)))}catch(e){}}
  function render(){
    var box=document.getElementById('oe-recent');if(!box)return;
    var list=get().filter(function(h){return h!==cur}).slice(0,8);
    if(!list.length){box.closest('.oe-rec').hidden=true;return}
    Promise.all(list.map(function(h){return fetch('/products/'+h+'.js').then(function(r){return r.ok?r.json():null}).catch(function(){return null})})).then(function(ps){
      box.innerHTML='';var n=0;
      ps.forEach(function(p){if(!p)return;n++;
        var a=document.createElement('a');a.className='oe-also__card';a.href='/products/'+p.handle;
        var im=document.createElement('div');im.className='oe-also__img';
        if(p.featured_image){var i=document.createElement('img');i.loading='lazy';i.alt='';i.src=p.featured_image+(p.featured_image.indexOf('?')>-1?'&':'?')+'width=500';im.appendChild(i)}
        var t=document.createElement('p');t.className='oe-also__n';t.textContent=p.title;
        var pr=document.createElement('p');pr.className='oe-also__p';pr.textContent=(p.price/100).toLocaleString('es-ES',{style:'currency',currency:'EUR'});
        a.appendChild(im);a.appendChild(t);a.appendChild(pr);box.appendChild(a)});
      if(!n)box.closest('.oe-rec').hidden=true;
    });
  }
  if(document.readyState!=='loading')render();else document.addEventListener('DOMContentLoaded',render);
})();
/* Pestañas y flechas del carrusel de portada; botón carrito abajo a la derecha de la foto */
(function(){
  function init(){
    document.querySelectorAll('[data-oe-tabs]').forEach(function(w){
      if(w.dataset.ok)return;w.dataset.ok=1;
      function cur(){return w.querySelector('.oe-tabs__panel:not([hidden]) .oe-tabs__row')}
      w.querySelectorAll('[data-oe-tab]').forEach(function(b){b.addEventListener('click',function(){
        w.querySelectorAll('[data-oe-tab]').forEach(function(x){x.setAttribute('aria-selected',x===b)});
        w.querySelectorAll('[data-oe-panel]').forEach(function(p){p.hidden=p.dataset.oePanel!==b.dataset.oeTab});
        place(w);
      })});
      w.querySelector('[data-oe-prev]').addEventListener('click',function(){var r=cur();if(r)r.scrollBy({left:-r.clientWidth*.8})});
      w.querySelector('[data-oe-next]').addEventListener('click',function(){var r=cur();if(r)r.scrollBy({left:r.clientWidth*.8})});
      place(w);window.addEventListener('resize',function(){place(w)});
    });
  }
  function place(w){w.querySelectorAll('.oe-pc').forEach(function(c){var i=c.querySelector('.oe-pc__img');if(i)c.style.setProperty('--oe-h',(i.offsetHeight-56)+'px')})}
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
/* Hero a pantalla completa con barras de progreso */
(function(){
  function init(){
    document.querySelectorAll('[data-oe-hs]').forEach(function(h){
      if(h.dataset.ok)return;h.dataset.ok=1;
      var s=h.querySelectorAll('.oe-hs__s'),b=h.querySelectorAll('.oe-hs__bars button'),i=0,t;
      var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function go(n){var prev=s[i];i=(n+s.length)%s.length;if(prev!==s[i]){prev.style.zIndex=0;s[i].style.zIndex=1;s[i].classList.add('is-on');setTimeout(function(){prev.classList.remove('is-on')},900)}else s[i].classList.add('is-on');
        b.forEach(function(x,k){x.classList.toggle('is-done',k<i);x.classList.remove('is-on');});void b[i].offsetWidth;b[i].classList.add('is-on');
        clearTimeout(t);if(!reduce)t=setTimeout(function(){go(i+1)},6000)}
      b.forEach(function(x,k){x.addEventListener('click',function(){go(k)})});
      var sx=0;h.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
      h.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(i+(dx<0?1:-1))});
      go(0);
    });
  }
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
/* Barra de envío gratis (España, desde 55 €) */
(function(){
  var GOAL=5500;
  var truck='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>';
  function fmt(c){return (c/100).toFixed(2).replace('.',',')+' €'}
  function html(t){var left=GOAL-t,pct=Math.min(100,t/GOAL*100),ok=left<=0;
    return '<div class="oe-fs'+(ok?' is-ok':'')+'"><p class="oe-fs__t">'+truck+'<span>'+(ok?'¡Tienes <b>envío gratis</b>!':'Te faltan <b>'+fmt(left)+'</b> para el <b>envío gratis</b>')+'</span></p><div class="oe-fs__bar"><i style="width:'+pct+'%"></i><em style="left:'+pct+'%">'+truck+'</em></div><p class="oe-fs__s">Envío gratis en pedidos desde 55 €</p></div>'}
  function render(){fetch('/cart.js',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(c){
    var spots=[document.querySelector('#CartDrawer .drawer__header'),document.querySelector('.cart__items')||document.querySelector('cart-items')];
    spots.forEach(function(s,i){if(!s)return;var ex=s.parentNode.querySelector(':scope > .oe-fs-wrap');
      if(c.item_count===0){if(ex)ex.remove();return}
      if(!ex){ex=document.createElement('div');ex.className='oe-fs-wrap';i===0?s.insertAdjacentElement('afterend',ex):s.parentNode.insertBefore(ex,s)}
      ex.innerHTML=html(c.total_price)})}).catch(function(){})}
  var of=window.fetch;window.fetch=function(){var a=arguments,u=String(a[0]&&a[0].url||a[0]);return of.apply(this,a).then(function(r){if(/\/cart\/(add|change|update|clear)/.test(u))setTimeout(render,350);return r})};
  document.addEventListener('DOMContentLoaded',render);if(document.readyState!=='loading')render();
  new MutationObserver(function(){var d=document.querySelector('#CartDrawer');if(d&&!d.querySelector('.oe-fs-wrap'))render()}).observe(document.documentElement,{childList:true,subtree:true});
})();
/* Carrito lateral estilo referencia: envío con anillo, código y confianza */
(function(){
  var GOAL=5500;
  function fmt(c){return (c/100).toFixed(2).replace('.',',')+' €'}
  function ring(p){var r=11,C=2*Math.PI*r;return '<svg class="oe-ring" viewBox="0 0 28 28" width="28" height="28"><circle cx="14" cy="14" r="'+r+'" fill="none" stroke="#eadfe2" stroke-width="3"/><circle cx="14" cy="14" r="'+r+'" fill="none" stroke="#3F1521" stroke-width="3" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-p))+'" transform="rotate(-90 14 14)"/></svg>'}
  var ico={heart:'<path d="M12 20s-7-4.4-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.6-9 9-9 9z"/>',ret:'<path d="M4 9h11a5 5 0 010 10H9"/><path d="M8 5L4 9l4 4"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>'};
  function sv(k){return '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.3">'+ico[k]+'</svg>'}
  function paint(c){
    var d=document.querySelector('#CartDrawer');if(!d)return;
    var hd=d.querySelector('.drawer__header'),left=GOAL-c.total_price,p=Math.min(1,c.total_price/GOAL);
    var row=d.querySelector('.oe-cs');
    if(c.item_count===0){if(row)row.remove()}else{
      if(!row){row=document.createElement('div');row.className='oe-cs';hd&&hd.insertAdjacentElement('afterend',row)}
      row.innerHTML=(left>0?ring(p):'<span class="oe-ok"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>')+'<span>'+(left>0?'Te faltan <b>'+fmt(left)+'</b> para el envío gratis':'¡Ya tienes <b>envío gratis</b>!')+'</span>';}
    var ft=d.querySelector('.drawer__footer');
    if(ft&&!ft.querySelector('.oe-cc')){var cc=document.createElement('details');cc.className='oe-cc';
      cc.innerHTML='<summary>¿Tienes un código?<i></i></summary><form class="oe-cc__f"><input type="text" placeholder="Código de descuento" autocomplete="off" required><button>Aplicar</button></form><p class="oe-cc__m"></p>';
      ft.insertBefore(cc,ft.firstChild);
      cc.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var v=this.querySelector('input').value.trim(),m=cc.querySelector('.oe-cc__m');if(!v)return;m.textContent='Aplicando…';
        fetch('/cart/update.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({discount:v})}).then(function(r){return r.json()}).then(function(k){var ok=(k.discount_codes||[]).some(function(x){return x.code.toLowerCase()===v.toLowerCase()&&x.applicable});m.textContent=ok?'Código aplicado ✓':'Este código no es válido para tu carrito';if(ok)location.reload()}).catch(function(){m.textContent='No se pudo aplicar, inténtalo en el pago'})});}
    var ctas=d.querySelector('.cart__ctas');
    if(ctas&&!d.querySelector('.oe-ct3')){var t=document.createElement('div');t.className='oe-ct3';t.innerHTML='<div>'+sv('ret')+'<span>Devoluciones<br>en 14 días</span></div><div>'+sv('lock')+'<span>Pago<br>seguro</span></div><div>'+sv('heart')+'<span>Envío gratis<br>desde 55 €</span></div>';ctas.insertAdjacentElement('afterend',t)}
  }
  function go(){fetch('/cart.js').then(function(r){return r.json()}).then(paint).catch(function(){})}
  var of=window.fetch;window.fetch=function(){var a=arguments,u=String(a[0]&&a[0].url||a[0]);return of.apply(this,a).then(function(r){if(/\/cart\/(add|change|update|clear)/.test(u)&&!/update\.js/.test(u))setTimeout(go,400);return r})};
  if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);
  new MutationObserver(function(){var d=document.querySelector('#CartDrawer');if(d&&d.querySelector('.drawer__header')&&!d.querySelector('.oe-cs,.drawer.is-empty')&&!d.dataset.oeb){d.dataset.oeb=1;setTimeout(function(){delete d.dataset.oeb;go()},200)}}).observe(document.documentElement,{childList:true,subtree:true});
})();
/* Carrito: "Completa tu look" (pintado por Shopify) — añadir sin salir */
(function(){
  document.addEventListener('click',function(e){var b=e.target.closest('[data-oe-upadd]');if(!b)return;e.preventDefault();
    var f=b.parentNode.querySelector('select,input');b.disabled=true;b.textContent='Añadiendo…';
    fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:[{id:+f.value,quantity:1}]})}).then(function(r){if(!r.ok)throw 0;return fetch('/?sections=cart-drawer,cart-icon-bubble')}).then(function(r){return r.json()}).then(function(s){var cd=document.querySelector('cart-drawer');if(cd&&cd.renderContents){cd.renderContents({sections:s,id:+f.value})}else location.reload()}).catch(function(){b.disabled=false;b.textContent='No disponible'})});
})();
/* Carrusel #VisteTuCalma: crece solo la que pulsas */
(function(){
  function init(){document.querySelectorAll('[data-oe-dr]').forEach(function(r){if(r.dataset.ok)return;r.dataset.ok=1;
    var its=[].slice.call(r.children);
    its.forEach(function(it){it.addEventListener('click',function(e){if(e.target.closest('a'))return;var on=it.classList.contains('is-p');its.forEach(function(x){x.classList.remove('is-p')});if(!on)it.classList.add('is-p')})});
    document.addEventListener('click',function(e){if(!r.contains(e.target))its.forEach(function(x){x.classList.remove('is-p')})});
  })}
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
/* Completa tu look: páginas laterales y añadir marcadas junto al producto */
(function(){
  function init(){var c=document.querySelector('[data-oe-ct2]');if(!c||c.dataset.ok)return;c.dataset.ok=1;
    var t=c.querySelector('.oe-ct2__track'),p=c.querySelector('[data-p]'),n=c.querySelector('[data-n]');
    function st(){p.disabled=t.scrollLeft<5;n.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-5}
    var rw=function(){var r=t.querySelector('.oe-ct2__row');return r?r.offsetWidth+12:t.clientWidth};p.onclick=function(){t.scrollBy({left:-rw()})};n.onclick=function(){t.scrollBy({left:rw()})};t.addEventListener('scroll',st,{passive:true});st();
    c.querySelectorAll('.oe-ct2__sel').forEach(function(s){s.addEventListener('click',function(e){e.preventDefault()},true);s.addEventListener('change',function(){var r=s.closest('.oe-ct2__row');r.querySelector('.oe-ct2__ck').value=s.value;var pr=s.options[s.selectedIndex].dataset.price;if(pr)r.querySelector('.oe-ct2__pr').textContent=pr})});
    document.addEventListener('submit',function(e){var f=e.target;if(!f.closest||!f.closest('product-form'))return;var ck=[].slice.call(c.querySelectorAll('.oe-ct2__ck:checked'));if(!ck.length)return;
      e.preventDefault();e.stopImmediatePropagation();var id=f.querySelector('[name=id]').value,q=+(document.querySelector('.quantity__input')||{value:1}).value||1;
      var items=[{id:+id,quantity:q}].concat(ck.map(function(x){return{id:+x.value,quantity:1}}));
      fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:items})}).then(function(r){if(!r.ok)throw 0;return fetch('/?sections=cart-drawer,cart-icon-bubble')}).then(function(r){return r.json()}).then(function(s){ck.forEach(function(x){x.checked=false});var cd=document.querySelector('cart-drawer');if(cd&&cd.renderContents){cd.renderContents({sections:s,id:+id})}else location.href='/cart'}).catch(function(){f.submit()})},true);
  }
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
/* Enlace «Configurar cookies» en el pie */
(function(){function add(){var f=document.querySelector('.footer__copyright')||document.querySelector('.footer__content-bottom');if(!f||f.querySelector('.oe-ck'))return;var a=document.createElement('a');a.href='#cookies';a.className='oe-ck';a.setAttribute('data-cookie-open','');a.textContent='Configurar cookies';f.appendChild(a)}
if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add)})();
/* Menú lateral: al pulsar una categoría se abre su panel con prendas en tarjetas */
(function(){
  function money(c){return (c/100).toFixed(2).replace('.',',')+' €'}
  function panel(nav,title,handle){
    var pn=document.createElement('div');pn.className='oe-mp';
    pn.innerHTML='<div class="oe-mp__top"><button type="button" class="oe-mp__back" aria-label="Volver">‹</button><h2>'+title+'</h2></div><div class="oe-mp__list"><p class="oe-mp__load">Cargando…</p></div>';
    nav.appendChild(pn);requestAnimationFrame(function(){pn.classList.add('is-on')});
    pn.querySelector('.oe-mp__back').onclick=function(){pn.classList.remove('is-on');setTimeout(function(){pn.remove()},300)};
    fetch('/collections/'+handle+'/products.json?limit=20').then(function(r){return r.json()}).then(function(j){
      var L=pn.querySelector('.oe-mp__list'),ps=j.products||[];
      if(handle==='novedades'){L.classList.add('oe-mp__grid');L.innerHTML=ps.map(function(p){var img=p.images&&p.images[0]?p.images[0].src:'';return '<a class="oe-mg" href="/products/'+p.handle+'">'+(img?'<img src="'+img+(img.indexOf('?')<0?'?':'&')+'width=500" alt="" loading="lazy">':'')+'<span>'+p.title.replace(/^PRUEBA · /,'')+'</span></a>'}).join('')+'<a class="oe-mp__all" href="/collections/novedades">Ver todo novedades ›</a>';return}
      var html=ps.map(function(p){var img=p.images&&p.images[0]?p.images[0].src:'';var v=p.variants&&p.variants[0];var pr=v?Math.round(parseFloat(v.price)*100):0;
        return '<a class="oe-mc__it" href="/products/'+p.handle+'">'+(img?'<img src="'+img+(img.indexOf('?')<0?'?':'&')+'width=200" alt="" loading="lazy">':'<span></span>')+'<span><b>'+p.title+'</b><small>'+money(pr)+'</small></span><i aria-hidden="true">›</i></a>'}).join('');
      L.innerHTML=(html||'<p class="oe-mp__load">Pronto habrá prendas aquí.</p>')+'<a class="oe-mp__all" href="/collections/'+handle+'">Ver todo '+title.toLowerCase()+' ›</a>';
    }).catch(function(){location.href='/collections/'+handle});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('#menu-drawer .menu-drawer__menu a[href*="/collections/"]');if(!a)return;
    var m=a.getAttribute('href').match(/\/collections\/([^/?#]+)/);if(!m)return;
    e.preventDefault();panel(a.closest('.menu-drawer__navigation')||a.closest('#menu-drawer'),a.textContent.trim(),m[1]);
  });
})();
/* Añadir rápido: ventana con color, talla y botón al pulsar el carrito de una tarjeta */
(function(){
  var MAP={topo:'#6f6259',crema:'#efe8dc',negro:'#1c1a1a',blanco:'#ffffff',vino:'#3F1521',granate:'#5a1a28',gris:'#9a9a96',camel:'#c19a6b',beige:'#d9c7ae',caqui:'#8C7A5B',marron:'#5a4033','marrón':'#5a4033',rosa:'#ead1cf',azul:'#c9d3ef',verde:'#7d8a6a',chocolate:'#3d2a22',marfil:'#f3eee3',piedra:'#cfc6b8'};
  function money(c){return (c/100).toFixed(2).replace('.',',')+' €'}
  function isColor(n){return /^(color|colour)$/i.test(n)}
  var box;
  function close(){if(!box)return;box.classList.remove('is-on');document.documentElement.classList.remove('oe-qa-open');setTimeout(function(){box&&box.remove();box=null},250)}
  function open(handle){
    fetch('/products/'+handle+'.js').then(function(r){return r.json()}).then(function(p){
      var sel=(p.variants.find(function(v){return v.available})||p.variants[0]).options.slice();
      box=document.createElement('div');box.className='oe-qa';
      function variant(){return p.variants.find(function(v){return v.options.every(function(o,i){return o===sel[i]})})}
      function render(){
        var v=variant(),img=(v&&v.featured_image&&v.featured_image.src)||p.featured_image;
        var opts=p.options.filter(function(o){return !(o.values.length===1&&o.values[0]==='Default Title')}).sort(function(a,b){return isColor(b.name)-isColor(a.name)}).map(function(o,i){
          var idx=p.options.indexOf(o),col=isColor(o.name);
          return '<div class="oe-qa__opt"><p><b>'+o.name.toUpperCase()+'</b><span>'+sel[idx]+'</span></p><div class="'+(col?'oe-qa__sw':'oe-qa__sz')+'">'+o.values.map(function(val){
            var on=sel[idx]===val,c=MAP[val.toLowerCase()]||'#ddd';
            return '<button type="button" data-i="'+idx+'" data-v="'+val+'" class="'+(on?'is-on':'')+'"'+(col?' style="background:'+c+'" aria-label="'+val+'"':'')+'>'+(col?'':val)+'</button>'}).join('')+'</div></div>'}).join('');
        var cmp=v&&v.compare_at_price>v.price?'<s>'+money(v.compare_at_price)+'</s> ':'';
        box.innerHTML='<div class="oe-qa__bg"></div><div class="oe-qa__card" role="dialog" aria-label="'+p.title+'"><button type="button" class="oe-qa__x" aria-label="Cerrar">✕</button><div class="oe-qa__grid"><div class="oe-qa__left"><img src="'+img+(img.indexOf('?')<0?'?':'&')+'width=500" alt=""><div><p class="oe-qa__type">'+(p.type||'')+'</p><h3>'+p.title+'</h3><p class="oe-qa__pr">'+cmp+'<b>'+money(v?v.price:p.price)+'</b></p></div></div><div class="oe-qa__right">'+opts+'<p class="oe-qa__st '+(v&&v.available?'':'is-no')+'"><i></i>'+(v&&v.available?'En stock · Disponible para enviar':'Agotado')+'</p></div></div><button type="button" class="oe-qa__add" '+(v&&v.available?'':'disabled')+'><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/><circle cx="9.5" cy="19.5" r="1.2"/><circle cx="17" cy="19.5" r="1.2"/></svg>AGREGAR AL CARRITO · '+money(v?v.price:p.price)+'</button><p class="oe-qa__perks"><span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9h11a5 5 0 010 10H9"/><path d="M8 5L4 9l4 4"/></svg>14 días para devolver</span><span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>Envío gratis desde 55 €</span></p></div>';
      }
      render();document.body.appendChild(box);document.documentElement.classList.add('oe-qa-open');requestAnimationFrame(function(){box.classList.add('is-on')});
      box.addEventListener('click',function(e){
        if(e.target.closest('.oe-qa__x')||e.target.classList.contains('oe-qa__bg'))return close();
        var b=e.target.closest('button[data-i]');if(b){sel[+b.dataset.i]=b.dataset.v;render();return}
        var a=e.target.closest('.oe-qa__add');if(a&&!a.disabled){var v=variant();a.disabled=true;a.textContent='Añadiendo…';
          fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:[{id:v.id,quantity:1}]})}).then(function(r){if(!r.ok)throw 0;return fetch('/?sections=cart-drawer,cart-icon-bubble')}).then(function(r){return r.json()}).then(function(s){close();var cd=document.querySelector('cart-drawer');if(cd&&cd.renderContents){cd.renderContents({sections:s,id:v.id})}else location.href='/cart'}).catch(function(){a.disabled=false;a.textContent='No disponible'})}
      });
    }).catch(function(){location.href='/products/'+handle});
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  document.addEventListener('click',function(e){
    var t=e.target.closest('.oe-pc__add');if(!t)return;
    var card=t.closest('.oe-pc');var a=card&&card.querySelector('a[href*="/products/"]');if(!a)return;
    var m=a.getAttribute('href').match(/\/products\/([^/?#]+)/);if(!m)return;
    e.preventDefault();e.stopPropagation();open(m[1]);
  },true);
})();
/* Barra superior: Ayuda | bandera + país (moneda) con selector de idioma */
(function(){
  var L=[['es','<svg viewBox="0 0 24 24" width="22" height="22"><defs><clipPath id="oec"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#oec)"><rect width="24" height="24" fill="#AA151B"/><rect y="6" width="24" height="12" fill="#F1BF00"/></g></svg>','España','Español'],['en','<svg viewBox="0 0 24 24" width="22" height="22"><defs><clipPath id="oec"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#oec)"><rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#fff" stroke-width="5"/><path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" stroke-width="2"/><path d="M12 0V24M0 12H24" stroke="#fff" stroke-width="7"/><path d="M12 0V24M0 12H24" stroke="#C8102E" stroke-width="4"/></g></svg>','English','English'],['fr','<svg viewBox="0 0 24 24" width="22" height="22"><defs><clipPath id="oec"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#oec)"><rect x="0.0" height="24" width="8.1" fill="#0055A4"/><rect x="8.0" height="24" width="8.1" fill="#fff"/><rect x="16.0" height="24" width="8.1" fill="#EF4135"/></g></svg>','France','Français'],['de','<svg viewBox="0 0 24 24" width="22" height="22"><defs><clipPath id="oec"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#oec)"><rect y="0.0" width="24" height="8.1" fill="#000"/><rect y="8.0" width="24" height="8.1" fill="#DD0000"/><rect y="16.0" width="24" height="8.1" fill="#FFCE00"/></g></svg>','Deutschland','Deutsch'],['it','<svg viewBox="0 0 24 24" width="22" height="22"><defs><clipPath id="oec"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#oec)"><rect x="0.0" height="24" width="8.1" fill="#009246"/><rect x="8.0" height="24" width="8.1" fill="#fff"/><rect x="16.0" height="24" width="8.1" fill="#CE2B37"/></g></svg>','Italia','Italiano'],['nl','<svg viewBox="0 0 24 24" width="22" height="22"><defs><clipPath id="oec"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#oec)"><rect y="0.0" width="24" height="8.1" fill="#AE1C28"/><rect y="8.0" width="24" height="8.1" fill="#fff"/><rect y="16.0" width="24" height="8.1" fill="#21468B"/></g></svg>','Nederland','Nederlands'],['pt-PT','<svg viewBox="0 0 24 24" width="22" height="22"><defs><clipPath id="oec"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#oec)"><rect width="24" height="24" fill="#DA291C"/><rect width="9.6" height="24" fill="#046A38"/><circle cx="9.6" cy="12" r="4" fill="#FFE900" stroke="#DA291C" stroke-width="1"/></g></svg>','Portugal','Português']];
  function build(){
    if(document.querySelector('.oe-top:not(.oe-top--ph)'))return;
    var hg=document.querySelector('.shopify-section-group-header-group');if(!hg)return;
    var cur=(window.Shopify&&Shopify.locale)||'es';var c=L.find(function(x){return x[0].toLowerCase()===cur.toLowerCase()})||L[0];
    var path=location.pathname.replace(/^\/(en|fr|de|it|nl|pt-pt)(?=\/|$)/i,'')||'/';
    var bar=document.createElement('div');bar.className='oe-top';
    bar.innerHTML='<div class="oe-top__in"><a href="/pages/ayuda">Ayuda</a><span class="oe-top__sep"></span><details class="oe-top__loc"><summary><span class="oe-top__flag">'+c[1]+'</span>'+(c[0]==='es'?'España':c[2])+'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg></summary><ul>'+L.map(function(x){var href=(x[0]==='es'?'':'/'+x[0].toLowerCase())+path+location.search;return '<li><a href="'+href+'"'+(x===c?' aria-current="true"':'')+'><span class="oe-top__flag">'+x[1]+'</span>'+x[3]+'</a></li>'}).join('')+'</ul></details></div>';
    var ph=document.querySelector('.oe-top--ph');if(ph)ph.replaceWith(bar);else hg.parentNode.insertBefore(bar,hg);
    document.addEventListener('click',function(e){var d=bar.querySelector('details');if(d.open&&!d.contains(e.target))d.removeAttribute('open')});
  }
  if(document.readyState!=='loading')build();else document.addEventListener('DOMContentLoaded',build);
})();
/* Móvil: deslizar el dedo sobre la foto de la tarjeta para ver la segunda foto */
(function(){
  function init(){document.querySelectorAll('.oe-pc__img').forEach(function(a){
    if(a.dataset.sw||!a.querySelector('.oe-pc__alt'))return;a.dataset.sw=1;
    var d=document.createElement('span');d.className='oe-pc__dots';d.innerHTML='<i class="on"></i><i></i>';a.appendChild(d);
    var x=0,y=0,moved=false;
    a.addEventListener('touchstart',function(e){x=e.touches[0].clientX;y=e.touches[0].clientY;moved=false},{passive:true});
    a.addEventListener('touchmove',function(e){var dx=e.touches[0].clientX-x,dy=e.touches[0].clientY-y;if(Math.abs(dx)>25&&Math.abs(dx)>Math.abs(dy)){if(e.cancelable)e.preventDefault();if(!moved){moved=true;var on=dx<0;a.classList.toggle('is-alt',on);d.children[0].classList.toggle('on',!on);d.children[1].classList.toggle('on',on)}}},{passive:false});
    a.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}},true);
  })}
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
  document.addEventListener('click',function(){setTimeout(init,300)});
})();
/* Miniaturas de la tarjeta: al tocar una, cambia la foto grande */
(function(){document.addEventListener('click',function(e){var b=e.target.closest('[data-oe-th]');if(!b)return;e.preventDefault();
  var card=b.closest('.oe-pc'),img=card&&card.querySelector('.oe-pc__img img:not(.oe-pc__alt)');if(!img)return;
  img.removeAttribute('srcset');img.src=b.dataset.oeTh;var a=card.querySelector('.oe-pc__img');if(a)a.classList.remove('is-alt');
  b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)})})})();
/* Shop the look en #VisteTuCalma: punto sobre la foto que abre la prenda */
(function(){
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-oe-dot]');
    document.querySelectorAll('.oe-dr__it.is-tag').forEach(function(it){if(!b||it!==b.closest('.oe-dr__it'))it.classList.remove('is-tag')});
    if(!b)return;e.preventDefault();b.closest('.oe-dr__it').classList.toggle('is-tag');
  });
})();
/* Animaciones suaves al bajar */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  function init(){
    var els=[].slice.call(document.querySelectorAll('#MainContent > .shopify-section')).slice(1);
    els=els.filter(function(el){return el.getBoundingClientRect().top>innerHeight});
    if(!els.length)return;
    els.forEach(function(el){el.classList.add('oe-rv-anim')});
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el)});
  }
  function later(){(window.requestIdleCallback||function(f){setTimeout(f,200)})(function(){requestAnimationFrame(init)})}
  if(document.readyState==='complete')later();else addEventListener('load',later);
})();
/* Vistos recientemente (ficha de producto) */
(function(){
  var K='oe_rv',m=location.pathname.match(/\/products\/([^/?#]+)/);if(!m)return;
  var cur=m[1],list=[];
  try{list=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
  var show=list.filter(function(h){return h!==cur}).slice(0,8);
  try{list=[cur].concat(list.filter(function(h){return h!==cur})).slice(0,12);localStorage.setItem(K,JSON.stringify(list))}catch(e){}
  if(!show.length)return;
  function money(c){return (c/100).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'}
  function init(){
    var main=document.getElementById('MainContent');if(!main)return;
    Promise.all(show.map(function(h){return fetch('/products/'+h+'.js').then(function(r){return r.ok?r.json():null}).catch(function(){return null})})).then(function(ps){
      ps=ps.filter(Boolean);if(!ps.length)return;
      var s=document.createElement('section');s.className='oe-rvw';
      s.innerHTML='<h2>Vistos recientemente</h2><div class="oe-rvw__row">'+ps.map(function(p){var img=p.featured_image?p.featured_image+(p.featured_image.indexOf('?')>-1?'&':'?')+'width=500':'';return '<a class="oe-rvw__it" href="/products/'+p.handle+'"><span class="oe-rvw__img">'+(img?'<img src="'+img+'" alt="" loading="lazy">':'')+'</span><b>'+p.title.replace('PRUEBA · ','')+'</b><span>'+money(p.price)+'</span></a>'}).join('')+'</div>';
      main.appendChild(s);
    });
  }
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
/* Avísame cuando vuelva (talla agotada) -> Klaviyo */
(function(){
  if(!/\/products\//.test(location.pathname))return;
  function init(){
    var form=document.querySelector('product-form form[action*="/cart/add"]');if(!form)return;
    var btn=form.querySelector('[type=submit]');if(!btn)return;
    var box=document.createElement('div');box.className='oe-bis';box.hidden=true;
    box.innerHTML='<p class="oe-bis__t">Esta talla está agotada</p><p class="oe-bis__s">Déjanos tu email y te avisamos en cuanto vuelva.</p><form class="oe-bis__f"><input type="email" required placeholder="Tu email" aria-label="Tu email"><button type="submit">Avísame</button></form><p class="oe-bis__ok" hidden>¡Hecho! Te escribiremos cuando vuelva a estar disponible.</p><p class="oe-bis__err" hidden>No se ha podido guardar. Inténtalo de nuevo.</p>';
    form.closest('product-form').insertAdjacentElement('afterend',box);
    function sync(){box.hidden=!btn.disabled;if(btn.disabled){box.querySelector('.oe-bis__ok').hidden=true;box.querySelector('.oe-bis__f').hidden=false}}
    new MutationObserver(sync).observe(btn,{attributes:true,attributeFilter:['disabled']});sync();
    box.querySelector('form').addEventListener('submit',function(e){
      e.preventDefault();var email=this.querySelector('input').value.trim();var vid=(form.querySelector('[name=id]')||{}).value;if(!email||!vid)return;
      var f=this,er=box.querySelector('.oe-bis__err');er.hidden=true;f.querySelector('button').disabled=true;
      fetch('https://a.klaviyo.com/client/back-in-stock-subscriptions/?company_id=Xr8iW4',{method:'POST',headers:{'Content-Type':'application/vnd.api+json',revision:'2024-10-15'},body:JSON.stringify({data:{type:'back-in-stock-subscription',attributes:{channels:['EMAIL'],profile:{data:{type:'profile',attributes:{email:email}}}},relationships:{variant:{data:{type:'catalog-variant',id:'$shopify:::$default:::'+vid}}}}})})
      .then(function(r){f.querySelector('button').disabled=false;if(r.ok||r.status===202){f.hidden=true;box.querySelector('.oe-bis__ok').hidden=false}else er.hidden=false})
      .catch(function(){f.querySelector('button').disabled=false;er.hidden=false});
    });
  }
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
/* Velocidad: cargar fotos secundarias (slider y segunda foto de tarjeta) después de lo importante */
(function(){
  function sw(img){if(img.dataset.srcset){img.srcset=img.dataset.srcset;img.removeAttribute('data-srcset')}if(img.dataset.src){img.src=img.dataset.src;img.removeAttribute('data-src')}}
  function go(){
    setTimeout(function(){document.querySelectorAll('.oe-hs__s img[data-src]').forEach(sw)},600);
    var alts=document.querySelectorAll('img.oe-pc__alt[data-src]');if(!alts.length)return;
    document.addEventListener('pointerover',function(e){var c=e.target.closest&&e.target.closest('.oe-pc');if(c)c.querySelectorAll('img[data-src]').forEach(sw)},{passive:true});
    document.addEventListener('touchstart',function(e){var c=e.target.closest&&e.target.closest('.oe-pc');if(c)c.querySelectorAll('img[data-src]').forEach(sw)},{passive:true});
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.querySelectorAll('img[data-src]').forEach(sw);io.unobserve(x.target)}})},{threshold:.6});
      alts.forEach(function(i){var c=i.closest('.oe-pc');if(c)io.observe(c)})}
    else alts.forEach(sw);
  }
  if(innerWidth>=750){var f=function(){document.querySelectorAll('.oe-hs__s img[data-src]').forEach(sw)};if(document.readyState!=='loading')f();else document.addEventListener('DOMContentLoaded',f)}
  if(document.readyState==='complete')go();else addEventListener('load',go);
})();

/* Galería por color: oculta fotos cuyo alt nombra otro color */
(function(){function f(){var fs=[].slice.call(document.querySelectorAll('variant-selects fieldset'));var fc=null;fs.forEach(function(x){var l=x.querySelector('legend');if(l&&/color/i.test(l.textContent))fc=x});if(!fc)return;var vals=[].map.call(fc.querySelectorAll('input[type=radio]'),function(i){return i.value.toLowerCase()});var ch=fc.querySelector('input:checked');if(!ch)return;var sel=ch.value.toLowerCase();var items=document.querySelectorAll('.product__media-item,.thumbnail-list__item');[].forEach.call(items,function(li){var im=li.querySelector('img');if(!im)return;var a=(im.alt||'').toLowerCase();var other=vals.some(function(v){return v!==sel&&a.indexOf(' '+v)>-1});var mine=a.indexOf(' '+sel)>-1;li.style.display=(other&&!mine)?'none':''})}function r(){setTimeout(f,60);setTimeout(f,400)}document.addEventListener('DOMContentLoaded',f);document.addEventListener('change',function(e){if(e.target.closest&&e.target.closest('variant-selects'))r()});if(typeof subscribe==='function'&&typeof PUB_SUB_EVENTS!=='undefined')subscribe(PUB_SUB_EVENTS.variantChange,r)})();

/* Banner -10 % solo para suscriptoras (popup Klaviyo o formulario de la web) */
(function(){var K='oe_sub';function g(){try{return localStorage.getItem(K)==='1'}catch(e){return false}}function s(){try{localStorage.setItem(K,'1')}catch(e){}sh()}function sh(){if(!g())return;[].forEach.call(document.querySelectorAll('[data-oe-subonly]'),function(b){b.hidden=false})}
window.addEventListener('klaviyoForms',function(e){if(e.detail&&(e.detail.type==='submit'||e.detail.type==='stepSubmit'))s()});
if(/customer_posted=true/.test(location.search))s();
document.addEventListener('DOMContentLoaded',sh);sh()})();
