if (/^https?:$/.test(location.protocol) && /\/index\.html$/i.test(location.pathname)) {
  history.replaceState(history.state, '', './' + location.search + location.hash);
}
(function(){
  'use strict';
  var MAIL='info@falkenschutz.de';
  var b=document.body;
  function store(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return null;}}

  /* ---------- Mobile-Menü ---------- */
  var mb=document.querySelector('.menu');
  function closeMenu(){b.classList.remove('open');if(mb)mb.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';}
  if(mb){mb.addEventListener('click',function(){var o=b.classList.toggle('open');mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';});}
  document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',closeMenu);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){
    var active=document.querySelector('.dd.on .dd-t');
    if(active){closeDrops();active.focus();}
    else if(b.classList.contains('open')){closeMenu();mb.focus();}
  }});

  var nav=document.querySelector('.nav');
  window.addEventListener('resize',function(){if(b.classList.contains('open') && window.innerWidth>1080)closeMenu();});
  if(mb&&nav){
    mb.addEventListener('click',function(){if(b.classList.contains('open')) nav.querySelector('a').focus();});
    document.addEventListener('focusin',function(e){if(!nav.contains(e.target)&&e.target!==mb){closeMenu();closeDrops();}});
  }
  var pause=document.querySelector('.ticker button');
  if(pause)pause.addEventListener('click',function(){
    var stopped=pause.parentElement.classList.toggle('paused');
    pause.textContent=stopped?'▶':'Ⅱ';
    pause.setAttribute('aria-label',stopped?'Lauftext starten':'Lauftext anhalten');
  });
  /* ---------- Dropdowns ---------- */
  var drops=[].slice.call(document.querySelectorAll('.dd'));
  function closeDrops(except){drops.forEach(function(d){if(d!==except){d.classList.remove('on');var t=d.querySelector('.dd-t');if(t)t.setAttribute('aria-expanded','false');}});}
  drops.forEach(function(d){
    var t=d.querySelector('.dd-t');
    t.addEventListener('click',function(e){e.preventDefault();var on=!d.classList.contains('on');closeDrops(d);d.classList.toggle('on',on);t.setAttribute('aria-expanded',on);});
  });
  document.addEventListener('click',function(e){if(!e.target.closest('.dd'))closeDrops();});

  /* ---------- Scroll-Effekte ---------- */
  var h=document.querySelector('.hdr');
  function onS(){if(h)h.classList.toggle('scrolled',window.scrollY>8);}
  window.addEventListener('scroll',onS,{passive:true});onS();
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.06});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  } else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});


  /* ---------- Piktogramme: Linien zeichnen sich beim Erscheinen ---------- */
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICO='.trust span,.ri,.opt .l.pi,.gi,.card .i,.blk .i,.ms .top,.facts-tbl .fi,.fact span,.side .ic,.answer,.offer .checks li,.checks li';
  if(!reduce&&'IntersectionObserver' in window){
    var groups=[].slice.call(document.querySelectorAll(ICO));
    groups.forEach(function(g){
      var svg=g.querySelector('svg');if(!svg)return;
      svg.querySelectorAll('path,circle,rect,line,polyline,polygon').forEach(function(el){el.setAttribute('pathLength','1');});
      g.classList.add('ico-anim');
    });
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
      var sib=[].slice.call(e.target.parentElement?e.target.parentElement.parentElement.querySelectorAll('.ico-anim'):[]);
      var i=Math.max(0,sib.indexOf(e.target));
      e.target.style.setProperty('--d',Math.min(i,8)*0.09+'s');
      e.target.classList.add('drawn');io2.unobserve(e.target);});},{rootMargin:'0px 0px -8% 0px',threshold:.4});
    groups.forEach(function(g){if(g.classList.contains('ico-anim'))io2.observe(g);});
  }

  /* ---------- CTA-Banner (nach Scrolltiefe oder Zeit) ---------- */
  var nb=document.querySelector('.nudge');
  if(nb && store('fs-nudge')!=='x'){
    var shown=false;
    function show(){if(shown)return;shown=true;nb.hidden=false;requestAnimationFrame(function(){nb.classList.add('show');});window.removeEventListener('scroll',chk);}
    function chk(){var d=document.documentElement;var p=(window.scrollY+window.innerHeight)/d.scrollHeight;if(p>0.42)show();}
    window.addEventListener('scroll',chk,{passive:true});
    setTimeout(show,35000);
    nb.querySelector('.nudge-x').addEventListener('click',function(){nb.classList.remove('show');store('fs-nudge','x');setTimeout(function(){nb.hidden=true;},400);});
  }

  /* ---------- Einfache Anfrageformulare ---------- */
  document.querySelectorAll('form.form').forEach(function(f){
    f.addEventListener('submit',function(ev){ev.preventDefault();
      if(!f.reportValidity())return;
      var d=new FormData(f),body='';
      ['Name','Firma','E-Mail','Telefon','Leistung','Ort','Nachricht'].forEach(function(k){var v=d.get(k);if(v)body+=k+': '+v+'\n';});

      var ok=f.querySelector('.sent');if(ok)ok.hidden=false;
    });
    f.querySelector('[type=submit]').disabled=false;
    f.addEventListener('input',function(){f.querySelector('.sent').hidden=true;});
  });

  /* ---------- Karte: erst nach Klick laden (Datenschutz) ---------- */
  var ml=document.querySelector('[data-map-load]');
  if(ml){ml.addEventListener('click',function(){
    var box=document.querySelector('.map-media');
    var f=document.createElement('iframe');
    f.referrerPolicy='no-referrer';f.title='Interaktive Karte: Hohe Bleichen 22, Hamburg';f.loading='lazy';
    f.src='https://www.openstreetmap.org/export/embed.html?bbox=9.9805,53.5505,9.9955,53.5572&layer=mapnik&marker=53.5538383,9.9879268';
    box.appendChild(f);box.classList.add('live');ml.remove();
  });}

  /* ---------- Terminanfrage (Kontaktseite) ---------- */
  var wz=document.getElementById('wizard');
  if(wz){
    var steps=[].slice.call(wz.querySelectorAll('.wz-step')),cur=0,state={leistung:'',art:'',tag:'',zeit:''};
    var bar=wz.querySelector('.wz-bar i'),lbl=wz.querySelector('.wz-count'),back=wz.querySelector('.wz-back'),next=wz.querySelector('.wz-next');
    var sum={leistung:document.querySelector('.summary [data-s=leistung]'),art:document.querySelector('.summary [data-s=art]'),termin:document.querySelector('.summary [data-s=termin]')};

    // Wunschtage: die nächsten 12 Werktage
    var days=wz.querySelector('.days'),WD=['So','Mo','Di','Mi','Do','Fr','Sa'],MO=['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sep.','Okt.','Nov.','Dez.'];
    var d=new Date();d.setHours(12);var n=0;
    while(n<12){d.setDate(d.getDate()+1);if(d.getDay()===0||d.getDay()===6)continue;
      var id='tag'+n,val=WD[d.getDay()]+', '+d.getDate()+'. '+MO[d.getMonth()];
      days.insertAdjacentHTML('beforeend','<label class="day"><input type="radio" name="tag" value="'+val+'" id="'+id+'"><span><small>'+WD[d.getDay()]+'</small><b>'+d.getDate()+'</b><small>'+MO[d.getMonth()]+'</small></span></label>');n++;}
    days.insertAdjacentHTML('beforeend','<label class="day flex"><input type="radio" name="tag" value="Ich bin flexibel"><span><b>Flexibel</b><small>Sie schlagen vor</small></span></label>');

    // Vorauswahl über ?leistung=
    try{var q=new URLSearchParams(location.search).get('leistung');if(q&&/^[a-z0-9-]+$/.test(q)){var r=wz.querySelector('input[name=leistung][data-key="'+q+'"]');if(r){r.checked=true;state.leistung=r.value;}}}catch(e){}

    function needsAddress(){return state.art==='Vor Ort beim Objekt';}
    function render(){
      steps.forEach(function(s,i){s.hidden=i!==cur;});
      bar.style.width=((cur+1)/steps.length*100)+'%';
      lbl.textContent='Schritt '+(cur+1)+' von '+steps.length;
      back.hidden=cur===0;
      next.innerHTML=cur===steps.length-1?'Anfrage prüfen <svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>':'Weiter <svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
      var adr=wz.querySelector('.adr-fld');if(adr){adr.hidden=!needsAddress();adr.querySelector('input').required=needsAddress();}
      sum.leistung.textContent=state.leistung||'–';
      sum.art.textContent=state.art||'–';
      sum.termin.textContent=state.tag?(state.tag+(state.zeit?' · '+state.zeit:'')):'–';
      validate();
    }
    function valid(){
      if(cur===0)return !!state.leistung;
      if(cur===1)return !!state.art;
      if(cur===2)return !!state.tag&&(!!state.zeit||state.tag==='Ich bin flexibel');
      return true;
    }
    function validate(){next.disabled=!valid();}
    wz.addEventListener('change',function(e){
      var t=e.target;if(t.name in state){state[t.name]=t.value;
        if(t.name==='tag'){var flex=t.value==='Ich bin flexibel';
          wz.querySelector('.times').classList.toggle('off',flex);
          wz.querySelectorAll('input[name=zeit]').forEach(function(i){i.disabled=flex;if(flex)i.checked=false;});
          if(flex)state.zeit='';}
        render();
        wz.querySelector('.wz-done').hidden=true;
      }
    });
    function go(dir){
      if(dir>0&&!valid())return;
      if(dir>0&&cur===steps.length-1){submit();return;}
      cur=Math.max(0,Math.min(steps.length-1,cur+dir));wz.querySelector('.wz-done').hidden=true;render();
      var top=wz.getBoundingClientRect().top+window.scrollY-110;if(window.scrollY>top)window.scrollTo({top:top,behavior:reduce?'auto':'smooth'});
      var f=steps[cur].querySelector('h2');f.tabIndex=-1;f.focus({preventScroll:true});
    }
    next.addEventListener('click',function(){go(1);});
    back.addEventListener('click',function(){go(-1);});
    function submit(){
      var form=steps[3];var bad=[].slice.call(form.querySelectorAll('input,textarea')).filter(function(i){return !i.checkValidity();});
      if(bad.length){bad[0].reportValidity();return;}
      var get=function(n){var e=form.querySelector('[name="'+n+'"]');return e?e.value.trim():'';};
      var body='Leistung: '+state.leistung+'\nGesprächsart: '+state.art+'\nWunschtermin: '+sum.termin.textContent+'\n\nName: '+get('Name')+'\nFirma: '+get('Firma')+'\nTelefon: '+get('Telefon')+'\nE-Mail: '+get('E-Mail')+(needsAddress()?'\nObjektadresse: '+get('Objektadresse'):'')+'\n\nAnmerkung:\n'+get('Nachricht');

      wz.querySelector('.wz-done').hidden=false;wz.querySelector('.wz-done').focus();
      wz.querySelector('.wz-done [data-s=termin]').textContent=sum.termin.textContent;
      wz.querySelector('.wz-done [data-s=art]').textContent=state.art;
    }
    wz.addEventListener('input',function(){wz.querySelector('.wz-done').hidden=true;});
    render();
  }

  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
