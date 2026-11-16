// Authored lateral brain silhouette and cortical folds, sampled as living particles.
// Decorative illustration, not a clinical anatomical model.
export function createBrainGeometry(count=14000){
 let seed=1937;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const points=[],edges=[];
 const outline=[[-1.16,.05],[-1.12,.32],[-.94,.57],[-.66,.76],[-.28,.88],[.12,.91],[.48,.80],[.79,.61],[1.02,.34],[1.13,.02],[1.10,-.25],[.91,-.38],[.56,-.36],[.23,-.39],[-.09,-.53],[-.38,-.56],[-.65,-.44],[-.72,-.29],[-.99,-.28],[-1.15,-.15]];
 const folds=[
 [[-1.12,.02],[-.96,.17],[-.83,.32],[-.65,.36],[-.55,.50],[-.62,.64],[-.48,.76]],
 [[-1.07,-.13],[-.89,-.09],[-.77,.02],[-.60,.10],[-.42,.13],[-.33,.26],[-.37,.43],[-.29,.59],[-.20,.84]],
 [[-.96,.43],[-.79,.48],[-.67,.57],[-.72,.67]],
 [[-.84,.06],[-.80,.21],[-.62,.25],[-.48,.21]],
 [[-.56,-.38],[-.61,-.20],[-.47,-.05],[-.23,.01],[-.08,.14],[.00,.36],[.10,.53],[.04,.69],[.13,.88]],
 [[-.23,.79],[-.08,.70],[-.14,.53],[-.19,.34]],
 [[-.37,-.43],[-.18,-.36],[-.10,-.23],[.09,-.17],[.22,.00],[.24,.20],[.36,.36],[.36,.56],[.25,.75]],
 [[-.12,-.48],[.08,-.38],[.32,-.31],[.44,-.15],[.46,.03],[.58,.20],[.61,.39],[.52,.59],[.42,.77]],
 [[.11,.55],[.24,.61],[.41,.61]],
 [[.39,.43],[.52,.48],[.70,.43],[.80,.30]],
 [[.36,-.29],[.61,-.26],[.75,-.11],[.77,.08],[.90,.20],[.86,.41]],
 [[.62,-.34],[.84,-.27],[.96,-.09],[1.02,.09],[.96,.25]],
 [[-.72,-.27],[-.51,-.23],[-.30,-.13],[-.04,-.06],[.12,.06]],
 [[-.34,.14],[-.15,.19],[-.04,.31]],
 [[.51,.04],[.68,.01],[.79,.08]],
 [[.78,-.13],[.94,-.15],[1.08,-.10]]
 ];
 function spline(nodes,closed=false,steps=14){
  const out=[],len=nodes.length;
  for(let i=0;i<(closed?len:len-1);i++)for(let j=0;j<steps;j++){
   const t=j/steps,t2=t*t,t3=t2*t;
   const a=nodes[(i-1+len)%len]||nodes[0],b=nodes[i],c=nodes[(i+1)%len],d=nodes[(i+2)%len];
   const p0=!closed&&i===0?b:a,p3=!closed&&i===len-2?c:d;
   out.push([0,1].map(k=>.5*((2*b[k])+(-p0[k]+c[k])*t+(2*p0[k]-5*b[k]+4*c[k]-p3[k])*t2+(-p0[k]+3*b[k]-3*c[k]+p3[k])*t3)));
  }
  if(!closed)out.push(nodes[len-1]);return out;
 }
 const boundary=spline(outline,true),curves=folds.map(p=>spline(p));
 function inside(x,y){let hit=false;for(let i=0,j=boundary.length-1;i<boundary.length;j=i++){const a=boundary[i],b=boundary[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit}return hit}
 function add(x,y,z,kind=0,size=.5+random()*.5){points.push({x,y,z,kind,size,phase:random()*Math.PI*2});return points.length-1}
 function cortexZ(x,y){return .30*Math.sqrt(Math.max(0,1-(x/1.24)**2-((y-.16)/.85)**2))}
 // Dense surface grain, with darker valleys tracing the authored cortical folds.
 const samples=curves.flat();
 for(let i=0;i<Math.floor(count*.68);){
  const x=random()*2.32-1.17,y=random()*1.5-.57;if(!inside(x,y))continue;
  let dist=1;for(const p of samples){const d=(x-p[0])**2+(y-p[1])**2;if(d<dist)dist=d}
  dist=Math.sqrt(dist);
  add(x,y,cortexZ(x,y)-.065*Math.exp(-dist*dist/.0006)+(random()-.5)*.05,0,(.32+random()*.5)*(dist<.018?.5:1));i++;
 }
 function strand(curve,density=3,kind=1){
  let prev=null;
  for(let j=0;j<curve.length;j++){
   const [x,y]=curve[j],z=cortexZ(x,y)+.015;
   const a=add(x,y,z,kind,.65+random()*.4);
   if(prev!==null)edges.push({a:prev,b:a,phase:j/curve.length,speed:.12,signal:false});prev=a;
   for(let k=0;k<density;k++)add(x+(random()-.5)*.018,y+(random()-.5)*.018,z+(random()-.5)*.024,kind,.38+random()*.4);
  }
 }
 curves.forEach(c=>strand(c,4));strand(boundary,4);
 // Flattened cerebellum beneath the occipital lobe, with fine parallel folia.
 for(let i=0;i<count*.10;i++){
  const a=random()*Math.PI*2,r=Math.sqrt(random());
  const x=.61+Math.cos(a)*r*.41,y=-.48+Math.sin(a)*r*.22;
  add(x,y,-.08+Math.sqrt(1-r*r)*.15,0,.35+random()*.4);
 }
 for(let row=0;row<16;row++){
  const y=-.32-row*.023,w=.40*Math.sqrt(Math.max(0,1-((y+.48)/.23)**2));
  const curve=[];for(let j=0;j<55;j++){const x=.61-w+j/54*w*2;curve.push([x,y+.03*Math.sin(j/54*Math.PI)])}strand(curve,1);
 }
 // Short tapering brainstem, angled down and back.
 for(let i=0;i<count*.055;i++){
  const t=random(),s=random()*2-1;
  add(.23+t*.19+s*(.10-t*.025),-.43-t*.55,-.10+random()*.08,0,.4+random()*.45);
 }
 for(const side of [-1,1])strand(spline([[.23+side*.10,-.43],[.28+side*.09,-.61],[.42+side*.075,-.98]]),3);
 // Long continuous routes carry light impulses through the same folded surface.
 const paths=curves.map(c=>c.map(([x,y])=>add(x,y,cortexZ(x,y)+.027,2,.4)));
 return{points,edges,paths};
}
