import {asset} from './asset';
import React,{useEffect,useRef} from 'react';
import {createConnections} from './brainConnections';

// Real 3D surface samples, projected and lit on the GPU. Geometry credits below.
const vertex=`
attribute vec3 position;attribute vec3 normal;attribute vec3 destination;attribute vec3 destinationNormal;attribute float phase;
uniform float scale;uniform vec2 rotation;uniform float aspect;uniform float time;uniform float dpr;uniform vec2 pointer;uniform float heat;uniform mediump float mode;
varying float light;varying float glow;varying float pulse;
void main(){
 float progress=fract(time*(.17+phase*.13)+phase);
 vec3 origin=(mode>1.5&&mode<2.5)?mix(position,destination,progress):position;
 vec3 surfaceNormal=(mode>1.5&&mode<2.5)?mix(normal,destinationNormal,progress):normal;
 float a=rotation.x,b=rotation.y;
 mat3 yaw=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
 mat3 pitch=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
 vec3 p=pitch*yaw*origin;vec3 n=normalize(pitch*yaw*surfaceNormal);
 float depth=3.6-p.z;
 vec2 screen=p.xy*2.65*scale/vec2(aspect,1.)/depth;
 vec2 delta=(screen-pointer)*vec2(aspect,1.);
 float h=exp(-dot(delta,delta)*19.)*heat;
 vec2 direction=delta/(length(delta)+.04);
 // A small repulsion and curl fade out with the smoothed interaction strength.
 p.xy+=(direction*.09+vec2(-direction.y,direction.x)*.045)*h;
 gl_Position=vec4(p.xy*2.65*scale/vec2(aspect,1.),(depth-2.)/3.,depth);
 light=clamp((p.z+1.)*.5,.0,1.);
 glow=h;
 pulse=.5+.5*sin(origin.x*8.+origin.y*5.+origin.z*7.-time*1.1);
 float size=mode>2.5?7.:mode>1.5?18.+light*6.:1.15+light*.65+glow*.5;
 gl_PointSize=clamp(size*dpr*3.0/depth,1.,26.*dpr);
}`;
const fragment=`precision mediump float;uniform mediump float mode;uniform vec3 tint;varying float light;varying float glow;varying float pulse;
void main(){
 if(mode>.5&&mode<1.5){gl_FragColor=vec4(mix(tint,vec3(1.),.12),.10+light*.22+glow*.20);return;}
 float r=length(gl_PointCoord-.5);if(r>.5)discard;
 if(mode>2.5){gl_FragColor=vec4(tint,exp(-r*r*24.)*(.012+light*.023));return;}
 if(mode>1.5){float halo=exp(-r*r*19.);float core=1.-smoothstep(.035,.16,r);gl_FragColor=vec4(mix(tint,mix(tint,vec3(1.),.88),core),(.65+light*.35)*halo);return;}
 vec3 base=mix(tint*.8,mix(tint,vec3(1.),.48),light);
 base=mix(base,mix(tint,vec3(1.),.85),glow*.65);
 float alpha=(.30+light*.53+glow*.17)*(.93+pulse*.07)*(1.-smoothstep(.20,.5,r));
 gl_FragColor=vec4(base,alpha);}`;
