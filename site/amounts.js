/* Amounts: scaling, rounding and units. Used by the build and by the page, so both show the same. */
const UNITS={
  g:{step:5},ml:{step:10},tbsp:{step:.5,no:'ss'},tsp:{step:.25,no:'ts'},
  clove:{step:.5,many:'cloves',no:'fedd',noMany:'fedd'},slice:{step:1,many:'slices',no:'skive',noMany:'skiver'},
  can:{step:.5,many:'cans',no:'boks',noMany:'bokser'},handful:{step:.5,many:'handfuls',no:'neve',noMany:'never'},
  pinch:{step:1,many:'pinches',no:'klype',noMany:'klyper'},kg:{step:.05},l:{step:.05},dl:{step:.5},cm:{step:1}
};
const LOOSE_NO={'to taste':'etter smak','a few drops':'noen dråper','a drizzle':'litt','a little':'litt'};
export const unitNames=Object.keys(UNITS),looseNames=Object.keys(LOOSE_NO);

const FRACTIONS={.25:'¼',.5:'½',.75:'¾'};
function number(v,step){
  if(step===.05)return String(+v.toFixed(2));
  const whole=Math.floor(v),part=FRACTIONS[+(v-whole).toFixed(2)]||'';
  return (whole||!part?whole:'')+part;
}
export function scaled(ing,factor){
  const step=ing.unit?UNITS[ing.unit].step:.5;
  return Math.max(step,Math.round(ing.qty*factor/step)*step);
}
export function amount(ing,factor=1,lang='en'){
  if(ing.qty==null)return lang==='no'?LOOSE_NO[ing.loose]:ing.loose;
  const v=scaled(ing,factor),u=UNITS[ing.unit],step=u?u.step:.5;
  let unit='';
  if(u){unit=lang==='no'?(v>1&&u.noMany)||u.no||ing.unit:(v>1&&u.many)||ing.unit}
  const n=number(v,step);
  return unit?`${lang==='no'?n.replace('.',','):n}\u00a0${unit}`:n;
}
export function ingredientName(ing,factor=1,lang='en'){
  if(lang==='no')return ing.no;
  return ing.many&&scaled(ing,factor)>1?ing.many:ing.name;
}
export function clock(seconds){
  const s=Math.max(0,Math.ceil(seconds)),h=Math.floor(s/3600),two=n=>String(n).padStart(2,'0');
  return (h?`${h}:${two(Math.floor(s/60)%60)}`:Math.floor(s/60))+':'+two(s%60);
}
