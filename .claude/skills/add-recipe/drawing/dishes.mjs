/* The drawing of every dish. Run: node .claude/skills/add-recipe/drawing/dishes.mjs [folder]
   Each block writes recipes/<slug>/dish.svg. Add a block for a new dish; reuse pieces from the others. */
import {seed,R,r,pick,f,use,spread,disc,blob,plate,parsley,basil,save} from './kit.mjs';

/* risotto */
seed(77);{
 const defs=`<g id="g"><rect x="-6.5" y="-2.6" width="13" height="5.2" rx="2.6"/></g>
<g id="m"><path fill="#7a4a24" d="M-34 4C-36-18-18-31 0-31S36-18 34 4c0 7-9 8-16 5-3 8-6 14-6 22 0 5-24 5-24 0 0-8-3-14-6-22-7 3-16 2-16-5z"/><path fill="#f0dcb4" d="M-28 1C-29-15-15-25 0-25S29-15 28 1c-1 4-8 3-14 1-3 9-7 17-7 27 0 2-14 2-14 0 0-10-4-18-7-27-6 2-13 3-14-1z"/><path fill="#a9743f" d="M-21 0c3-7 11-9 21-9s18 2 21 9c-6-2-8-4-12-3-3 1-5 3-9 3s-6-2-9-3c-4-1-6 1-12 3z"/><path fill="none" stroke="#d2a868" stroke-width="2.4" stroke-linecap="round" d="M-18-13q7-7 14-7"/></g>${parsley('p','#4d8b3a','#33682a')}
<path id="c" d="M-16-4Q0-12 17-5L13 6Q0-1-13 6z" fill="#fff3cf"/>`;
 let b=plate('#28475a','#1b3342','#213d4e','<circle cx="200" cy="198" r="183" fill="none" stroke="#47697d" stroke-width="2.5"/>');
 b+=`<path fill="#cda55a" d="${blob(200,206,134,132,.035,18)}"/>`;seed(78);
 b+=`<path fill="#efd595" d="${blob(200,200,131,129,.035,18)}"/>`;
 for(const [c,n] of [['#fbedc4',150],['#e2bf74',90],['#fff8e2',60]])b+=`<g fill="${c}">${spread(n,9,disc(120)).map(([x,y])=>use('g',x,y,r(0,180),r(.85,1.1))).join('')}</g>`;
 for(const [x,y,a,k] of [[150,150,-35,1.15],[232,138,28,1.05],[272,196,80,1.1],[196,206,8,1.25],[138,226,-80,1.05],[238,262,150,1.12],[172,280,200,1]])b+=use('m',x+3,y+5,a,k,' opacity=".22" style="filter:brightness(0)"')+use('m',x,y,a,k);
 b+=[[110,176],[188,104],[258,232],[205,262],[290,150],[120,272]].map(([x,y])=>use('c',x,y,r(0,180),r(.9,1.2))).join('');
 b+=[[200,160],[104,212],[262,106],[296,246],[160,248],[212,302],[176,186]].map(([x,y])=>use('p',x,y,r(0,360),r(.85,1.25))).join('');
 b+=`<g fill="#3a2b1d">${spread(38,10,disc(118)).map(([x,y])=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r(.9,1.7))}"/>`).join('')}</g>`;
 save('mushroom-risotto',defs,b)}

/* gnocchi */
seed(5);{
 const defs=`<g id="g"><rect x="-25" y="-15" width="50" height="32" rx="16" fill="#b9791f"/><rect x="-25" y="-17" width="50" height="31" rx="15.5" fill="#f3cd74"/><path fill="none" stroke="#d9a03c" stroke-width="3" stroke-linecap="round" d="M-13-10q4 9 0 18M-4-11q4 10 0 20M5-11q4 10 0 20M14-10q4 9 0 17"/><path fill="none" stroke="#fdeab4" stroke-width="3" stroke-linecap="round" d="M-15-13.500H9"/></g>
