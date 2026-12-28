/* A recipe page. All text is already in the HTML; this adds servings, ticks, timers and cooking mode. */
import {amount,ingredientName,clock} from './amounts.js';
import {status,act,onTick,tick} from './timers.js';
const R=JSON.parse(document.getElementById('data').textContent);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(`recipe:${R.slug}:${k}`))??d}catch{return d}},
  set(k,v){try{localStorage.setItem(`recipe:${R.slug}:${k}`,JSON.stringify(v))}catch{}}};
const byId=Object.fromEntries(R.ingredients.map(i=>[i.id,i]));
let servings=Math.min(12,Math.max(1,store.get('servings',R.servings)));
let lang='en';try{if(localStorage.getItem('recipes:lang')==='no')lang='no'}catch{}
document.documentElement.classList.add('js');

/* ingredients */
function drawAmounts(){
  const f=servings/R.servings;
  $('#servings').textContent=servings+(servings===1?' serving':' servings');
  $('#less').disabled=servings<=1;$('#more').disabled=servings>=12;
  $$('[data-ing]').forEach(e=>{
    const i=byId[e.dataset.ing],l=e.closest('#list')?lang:'en';
    $('.amount',e).textContent=amount(i,f,l);
    if(l==='no'||e.closest('#list')){$('.name',e).textContent=ingredientName(i,f,l);
      const n=$('.note',e);if(n)n.textContent=l==='no'?i.noNote:i.note}
  });
  $('#list').lang=lang==='no'?'nb':'en';
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
}
const setServings=n=>{servings=n;store.set('servings',n);drawAmounts()};
$('#less').onclick=()=>setServings(servings-1);
$('#more').onclick=()=>setServings(servings+1);
$$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('recipes:lang',lang)}catch{}drawAmounts()});
const ticks=$$('#list input'),ticked=new Set(store.get('ticked',[]));
const drawTicks=()=>{$('#untick').hidden=!ticks.some(t=>t.checked)};
ticks.forEach(t=>{t.checked=ticked.has(t.value);t.onchange=()=>{store.set('ticked',ticks.filter(x=>x.checked).map(x=>x.value));drawTicks()}});
$('#untick').onclick=()=>{ticks.forEach(t=>{t.checked=false});store.set('ticked',[]);drawTicks();$('#list input').focus()};

/* timers: one in the list of steps, and the same one large in cooking mode */
const timerId=n=>`${R.slug}#${n}`;
function drawTimer(box){
  const n=+box.dataset.timer,s=R.steps[n],total=s.timer*60,t=status(timerId(n),total);
  $('.time',box).textContent=t.state==='done'?'Time’s up':clock(t.left);
  if(box.dataset.state===t.state)return;
  const focused=box.contains(document.activeElement);
  box.dataset.state=t.state;
  const button=(text,action)=>{const b=document.createElement('button');b.type='button';b.className='button';b.textContent=text;
    b.onclick=()=>{act(timerId(n),action,{label:s.timerLabel||s.title,href:`${R.slug}/#step-${n+1}`,total});if(action==='start')stayAwake()};return b};
  $('.controls',box).replaceChildren(...{
    idle:[button('Start timer','start')],running:[button('Pause','pause'),button('Reset','reset')],
    paused:[button('Continue','start'),button('Reset','reset')],done:[button('Stop','reset')]}[t.state]);
  if(focused)$('.controls button',box).focus();
}
onTick(()=>$$('[data-timer]').forEach(drawTimer));

/* cooking mode: one step at a time */
const cook=$('#cook'),stage=$('#stage'),steps=$$('#steps > li');
let at=Math.min(steps.length-1,Math.max(0,store.get('step',0)));
function show(n,focus=true){
  at=n;store.set('step',n);
  const step=steps[n].cloneNode(true);step.removeAttribute('id');
  $$('[data-state]',step).forEach(t=>t.removeAttribute('data-state'));
  const view=document.createElement('div');view.className='step';view.append(...step.childNodes);
  stage.replaceChildren(view);stage.scrollTop=0;
  $('h3',view).tabIndex=-1;
  $('#where').textContent=`Step ${n+1} of ${steps.length}`;
  $('#done').style.width=(n+1)/steps.length*100+'%';
  $('#back').disabled=n===0;$('#next').textContent=n===steps.length-1?'Finish':'Next step';
  $('#start').textContent=n?`Continue from step ${n+1}`:'Start cooking';
  tick();if(focus)$('h3',view).focus();
}
const go=n=>{if(n>=0&&n<steps.length)show(n)};
function open(n){if(!cook.open)cook.showModal();show(n);stayAwake()}
$('#start').onclick=()=>open(at);
$('#back').onclick=()=>go(at-1);
$('#next').onclick=()=>{if(at<steps.length-1)go(at+1);else{show(0,false);cook.close()}};
$('#close').onclick=()=>cook.close();
cook.addEventListener('close',()=>{lock?.release();lock=null;$('#start').focus()});
cook.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(at+1);if(e.key==='ArrowLeft')go(at-1)});
let touch=null;
stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!touch)return;const x=e.changedTouches[0].clientX-touch[0],y=e.changedTouches[0].clientY-touch[1];touch=null;
  if(Math.abs(x)>70&&Math.abs(x)>Math.abs(y)*1.6)go(at+(x<0?1:-1));
},{passive:true});
/* a timer in the tray leads to its step, in the mode you're in */
cook.addEventListener('click',e=>{
  const a=e.target.closest('[data-goto]');if(!a)return;
  const [slug,n]=a.dataset.goto.split('#');if(slug===R.slug){e.preventDefault();go(+n)}
});

/* the screen stays on while cooking */
let lock=null;
async function stayAwake(){try{if(cook.open&&!lock){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}}catch{}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')stayAwake()});

if(at)$('#start').textContent=`Continue from step ${at+1}`;
drawAmounts();drawTicks();tick();
