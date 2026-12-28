import {ZONES,REQUESTS,initial,select,add,remove,shift,allocate} from './model.mjs?v=c3c8070039b796d140fa42a1168d5fb8c6eae4f96f044500a2cc24815d370f80';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 let state=initial();const chosen=new URLSearchParams(location.search).get('request');if(chosen)state=select(state,chosen);
 const input=$('#request'),addButton=$('[data-add]'),removeButton=$('[data-remove]'),earlier=$('[data-earlier]'),later=$('[data-later]'),status=$('[data-status]'),rows=[...document.querySelectorAll('[data-row]')],cells=[...document.querySelectorAll('[data-cell]')],list=$('[data-list]');
 function render(){
  const m=allocate(state),index=state.order.indexOf(state.selected),q=REQUESTS.find(r=>r.id===state.selected);
  input.value=state.selected;$('[data-selection]').textContent=q.title+' · '+(q.type==='quiet'?'Quiet':'Movement')+' · '+q.size+' places · '+q.slots+' consecutive slots';
  addButton.disabled=index>=0;removeButton.disabled=index<0;earlier.disabled=index<=0;later.disabled=index<0||index===state.order.length-1;
  for(const [i,cell] of cells.entries()){const zi=Math.floor(i/4),t=i%4,z=ZONES[zi],n=m.load[zi][t];cell.querySelector('[data-cell-value]').textContent=n+' / '+z.capacity;cell.dataset.fill=n===z.capacity?'full':n===0?'empty':'partial';cell.querySelector('progress').value=n;cell.querySelector('progress').max=z.capacity}
  for(const [i,row] of rows.entries()){const r=REQUESTS[i],item=m.results.find(x=>x.id===r.id);row.hidden=!item;row.dataset.selected=String(state.selected===r.id);if(item){row.querySelector('[data-number]').textContent=String(state.order.indexOf(r.id)+1).padStart(2,'0');row.querySelector('[data-result]').textContent=item.zone?ZONES.find(z=>z.id===item.zone).title+' · Slots '+(item.start+1)+'–'+item.end:'Unplaced · No feasible compatible consecutive slots';row.dataset.placed=String(!!item.zone)}}
  for(const id of state.order)list.append(rows[REQUESTS.findIndex(r=>r.id===id)]);
  for(const [key,value] of Object.entries({assigned:m.assigned,unplaced:m.unplaced,used:m.used,free:m.free,total:m.total}))$('.receipts strong[data-metric-'+key+']').textContent=String(value);
  $('[data-summary]').textContent=state.order.length===0?'Empty request queue. Choose a fictional request to add.':m.unplaced?m.unplaced+' unplaced request'+(m.unplaced===1?'':'s')+' in this order. Reorder to compare outcomes.':'Every queued request is placed in this model.';
 }
 function update(next,message){state=next;render();status.textContent=message}
 input.addEventListener('input',()=>update(select(state,input.value),'Sample request selected.'));
 addButton.addEventListener('click',()=>update(add(state),'Sample request added.'));removeButton.addEventListener('click',()=>update(remove(state),'Sample request removed.'));
 earlier.addEventListener('click',()=>update(shift(state,-1),'Request moved earlier in the modeled queue.'));later.addEventListener('click',()=>update(shift(state,1),'Request moved later in the modeled queue.'));
 $('[data-reset]').addEventListener('click',()=>update(initial(),'Original synthetic queue restored.'));
 render();bench.hidden=false;
}
