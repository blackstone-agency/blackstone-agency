'use strict';
const $ = selector => document.querySelector(selector);
const categories = [
 ['tisch','Küche & Tisch','Mutfak & Sofra','Vom ersten Tee bis zum langen Abendessen mit Freunden. Entdecke Geschirr für kleine und große Runden, Küchenhelfer und Vorratsdosen.','Sabah çayından dostlarla uzayan akşam yemeklerine kadar her sofraya uygun yemek takımlarını, mutfak gereçlerini ve saklama kaplarını keşfet.'],
 ['textil','Heimtextilien','Ev tekstili','Welche Farben passen zu deinem Zuhause? Vergleiche die Stoffe im Laden und spüre den Unterschied. Bring ein Foto deines Zimmers mit, um die Farben abzustimmen.','Evine hangi renkler yakışır? Mağazada kumaşları yan yana getir, dokularını hisset. Renkleri karşılaştırmak için odanın fotoğrafını yanında getir.'],
 ['deko','Dekoration','Dekorasyon','Eine freie Ecke auf der Kommode? Kombiniere dort ein hohes und ein niedriges Stück. Lass dazwischen etwas Platz, damit beide Formen zur Geltung kommen.','Şifonyerinde boş bir köşe mi var? Biri yüksek, diğeri alçak iki obje seç. Her ikisinin de şekli öne çıksın diye aralarında biraz yer bırak.'],
 ['bad','Bad & Pflege','Banyo & Bakım','Kombiniere Handtücher und Badaccessoires Ton in Ton oder setze mit einer kräftigen Farbe einen Akzent. Im Laden findest du auch Kolonya, das traditionelle türkische Duftwasser.','Havlularını ve banyo aksesuarlarını yakın tonlarda seç ya da canlı bir renkle banyona hareket kat. Mağazamızda kolonya çeşitlerini de bulabilirsin.']
,['cay','Teegläser','Çay bardakları','Im klaren Teeglas siehst du schon beim Einschenken, wie kräftig der Çay ist. Kombiniere die Gläser mit kleinen Untertassen, damit neben dem Glas noch Platz für den Löffel bleibt.','Çayın demi ince belli bardakta belli olur. Kaşığa da yer kalması için bardakları küçük çay tabaklarıyla eşleştir.'],
 ['tisch','Geschirr','Yemek takımları','Fürs Sonntagsfrühstück brauchst du nur wenige große Teller. Stell lieber mehrere kleine Schalen auf den Tisch, damit alle an Oliven, Honig und Käse herankommen.','Pazar kahvaltısı için birkaç büyük tabak yeter. Zeytin, bal ve peyniri herkesin uzanabileceği küçük kaselere koy.']
,['dosen','Vorratsdosen','Saklama kapları','Miss die Tiefe deines Regals, bevor du Dosen auswählst. Für Nüsse, Linsen und Reis sind durchsichtige Behälter praktisch.','Kap seçmeden önce rafının derinliğini ölç. Kuruyemiş, mercimek ve pirinç için şeffaf kaplar işini kolaylaştırır.'],
 ['tuch','Handtücher','Havlular','Leg ein kleines Handtuch auf ein großes Badetuch. Mit zwei Farben kannst du die Sets deiner Familie auseinanderhalten.','Küçük el havlusunu banyo havlusunun üzerine koy. İki farklı renkle ailedekilerin takımlarını ayırt edebilirsin.'],
 ['duft','Kolonya','Kolonya','Zur Begrüßung gehört in vielen türkischen Familien ein Spritzer Kolonya. Als Mitbringsel passt dazu ein kleines Gästehandtuch.','Pek çok evde misafirler kolonya ile karşılanır. Yanına küçük bir misafir havlusu ekleyip hediye edebilirsin.'],
 ['reise','Reisekoffer','Bavullar','Nimm die Gepäckmaße deiner Fluggesellschaft mit und miss den Koffer samt Rollen und Griffen.','Havayolunun bagaj ölçülerini yanında getir. Bavulu tekerlekleri ve saplarıyla birlikte ölç.']
];
let tr = 0, current = 0;
const dialog = $('#product'), toggle = $('#toggle'), lang = $('#lang');
const localized = [...document.querySelectorAll('[data-tr]')];
localized.forEach(el => el.dataset.de = el.innerHTML);
function detail(index){
 const [photo] = categories[index];
 $('#product img').src = photo+'.webp';
 $('#detail').textContent = categories[index][1+tr];
 $('#product p').textContent = categories[index][3+tr];
 setItem(index);
 related(index);
 if(!dialog.open)dialog.showModal();else {dialog.scrollTop=0;$('.close').focus()}
}
const cards = categories.map(([photo], index) => {
 const button = document.createElement('button');
 button.innerHTML = '<img loading="lazy" src="'+photo+'.webp" width="624" height="624" alt=""><span></span><svg aria-hidden="true"><use href="#arrow"/></svg>';
 button.setAttribute('aria-haspopup','dialog');
 button.onclick = () => detail(index);
 $('.grid').append(button);
 return button;
});
$('.close').onclick = $('#product a').onclick = () => dialog.close();
function backdrop(event){
 const modal=event.currentTarget;
 const box=modal.getBoundingClientRect();
 const {clientX:x,clientY:y}=event;
 if(event.target===modal && (x<box.left||x>box.right||y<box.top||y>box.bottom)) modal.close();
}
dialog.onclick=backdrop;
$('#saved a').onclick = () => $('#saved').close();
const stories = [
 ['Alles für<br>dein <em>Zuhause.</em>','Evin için<br><em>her şey.</em>','Vom ersten Teeglas für die eigene Wohnung bis zum Geschenk für die ganze Familie. Komm rein und schau dich in Ruhe um.','Billstedt’teki mağazamıza uğra, gönlünce gez. Çay bardağından bavula kadar aradığın her şey bir arada.'],
 ['Alle an<br>den <em>Tisch.</em>','Haydi<br><em>sofraya!</em>','Vom ersten Çay bis zum letzten Krümel Simit. Entdecke Geschirr, Textilien und Deko bei Ikbalhome in Hamburg.','İlk yudum çaydan son simit kırıntısına. Sofra, ev tekstili ve dekorasyon için Hamburg’da İkbalhome’a uğra.'],
 ['Nur noch<br><em>fünf Minuten.</em>','Bir beş<br><em>dakika daha.</em>','Die Sonne scheint schon durchs Fenster. Mit weichen Stoffen und frischen Farben darf der Sonntag ruhig später anfangen.','Güneş perde aralığından sızıyor. Yumuşak dokular ve taze renklerle pazar sabahı biraz daha uzasın.'],
 ['Platz für<br><em>Blumen.</em>', 'Biraz da<br><em>çiçek.</em>', 'Ein paar Zweige, eine Vase und plötzlich bleibst du im Vorbeigehen stehen. Finde ein Stück für deine Lieblingsecke.','Birkaç dal, bir vazo ve birden gözün hep o köşeye takılıyor. Evinin en sevdiğin köşesine yakışacak parçayı bul.']
];
const points = [...document.querySelectorAll('.point')];
const photos = [...document.querySelectorAll('.photos img')];
const arrows = [...document.querySelectorAll('.switch button')];
function slide(step) {
 current = (current + step + photos.length) % photos.length;
 photos.forEach((photo,i) => photo.classList.toggle('active',i===current));
 $('.progress span').textContent = '0'+(current+1);
 $('.progress i').style.transform = 'translateX('+current*100+'%)';
 $('#start').dataset.slide=current;
 $('h1').innerHTML=stories[current][tr];
 $('.intro p').textContent=stories[current][2+tr];
 if(step && !matchMedia('(prefers-reduced-motion: reduce)').matches) $('.intro').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420});
 points.forEach((point,i)=>{
  const index=[[1,2],[4,5],[1],[2]][current][i];
  point.hidden=index===undefined;if(point.hidden)return;
  point.setAttribute('aria-label',categories[index][1+tr]);
  point.onclick=()=>detail(index);
 });
 $('.switch span').textContent = current?categories[current-1][1+tr]:(tr?'Ev':'Wohnen');
}
arrows.forEach((button,i) => button.onclick = () => slide(i?1:-1));
let start;
$('#start').ontouchstart = e => {start=e.touches[0]};
$('#start').ontouchend = e => {
 if(!start)return;
 const end=e.changedTouches[0], dx=start.clientX-end.clientX;
 if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(start.clientY-end.clientY)*2) slide(Math.sign(dx));
};
function menu(open){
 toggle.setAttribute('aria-expanded',String(open));
 $('header').classList.toggle('open',open);
}
toggle.onclick = () => { menu(!$('.open')); if($('.open')) $('nav a').focus() };
document.addEventListener('click',e=>{if(!toggle.contains(e.target)) menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('.open')){menu(false);toggle.focus()}});
$('header').onfocusout = e=>{if(e.relatedTarget && !$('header').contains(e.relatedTarget)) menu(false)};
const title = document.title;
function translate(){
 const code = tr?'tr':'de';
 document.documentElement.lang = code;
 document.title = tr?'Ikbalhome Hamburg-Billstedt – Mutfak, ev tekstili ve dekorasyon':title;
 localized.forEach(el=>el.innerHTML=el.dataset[code]);

 $('#lang span').textContent = code.toUpperCase();
 lang.ariaLabel = tr?'TR – Deutsch':'DE – Türkçe';
 
 $('.close').ariaLabel = tr?'Kapat':'Schließen';
 arrows[0].ariaLabel = tr?'Önceki görsel':'Vorheriges Bild';
 arrows[1].ariaLabel = tr?'Sonraki görsel':'Nächstes Bild';
 cards.forEach((card,i)=>card.querySelector('span').textContent=categories[i][1+tr]);
 renderList();
 slide(0);
 document.dispatchEvent(new Event('language'));
}
lang.onclick = () => { tr=1-tr; translate() };
const savedIndices = new Set();
const savedDialog = $('#saved');
const closeSaved = $('#saved .close');
const saveItem = $('#save');
let currentItem = 0;

