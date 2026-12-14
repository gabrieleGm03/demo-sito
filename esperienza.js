(()=>{
const rooms=[
  {
    "name": "Singola",
    "k": "singola",
    "price": 60,
    "url": "https://www.ilcochino.com/rooms/rooms/43fa4e1d-38bb-4d93-978e-f1f8f387549a",
    "max": 1
  },
  {
    "name": "Matrimoniale",
    "k": "matrimoniale",
    "price": 75,
    "url": "https://www.ilcochino.com/rooms/rooms/f75abc89-387f-451e-8813-436451707936",
    "max": 2
  },
  {
    "name": "Doppia uso singola",
    "k": "doppia-uso-singola",
    "price": 70,
    "url": "https://www.ilcochino.com/rooms/rooms/0f6126b6-a66a-406c-b5f7-ba49f4297410",
    "max": 1
  },
  {
    "name": "Deluxe",
    "k": "deluxe",
    "price": 80,
    "url": "https://www.ilcochino.com/rooms/rooms/09bd17cb-83ac-4ac2-941e-bee5f71f245a",
    "max": 2
  }
], photos=[
  [
    [
      "https://static.wixstatic.com/media/beb0b1_bc1f05a7aed64feebdb2128afde9397d~mv2_d_2784_1856_s_2.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "L'ingresso"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_9661383862ab4acca6c86b40f5fcd1c7~mv2.jpg",
      "La facciata"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_961828e9bc0749d5af424560e5a9ccbb.jpg",
      "La bicicletta davanti all'ingresso"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_13e54cddd28b459087775df3d33d032c.jpg",
      "L'insegna con la chiave"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_8e5f96018f8d4af684354472cbe36843.jpg",
      "La reception"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_e858b37141a249059cffc7c85d766560.jpg",
      "Le chiavi delle camere"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_8abd833c3671442fa41ed49491f7192b.jpg",
      "I libri"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_86f0be09d735486aae0acffb5a2b47bd.jpg",
      "La sala colazioni"
    ]
  ],
  [
    [
      "https://static.wixstatic.com/media/beb0b1_49545d4309ac413e93fddd35c6616a06~mv2_d_3713_2475_s_4_2.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "Letto matrimoniale e scrivania"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_3f6c9bdda6ef41d4bc9fc5f08e6296e6~mv2_d_2268_1512_s_2.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "Camera con specchio e letti in fondo"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_2c00e10cfd1342559746f059dd553f0a~mv2_d_2268_1459_s_2.jpg/v1/fill/w_1600,h_1029,al_c,q_85,enc_auto/foto.jpg",
      "Camera con scrivania vicino alla finestra"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_3a5d5205a6e34641ace083e533116d47~mv2_d_3960_2640_s_4_2.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "Camera con coperta azzurra e parete in legno"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_422efe6d7ef6470db320934a8bf554ad~mv2_d_2784_1856_s_2.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "Camera con parete in legno"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_d223d8de986f46d6a56724d78b82a3c1.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "Camera a due letti con parete in legno"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_848ad7083d8a43ceb246d0b69dc0cff8~mv2_d_3487_2325_s_2.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "Bagno con doccia in vetro"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_6dd6d5787b974da1b9009940a8671239~mv2_d_2268_1512_s_2.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "Bagno con doccia e finestra"
    ]
  ],
  [
    [
      "https://static.wixstatic.com/media/beb0b1_77267ce98a4a4430a9148265c7de651e.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "La sala"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_b42d3d4b212b405cac72cc531b1669b1.jpg",
      "La sala e i vini"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_9f619e5cb65144afb74f0279beecdb98.jpg/v1/fill/w_1600,h_1067,al_c,q_85,enc_auto/foto.jpg",
      "La carta dei vini"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_400948a42ad5459d916b31eaab0d0e63.jpg",
      "La parete dei vini"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_7b85e6b6ded24c8096dc24f1031ce2ab.jpg",
      "Vino in tavola"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_9106923c7c684e2e92ba84979ff9e0c8.jpg",
      "La sala con le luci accese"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_a79226545789483c8ff677ca1e7e2a70.jpg",
      "Il banco"
    ],
    [
      "https://static.wixstatic.com/media/beb0b1_d2a1fd2ba5c1457e8952c639292777f0.jpg",
      "L'entrata del ristorante"
    ]
  ]
];
const $=s=>document.querySelector(s)
const panel=document.createElement('dialog')
panel.className='drawer'
panel.setAttribute('aria-labelledby','panelTitle')
panel.innerHTML=`
 <div class="dh"><span>Il Cochino</span><button type="button" aria-label="Chiudi" data-act="close">×</button></div>
 <div class="db"><h2 id="panelTitle" tabindex="-1"></h2>
 <div id="options"></div>
 <div id="recap" aria-live="polite"></div>
 <form hidden id="details" class="scheda" method="dialog">
  <label class="tutto">Nome<input autocomplete="name" required name="nome" maxlength="70" pattern=".*\\S.*"></label>
  <label class="tutto">Telefono<input autocomplete="tel" type="tel" name="tel" required maxlength="24" pattern="[+]?(?:[ .\\-]*[0-9]){6,15}" title="Inserisci da 6 a 15 cifre, con eventuale prefisso internazionale"></label>
  <label class="tutto spunta"><input type="checkbox" name="animale">Porto un animale</label>
  <p class="tutto">Demo privata. Nessuna richiesta sarà inviata.</p>
  <button class="btn btn-primary tutto" type="submit">Simula la richiesta →</button>
 </form>
 <div id="controls"></div></div>`
document.body.append(panel)
const opt=$('#options'), recap=$('#recap'), details=$('#details'), controls=$('#controls')
const valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&d>=oggi&&iso(data(d))===d
const q=new URLSearchParams(location.search)
const number=(key,def,min,max)=>{const n=Number(q.get(key));return Number.isInteger(n)&&n>=min&&n<=max?n:def}
const findRoom=k=>rooms.find(r=>r.k===k)
let room=findRoom(document.body.dataset.room), adults=number('adulti',room?.max||2,1,10),kids=number('bambini',0,0,6)
let chosen=q.has('adulti'),start=valid(q.get('arrivo'))?q.get('arrivo'):'',end=start&&valid(q.get('partenza'))&&q.get('partenza')>start?q.get('partenza'):''
let table=false,day='',meal='cena',people=2,month,picking,step,notice=''
const matchRoom=()=>adults+kids>2?null:findRoom(adults+kids===1?'singola':'matrimoniale')
function capacity(){
 if(room&&room.max<adults+kids){notice='Per '+(adults+kids)+' ospiti la '+room.name.toLowerCase()+' non basta. Abbiamo selezionato «Più camere».';room=null}
}
room=room||matchRoom()
capacity()
const short=d=>d?data(d).toLocaleDateString('it-IT',{day:'numeric',month:'short',year:'numeric'}):'Scegli la data'
const guests=()=>conta(adults,'adulto','adulti')+(kids?' · '+conta(kids,'bambino','bambini'):'')
function sync(){
 const values=[short(start),short(end),guests()]
 document.querySelectorAll('[data-stay] span').forEach((el,i)=>el.textContent=values[i])
 document.querySelectorAll('a[href^="camera-"],a[href^="camere.html"]').forEach(a=>{
  const u=new URL(a.href)
  for(const [k,v] of Object.entries({arrivo:start,partenza:end,adulti:chosen?adults:null,bambini:chosen?kids:null})){
   if(v!==null&&v!=='')u.searchParams.set(k,v);else u.searchParams.delete(k)
  }
  a.setAttribute('href',u.pathname.split('/').pop()+u.search+u.hash)
 })
}
function show(isTable,choice,field){
 table=isTable
 if(!table&&choice){room=findRoom(choice);notice='';if(!chosen)adults=room.max;capacity()}
 if(table&&day&&closed(day).includes('cena'))meal='pranzo'
 picking=field==='partenza'&&start?'end':'start'
 month=(table?day:picking==='end'?end||start:start)||oggi
 month=month.slice(0,7)+'-01'
 panel.showModal()
 page(1)
 if(field==='ospiti')$('#n-adults').scrollIntoView({block:'center'})
}
function page(n){
 step=n
 $('#panelTitle').textContent=n===3?'Richiesta di prova':n===2?'Come ti richiamiamo?':table?'Prenota un tavolo':'Il tuo soggiorno'
 opt.hidden=n!==1
 details.hidden=n!==2
 details.elements.animale.parentElement.hidden=table
 if(n===1)draw()
 else{
  recap.textContent=summary()+(n===3&&!table&&details.elements.animale.checked?' · con animale':'')
  controls.innerHTML=n===2?'<button data-act="edit" class="back">← Modifica le scelte</button>':'<p role="status">La simulazione è terminata. Nessun dato è stato inviato e nessuna prenotazione è stata effettuata.</p><button class="btn btn-primary wide" data-act="close">Chiudi</button>'
 }
 panel.scrollTop=0
 $('#panelTitle').focus({preventScroll:true})
}
const closed=d=>CHIUSO[data(d).getDay()]||[]
function calendar(){
 const date=data(month),offset=(date.getDay()+6)%7
 let cells='<span></span>'.repeat(offset)
 for(let d=month;d.slice(0,7)===month.slice(0,7);d=dopo(d)){
  const off=d<oggi||(table&&closed(d).length===2)
  const on=table?d===day:d===start||d===end
  cells+='<button type="button" data-day="'+d+'" aria-label="'+lungo(d)+(off&&d>=oggi?', chiuso':'')+'" aria-pressed="'+on+'" '+(off?'disabled':'')+' class="'+(!table&&start<d&&end>d?'range':'')+'">'+Number(d.slice(-2))+'</button>'
 }
 return `<div class="cal"><div class="calnav"><button data-act="prev" aria-label="Mese precedente" ${month.slice(0,7)<=oggi.slice(0,7)?'disabled':''}>‹</button><strong aria-live="polite">${date.toLocaleDateString('it-IT',{month:'long',year:'numeric'})}</strong><button data-act="next" aria-label="Mese successivo">›</button></div>
 <div class="days">${['Lu','Ma','Me','Gi','Ve','Sa','Do'].map(d=>'<small>'+d+'</small>').join('')}${cells}</div></div>`
}
function counter(key,title,n,min,max){
 return `<div class="counter" id="n-${key}"><span>${title}</span><button data-act="${key}-" aria-label="Riduci ${title}" ${n<=min?'disabled':''}>−</button><b aria-live="polite">${n}</b><button data-act="${key}+" aria-label="Aumenta ${title}" ${n>=max?'disabled':''}>+</button></div>`
}
function summary(){
 if(table)return day?lungo(day)+' · '+meal+' · '+conta(people,'persona','persone'):'Scegli il giorno'
 const nights=Math.round((data(end)-data(start))/86400000)
 return (room?.name||'Più camere')+' · '+guests()+(start&&end?' · '+short(start)+' – '+short(end)+' · '+conta(nights,'notte','notti')+(room?' · da '+room.price*nights+' € indicativi':''):'')
}
function draw(){
 const focus=panel.contains(document.activeElement)?document.activeElement.dataset:{}
 const scroll=panel.scrollTop
 const lunchOnly=day&&closed(day).includes('cena')
 opt.innerHTML=table?`
 <p class="hint">Mercoledì chiuso. Domenica solo a pranzo.</p>
 ${calendar()}
 <div class="pair"><button data-act="pranzo" aria-pressed="${meal==='pranzo'}">Pranzo</button><button data-act="cena" aria-pressed="${meal==='cena'}" ${lunchOnly?'disabled':''}>Cena</button></div>
 ${counter('people','Persone',people,1,60)}
 <p class="hint">L’orario si concorda al telefono. Per oggi chiama lo <a class="link" href="tel:+390573959280">0573 959280</a>.</p>`:`
 <div class="pair"><button data-act="start" aria-pressed="${picking==='start'}">Arrivo<br>${short(start)}</button><button data-act="end" aria-pressed="${picking==='end'}" ${!start?'disabled':''}>Partenza<br>${short(end)}</button></div>
 ${calendar()}
 ${counter('adults','Adulti',adults,1,10)}${counter('kids','Bambini',kids,0,6)}
 <label class="pick">Camera<select id="pick">${rooms.map(r=>'<option value="'+r.k+'" '+(r===room?'selected':'')+'>'+r.name+' · da '+r.price+' €</option>').join('')}<option value="many" ${!room?'selected':''}>Più camere</option></select></label>
 <p class="hint" role="status">${notice}</p>`
 recap.textContent=summary()
 controls.innerHTML=`<button class="btn btn-primary wide" data-act="continue" ${(table?day:start&&end)?'':'disabled'}>Continua con la richiesta →</button>
 <p class="hint">Demo · La richiesta non conferma la prenotazione.</p>`+
 (table?'':`<div class="real"><strong>Prenotazione online</strong><p class="hint">Le date selezionate sono una preferenza. Verifica prezzi e disponibilità sul sito attuale, reinserendo le date.</p><a class="link" target="_blank" rel="noopener" href="${room?.url||'https://www.ilcochino.com/rooms'}">Apri il calendario Wix ↗</a></div>`)
 if(!table)sync()
 const sel=focus.day?'[data-day="'+focus.day+'"]':focus.act?'[data-act="'+focus.act+'"]':''
 if(sel)panel.querySelector(sel)?.focus({preventScroll:true})
 panel.scrollTop=scroll
}
opt.onchange=e=>{
 if(e.target.id!=='pick')return
 room=findRoom(e.target.value)||null
 notice=''
 if(!chosen&&room)adults=room.max
 capacity();draw();$('#pick').focus({preventScroll:true})
}
panel.onclick=e=>{
 const b=e.target.closest('button')
 if(!b||b.type==='submit'&&b.form)return
 const {act,day:d}=b.dataset
 if(act==='close')return panel.close()
 if(act==='edit')return page(1)
 if(act==='continue')return page(2)
 if(d){
  if(table){day=d;if(closed(day).includes('cena'))meal='pranzo'}
  else if(picking==='end'&&d>start){end=d;picking='start'}
  else{start=d;end='';picking='end'}
 }else if(act==='prev'||act==='next'){
  const m=data(month);m.setMonth(m.getMonth()+(act==='prev'?-1:1));month=iso(m)
 }else if(act==='start'||act==='end'){
  picking=act;month=((act==='start'?start:end||start)||oggi).slice(0,7)+'-01'
 }else if(act==='pranzo'||act==='cena')meal=act
 else{
  const delta=act.endsWith('+')?1:-1
  if(table)people+=delta
  else{
   chosen=true;notice=''
   if(act.startsWith('kids'))kids+=delta;else adults+=delta
   capacity()
  }
 }
 draw()
}
details.onsubmit=e=>{e.preventDefault();page(3);details.reset()}
panel.onclose=()=>{details.reset();if(['#tavolo','#prenota'].includes(location.hash))try{history.replaceState(null,'',location.href.split('#')[0])}catch{}}
document.querySelectorAll('[data-stay]').forEach(b=>b.onclick=()=>show(false,null,b.dataset.stay))
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 if(a.hash==='#tavolo'||a.hash==='#prenota'){
  e.preventDefault();show(a.hash==='#tavolo',a.dataset.choice||document.body.dataset.room)
 }
})
sync()
if(['#tavolo','#prenota'].includes(location.hash))show(location.hash==='#tavolo')

