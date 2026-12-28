export const ZONES=Object.freeze([{id:'lawn',title:'Common Lawn',capacity:8,types:['quiet','move']},{id:'court',title:'Painted Court',capacity:6,types:['move']},{id:'nook',title:'Reading Nook',capacity:4,types:['quiet']}].map(z=>Object.freeze({...z,types:Object.freeze(z.types)})));
export const REQUESTS=Object.freeze([{id:'a',title:'Request A',type:'quiet',size:4,slots:2},{id:'b',title:'Request B',type:'move',size:6,slots:2},{id:'c',title:'Request C',type:'quiet',size:5,slots:2},{id:'d',title:'Request D',type:'move',size:8,slots:2},{id:'e',title:'Request E',type:'quiet',size:4,slots:2},{id:'f',title:'Request F',type:'move',size:6,slots:2}].map(Object.freeze));
const known=id=>REQUESTS.some(r=>r.id===id);
export function initial(){return {order:['a','b','c','d'],selected:'d'}}
export function select(s,id){return known(id)?{...s,selected:id}:s}
export function add(s){return known(s.selected)&&!s.order.includes(s.selected)?{...s,order:[...s.order,s.selected]}:s}
export function remove(s){return s.order.includes(s.selected)?{...s,order:s.order.filter(id=>id!==s.selected)}:s}
export function shift(s,d){const i=s.order.indexOf(s.selected),j=i+d;if(i<0||![-1,1].includes(d)||j<0||j>=s.order.length)return s;const order=[...s.order];[order[i],order[j]]=[order[j],order[i]];return {...s,order}}
export function allocate(s){
 const load=ZONES.map(()=>[0,0,0,0]),results=[];
 for(const id of s.order){const r=REQUESTS.find(q=>q.id===id);let result=null;
  for(let start=0;start<=4-r.slots&&!result;start++)for(let zi=0;zi<ZONES.length&&!result;zi++){const z=ZONES[zi];if(!z.types.includes(r.type)||r.size>z.capacity)continue;let fits=true;for(let t=start;t<start+r.slots;t++)if(load[zi][t]+r.size>z.capacity)fits=false;if(fits){for(let t=start;t<start+r.slots;t++)load[zi][t]+=r.size;result={id,zone:z.id,start,end:start+r.slots,size:r.size}}}
  results.push(result||{id,zone:null});
 }
 const assigned=results.filter(r=>r.zone).length,used=load.flat().reduce((n,v)=>n+v,0),total=ZONES.reduce((n,z)=>n+4*z.capacity,0);
 return {results,load,assigned,unplaced:results.length-assigned,used,total,free:total-used};
}