<g id="t"><circle r="23" fill="#b51f1a"/><circle r="21" cy="-1.500" fill="#ea4632"/><circle r="16.500" cy="-1.500" fill="#f77a56"/><path fill="none" stroke="#ea4632" stroke-width="5" d="M0-18V15M-15-10L15 7M-15 7L15-10"/><circle r="4.500" cy="-1.500" fill="#fbb08c"/><g fill="#fde3a0"><ellipse cx="-6" cy="-11" rx="1.600" ry="2.600"/><ellipse cx="7" cy="-11" rx="1.600" ry="2.600"/><ellipse cx="-12" cy="-1.500" rx="2.600" ry="1.600"/><ellipse cx="12" cy="-1.500" rx="2.600" ry="1.600"/><ellipse cx="-6" cy="8" rx="1.600" ry="2.600"/><ellipse cx="7" cy="8" rx="1.600" ry="2.600"/></g></g>${basil}`;
 let b=plate('#fffdf8','#d9d5cb','#f4f1e8','<circle cx="200" cy="198" r="179" fill="none" stroke="#3f8a35" stroke-width="6"/>');
 b+=`<path fill="#6f9c33" d="${blob(200,205,126,120,.05,16)}"/><path fill="#86b341" d="${blob(200,202,118,112,.08,16)}"/>`;
 const pts=spread(34,37,disc(114));const toms=new Set([1,5,9,13,17,21,25]);
 pts.forEach(([x,y],i)=>{const a=r(0,180);if(toms.has(i))b+=use('t',x,y,a,r(.92,1.08));else{b+=use('g',x,y,a,r(.95,1.1));
  if(R()<.6)b+=`<path fill="${pick(['#6f9c33','#5d8a2a','#7dab3a'])}" d="${blob(x+r(-8,8),y+r(-5,5),r(8,14),r(5,9),.25,8)}"/>`}});
 b+=[[196,190,20,1.150],[222,208,115,.95],[178,216,-110,.95],[108,150,-60,.7],[292,262,130,.75]].map(q=>use('bl',...q)).join('');
 b+=`<g fill="#fff8dc">${spread(46,10,disc(116)).map(([x,y])=>`<rect x="${f(x)}" y="${f(y)}" width="${f(r(5,10))}" height="2.400" rx="1" transform="rotate(${Math.round(r(0,180))} ${f(x)} ${f(y)})"/>`).join('')}</g>`;
 save('pesto-gnocchi',defs,b)}

/* prawns */
seed(21);{
 // a prawn is a row of shrinking segments along an arc
 let segs='',hi='';const N=8;for(let i=0;i<N;i++){const a=(-150+i*33)*Math.PI/180,rad=30,w=19-i*1.350,x=Math.cos(a)*rad,y=Math.sin(a)*rad,rot=a*180/Math.PI;
  segs+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="14" fill="${i%2?'#f9a07a':'#f5835c'}" transform="rotate(${f(rot)} ${f(x)} ${f(y)})"/>`;
  hi+=`<ellipse cx="${f(x*1.180)}" cy="${f(y*1.180)}" rx="${f(w*.28)}" ry="9" fill="#ffd2b8" transform="rotate(${f(rot)} ${f(x*1.180)} ${f(y*1.180)})"/>`}
 const e=(-150+N*33-8)*Math.PI/180,tx=Math.cos(e)*30,ty=Math.sin(e)*30;
 const defs=`<g id="s"><g transform="translate(${f(tx)} ${f(ty)}) rotate(${f(e*180/Math.PI+90)})"><path fill="#d9432a" d="M-4-7C8-14 20-16 27-12 24-5 16-1 6 0 16 2 23 7 25 14 16 16 4 12-4 7z"/><path fill="none" stroke="#f47c58" stroke-width="2" stroke-linecap="round" d="M4-5l14-5M4 4l13 6"/></g>${segs}${hi}</g>
<g id="k"><path fill="#d8a441" d="M-13 3C-14-7-5-11 2-10c9 0 14 7 11 13C10 10-11 12-13 3z"/><path fill="#fbeab8" d="M-10 2c-1-7 5-10 11-9 7 0 11 5 9 9S-8 9-10 2z"/></g>
<g id="h"><circle r="9" fill="#c4161c"/><circle r="5.500" fill="#f6b26b"/><circle r="1.500" cx="-2" cy="-1.500" fill="#fff0c9"/><circle r="1.500" cx="2.500" cy="1.500" fill="#fff0c9"/></g>${parsley('p','#3f8f3c','#2a6a2b')}`;
 let b=`<path fill="#8f3d1b" d="M2 172q-4 28 0 56l26 8v-72zM398 172q4 28 0 56l-26 8v-72z"/><circle cx="200" cy="202" r="184" fill="#8f3d1b"/><circle cx="200" cy="198" r="183" fill="#c9622f"/><circle cx="200" cy="198" r="175" fill="none" stroke="#e08a55" stroke-width="4"/><circle cx="200" cy="200" r="158" fill="#7a3216"/><circle cx="200" cy="205" r="152" fill="#d98a1c"/><path fill="#efac34" d="${blob(200,206,143,139,.04,16)}"/>`;
 b+=`<g fill="#ffd36e" opacity=".75">${spread(26,18,disc(136)).map(([x,y])=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r(2.500,8))}"/>`).join('')}</g>`;
 const P=[[200,108,10],[282,142,80],[300,226,130],[240,290,190],[152,292,230],[98,222,300],[118,140,340],[202,200,45]];
 for(const [x,y,a] of P)b+=use('s',x+3,y+7,a,1.080,' opacity=".25" style="filter:brightness(0)"')+use('s',x,y,a,1.080);
 b+=[[156,96],[248,184],[160,232],[262,246],[196,258],[330,180],[74,180],[204,336]].map(([x,y])=>use('k',x,y,r(0,360),r(.8,1.1))).join('');
 b+=[[154,176],[244,100],[202,300],[334,250],[84,268],[248,218]].map(([x,y])=>use('h',x,y,0,r(.85,1.15))).join('');
 b+=[[204,150],[290,186],[110,184],[178,262],[276,280],[128,300],[162,130],[234,236],[222,72]].map(([x,y])=>use('p',x,y,r(0,360),r(.8,1.2))).join('');
 save('garlic-prawns',defs,b)}

/* chicken */
seed(9);{
 const potato=[['M-24-10Q-8-22 14-17 28-8 24 10 6 22-16 16-30 6-24-10z'],['M-22 12Q-26-8-6-19 18-20 25-2 22 16 2 19-14 20-22 12z'],['M-26 0Q-16-19 6-16 28-10 26 6 10 18-10 16-26 12-26 0z']];
 const defs=potato.map(([d],i)=>`<g id="o${i}"><path fill="#a8651a" d="${d}" transform="translate(0 3)"/><path fill="#f2c14b" d="${d}"/><path fill="#ffdc7d" d="${d}" transform="translate(-1.500 -2) scale(.68)"/><path fill="none" stroke="#c98526" stroke-width="3" stroke-linecap="round" d="M-15 11q12 5 26-1"/></g>`).join('')+
`<g id="l"><circle r="31" fill="#e3a512"/><circle r="29" cy="-1" fill="#ffd93b"/><circle r="25" cy="-1" fill="#fff6cf"/><g fill="#ffe25e">${Array.from({length:8},(_,i)=>`<path d="M0-4Q7-12 7.500-20 0-24-7.500-20-7-12 0-4z" transform="translate(0 -1) rotate(${i*45})"/>`).join('')}</g></g>
<g id="q"><path fill="#7c3208" d="M-58 20C-70-14-42-46-4-46 38-48 66-24 62 8 58 38 28 48-6 44-32 44-52 38-58 20z"/><path fill="#c8641a" d="M-55 14C-66-16-40-45-4-45 36-46 62-24 58 4 54 32 26 41-6 38-30 38-49 32-55 14z"/><path fill="#e38a2c" d="M-44 4C-50-18-28-37-2-37 30-38 50-22 47-1 42 20 18 27-6 25-26 25-39 19-44 4z"/><path fill="#f4b04c" d="M-28-10C-26-25-8-31 8-29 24-28 33-20 29-13 20-4-2-10-12-5-20 0-29-2-28-10z"/><path fill="none" stroke="#a24a10" stroke-width="3" stroke-linecap="round" d="M-40 22q16 10 34 8M20 30q16-3 24-14"/><path fill="none" stroke="#ffe0a0" stroke-width="5" stroke-linecap="round" d="M-14-22q10-6 22-3"/></g>
<g id="k"><path fill="#b9853a" d="M0-15C8-6 13 0 10 9 6 15-6 15-10 9-13 0-8-6 0-15z"/><path fill="#f6e2b0" d="M-1-11C5-4 9 1 7 7 4 11-5 11-7 6-9 0-5-5-1-11z"/></g><path id="e" d="M0-6C4-3 4 3 0 6-4 3-4-3 0-6z"/>`;
 let b=`<rect x="6" y="52" width="388" height="304" rx="44" fill="#1f2a33"/><rect x="6" y="46" width="388" height="304" rx="44" fill="#4c5c68"/><rect x="17" y="57" width="366" height="282" rx="35" fill="#2b3842"/><rect x="26" y="68" width="348" height="264" rx="28" fill="#394a56"/><path fill="#a9661d" opacity=".55" d="${blob(200,202,160,112,.05,18)}"/>`;
 const T=[[98,124,-12],[206,118,8],[312,134,20],[92,250,170],[204,262,195],[312,258,160]];
 const L=[[152,186,10],[262,196,30]];
 const free=(x,y)=>x>52&&x<350&&y>92&&y<310&&L.every(t=>Math.hypot(t[0]-x,t[1]-y)>46);
 const P=[[44,188],[152,84],[258,82],[352,196],[150,308],[258,312],[206,186],[100,188],[318,196],[46,304],[356,306],[44,90],[358,92],[150,244],[262,250],[350,78]].slice(0,15);
 P.forEach(([x,y],i)=>b+=use('o'+i%3,x,y,r(0,360),r(.82,1)));
 for(const [x,y,a] of T)b+=use('q',x+2,y+7,a,.86,' opacity=".3" style="filter:brightness(0)"')+use('q',x,y,a,.86);
 for(const [x,y,a] of L)b+=use('l',x,y,a,.95);
 b+=[[206,196,20],[50,212,-40],[356,214,60],[106,316,90],[304,80,200]].map(([x,y,a])=>use('k',x,y,a,1)).join('');
 b+=`<g fill="#4f7d2c">${spread(64,14,(x,y)=>x>44&&x<356&&y>84&&y<316).map(([x,y])=>use('e',x,y,r(0,180),r(.6,1))).join('')}</g><g fill="#5a1f05">${spread(50,12,(x,y)=>x>44&&x<356&&y>84&&y<316).map(([x,y])=>`<circle cx="${f(x)}" cy="${f(y)}" r="1.300"/>`).join('')}</g>`;
 save('lemon-chicken',defs,b)}

/* omelette */
seed(33);{
 const pt=(a,q,cx=200,cy=200)=>[f(cx+Math.cos(a*Math.PI/180)*q),f(cy+Math.sin(a*Math.PI/180)*q)];
 const top=(id)=>{let g=`<circle cx="200" cy="200" r="132" fill="#efb234"/><circle cx="200" cy="200" r="122" fill="#f7c548"/>`;
  for(const [x,y] of spread(30,34,disc(112)))g+=`<path fill="${pick(['#fbd873','#f9d062','#fde193'])}" d="${blob(x,y,r(12,20),r(9,15),.18,8)}"/>`;
  for(const [x,y] of spread(20,40,disc(116)))g+=`<path fill="${pick(['#d98a20','#e39a2a','#c97818'])}" opacity=".8" d="${blob(x,y,r(9,22),r(6,14),.3,9)}"/>`;
  for(const [x,y] of spread(14,44,disc(110)))g+=`<path fill="#b5620f" opacity=".55" d="${blob(x,y,r(5,11),r(4,8),.3,8)}"/>`;
  return `<g id="${id}">${g}<path fill="none" stroke="#fff0b8" stroke-width="5" stroke-linecap="round" opacity=".7" d="M112 142Q142 100 190 92"/></g>`};
 const A=8,B=54,[ax,ay]=pt(A,140),[bx,by]=pt(B,140);
 const defs=top('t')+`<clipPath id="w"><path d="M200 200L${ax} ${ay}A140 140 0 0 1 ${bx} ${by}z"/></clipPath><clipPath id="v"><path d="M200 200L${bx} ${by}A140 140 0 1 1 ${ax} ${ay}z"/></clipPath>${parsley('p','#4c9440','#2f6e2c')}
