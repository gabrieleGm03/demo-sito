// Chiusure del ristorante: 0 domenica ... 6 sabato
const CHIUSO={3:['pranzo','cena'],0:['cena']};
const iso=d=>d.toLocaleDateString('sv-SE'), data=s=>new Date(s+'T12:00');
const oggi=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Rome'}), g=data(oggi);
const aperti=['pranzo','cena'].filter(p=>!(CHIUSO[g.getDay()]||[]).includes(p));
const rigaOggi=document.getElementById('oggi');
if(rigaOggi)rigaOggi.textContent=`Oggi è ${g.toLocaleDateString('it-IT',{weekday:'long'})}: `+(aperti.length?`aperto a ${aperti.join(' e a ')}.`:'siamo chiusi.');
const dopo=s=>{const d=data(s);d.setDate(d.getDate()+1);return iso(d)};
const lungo=s=>data(s).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
const conta=(n,uno,tanti)=>`${n} ${+n===1?uno:tanti}`;
// shortcut: demo, i moduli non spediscono niente. Per il sito vero serve un servizio che inoltri la richiesta via email.
const DEMO='Demo, non è partito niente. Richiesta: ';

// Errori dei moduli: sotto al campo e letti dagli screen reader, solo dopo che la persona lo ha toccato
const annuncio=document.createElement('div');annuncio.id='annuncio';annuncio.setAttribute('aria-live','polite');document.body.append(annuncio);
const segnala=(c,voce)=>{
  if(!c.matches?.('form input,form select,form textarea'))return;
  const no=c.matches(':user-invalid')||(c.validity.customError&&!!c.value);
  c.setAttribute('aria-invalid',no);
  let s=c.parentElement.querySelector('.err');
  if(!s){s=document.createElement('span');s.className='err';c.parentElement.append(s)}
  const prima=s.textContent;s.textContent=no?c.validationMessage:'';
  if(no&&voce&&s.textContent!==prima)setTimeout(()=>annuncio.textContent=s.textContent,400);
};
document.querySelectorAll('form input,form select,form textarea').forEach(c=>c.setAttribute('aria-invalid','false'));
document.addEventListener('focusout',e=>segnala(e.target,true));
document.addEventListener('change',e=>segnala(e.target,true));
document.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')segnala(e.target)});
document.addEventListener('invalid',e=>setTimeout(()=>segnala(e.target)),true);

const msg=document.getElementById('messaggio');
if(msg)msg.onsubmit=e=>{e.preventDefault();msg.querySelector('output').textContent='Demo, il messaggio non è partito.'};

const mm=document.querySelector('.mmenu');
mm.onclick=e=>{if(e.target.closest('a'))mm.open=false};

const hdr=document.getElementById('hdr');
const onS=()=>hdr.classList.toggle('compact',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}else document.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));
