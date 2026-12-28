import {tick} from './timers.js';
tick();
const box=document.getElementById('search'),dishes=[...document.querySelectorAll('.dish')],none=document.getElementById('none');
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
box.parentElement.hidden=false;
function filter(){
  const words=plain(box.value).split(/\s+/).filter(Boolean);
  let shown=0;
  for(const d of dishes){const hit=words.every(w=>plain(d.dataset.search).includes(w));d.hidden=!hit;shown+=hit}
  none.hidden=shown>0;
}
box.addEventListener('input',filter);filter();