function setItem(index) {
  currentItem = index;
  const active = savedIndices.has(index);
  saveItem.textContent = tr
    ? (active ? 'Listeden çıkar' : 'Listeme ekle')
    : (active ? 'Von Merkliste entfernen' : 'Auf die Merkliste');
}

function renderList() {
  syncList();
  setItem(currentItem);
  cards.forEach((card,i)=>card.classList.toggle('marked',savedIndices.has(i)));
  const count = savedIndices.size;
  $('#print').hidden=!count;
  $('#favorites b').textContent = count;
  $('#saved .sr').textContent = tr ? 'Listemdeki ürün sayısı '+count : count+' auf der Merkliste';
  $('#product .sr').textContent = $('#saved .sr').textContent;
  $('#favorites').ariaLabel = savedIndices.size + (tr ? ' • Listem' : ' • Merkliste');
  closeSaved.ariaLabel = tr ? 'Kapat' : 'Schließen';
  const items = $('#items');
  items.replaceChildren();
  if (!savedIndices.size) {
    const empty = document.createElement('p');
    empty.textContent = tr
      ? 'Listen henüz boş. Ürünlere göz at ve mağazada görmek istediklerini ekle.'
      : 'Deine Merkliste ist leer. Öffne eine Kategorie und merke sie dir für deinen Besuch.';
    items.append(empty);
  }
  [...savedIndices].forEach((index, position) => {
    const row = document.createElement('div');
    const title = document.createElement('button');
    const remove = document.createElement('button');
    title.textContent = categories[index][1 + tr];
    title.onclick = () => {
      savedDialog.close();
      detail(index);
    };
    remove.textContent = tr ? 'Çıkar' : 'Entfernen';
    remove.ariaLabel = remove.textContent + ' · ' + title.textContent;
    remove.onclick = () => {
      savedIndices.delete(index);
      renderList();
      const buttons = items.querySelectorAll('button:last-child');
      (buttons[position] ?? buttons[position - 1] ?? closeSaved).focus();
    };
    const thumb=document.createElement('img');
    thumb.src=categories[index][0]+'.webp';thumb.alt='';thumb.width=50;thumb.height=50;
    row.append(thumb,title, remove);
    items.append(row);
  });
}

