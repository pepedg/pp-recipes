/* Checks every recipe and writes the website to _site. Run: node scripts/build.mjs
   What a recipe holds and why: .claude/skills/recipes/SKILL.md */
import {readFileSync,writeFileSync,readdirSync,existsSync,rmSync,mkdirSync,cpSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {amount,ingredientName,clock,unitNames,looseNames} from '../site/amounts.js';

const OUT='_site',BASE='https://pepedg.github.io/pp-recipes/';
const read=p=>readFileSync(p,'utf8');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cloths=[...read('site/base.css').matchAll(/\.cloth-([a-z]+)\{/g)].map(m=>m[1]);
const problems=[];

/* ---- read and check ---- */
const text=v=>typeof v==='string'&&v.trim()!=='';
const light=hex=>{const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const RECIPE=['title','original','originalLang','intro','added','minutes','servings','tags','look','ingredients','steps','source'];
const INGREDIENT=['id','name','many','short','qty','unit','loose','note','optional','no','noNote'];
const STEP=['title','text','uses','cue','timer','timerLabel','optional'];
function check(slug){
  const bad=m=>problems.push(`${slug}: ${m}`),dir=join('recipes',slug);
  const unknown=(o,allowed,where)=>Object.keys(o).filter(k=>!allowed.includes(k)).forEach(k=>bad(`${where} has an unknown field "${k}"`));
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))bad('the folder name must be lowercase letters, numbers and hyphens');
  let r;try{r=JSON.parse(read(join(dir,'recipe.json')))}catch(e){bad('recipe.json: '+e.message);return null}
  if(/TODO/.test(JSON.stringify(r)))bad('a TODO from the template is left');
  unknown(r,RECIPE,'the recipe');
  for(const k of ['title','intro'])if(!text(r[k]))bad(`"${k}" is missing`);
  if(!/^\d{4}-\d\d-\d\d$/.test(r.added))bad('"added" must be a date, such as 2026-12-28');
  if(!Number.isInteger(r.minutes)||r.minutes<1)bad('"minutes" must be the total time as a whole number');
  if(!Number.isInteger(r.servings)||r.servings<1||r.servings>12)bad('"servings" must be from 1 to 12');
  if(!Array.isArray(r.tags)||!r.tags.length)bad('add at least one tag');
  if(!!r.original!==/^[a-z]{2}$/.test(r.originalLang||''))bad('"original" (the dish in its own language) goes with "originalLang", such as "es"');
  if(r.source&&(!text(r.source.name)||!/^https:\/\//.test(r.source.url)))bad('"source" needs a name and an https url');
  const look=r.look||{};
  if(!cloths.includes(look.cloth))bad(`look.cloth must be one of ${cloths.join(', ')}`);
  for(const k of ['color','thread','accent'])if(!/^#[0-9a-f]{6}$/.test(look[k]))bad(`look.${k} must be a colour such as #2f6b4f`);
  if(/^#[0-9a-f]{6}$/.test(look.accent)&&1.05/(light(look.accent)+.05)<5.5)bad('look.accent is too light: white text on it, and it on white, must be readable');
  const ids=new Set(),used=new Set();
  if(!r.ingredients?.length||!r.steps?.length){bad('ingredients or steps are missing');return null}
  for(const i of r.ingredients){
    const w=`ingredient "${i.id}"`;unknown(i,INGREDIENT,w);
    if(!text(i.id)||ids.has(i.id))bad(`${w}: the id is missing or used twice`);ids.add(i.id);
    if(!text(i.name))bad(`${w}: no name`);
    if(!text(i.no))bad(`${w}: no Norwegian name ("no")`);
    if(!!i.note!==!!i.noNote)bad(`${w}: write the note in both languages ("note" and "noNote")`);
    if(i.qty==null){if(!looseNames.includes(i.loose))bad(`${w}: needs a "qty", or "loose" as one of: ${looseNames.join(', ')}`)}
    else if(!(i.qty>0))bad(`${w}: "qty" must be a number above 0`);
    if(i.unit&&!unitNames.includes(i.unit))bad(`${w}: unit "${i.unit}" is not in site/amounts.js (${unitNames.join(', ')})`);
  }
  r.steps.forEach((s,n)=>{
    const w=`step ${n+1}`;unknown(s,STEP,w);
    if(!text(s.title)||!text(s.text))bad(`${w}: no title or text`);
    if(s.timer!=null&&!(s.timer>0))bad(`${w}: "timer" is the number of minutes`);
    for(const u of s.uses||[]){used.add(u);if(!ids.has(u))bad(`${w}: uses "${u}", which is not an ingredient`)}
  });
  for(const id of ids)if(!used.has(id))bad(`ingredient "${id}" is not used in any step`);
  if(!existsSync(join(dir,'dish.svg')))bad('dish.svg is missing');
  else{const svg=read(join(dir,'dish.svg'));
    if(!svg.includes('viewBox="0 0 400 400"'))bad('dish.svg must have viewBox="0 0 400 400"');
    if(/<script|<image|\son\w+=|href="(?!#)/i.test(svg))bad('dish.svg may not hold scripts, pictures or links');
    if(svg.length>60000)bad('dish.svg is over 60 KB')}
  const photo=join(dir,'photo.jpg');r.photo=existsSync(photo);
  if(r.photo&&statSync(photo).size>400000)bad('photo.jpg is over 400 KB. Make it 1000 pixels wide');
  r.slug=slug;return r;
}
const recipes=readdirSync('recipes').filter(d=>statSync(join('recipes',d)).isDirectory()).map(check).filter(Boolean)
  .sort((a,b)=>b.added.localeCompare(a.added)||a.title.localeCompare(b.title));
if(problems.length){console.error(problems.join('\n'));process.exit(1)}

/* ---- write ---- */
const siteFiles=readdirSync('site').filter(f=>/\.(js|css)$/.test(f));
const v=createHash('sha256').update(siteFiles.map(f=>read(join('site',f))).join()).digest('hex').slice(0,8); // new files, new address
const time=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`;
const colors=l=>`--color:${l.color};--thread:${l.thread};--accent:${l.accent}`;
const picture=(r,base,alt)=>r.photo?`<img class="plate photo" src="${base}photo.jpg" alt="${esc(alt)}" width="400" height="400">`:`<img class="plate" src="${base}dish.svg" alt="${esc(alt)}" width="400" height="400">`;
const head=(title,description,base,css,extra='')=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" type="image/svg+xml" href="${base}assets/${v}/icon.svg">
<link rel="stylesheet" href="${base}assets/${v}/base.css">
<link rel="stylesheet" href="${base}assets/${v}/${css}">${extra}
</head>`;

function home(){
  return `${head('Recipes','Home recipes to cook from, step by step, with timers.','','home.css')}
<body>
<main>
  <header class="intro">
    <h1>Recipes</h1>
    <p>Pick a dish and cook it step by step. The timers run while you do.</p>
    <label class="find" hidden>Find a dish or an ingredient<input id="search" type="search" autocomplete="off"></label>
  </header>
${recipes.map(r=>`  <a class="dish cloth cloth-${r.look.cloth}" href="${r.slug}/" style="${colors(r.look)}" data-search="${esc([r.title,r.original,...r.tags,...r.ingredients.flatMap(i=>[i.name,i.no])].filter(Boolean).join(' '))}">
    ${picture(r,r.slug+'/','')}
    <div class="label"><h2>${esc(r.title)}</h2><span class="facts">${time(r.minutes)}</span></div>
  </a>`).join('\n')}
  <p id="none" hidden>No recipe matches that. Try one ingredient, such as garlic.</p>
</main>
<div class="tray" role="group" aria-label="Timers" hidden></div>
<script type="module" src="assets/${v}/home.js"></script>
</body>
</html>
`}

const ingredient=i=>`<li><label data-ing="${i.id}"><input type="checkbox" value="${i.id}"><span class="amount">${esc(amount(i))}</span><span><span class="name">${esc(ingredientName(i))}</span>${i.note?`<span class="note">${esc(i.note)}</span>`:''}</span></label></li>`;
function step(r,s,n){
  const uses=(s.uses||[]).map(id=>r.ingredients.find(i=>i.id===id));
  return `<li id="step-${n+1}">
        <span class="count" aria-hidden="true">${n+1}</span>
        <h3>${esc(s.title)}</h3>${s.optional?'\n        <p class="optional">Optional</p>':''}
        <p class="text">${esc(s.text)}</p>${uses.length?`
        <ul class="uses" aria-label="Ingredients in this step">${uses.map(i=>`<li data-ing="${i.id}"><span class="name">${esc(i.short||i.name)}</span> <span class="amount">${esc(amount(i))}</span></li>`).join('')}</ul>`:''}${s.cue?`
        <p class="cue"><b>${s.optional?'Good to know:':'Look for:'}</b> ${esc(s.cue)}</p>`:''}${s.timer?`
        <div class="timer" data-timer="${n}"><span class="time">${clock(s.timer*60)}</span><span class="controls"></span></div>`:''}
      </li>`}
function page(r){
  const need=r.ingredients.filter(i=>!i.optional),extra=r.ingredients.filter(i=>i.optional);
  const ld={'@context':'https://schema.org','@type':'Recipe',name:r.title,...(r.original&&{alternateName:r.original}),description:r.intro,datePublished:r.added,
    image:BASE+r.slug+(r.photo?'/photo.jpg':'/dish.svg'),totalTime:`PT${r.minutes}M`,recipeYield:`${r.servings} servings`,keywords:r.tags.join(', '),...(r.source&&{isBasedOn:r.source.url}),
    recipeIngredient:r.ingredients.map(i=>i.qty==null?`${i.name}, ${i.loose}`:`${amount(i)} ${ingredientName(i)}`),
    recipeInstructions:r.steps.map((s,n)=>({'@type':'HowToStep',name:s.title,text:s.text,url:`${BASE}${r.slug}/#step-${n+1}`}))};
  const data={slug:r.slug,servings:r.servings,ingredients:r.ingredients,steps:r.steps.map(({title,timer,timerLabel})=>({title,timer,timerLabel}))};
  const json=o=>JSON.stringify(o).replace(/</g,'\\u003c');
  return `${head(r.title,r.intro,'../','recipe.css',`\n<style>:root{${colors(r.look)}}</style>\n<script type="application/ld+json">${json(ld)}</script>`)}
<body>
<header class="hero cloth cloth-${r.look.cloth}">
  <a class="home" href="../">All recipes</a>
  <div class="wrap">
    ${picture(r,'',r.photo?r.title:`Drawing of ${r.title.toLowerCase()}, seen from above`)}
    <div class="label">
      <h1>${esc(r.title)}</h1>${r.original?`\n      <p class="original" lang="${r.originalLang}">${esc(r.original)}</p>`:''}
      <p class="lede">${esc(r.intro)}</p>
      <ul class="facts"><li>${time(r.minutes)}</li><li>${r.steps.length} steps</li>${r.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
      <button class="button" id="start" type="button">Start cooking</button>
    </div>
  </div>
</header>
<main class="wrap columns">
  <section aria-labelledby="ingredients">
    <h2 id="ingredients">Ingredients</h2>
    <div class="tools">
      <div class="servings"><button id="less" type="button" aria-label="One serving less">−</button><output id="servings">${r.servings} servings</output><button id="more" type="button" aria-label="One serving more">+</button></div>
      <div class="langs" role="group" aria-label="Language of the ingredients"><button type="button" data-lang="en" aria-pressed="true">English</button><button type="button" data-lang="no" lang="nb" aria-pressed="false">Norsk</button></div>
    </div>
    <div id="list">
      <ul>${need.map(ingredient).join('\n        ')}</ul>${extra.length?`
      <h3 lang="en">Optional</h3>
      <ul>${extra.map(ingredient).join('\n        ')}</ul>`:''}
    </div>
    <button id="untick" type="button" hidden>Clear all ticks</button>
  </section>
  <section aria-labelledby="method">
    <h2 id="method">Method</h2>
    <ol id="steps">
      ${r.steps.map((s,n)=>step(r,s,n)).join('\n      ')}
    </ol>
  </section>
</main>
${r.source?`<footer class="wrap source">Adapted from <a href="${esc(r.source.url)}">${esc(r.source.name)}</a>, in our own words.</footer>`:'<footer class="wrap source"></footer>'}
<div class="tray" role="group" aria-label="Timers" hidden></div>
<dialog id="cook" aria-label="Cooking ${esc(r.title)}">
  <div class="top cloth cloth-${r.look.cloth}"><div><span id="where" aria-live="polite"></span><button id="close" type="button">Close</button></div><span class="progress" aria-hidden="true"><span id="done"></span></span></div>
  <div id="stage"></div>
  <div class="tray" role="group" aria-label="Timers" hidden></div>
  <div class="foot"><button id="back" type="button">Back</button><button class="button" id="next" type="button">Next step</button></div>
</dialog>
<script type="application/json" id="data">${json(data)}</script>
<script type="module" src="../assets/${v}/recipe.js"></script>
</body>
</html>
`}

rmSync(OUT,{recursive:true,force:true});
const assets=join(OUT,'assets',v);
mkdirSync(assets,{recursive:true});cpSync('site',assets,{recursive:true});
writeFileSync(join(OUT,'index.html'),home());
for(const r of recipes){
  const to=join(OUT,r.slug);mkdirSync(to);
  writeFileSync(join(to,'index.html'),page(r));
  cpSync(join('recipes',r.slug,'dish.svg'),join(to,'dish.svg'));
  if(r.photo)cpSync(join('recipes',r.slug,'photo.jpg'),join(to,'photo.jpg'));
}
console.log(`${recipes.length} recipes written to ${OUT}: ${recipes.map(r=>r.slug).join(', ')}`);
