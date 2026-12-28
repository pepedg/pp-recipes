/* Tools for drawing dishes from above. Used by dishes.mjs; import them for a new dish.
   Everything is random but seeded, so the same seed always gives the same drawing. */
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=process.argv[2]||fileURLToPath(new URL('../../../../recipes',import.meta.url));

let state=1;
export const seed=n=>{state=n};
export const R=()=>{state=(state*16807)%2147483647;return state/2147483647};
export const r=(a,b)=>a+R()*(b-a);
export const pick=a=>a[Math.floor(R()*a.length)];
export const f=n=>+n.toFixed(1);

/* place a <g id> from defs: position, rotation in degrees, scale */
export const use=(id,x,y,rot=0,sc=1,extra='')=>`<use href="#${id}" transform="translate(${f(x)} ${f(y)}) rotate(${Math.round(rot)})${sc!==1?` scale(${+sc.toFixed(2)})`:''}"${extra}/>`;
/* up to n points at least min apart, where inside(x,y) is true */
export function spread(n,min,inside){
  const p=[];let tries=0;
  while(p.length<n&&tries++<9000){const q=[r(20,380),r(20,380)];if(inside(...q)&&p.every(o=>Math.hypot(o[0]-q[0],o[1]-q[1])>min))p.push(q)}
  return p;
}
export const disc=radius=>(x,y)=>Math.hypot(x-200,y-200)<radius;
/* path data for a soft irregular shape: centre, radii, how wobbly, number of points */
export function blob(cx,cy,rx,ry,wobble,n=14){
  const p=[];for(let i=0;i<n;i++){const a=i/n*2*Math.PI,k=1+r(-wobble,wobble);p.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  let d='M'+mid(p[n-1],p[0]).map(f).join(' ');
  for(let i=0;i<n;i++){const e=mid(p[i],p[(i+1)%n]);d+=`Q${f(p[i][0])} ${f(p[i][1])} ${f(e[0])} ${f(e[1])}`}
  return d+'z';
}
/* a round plate: rim, edge and well colours, and an optional ring of decoration */
export const plate=(rim,edge,well,ring='')=>`<circle cx="200" cy="200" r="194" fill="${edge}"/><circle cx="200" cy="198" r="191" fill="${rim}"/>${ring}<circle cx="200" cy="200" r="148" fill="${edge}"/><circle cx="200" cy="203" r="146" fill="${well}"/>`;
/* herbs, to put in defs */
export const parsley=(id,c1,c2)=>`<g id="${id}"><path fill="${c1}" d="M0 10C-1 4-3 2-8 3c-4 0-5-4-2-6-3-3 0-7 4-6 0-4 5-6 7-2 3-3 8-1 7 3 4 0 6 4 3 7 2 3-1 6-5 5-4-1-5 1-5 6z"/><path fill="none" stroke="${c2}" stroke-width="1" stroke-linecap="round" d="M0 9V-6M0 0l-6-3M0 0l6-3"/></g>`;
export const basil=`<g id="bl"><path fill="#3f8a35" d="M0 26C-19 16-17-12 0-27 17-12 19 16 0 26z"/><path fill="#59a748" d="M0 26C-19 16-17-12 0-27z"/><path fill="none" stroke="#2c6a28" stroke-width="1.6" stroke-linecap="round" d="M0 26V-20M0 12l-8-7M0 12l8-7M0 1l-8-7M0 1l8-7"/></g>`;

export const save=(slug,defs,body)=>writeFileSync(join(root,slug,'dish.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs>${defs}</defs>${body}</svg>\n`);