saveItem.onclick = () => {
  if (!savedIndices.delete(currentItem)) savedIndices.add(currentItem);
  renderList();
};
$('#favorites').onclick = () => savedDialog.showModal();
closeSaved.onclick = () => savedDialog.close();
savedDialog.onclick=backdrop;
const groups = [
 ['Alle','Tümü',categories.map((_,i)=>i)],
 ['Tisch & Küche','Mutfak',[0,4,5,6]],
 ['Wohnen','Ev',[1,2]],
 ['Bad','Banyo',[3,7,8]],
 ['Reise','Seyahat',[9]]
];
const synonyms=['kochen mutfak küchenhelfer','bett decke kissen yastık yorgan','vase blumen çiçek vazo','handtuch havlu pflege','çay glas tee cay','teller schale tabak kase','aufbewahren küche kap','bad banyo havlu','zitrone duft parfüm limon kolonya','bavul urlaub koffer seyahat'];
let groupIndex=0,expanded=false;
const field=$('#find');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').replaceAll('ß','ss');
const filters=groups.map((g,i)=>{
 const b=document.createElement('button');
 b.onclick=()=>{groupIndex=i;expanded=false;filterCatalog()};
 $('#filters').append(b);
 return b;
});
function filterCatalog(){
 const query=normalize(field.value.trim());
 const matches=groups[groupIndex][2].filter(i=>normalize(categories[i].slice(1,3).join(' ')+' '+synonyms[i]).includes(query));
 const limited=!query&&!groupIndex;
 filters.forEach((b,i)=>{b.textContent=groups[i][tr];b.setAttribute('aria-pressed',String(groupIndex===i))});
 cards.forEach((b,i)=>{b.hidden=!matches.includes(i)||(limited&&!expanded&&i>=4)});
 $('#nothing').hidden=!!matches.length;
 $('#results').textContent=matches.length+(tr?' sonuç':' Treffer');
 $('#more').hidden=!limited;
 $('#more').textContent=expanded?(tr?'Daha az göster −':'Weniger anzeigen −'):(tr?'10 kategoriyi göster +':'Alle 10 Bereiche anzeigen +');
 $('#more').setAttribute('aria-expanded',String(expanded));
 field.placeholder=tr?'Ürün ara':'Sortiment durchsuchen';
 field.setAttribute('aria-label',field.placeholder);
}
field.oninput=filterCatalog;
$('#reset').onclick=()=>{field.value='';groupIndex=0;filterCatalog();field.focus()};
$('#more').onclick=()=>{
 expanded=!expanded;filterCatalog();
 if(expanded)cards[4].focus();else filters[0].focus();
};
document.addEventListener('language',filterCatalog);

