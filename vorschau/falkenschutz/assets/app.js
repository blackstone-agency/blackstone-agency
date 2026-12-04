(function(){
  var b=document.body,h=document.querySelector('.hdr'),cb=document.querySelector('.callbar');
  var mb=document.querySelector('.menu-btn');
  if(mb){mb.addEventListener('click',function(){var o=b.classList.toggle('open');mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';});
    document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('open');mb.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';});});}
  function onS(){var y=window.scrollY;if(h)h.classList.toggle('solid',y>20);if(cb)cb.classList.toggle('show',y>500);}
  window.addEventListener('scroll',onS,{passive:true});onS();
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  } else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});
  var f=document.querySelector('form.f');
  if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
    if(!f.reportValidity())return;
    var d=new FormData(f),body='';
    ['Name','Firma','E-Mail','Telefon','Bereich','Nachricht'].forEach(function(k){var v=d.get(k);if(v)body+=k+': '+v+'\n';});
    location.href='mailto:info@falkenschutz.de?subject='+encodeURIComponent('Anfrage über die Website – '+(d.get('Bereich')||''))+'&body='+encodeURIComponent(body);
  });}
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
