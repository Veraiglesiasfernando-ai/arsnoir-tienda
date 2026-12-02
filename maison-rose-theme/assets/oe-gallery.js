(function(){
  function init(){
    if(window.innerWidth<990)return;
    document.querySelectorAll('media-gallery').forEach(function(g){
      if(g.dataset.oeArrows)return;
      var thumbs=g.querySelectorAll('.thumbnail-list__item .thumbnail');
      var viewer=g.querySelector('slider-component.slider-mobile-gutter:not(.thumbnail-slider)');
      if(!viewer||thumbs.length<2)return;
      g.dataset.oeArrows='1';
      var wrap=document.createElement('div');wrap.className='oe-arrows';
      ['prev','next'].forEach(function(dir){
        var b=document.createElement('button');b.type='button';b.className='oe-arrow oe-arrow--'+dir;
        b.setAttribute('aria-label',dir==='next'?'Foto siguiente':'Foto anterior');
        b.innerHTML=dir==='next'?'&#8250;':'&#8249;';
        b.addEventListener('click',function(){
          var t=Array.prototype.slice.call(g.querySelectorAll('.thumbnail-list__item .thumbnail'));
          var i=t.findIndex(function(x){return x.getAttribute('aria-current')==='true';});
          if(i<0)i=0;
          i=(i+(dir==='next'?1:-1)+t.length)%t.length;
          t[i].click();
        });
        wrap.appendChild(b);
      });
      viewer.appendChild(wrap);
    });
  }
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