;
const address='Ikbalhome, Billstedter Hauptstraße 7, 22111 Hamburg';
const storageKey='ikbalhome:wahl:1';
let historyList=null;
try{
 const previous=JSON.parse(localStorage.getItem(storageKey)||'[]');
 if(Array.isArray(previous))previous.filter(i=>Number.isInteger(i)&&categories[i]).forEach(i=>savedIndices.add(i));
}catch{}
function syncList(){
 let persisted=false;
 try{
  if(savedIndices.size)localStorage.setItem(storageKey,JSON.stringify([...savedIndices]));
  else localStorage.removeItem(storageKey);
  persisted=true;
 }catch{}
 $('#persist').textContent=persisted?(tr?'Listen bu tarayıcıda saklanır. Ürünler rezerve edilmez.':'Deine Liste bleibt in diesem Browser gespeichert. Sie reserviert keine Ware.'):(tr?'Sayfayı kapatmadan önce listeni kaydet.':'Speichere die Liste vor dem Schließen als Datei.');
 $('#clear').hidden=$('#download').hidden=!savedIndices.size;
 $('#undo').hidden=!historyList;
 document.dispatchEvent(new Event('savedchange'));
}
$('#download').onclick=()=>{
 const link=document.createElement('a');
 const content=[tr?'İkbalhome · Listem':'Ikbalhome · Merkliste','',...[...savedIndices].map(i=>'□ '+categories[i][1+tr]),'',address].join('\n');
 link.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
 link.download=tr?'Ikbalhome-Listem.txt':'Ikbalhome-Merkliste.txt';
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
};
$('#clear').onclick=()=>{
 historyList=[...savedIndices];savedIndices.clear();renderList();$('#undo').focus();
};
$('#undo').onclick=()=>{
 historyList.forEach(i=>savedIndices.add(i));historyList=null;renderList();$('#download').focus();
};
$('#seeList').onclick=()=>{dialog.close();savedDialog.showModal()};
function related(index){
 const ideas=[[5,6],[2,7],[1,8],[7,8],[5,0],[4,6],[0,9],[3,8],[7,2],[6,7]];
 $('#matches div').replaceChildren(...ideas[index].map(i=>{
  const b=document.createElement('button');b.textContent=categories[i][1+tr]+' ↗';
  b.onclick=()=>detail(i);
  return b;
 }));
}
$('#copy').onclick=async()=>{
 const status=$('#copied');
 try{
  await navigator.clipboard.writeText(address);
  status.textContent=tr?'Kopyalandı':'Kopiert';
 }catch{
  const range=document.createRange();range.selectNodeContents($('address'));
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  status.textContent=tr?'Adresi seçtik. Şimdi kopyala.':'Adresse markiert. Jetzt kopieren.';
 }
};
document.addEventListener('language',()=>$('#copied').textContent='');
$('#start').addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();slide(e.key==='ArrowRight'?1:-1);
  if(e.target.hidden)points[0].focus();
 }
});
const progress=$('#reading');
function updateProgress(){
 const fraction=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
 progress.style.transform='scaleX('+Math.min(1,Math.max(0,fraction))+')';
}
window.addEventListener('scroll',updateProgress,{passive:true});
new ResizeObserver(updateProgress).observe(document.body);

