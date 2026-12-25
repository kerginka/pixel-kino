const $=s=>document.getElementById(s),query=new URLSearchParams(location.search),catalog=location.pathname.endsWith('education.html'),root=$('root'),subjects=[...new Set(lessons.map(l=>l[2]))].sort((a,b)=>a.localeCompare(b,'ru')),byId=id=>lessons.find(x=>x[0]===id)
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},saved=l=>get('edu:'+l[0])==='1',toggle=l=>put('edu:'+l[0],saved(l)?0:1),esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),norm=t=>t.toLowerCase().replaceAll('ё','е').trim()
const subjectInfo={
'Английский язык':['Aa','Starlight','FFBC66'],'Французский язык':['Çç','Français','85C7FF'],'Немецкий язык':['Ää','Deutsch','FFD16F'],'Русский язык':['Яя','Азбука','FFA08D'],'Алгебра':['x²','алгебра','8BE6BB'],'Математика':['±','числа','95E0FF'],'Геометрия':['π','геометрия','C7ADFF'],'Литература':['« »','книги','FCAC90'],'История':['XV','время','FFD670'],'Биология':['✳','природа','9EE98D'],'Химия':['H₂','химия','95E6E7'],'Информатика':['01','код','FF924A'],'География':['N°','земля','76DDC9'],'Физика':['λ','физика','B7A2FF'],'Музыка':['♫','музыка','FFA1C8'],'ИЗО':['✎','рисунок','FFC061'],'Литературное чтение':['Ая','чтение','FFA798'],'Окружающий мир':['☀','мир','A5EBC2'],'Вероятность и статистика':['%','данные','A7BEFF'],'Физическая культура':['↗','спорт','C9EC70'],'Труд (технология)':['⚙','труд','FFBE83'],'Обществознание':['§','общество','ECA6FF'],'ОБЗР':['+','основы','FF9A88'],'ОРКСЭ':['&','этика','9ADAE8']}
const profile=s=>s==='Английский язык'?'Углублённый курс для Starlight':/^(Немецкий|Французский)/.test(s)?'Второй иностранный язык':''
const sub=l=>l[2]+' · '+l[1]+' класс',url=l=>l[0]==='bits'?'pixelart.html':'education.html?lesson='+l[0]
function cover(l){
let [sym,,c]=subjectInfo[l[2]],v=parseInt(l[0].slice(-2),16)||9
return '<svg viewBox="0 0 360 198" aria-hidden="true"><rect width="360" height="198" fill="#'+c+'"/><g fill="#12131c" opacity=".105">'+Array.from({length:10},(_,i)=>'<circle fill="none" stroke="#111" stroke-width="2" cx="'+(v%3===0?320:30)+'" cy="'+(v%2?190:5)+'" r="'+(34+i*13)+'"/>').join('')+'</g><g fill="#171720"><text x="23" y="39" font-size="20" font-weight="bold">'+l[1]+' класс</text><text x="180" y="149" text-anchor="middle" font-size="132" font-weight="900" letter-spacing="-7" transform="rotate(-8 180 110)">'+esc(sym)+'</text><path d="M302 148h12v-12h12v12h12v12h-12v12h-12v-12h-12z"/></g></svg>'
}
function card(l){let f=saved(l);return '<div class="card"><a href="'+url(l)+'"><div class="cover">'+cover(l)+'</div><p>'+l[2]+' · '+(l[0]==='bits'?'8 слайдов + тест':'5 слайдов')+'</p><h3>'+esc(l[3])+'</h3></a><button class="star '+(f?'on':'')+'" aria-pressed="'+f+'" aria-label="Избранное — '+esc(l[3])+'" data-id="'+l[0]+'">'+(f?'★':'☆')+'</button></div>'}
function grades(g){return '<div class="grades">'+Array.from({length:11},(_,i)=>'<a aria-label="'+(i+1)+' класс" class="'+(g==i+1?'on':'')+'" href="education.html?g='+(i+1)+'">'+(i+1)+'</a>').join('')+'</div>'}
function books(){
return '<svg aria-hidden="true" viewBox="0 0 650 440"><defs><linearGradient id="page" x2="0" y2="1"><stop stop-color="#fff8e2"/><stop offset="1" stop-color="#b59175"/></linearGradient><linearGradient id="spine"><stop stop-color="#fdad4b"/><stop offset="1" stop-color="#f15614"/></linearGradient><filter id="shade" width="160%" height="180%" x="-30%" y="-20%"><feDropShadow dy="14" stdDeviation="10" flood-opacity=".48"/></filter></defs><g transform="translate(70 9) rotate(-11 310 230)" filter="url(#shade)">'+['#fd6f20','#7b80e9','#ff7c20'].map((c,i)=>'<g transform="translate('+(i==1?36:0)+' '+(216-i*78)+')"><path d="M110 66L323 5 497 83 279 148Z" fill="'+c+'"/><path d="M110 7L323 -54 497 24 279 89Z" fill="'+(i===2?'url(#spine)':c)+'"/><path d="M110 7V66L279 148V89Z" fill="'+c+'"/><path d="M110 7V66L279 148V89Z" opacity=".23"/><path d="M279 94L490 31V79L279 142Z" fill="url(#page)"/><path d="M131 17v59m11-54v59m112-4v59" stroke="#ffe9b2" stroke-width="4"/><path d="M285 110l203-61m-203 79l203-61" stroke="#795849" opacity=".35"/></g>').join('')+'<path d="M389 162v62l17-17 17 6v-61" fill="#ce3916"/><path transform="matrix(1.45 -.42 1.15 .53 222 80)" fill="#ffefd6" d="M0 3h28v28H0zm39 0h69v73H80V31H39zM14 42h55v55H14z"/></g><path fill="#ffca70" d="M536 40l10 34 34 10-34 10-10 34-10-34-34-10 34-10zM173 84l6 19 19 6-19 6-6 19-6-19-19-6 19-6zM575 290l6 19 19 6-19 6-6 19-6-19-19-6 19-6z"/></svg>'}
let picked=['bits',...['Past Perfect Continuous','Теорема Пифагора','Пётр I и Петербург','Фотосинтез','Прямая речь','At the market','Доли целого'].map(t=>lessons.find(l=>l[3]===t)[0])]
function home(){
let recent=byId(get('lastTopic'))
root.innerHTML='<section class="hero">'+books()+'<div class="eyebrow">Пиксель / Гимназия</div><h1>Уроки и кино<br>для класса</h1><form action="education.html"><input type="search" name="q" aria-label="Поиск презентаций" placeholder="Тема или предмет"><button class="btn orange">Найти</button></form></section><div class="line"><h2>Выбери класс</h2><a href="education.html">Все презентации ('+lessons.length+') →</a></div>'+grades()+(recent?'<div class="actions"><a class="btn" href="'+url(recent)+'">↻ Вернуться к уроку «'+esc(recent[3])+'»</a></div>':'')+'<div class="line"><h2>Подборка для урока</h2><a href="education.html?lang=1">Иностранные языки →</a></div><div class="grid">'+picked.slice(0,4).map(i=>card(byId(i))).join('')+'</div><div class="line"><h2>Пиксель Кино</h2><a href="cinema.html">В кинотеатр →</a></div><div class="grid">'+[['vs-cover','Пиксель против Иван Хаба','1 серия · Ключ от серверной'],['hero','Северная','1 серия · Тайна Иван Хаба'],['bell-cover','Северная','2 серия · Второй звонок'],['door-cover','Северная','3 серия · Бюро находок'],['hub-2','Иван Хаб','Куда делись перемены?']].map(([img,t,b],i)=>'<div class="card"><a href="cinema.html#'+(i===0?5:i===4?'ivan-hub':i)+'"><div class="cover"><img alt="" src="'+img+'.webp"><span class="badge">▶ '+(i===0?7:i===4?6:5)+' мин</span></div><h3>'+t+'</h3><p>'+b+'</p></a></div>').join('')+'</div>'
}
let g=+query.get('g')||0,fav=query.get('fav')==='1',subject=query.get('s')|| (query.has('lang')?'Языки':''),limit=Number(query.get('n'))||20
const options=()=>'<option value="">Все предметы</option><option value="Языки">Иностранные языки</option>'+subjects.filter(s=>lessons.some(l=>l[2]===s&&(!g||l[1]===g))).map(s=>'<option value="'+s+'">'+s+(s==='Английский язык'?' · Starlight':'')+'</option>').join('')
function list(){
root.className='catalog';root.innerHTML='<div class="eyebrow">Пиксель / Образование</div><h1>Презентации для уроков</h1><div id="grades">'+grades(g)+'</div><div class="filters"><label class="search">⌕ <input id="q" type="search" placeholder="Тема, слово или предмет" aria-label="Тема, слово или предмет"></label><select id="subject" aria-label="Предмет">'+options()+'</select><button id="bookmarks" class="btn"></button><a class="btn" href="education.html">Сбросить</a></div><div id="subjects" class="subjects"></div><div class="line"><h2 id="heading"></h2><small role="status" id="count"></small></div><div id="results" class="grid"></div><div id="below"></div>'
$('subject').value=subject;$('q').value=query.get('q')||''
$('subject').onchange=()=>{subject=$('subject').value;limit=20;filter()}
$('q').oninput=()=>{limit=20;filter()}
$('bookmarks').onclick=()=>{fav=!fav;limit=20;filter()}
$('grades').onclick=e=>{let a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();g=g==a.textContent?0:+a.textContent;$('grades').innerHTML=grades(g);$('subject').innerHTML=options();$('subject').value=subject;subject=$('subject').value;limit=20;filter()}
filter()
}
function filter(){
let q=norm($('q').value),p=new URLSearchParams()
if(g)p.set('g',g);if(subject)p.set('s',subject);if(q)p.set('q',q);if(fav)p.set('fav',1);if(limit>20)p.set('n',limit)
history.replaceState(null,'','education.html'+(p.size?'?'+p:''))
let arr=lessons.filter(l=>(!g||g===l[1])&&(!fav||saved(l))&&(!subject||(subject==='Языки'?profile(l[2]):subject===l[2]))&&q.split(/\s+/).every(w=>norm([sub(l),profile(l[2]),...l.slice(3)].join(' ')).includes(w)))
function rank(l){return q&&norm(l[3]).includes(q)?-10:(!subject&&!g&&!q&&picked.includes(l[0])?picked.indexOf(l[0])-9:0)}
arr.sort((a,b)=>rank(a)-rank(b)||a[1]-b[1]||a[2].localeCompare(b[2],'ru'))
$('subjects').innerHTML=subject?'<p class="muted">'+(subject==='Языки'?'Английский для Starlight со 2 класса. Немецкий и французский с 5 класса.':profile(subject))+'</p>':(g||q?subjects.map(s=>{let n=arr.filter(l=>l[2]===s).length;let a=new URLSearchParams(p);a.set('s',s);return n?'<a href="?'+a+'" class="btn">'+s+' <b>'+n+'</b></a>':''}).join(''):'')
$('bookmarks').classList.toggle('on',fav);$('bookmarks').textContent=fav?'★ Избранное':'☆ Избранное';$('bookmarks').setAttribute('aria-pressed',fav)
$('heading').textContent=(fav?'Избранное':subject||'Все темы')+(g?' · '+g+' класс':'')
$('count').textContent='Найдено презентаций — '+arr.length;$('results').innerHTML=arr.slice(0,limit).map(card).join('')
$('below').innerHTML=!arr.length?'<div id="empty">'+(fav?'Здесь пока пусто. Нажми ☆ на обложке, чтобы добавить урок в избранное на этом устройстве.':'Ничего не найдено. Измени запрос или выбери другой класс.')+' <a class="on" href="education.html">Все уроки →</a></div>':arr.length>limit?'<button class="btn more" id="more">Ещё '+Math.min(arr.length-limit,20)+' ↓</button>':''
if($('more'))$('more').onclick=()=>{limit+=20;filter()}
}
root.addEventListener('click',e=>{let star=e.target.closest('.star');if(star){toggle(byId(star.dataset.id));current?(star.classList.toggle("on",saved(byId(star.dataset.id))),star.textContent=saved(byId(star.dataset.id))?"★":"☆",star.setAttribute("aria-pressed",saved(byId(star.dataset.id)))):catalog?filter():home()}})
function pages(l){
let [id,g,s,t,...items]=l,c=subjectInfo[s][2],tags=['','Объяснение','Пример','Задание','Разбор ответа'],bg=['161821','151820','F6F4EF','161821','112624']
return [t,...items].map((body,i)=>({i,body,tag:i?tags[i]:profile(s)||'Урок с практикой',meta:sub(l),t,bg:bg[i],fg:i===2?'13161D':'FFFCF6',accent:i===2?'603CB5':i===4?'84F2C2':c}))
}
let ctx=document.createElement('canvas').getContext('2d')
function draw(o){
let {i,body,tag,meta,t,bg,fg,accent}=o,size=i?54:86,lines
do{
ctx.font=(i?'500 ':'bold ')+size+'px Arial';lines=['']
for(let w of body.split(' ')){let k=lines.length-1,a=(lines[k]+' '+w).trim();if(ctx.measureText(a).width>1110)lines.push(w);else lines[k]=a}
if(lines.length*size*1.23<390)break;size-=2
}while(size>28)
let text=(x,y,f,v,col=fg,b=700)=>'<text x="'+x+'" y="'+y+'" font-size="'+f+'" font-weight="'+b+'" fill="#'+col+'">'+esc(v)+'</text>'
return '<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(body)+'" font-family="Arial,sans-serif"><rect width="1280" height="720" fill="#'+bg+'"/>'+text(70,76,24,meta,accent)+text(1120,76,23,'0'+(i+1)+' / 05')+text(70,186,32,tag,accent)+lines.map((l,k)=>text(68,238+size+k*size*1.23,size,l,fg,i?500:700)).join('')+text(70,660,22,i?t:'ПИКСЕЛЬ',accent)+'<rect x="70" y="694" width="'+(i+1)*228+'" height="5" fill="#'+accent+'"/></svg>'
}
async function download(l,slides){
let b=$('ppt');b.disabled=true;b.textContent='Подготовка…'
try{
if(!window.PowerPoint)await new Promise((ok,bad)=>{let s=document.createElement('script');s.src='pack.js';s.onload=ok;s.onerror=bad;document.head.append(s)})
let p=new window.PowerPoint();p.layout='LAYOUT_WIDE';p.author='Пиксель';p.title=l[3]
for(let o of slides){let slide=p.addSlide();slide.background={color:o.bg}
function txt(t,y,h,size,color,bold=true,objectName='Text'){slide.addText(t,{x:.74,y,w:11.85,h,fontSize:size,color,fontFace:'Arial',margin:0,valign:'middle',bold,fit:'shrink',objectName})}
txt(o.meta+'                                          '+(o.i+1)+' / 5',.45,.42,17,o.accent)
txt(o.tag,1.43,.55,23,o.accent,true,o.i?'Title':'Subtitle')
txt(o.body,2.1,3.99,o.i?(o.body.length>105?29:34):54,o.fg,!o.i,o.i?'Body':'Title')
txt(o.i?o.t:'ПИКСЕЛЬ',6.58,.45,16,o.accent)
}
await p.writeFile({fileName:l[1]+' класс — '+l[3].replace(/[<>:"/\\|?*]/g,'')+'.pptx'});b.textContent='↓ PowerPoint'
}catch(e){console.error(e);b.textContent='Повторить загрузку'}finally{b.disabled=false}
}
function lesson(l){
let n=0,slides=pages(l),rendered=slides.map(draw);put('lastTopic',l[0]);document.title=l[3]+' — Пиксель'
root.className='viewer';root.innerHTML='<div class="line"><a id="back" href="education.html?g='+l[1]+'">← К урокам</a><a href="education.html?g='+l[1]+'&s='+encodeURIComponent(l[2])+'">'+sub(l)+'</a></div><div id="screen" class="screen"><div id="stage"></div><div class="controls"><button id="prev" aria-label="Назад">←</button><span id="num"></span><button id="next" aria-label="Дальше">→</button><button id="full">На весь экран ⛶</button></div></div><h2>'+esc(l[3])+'</h2><div class="actions"><button class="btn orange" id="go">▶ Начать показ</button><button class="btn" id="ppt">↓ PowerPoint</button><button class="btn" id="print">Печать / PDF</button><button class="btn" id="add"></button></div><p class="muted">Переключай слайды стрелками или свайпом. Для PDF выбери «Сохранить как PDF» в окне печати.</p><div class="line"><h2>Ещё для '+l[1]+' класса</h2></div><div class="grid">'+lessons.filter(a=>a!==l&&a[1]===l[1]).sort((a,b)=>(b[2]===l[2])-(a[2]===l[2])).slice(0,4).map(card).join('')+'</div>'
if(document.referrer&&new URL(document.referrer).pathname.endsWith('education.html')&&!new URL(document.referrer).searchParams.has('lesson')&&new URL(document.referrer).origin===location.origin)$('back').href=document.referrer
let div=document.createElement('div');div.className='print';div.innerHTML=rendered.join('');document.body.append(div)
let box=$('screen'),show=i=>{n=Math.max(0,Math.min(4,i));$('stage').innerHTML=rendered[n];$('num').textContent=(n+1)+' / 5';$('prev').disabled=!n;$('next').disabled=n===4}
show(0);$('prev').onclick=()=>show(n-1);$('next').onclick=()=>show(n+1)
function big(v){box.classList.toggle('big',v);$('full').textContent=v?'Выйти ⛶':'На весь экран ⛶';document.body.style.overflow=v?'hidden':''}
async function expand(){if(document.fullscreenElement)return document.exitFullscreen();if(box.classList.contains('big'))return big(false);try{await box.requestFullscreen()}catch{big(true)}}
document.onfullscreenchange=()=>big(!!document.fullscreenElement);$('full').onclick=expand;$('go').onclick=()=>{show(0);expand()}
document.onkeydown=e=>{if(e.key==='Escape')big(false);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(n+(e.key==='ArrowRight'?1:-1))}}
let x;$('stage').ontouchstart=e=>x=e.touches[0].clientX;$('stage').ontouchend=e=>{let d=e.changedTouches[0].clientX-x;if(Math.abs(d)>48)show(n+(d<0?1:-1))}
$('print').onclick=()=>print();$('ppt').onclick=()=>download(l,slides)
function label(){$('add').textContent=saved(l)?'★ В избранном':'☆ В избранное'}
label();$('add').onclick=()=>{toggle(l);label()}
}
let current=byId(query.get('lesson'))
document.querySelectorAll('nav a')[+catalog].classList.add('on')
if(current&&current[0]!=='bits')lesson(current);else if(catalog)list();else home()