// Le fotografie sono raggruppate per ambiente, non assegnate a una tariffa.
const viewer=document.createElement('dialog')
viewer.className='viewer'
viewer.setAttribute('aria-label','Fotografie del Cochino')
viewer.innerHTML=`<div class="dh"><div>${['Albergo','Camere','Ristorante'].map((name,i)=>'<button data-cat="'+i+'">'+name+'</button>').join('')}</div><button aria-label="Chiudi" data-close>×</button></div>
 <img alt=""><div class="caption"><button aria-label="Precedente">←</button><p aria-live="polite"></p><button aria-label="Successiva">→</button></div>`
document.body.append(viewer)
let cat=0,idx=0
function photo(c,i){
 cat=c;idx=(i+photos[c].length)%photos[c].length
 const [url,label]=photos[c][idx]
 const img=viewer.querySelector('img')
 img.alt=label;img.src=url
 viewer.querySelector('p').textContent=(idx+1)+' / '+photos[c].length+'   ·   '+label
 viewer.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cat===cat))
 if(!viewer.open)viewer.showModal()
}
viewer.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.hasAttribute('data-close'))viewer.close()
 else if(b.dataset.cat)photo(+b.dataset.cat,0)
 else photo(cat,idx+(b.ariaLabel==='Precedente'||b.getAttribute('aria-label')==='Precedente'?-1:1))
}
viewer.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')photo(cat,idx+(e.key==='ArrowLeft'?-1:1))}
let x
viewer.ontouchstart=e=>x=e.touches[0].clientX
viewer.ontouchend=e=>{const diff=x-e.changedTouches[0].clientX;if(Math.abs(diff)>60)photo(cat,idx+Math.sign(diff))}
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>photo(+b.dataset.photo,0))
document.querySelectorAll('.galleria a').forEach(a=>a.onclick=e=>{
 const c=photos.findIndex(group=>group.some(p=>p[0]===a.href))
 if(c<0)return
 e.preventDefault();photo(c,photos[c].findIndex(p=>p[0]===a.href))
})


})();