;
;(() => {
  const section = document.querySelector('#fruehstueck');
  const get = selector => section.querySelector(selector);
  const strings = [
    ['Frühstücksplaner','Kahvaltı planı'],
    ['Wie viele essen mit?','Sofrada kaç kişiyiz?'],
    ['Mit Çay','Çay olsun'],
    ['Mit Frühstücksei','Yumurta olsun'],
    ['Liste speichern','Listeyi indir'],
    ['Zurücksetzen','Sıfırla'],
    ['Als Richtwert rechnen wir mit drei Schalen für je vier Personen, etwa für Oliven, Käse und Marmelade.','Her dört kişi için zeytin, peynir ve reçele birer kâse ayırdık.']
  ];
  const minus = get('.plan-minus'), plus = get('.plan-plus');
  const tea = get('#plan-tea'), egg = get('#plan-egg');
  const seats = get('#plan-seats'), bowls = get('#plan-bowls');
  let count = 4;
  function draw(groups) {
    const n = Math.ceil(count / 2);
    const scale = Math.min(1, 4 / n);
    seats.innerHTML = Array.from({length:count}, (_,i) => {
      const row = i % 2, total = row ? Math.floor(count / 2) : n;
      const x = (Math.floor(i / 2) - (total - 1) / 2) * Math.min(92, 350 / total);
      const y = (row ? 1 : -1) * (82 - x*x / 650);
      return '<use href="#plan-setting" transform="translate('+x+' '+y+') rotate('+(row?0:180)+') scale('+scale+')"/>';
    }).join('');
    bowls.innerHTML = Array.from({length:groups*3}, (_,i) =>
      '<circle cx="'+((i-(groups*3-1)/2)*29)+'" r="12" fill="var(--paper)"/><circle cx="'+((i-(groups*3-1)/2)*29)+'" r="8" fill="'+['var(--blue)','var(--sun)','var(--accent)'][i%3]+'"/>'
    ).join('');
    section.classList.toggle('no-tea',!tea.checked);
    section.classList.toggle('no-egg',!egg.checked);
  }
  function update() {
    section.querySelectorAll('[data-plan]').forEach(el => {el.textContent = strings[el.dataset.plan][tr]});
    minus.ariaLabel = tr?'Bir kişi azalt':'Eine Person weniger';
    plus.ariaLabel = tr?'Bir kişi ekle':'Eine Person mehr';
    minus.disabled = count<=1;
    plus.disabled = count>=12;
    const people = count + (tr?' kişi':count===1?' Person':' Personen');
    get('#plan-count').textContent = get('.sr').textContent = people;
    const groups = Math.ceil(count / 4);
    const rows = [
      [count,'Teller','Tabak'], [3*groups,'Schalen','Kâse'],
      [count,count===1?'Serviette':'Servietten','Peçete'], [count,count===1?'Besteckset':'Bestecksets','Çatal bıçak takımı']
    ];
    if(tea.checked) rows.push([count,count===1?'Teeglas':'Teegläser','Çay bardağı'],[count,count===1?'Untertasse':'Untertassen','Çay tabağı']);
    if(egg.checked) rows.push([count,'Eierbecher','Yumurtalık']);
    get('ul').innerHTML = rows.map(row=>'<li><strong>'+row[0]+'</strong> '+row[1+tr]+'</li>').join('');
    draw(groups);
  }
  minus.onclick = () => {count--;update();if(minus.disabled)plus.focus()};
  plus.onclick = () => {count++;update();if(plus.disabled)minus.focus()};
  tea.onchange = egg.onchange = update;
  get('.plan-reset').onclick = () => {count=4;tea.checked=true;egg.checked=false;update()};
  get('.pill').onclick = () => {
    const lines = ['Ikbalhome · '+strings[0][tr],get('#plan-count').textContent,'',...Array.from(get('ul').children, el=>'[ ] '+el.textContent),'','Billstedter Hauptstraße 7, 22111 Hamburg'];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
    a.download = tr?'Ikbalhome-Kahvalti.txt':'Ikbalhome-Fruehstueck.txt';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  document.addEventListener('language',update);
  update();
})();

;
;(() => {
  const section = document.querySelector('#wohnideen');
  const buttons = [...section.querySelectorAll('button')];
  const images = [...section.querySelectorAll('img')];
  const germanAlt = images.map(img => img.alt);
  const turkishAlt = ['Kobalt mavisi ve sarı detaylarla salon', 'Adaçayı yeşili ve krem tonlarında yatak odası', 'Mum ışığında bordo ve pembe sofra'];
  const palettes = [
    [
      ['Sonne im Zimmer', ['Kobalt','Sonnengelb','Sand'], 'Stell eine blaue Vase neben das Sofa. Ein einziges gelbes Kissen greift den warmen Ton des Holzes auf.'],
      ['Eve güneş doğsun', ['Kobalt','Sarı','Kum'], 'Kanepenin yanına mavi bir vazo koy. Tek bir sarı kırlentle ahşabın sıcak tonlarını öne çıkar.']
    ],
    [
      ['Leise Töne', ['Salbei','Creme','Eiche'], 'Kombiniere cremefarbene Bettwäsche mit Salbeigrün. Für einen schmalen Farbstreifen reicht eine gefaltete Decke am Fußende.'],
      ['Sakin tonlar', ['Adaçayı','Krem','Meşe'], 'Krem nevresimin üzerine adaçayı yeşili bir örtü ser. İnce bir renk şeridi için örtüyü katlayıp yatağın ucuna bırak.']
    ],
    [
      ['Bei Kerzenlicht', ['Bordeaux','Rosé','Honig'], 'Leg eine rosafarbene Serviette auf jeden Teller. Ein Tischläufer in Bordeaux bringt die hellen Rosatöne im Kerzenschein zur Geltung.'],
      ['Gün batınca', ['Bordo','Pembe','Bal'], 'Her tabağın üzerine pembe bir peçete koy. Masanın ortasına serdiğin bordo örtü, mum ışığında pembe tonları öne çıkarır.']
    ]
  ];
  let selected = 0;
  function showLook(index) {
    selected = index;
    section.dataset.look = index;
    const [heading, colors, tip] = palettes[index][tr];
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      images[i].setAttribute('aria-hidden', String(index !== i));
      images[i].alt = (tr ? turkishAlt : germanAlt)[i];
    });
    section.querySelector('.look-number').textContent = (tr ? 'Renk paleti' : 'Farbpalette') + ' 0' + (index + 1);
    section.querySelector('h3').textContent = heading;
    section.querySelectorAll('li').forEach((item, i) => item.textContent = colors[i]);
    section.querySelector('p').textContent = tip;
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => showLook(i)));
  document.addEventListener('language', () => showLook(selected));
  showLook(selected);
})();