<g id="u"><circle r="25" fill="#b51f1a"/><circle r="23" cy="-1.500" fill="#ea4632"/><circle r="18" cy="-1.500" fill="#f77a56"/><path fill="none" stroke="#ea4632" stroke-width="5" d="M0-19V16M-16-10L16 7M-16 7L16-10"/></g><g id="n"><circle r="23" fill="#2f7d3b"/><circle r="20.500" fill="#d9efae"/><circle r="13" fill="#c3e08a"/><g fill="#f4fbdc">${Array.from({length:6},(_,i)=>`<ellipse cx="0" cy="-8" rx="1.800" ry="3.600" transform="rotate(${i*60})"/>`).join('')}</g></g>`;
 let b=plate('#fffdf8','#d8d6d2','#f5f3ee','<circle cx="200" cy="198" r="181" fill="none" stroke="#2b66b8" stroke-width="5"/><circle cx="200" cy="198" r="168" fill="none" stroke="#2b66b8" stroke-width="9" stroke-dasharray="1.500 16.100" stroke-linecap="round"/>');
 const dx=26,dy=16;
 // thickness: the same shape a little lower, paler
 b+=`<g transform="translate(0 -4)"><ellipse cx="202" cy="220" rx="134" ry="128" fill="#000" opacity=".12"/>`;
 b+=`<g clip-path="url(#v)" transform="translate(0 13)"><circle cx="200" cy="200" r="132" fill="#c27a1a"/></g>`;
 b+=`<path fill="#fbe39c" d="M200 200L${pt(A,132).join(' ')}v13L200 213z"/><path fill="#f3cf74" d="M200 200v13L${pt(A,132)[0]} ${f(pt(A,132)[1]+13)}v-5z"/>`;
 b+=`<g clip-path="url(#v)"><use href="#t"/></g></g>`;
 b+=`<g transform="translate(${dx} ${dy})"><g transform="translate(0 13)" clip-path="url(#w)"><circle cx="200" cy="200" r="132" fill="#c27a1a"/></g><path fill="#fbe39c" d="M200 200L${pt(B,132).join(' ')}v13L200 213z"/><path fill="none" stroke="#e8b850" stroke-width="2.500" stroke-dasharray="14 7" d="M204 209L${pt(B,130)[0]} ${f(pt(B,130)[1]+7)}"/><g clip-path="url(#w)"><use href="#t"/></g></g>`;
 b+=[[150,196,20],[214,130,-60],[186,262,140]].map(([x,y,a])=>use('p',x,y,a,1.150)).join('');
 save('potato-omelette',defs,b)}
