/* Timers. They live in the browser's storage, so they keep running when you open another recipe. */
import {clock} from './amounts.js';
const KEY='recipes:timers';
let audio=null;
const rung=new Map();
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return memory}};
let memory={};
function write(t){memory=t;try{localStorage.setItem(KEY,JSON.stringify(t))}catch{}}
const left=t=>t.state==='running'?Math.max(0,(t.endAt-Date.now())/1000):t.left;
const over=t=>t.state==='running'&&left(t)===0;

export function status(id,total){
  const t=read()[id];
  return t?{state:over(t)?'done':t.state,left:left(t)}:{state:'idle',left:total};
}
export function act(id,action,info){
  const all=read(),t=all[id];
  if(action==='start'){
    wakeSound();
    const seconds=t?left(t):info.total;
    all[id]={label:info.label,href:info.href,state:'running',endAt:Date.now()+seconds*1000};
  }else if(action==='pause'&&t){t.left=left(t);t.state='paused'}
  else delete all[id];
  rung.delete(id);write(all);tick();
}
function wakeSound(){
  try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch{}
}
function ring(){
  try{if(audio)for(let i=0;i<4;i++){
    const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+i*.35;
    o.frequency.value=880;g.gain.setValueAtTime(.0001,at);
    g.gain.exponentialRampToValueAtTime(.25,at+.02);g.gain.exponentialRampToValueAtTime(.0001,at+.25);
    o.connect(g).connect(audio.destination);o.start(at);o.stop(at+.3);
  }}catch{}
  navigator.vibrate?.([200,100,200]);
}

/* Every .tray on the page shows the timers that are on. A page can also ask to be told. */
const listeners=[],title=document.title;
let shape='';
export const onTick=fn=>listeners.push(fn);
export function tick(){
  const all=read(),on=Object.entries(all);
  const now=on.map(([id,t])=>id+t.state+over(t)).join();
  if(now!==shape){shape=now;document.querySelectorAll('.tray').forEach(tray=>draw(tray,on))}
  for(const [id,t] of on){
    document.querySelectorAll(`.tray [data-time="${CSS.escape(id)}"]`).forEach(e=>{e.textContent=over(t)?'Time’s up':clock(left(t))});
    if(over(t)){const r=rung.get(id)||{n:0,at:0};if(r.n<6&&Date.now()-r.at>5000){rung.set(id,{n:r.n+1,at:Date.now()});ring()}}
  }
  document.title=on.some(([,t])=>over(t))?'Time’s up! '+title:title;
  listeners.forEach(fn=>fn());
}
function draw(tray,on){
  tray.hidden=!on.length;tray.replaceChildren(...on.map(([id,t])=>{
    const chip=document.createElement('div'),a=document.createElement('a'),name=document.createElement('span'),time=document.createElement('b'),stop=document.createElement('button');
    chip.className='chip'+(over(t)?' done':'')+(t.state==='paused'?' paused':'');
    a.href=new URL('../../'+t.href,import.meta.url);a.dataset.goto=id;name.textContent=t.label;time.dataset.time=id;a.append(name,time);
    stop.type='button';stop.textContent=over(t)?'Stop':'×';stop.setAttribute('aria-label',(over(t)?'Stop: ':'Cancel timer: ')+t.label);
    stop.onclick=()=>act(id,'reset');chip.append(a,stop);return chip;
  }));
}
setInterval(tick,250);
addEventListener('pointerdown',()=>{if(Object.keys(read()).length)wakeSound()});
