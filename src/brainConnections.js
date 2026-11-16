// Local links only: avoids a web of long chords across the brain silhouette.
export function createConnections(samples){
 const cell=.18,buckets=new Map(),nodes=[],lines=[],signals=[];
 const key=(x,y,z)=>`${x},${y},${z}`;
 for(let i=0;i<samples.length;i+=6*24){
  const p=Array.from(samples.subarray(i,i+6)),id=nodes.length;
  nodes.push(p);const k=key(...p.slice(0,3).map(v=>Math.floor(v/cell)));
  if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(id);
 }
 for(let a=0;a<nodes.length;a++){
  const p=nodes[a],grid=p.slice(0,3).map(v=>Math.floor(v/cell)),near=[];
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
   for(const b of buckets.get(key(grid[0]+x,grid[1]+y,grid[2]+z))||[]){
    if(b<=a)continue;const q=nodes[b],d=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
    if(d>.065&&d<.19&&p[3]*q[3]+p[4]*q[4]+p[5]*q[5]>.1)near.push({b,d});
   }
  }
  near.sort((a,b)=>a.d-b.d);
  for(const {b} of near.slice(0,1)){
   const q=nodes[b];lines.push(...p,...q);
   if(a%5===0)signals.push(...p,...q,(a*.61803398875)%1);
  }
 }
 return {lines:new Float32Array(lines),signals:new Float32Array(signals)};
}