export default function BrainField({color=[.15,.64,1.],scale=1}){
 const canvasRef=useRef(null),hostRef=useRef(null),appearance=useRef({color,scale}),redraw=useRef(null);
 useEffect(()=>{appearance.current={color,scale};redraw.current?.()},[color,scale]);
 useEffect(()=>{
  const canvas=canvasRef.current,host=hostRef.current;
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!gl)return;
  let dead=false,frame=0,last=0,time=0,visible=true,loaded=false,count=0,lineCount=0,signalCount=0;
  let yaw=-.55,pitch=.17,targetYaw=yaw,targetPitch=pitch,width=500,height=470,dpr=1;
  const tint=[...appearance.current.color];
  let pointer=[-9,-9],heat=0,targetHeat=0,dragging=false,lastX=0,lastY=0;
  const media=matchMedia('(prefers-reduced-motion: reduce)');let reduced=media.matches;
  const abort=new AbortController();
  function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error("Brain shader",gl.getShaderInfoLog(s));gl.deleteShader(s);return null}return s}
  const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);if(!vs||!fs)return;
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){console.error("Brain program",gl.getProgramInfoLog(program));gl.deleteShader(vs);gl.deleteShader(fs);gl.deleteProgram(program);return}
  gl.useProgram(program);
  const buffer=gl.createBuffer(),lineBuffer=gl.createBuffer(),signalBuffer=gl.createBuffer();
  const attrs=Object.fromEntries(['position','normal','destination','destinationNormal','phase'].map(k=>[k,gl.getAttribLocation(program,k)]));
  function bind(buf,signal=false){gl.bindBuffer(gl.ARRAY_BUFFER,buf);
   for(const [name,offset,size] of [['position',0,3],['normal',12,3],['destination',24,3],['destinationNormal',36,3],['phase',48,1]]){
    const a=attrs[name];if(a<0)continue;
    if(signal||offset<24){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,signal?52:24,offset)}else{gl.disableVertexAttribArray(a);gl.vertexAttrib1f(a,0)}
   }
  }
  const u=Object.fromEntries(['rotation','aspect','time','dpr','pointer','heat','mode','tint','scale'].map(k=>[k,gl.getUniformLocation(program,k)]));
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  function draw(dt=0){if(!loaded||dead)return;
   // Continuous rotation: one revolution in about 12 seconds; pause while dragging.
   if(!reduced&&!dragging){targetYaw+=dt*Math.PI/6;}
   const ease=dt?1-Math.exp(-dt*8):1;
   yaw+=(targetYaw-yaw)*ease;pitch+=(targetPitch-pitch)*ease;heat+=(targetHeat-heat)*(dt?1-Math.exp(-dt*3):1);
   if(!reduced)time+=dt;
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   const colorEase=reduced?1:1-Math.exp(-dt*1.5);
   for(let i=0;i<3;i++)tint[i]+=(appearance.current.color[i]-tint[i])*colorEase;
   gl.uniform3fv(u.tint,tint);gl.uniform1f(u.scale,appearance.current.scale);
   gl.uniform2f(u.rotation,yaw,pitch);
   gl.uniform1f(u.aspect,width/height);gl.uniform1f(u.time,time);gl.uniform1f(u.dpr,dpr);gl.uniform2f(u.pointer,...pointer);gl.uniform1f(u.heat,heat);
   bind(lineBuffer);gl.uniform1f(u.mode,1);gl.drawArrays(gl.LINES,0,lineCount);
   bind(buffer);gl.uniform1f(u.mode,3);gl.drawArrays(gl.POINTS,0,count);
   gl.uniform1f(u.mode,0);gl.drawArrays(gl.POINTS,0,count);
   bind(signalBuffer,true);gl.uniform1f(u.mode,2);gl.drawArrays(gl.POINTS,0,signalCount);
  }
  redraw.current=()=>{if(reduced)draw()};
  function tick(now){frame=0;if(dead||!visible||document.hidden||reduced)return;if(!last)last=now;if(now-last>=30){draw(Math.min(.05,(now-last)/1000));last=now}frame=requestAnimationFrame(tick)}
  function start(){if(!dead&&loaded&&visible&&!document.hidden&&!reduced&&!frame){last=0;frame=requestAnimationFrame(tick)}}
  function stop(){cancelAnimationFrame(frame);frame=0;last=0}
  function resize(){const r=host.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;gl.viewport(0,0,canvas.width,canvas.height);draw();start()}
  function move(e){const r=canvas.getBoundingClientRect();pointer=[(e.clientX-r.left)/width*2-1,1-(e.clientY-r.top)/height*2];targetHeat=1;
   if(dragging){targetYaw+=(e.clientX-lastX)*.009;targetPitch=Math.max(-1.25,Math.min(1.25,targetPitch+(e.clientY-lastY)*.007));lastX=e.clientX;lastY=e.clientY}
   if(reduced)draw();
  }
  function down(e){dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);move(e)}
  function up(e){dragging=false;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)}
  function leave(){targetHeat=0;if(reduced)draw()}
  function key(e){if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home'){targetYaw=-.55;targetPitch=.17}else if(e.key==='ArrowLeft')targetYaw-=.16;else if(e.key==='ArrowRight')targetYaw+=.16;else targetPitch=Math.max(-1.25,Math.min(1.25,targetPitch+(e.key==='ArrowUp'?-.12:.12)));if(reduced)draw()}
  function visibility(){if(document.hidden)stop();else start()}
  function preference(e){reduced=e.matches;if(reduced){stop();draw()}else start()}
  const ro=new ResizeObserver(resize);ro.observe(host);
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){draw();start()}else stop()});io.observe(host);
  const events={pointermove:move,pointerdown:down,pointerup:up,pointercancel:up,pointerleave:leave,keydown:key};
  for(const [name,fn] of Object.entries(events))canvas.addEventListener(name,fn);
  document.addEventListener('visibilitychange',visibility);media.addEventListener('change',preference);
  fetch(asset('/models/brain-particles.bin'),{signal:abort.signal}).then(r=>{if(!r.ok)throw Error('Brain asset unavailable');return r.arrayBuffer()}).then(data=>{if(dead)return;const samples=new Float32Array(data);const {lines,signals}=createConnections(samples);
   const sparse=samples;
   count=sparse.length/6;lineCount=lines.length/6;signalCount=signals.length/13;
   for(const [buf,data] of [[buffer,sparse],[lineBuffer,lines],[signalBuffer,signals]]){gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)}loaded=true;resize()}).catch(e=>{if(e.name!=='AbortError')console.warn('Brain visualization unavailable',e)});
  resize();
  return()=>{redraw.current=null;dead=true;abort.abort();stop();ro.disconnect();io.disconnect();for(const [name,fn] of Object.entries(events))canvas.removeEventListener(name,fn);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',preference);gl.deleteBuffer(buffer);gl.deleteBuffer(lineBuffer);gl.deleteBuffer(signalBuffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)};
 },[]);
 return <div className="brain-field" ref={hostRef}><canvas ref={canvasRef} tabIndex={0} role="img" aria-label="Interactive 3D particle brain. Drag or use arrow keys to rotate. Home resets the view."/></div>;
}