;
;(() => {
  const section = document.getElementById('geschenke');
  const [occasion, style] = section.querySelectorAll('select');
  const images = section.querySelectorAll('img');
  const links = section.querySelectorAll('.gift-links button');
  const save = section.querySelector('#gift-save');
  const ideas = [
    [[6, 7], 'Die erste Küchenpause', 'İlk mutfak molası', 'Fülle eine Dose mit selbst gebackenen Keksen und wickle sie in ein frisches Handtuch. So gibt es zwischen den Umzugskartons gleich etwas zu knabbern.', 'Bir saklama kabına ev yapımı kurabiyeler koyup temiz bir havluya sar. Koliler açılırken çayın yanına atıştırmalık hazır.'],
    [[2, 5], 'Ein Platz für Blumen', 'Çiçeklere yer aç', 'Wähle eine Vase und einen kleinen Teller in derselben Farbe. In die Vase kommen Blumen, auf den Teller gleich der neue Wohnungsschlüssel.', 'Aynı renkte bir vazo ve küçük bir tabak seç. Vazoya çiçekler, tabağa da yeni evin anahtarı yakışır.'],
    [[7, 8], 'Fürs erste Gästebad', 'Misafirlere hoş geldin', 'Rolle zwei helle Handtücher zusammen. Mit einer Flasche Kolonya und einem Baumwollband wird daraus ein Gruß fürs neue Bad.', 'İki açık renkli havluyu rulo yap. Yanına bir şişe kolonya ekleyip pamuklu bir kurdeleyle bağla.'],
    [[5, 6], 'Der Teller bleibt hier', 'Tabak sizde kalsın', 'Bring dein Lieblingsgebäck auf einem schönen Teller mit. Den Rest können die Gastgeber in der passenden Dose aufbewahren.', 'Sevdiğin böreği şık bir tabakta götür. Yanına da kalan börekleri koyabilecekleri bir saklama kabı ekle.'],
    [[4, 5], 'Çay für zwei', 'İki kişilik çay', 'Kombiniere zwei Teegläser mit bunt gemusterten Tellern. Schreib auf die Karte, wann du selbst zum Tee einlädst.', 'İki çay bardağını renkli desenli tabaklarla eşleştir. Karta bir sonraki çay davetinin tarihini yaz.'],
    [[8, 2], 'Ein duftender Gruß', 'Mis kokulu bir selam', 'Stell eine kleine Flasche Kolonya neben eine schmale Vase. Ein einzelner Zweig reicht als Schmuck.', 'İnce bir vazonun yanına küçük bir şişe kolonya koy. Vazoya tek bir dal yeter.'],
    [[9, 7], 'Auf die erste Reise', 'İlk yolculuğa', 'Plant das Paar eine Hochzeitsreise? Leg zwei Strandtücher in den Koffer und verstecke deine Glückwünsche in der Innentasche.', 'Çift balayına mı çıkıyor? Bavula iki plaj havlusu koy ve tebrik kartını iç cebe sakla.'],
    [[1, 2], 'Die Farben der Feier', 'Düğünün renkleri', 'Greif eine Farbe aus der Hochzeitseinladung auf. Such dazu eine Vase und einen Stoff im gleichen Ton aus.', 'Davetiyeden bir renk seç. Aynı tonlarda bir vazoyla bir ev tekstili ürününü bir araya getir.'],
    [[5, 4], 'Der Morgen danach', 'İlk sabah', 'Zwei helle Teller und zwei klare Teegläser für das erste Frühstück als Ehepaar. Leg ein handgeschriebenes Familienrezept dazu.', 'Evliliğin ilk kahvaltısı için iki açık renkli tabak ve iki cam çay bardağı seç. Ailenden bir tarifi el yazınla ekle.']
  ];
  const selection = () => ideas[occasion.selectedIndex * style.length + style.selectedIndex];
  function updateSave() {
    const saved = selection()[0].every(index => savedIndices.has(index));
    save.textContent = saved ? (tr ? 'Listemi aç' : 'Merkliste öffnen') : (tr ? 'İkisini listeye ekle' : 'Beides merken');
  }
  function displayIdea() {
    const idea = selection();
    section.querySelector('h3').textContent = idea[1 + tr];
    section.querySelector('p').textContent = idea[3 + tr];
    idea[0].forEach((index, pos) => {
      const item = categories[index];
      images[pos].src = item[0] + '.webp';
      links[pos].textContent = item[1 + tr];
      links[pos].onclick = () => detail(index);
    });
    updateSave();
  }
  save.onclick = () => {
    const indices = selection()[0];
    if (indices.every(index => savedIndices.has(index))) {
      document.getElementById('saved').showModal();
      return;
    }
    indices.forEach(index => savedIndices.add(index));
    renderList();
    updateSave();
  };
  occasion.onchange = style.onchange = displayIdea;
  document.addEventListener('language', displayIdea);
  document.addEventListener('savedchange', updateSave);
  displayIdea();
})();

