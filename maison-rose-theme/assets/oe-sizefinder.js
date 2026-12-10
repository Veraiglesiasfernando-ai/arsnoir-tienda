(function(){
  var SIZES=['XS','S','M','L','XL'];
  // Tabla orientativa (peso ajustado por altura, kg) -> talla
  var LIM=[52,59,67,76];
  function calc(h,w,fit){
    var adj=w-(h-165)*0.35;           // a más altura, el mismo peso "pesa" menos
    var i=0;while(i<LIM.length&&adj>=LIM[i])i++;
    var lo=i>0?LIM[i-1]:40,hi=i<LIM.length?LIM[i]:95,pos=(adj-lo)/(hi-lo);
    if(fit==='ajustado'&&pos<0.25&&i>0)i--;
    if(fit==='holgado'&&pos>0.6&&i<SIZES.length-1)i++;
    return SIZES[i];
  }
  function selectSize(s){
    var inputs=document.querySelectorAll('variant-selects input[type=radio], variant-radios input[type=radio]');
    for(var k=0;k<inputs.length;k++){if((inputs[k].value||'').trim().toUpperCase()===s){var l=document.querySelector('label[for="'+inputs[k].id+'"]');(l||inputs[k]).click();return true}}
    return false;
  }
  function open(btn){
    var img=document.querySelector('.product__media-item img');
    var m=document.createElement('div');m.className='oe-sf';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Encuentra tu talla');
    m.innerHTML='<div class="oe-sf__box"><button type="button" class="oe-sf__x" aria-label="Cerrar">×</button>'+
      '<div class="oe-sf__img"></div><div class="oe-sf__body">'+
      '<p class="oe-sf__k">ORÉANNE</p><h2 class="oe-sf__t">Encuentra tu talla</h2><p class="oe-sf__s">Te recomendamos una talla en segundos.</p>'+
      '<form class="oe-sf__f"><label>Altura<span><input id="oe-sf-h" type="number" inputmode="numeric" min="140" max="200" required placeholder="165"> cm</span></label>'+
      '<label>Peso<span><input id="oe-sf-w" type="number" inputmode="numeric" min="35" max="140" required placeholder="58"> kg</span></label>'+
      '<fieldset><legend>¿Cómo te gusta que te quede?</legend><div class="oe-sf__fit">'+
      '<label><input type="radio" name="oe-fit" value="ajustado">Ajustado</label><label><input type="radio" name="oe-fit" value="normal" checked>Normal</label><label><input type="radio" name="oe-fit" value="holgado">Holgado</label></div></fieldset>'+
      '<button type="submit" class="oe-sf__go">VER MI TALLA</button></form>'+
      '<div class="oe-sf__r" hidden><p class="oe-sf__s">Te recomendamos la talla</p><p class="oe-sf__size"></p><button type="button" class="oe-sf__go oe-sf__use">ELEGIR ESTA TALLA</button><button type="button" class="oe-sf__again">Volver a calcular</button></div>'+
      '<p class="oe-sf__n">Recomendación orientativa según una tabla estándar. Si dudas, escríbenos a hola@oreanne.com.</p></div></div>';
    if(img){var c=img.cloneNode();c.removeAttribute('srcset');c.removeAttribute('sizes');c.src=img.currentSrc||img.src;m.querySelector('.oe-sf__img').appendChild(c)}
    document.body.appendChild(m);document.body.style.overflow='hidden';
    function close(){m.remove();document.body.style.overflow='';btn.focus()}
    m.addEventListener('click',function(e){if(e.target===m)close()});
    m.querySelector('.oe-sf__x').addEventListener('click',close);
    document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc)}});
    var f=m.querySelector('form'),r=m.querySelector('.oe-sf__r'),out;
    f.addEventListener('submit',function(e){e.preventDefault();
      var h=+m.querySelector('#oe-sf-h').value,w=+m.querySelector('#oe-sf-w').value,fit=(m.querySelector('input[name=oe-fit]:checked')||{}).value;
      out=calc(h,w,fit);m.querySelector('.oe-sf__size').textContent=out;f.hidden=true;r.hidden=false});
    m.querySelector('.oe-sf__again').addEventListener('click',function(){r.hidden=true;f.hidden=false});
    m.querySelector('.oe-sf__use').addEventListener('click',function(){selectSize(out);close()});
    setTimeout(function(){var i=m.querySelector('#oe-sf-h');if(i)i.focus()},50);
  }
  document.addEventListener('click',function(e){var b=e.target.closest('[data-oe-sizefinder]');if(b){e.preventDefault();open(b)}});
})();
/* Valor elegido junto a la etiqueta (TALLA | M) y precio en el botón */
(function(){
  function sync(){
    document.querySelectorAll('.product-form__input--pill').forEach(function(fs){
      var lg=fs.querySelector('legend');if(!lg)return;var ch=fs.querySelector('input:checked');
      var s=lg.querySelector('.oe-sel');if(!s){s=document.createElement('span');s.className='oe-sel';lg.appendChild(s)}
      s.textContent=ch?ch.value:'';
    });
    var b=document.querySelector('.product-form__submit');var pr=document.querySelector('.product__info-container .price-item--last, .product__info-container .price-item--regular');
    if(b&&pr&&!b.disabled){var sp=b.querySelector('span');if(sp){var base=sp.dataset.oeBase||sp.textContent.split('·')[0].trim();sp.dataset.oeBase=base;sp.textContent=base+'  •  '+pr.textContent.replace(' EUR','').trim()}}
  }
  document.addEventListener('change',function(){setTimeout(sync,350)});
  if(document.readyState!=='loading')sync();else document.addEventListener('DOMContentLoaded',sync);
  setTimeout(sync,800);
})();
/* Color en círculos (como la referencia) y COLOR antes que TALLA */
(function(){
  var MAP={topo:'#6f6259',crema:'#efe8dc',negro:'#1c1a1a',blanco:'#ffffff',vino:'#3F1521',granate:'#5a1a28',gris:'#9a9a96',camel:'#c19a6b',beige:'#d9c7ae',caqui:'#8C7A5B',marron:'#5a4033','marrón':'#5a4033',rosa:'#ead1cf',azul:'#c9d3ef',verde:'#7d8a6a',chocolate:'#3d2a22'};
  function run(){
    document.querySelectorAll('.product-form__input--pill').forEach(function(fs){
      var lg=fs.querySelector('legend');if(!lg||!/color/i.test(lg.textContent)||fs.dataset.oeSw)return;
      fs.dataset.oeSw='1';fs.classList.add('oe-swatches');
      fs.querySelectorAll('input[type=radio]').forEach(function(i){
        var l=fs.querySelector('label[for="'+i.id+'"]');if(!l)return;
        var c=MAP[(i.value||'').trim().toLowerCase()]||'#ccc';
        l.style.setProperty('--sw',c);l.setAttribute('title',i.value);l.setAttribute('aria-label',i.value);
      });
      var parent=fs.parentNode,first=parent.querySelector('.product-form__input--pill');
      if(first&&first!==fs)parent.insertBefore(fs,first);
    });
  }
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
  document.addEventListener('change',function(){setTimeout(run,400)});
})();