;
translate();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.remove('waiting');observer.unobserve(entry.target)}
 }));
 [...cards,$('#ideen'),$('#laden')].forEach(el=>{el.classList.add('waiting');observer.observe(el)});
}

;(()=>{
const tips=[
[5,'Ein Teller als Rahmen','Setz eine kleine gemusterte Schale auf einen großen hellen Teller.','Tabakta desen','Küçük desenli bir kaseyi büyük beyaz bir tabağın üzerine koy.'],
[1,'Farben mitbringen','Nimm einen Kissenbezug mit, wenn du eine passende Decke suchst.','Rengi yanında getir','Örtü seçerken kırlent kılıfını yanında getir.'],
[2,'Ein Zweig genügt','Lass einen langen Zweig seitlich über den Vasenrand fallen.','Bir dal yeter','Uzun bir dalı vazonun kenarından yana doğru uzat.'],
[6,'Ordnung im Regal','Stell hohe Dosen nach hinten und kleine nach vorn.','Raf düzeni','Uzun kapları arkaya, küçükleri öne koy.'],
[7,'Platz für Gäste','Rolle kleine Handtücher auf und leg sie in eine flache Schale.','Misafirler için','Küçük havluları rulo yapıp geniş bir kaseye yerleştir.'],
[4,'Ein Platz mehr','Stell ein zusätzliches Teeglas bereit, falls noch jemand klingelt.','Bir kişilik daha','Kapı çalarsa diye fazladan bir çay bardağı hazırla.'],
[8,'Kleine Aufmerksamkeit','Wickle Kolonya als Gastgeschenk in ein Gästehandtuch.','Küçük hediye','Kolonyayı misafir havlusuna sararak hediye et.'],
[9,'Schnell erkannt','Binde ein farbiges Band an den Koffergriff.','Kolayca tanı','Bavul sapına renkli bir kurdele bağla.'],
[0,'Alles in die Mitte','Verteile Oliven auf zwei Schälchen, eines an jedem Tischende.','Sofrayı paylaş','Zeytinleri iki kaseye bölüp masanın iki ucuna koy.'],
[3,'Ruhe am Waschbecken','Fasse Seife und Pflegeprodukte auf einem Tablett zusammen.','Lavaboda düzen','Sabun ve bakım ürünlerini bir tepside topla.'],
[1,'Streifen kombinieren','Greif eine Farbe deiner gestreiften Decke mit einem einfarbigen Kissen auf.','Çizgileri tamamla','Çizgili örtünden bir renk seçip aynı renkte düz bir yastık ekle.'],
[2,'Licht im Blick','Betrachte deine Lieblingsfarbe morgens und abends am Fenster.','Işığa bak','Sevdiğin renge sabah ve akşam pencere önünde bak.']];
let page=0;
function drawTips(){
 $('.hints').replaceChildren(...tips.slice(page,page+3).map(t=>{
 const b=document.createElement('button');
 b.innerHTML='<strong>'+t[1+2*tr]+'</strong><span>'+t[2+2*tr]+'</span><u>'+categories[t[0]][1+tr]+' ↗</u>';
 b.onclick=()=>detail(t[0]);return b;
 }));
}
$('.hints').setAttribute('aria-live','polite');
$('#nextTip').onclick=()=>{page=(page+3)%tips.length;drawTips()};
document.addEventListener('language',drawTips);drawTips();
$('#print').onclick=()=>window.print();
document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&e.target.tagName!=='INPUT'){e.preventDefault();field.focus()}});
})();
;(()=>{
const lists=[
['Erste Wohnung|Essteller|Schalen|Trinkgläser|Besteck|Kochtopf|Pfanne|Schneidebrett|Vorratsdosen|Geschirrtücher|Handtücher','İlk ev|Yemek tabağı|Kase|Su bardağı|Çatal bıçak|Tencere|Tava|Kesme tahtası|Saklama kabı|Mutfak bezi|Havlu'],
['Gästeabend|Servierplatte|Wasserkaraffe|Teegläser|Untertassen|Teelöffel|Stoffservietten|Tischdecke|Brotkorb|Dessertteller|Blumenvase','Misafir sofrası|Servis tabağı|Sürahi|Çay bardağı|Çay tabağı|Çay kaşığı|Kumaş peçete|Masa örtüsü|Ekmek sepeti|Tatlı tabağı|Vazo'],
['Übernachtung|Bettlaken|Deckenbezug|Kissenbezug|Zusatzdecke|Badetuch|Gästehandtuch|Seife|Wasserglas|Hausschuhe|Wäschekorb','Yatılı misafir|Çarşaf|Nevresim|Yastık kılıfı|Ek battaniye|Banyo havlusu|El havlusu|Sabun|Su bardağı|Terlik|Çamaşır sepeti'],
['Urlaub|Koffer|Namensanhänger|Kulturbeutel|Strandtuch|Reisekissen|Trinkflasche|Snackdose|Wäschebeutel|Ladekabel|Reisedokumente','Tatil|Bavul|İsim etiketi|Bakım çantası|Plaj havlusu|Seyahat yastığı|Matara|Atıştırmalık kabı|Kirli torbası|Şarj kablosu|Seyahat belgeleri']];
let active=0,open=false;
const done=lists.map(()=>new Set());
const tabs=lists.map((_,i)=>{const b=document.createElement('button');b.onclick=()=>{active=i;open=false;draw()};$('#occasions').append(b);return b});
function progress(){
 const n=done[active].size;
 $('#total').textContent=n+(tr?' / 10 tamamlandı':' von 10 erledigt');
 $('.meter i').style.transform='scaleX('+n/10+')';
}
function draw(){
 tabs.forEach((b,i)=>{b.textContent=lists[i][tr].split('|')[0];b.setAttribute('aria-pressed',String(i===active))});
 $('#remaining').textContent=open?(tr?'Hepsini göster':'Alle zeigen'):(tr?'Eksikleri göster':'Nur offene zeigen');
 $('#tasks').replaceChildren();
 lists[active][tr].split('|').slice(1).forEach((name,i)=>{
 const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=done[active].has(i);
 if(open&&c.checked)return;
 c.onchange=()=>{if(c.checked)done[active].add(i);else done[active].delete(i);progress();if(open){l.remove();($('#tasks input')||$('#remaining')).focus()}};
 l.append(c,name);$('#tasks').append(l)
 });progress()
}
$('#remaining').onclick=()=>{open=!open;draw()};
$('#clearTasks').onclick=()=>{done[active].clear();open=false;draw()};
document.addEventListener('language',draw);draw()
})();
