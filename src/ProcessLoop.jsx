import ScrollReveal from './ScrollReveal';
import React,{useEffect,useRef,useState} from 'react';
import {animate,useAnimationFrame,useMotionValue,useMotionValueEvent,useReducedMotion} from 'motion/react';
import {Waveform,SlidersHorizontal,ArrowCounterClockwise,ArrowUpRight,HeadCircuit} from '@phosphor-icons/react';
import {Link} from 'react-router-dom';

const steps=[
 {name:'Understand',Icon:Waveform,description:'Start with your own baseline. Follow sustained changes relative to your personal reference.'},
 {name:'Adjust',Icon:SlidersHorizontal,description:'Choose your response: keep going, take a break, or try a focus or recovery exercise.'},
 {name:'Reflect',Icon:ArrowCounterClockwise,description:'Review your trends, actions, and experience to inform your next session.'}
];
// A filled ribbon varies radially along its length; the wave travels through it.
function LoopBeam({progress,running,reduced}){
 const pathRef=useRef(null),phaseRef=useRef(0);
 const render=(phase)=>{
  const outer=[],inner=[],count=72;
  for(let i=0;i<=count;i++){
   const t=i/count,angle=-Math.PI/2+(-progress.get()/100+(t-.5)*.18)*Math.PI*2;
   const taper=Math.pow(Math.sin(Math.PI*t),.45);
   const width=(4.6+2.8*Math.sin(t*Math.PI*10-phase))*taper;
   outer.push(`${(300+(220+width/2)*Math.cos(angle)).toFixed(2)},${(300+(220+width/2)*Math.sin(angle)).toFixed(2)}`);
   inner.unshift(`${(300+(220-width/2)*Math.cos(angle)).toFixed(2)},${(300+(220-width/2)*Math.sin(angle)).toFixed(2)}`);
  }
  pathRef.current?.setAttribute('d',`M${outer.join(' L')} L${inner.join(' L')} Z`);
 };
 useEffect(()=>{render(phaseRef.current)},[reduced]);
 useMotionValueEvent(progress,'change',()=>render(phaseRef.current));
 useAnimationFrame((_,delta)=>{if(!running||reduced)return;phaseRef.current+=Math.min(delta,50)*.0026;render(phaseRef.current)});
 return <path ref={pathRef} className="loop-wave-ribbon"/>;
}
function StageSymbol({index}){
 if(index===0)return <span className="stage-wave">{[.3,.65,1,.52,.82,.38,.58].map((height,i)=><i key={i} style={{'--bar-height':height,'--bar-delay':`${i*-.19}s`}}/>)}</span>;
 if(index===1)return <span className="stage-tune"><i/><i/><i/></span>;
 return <span className="stage-reflect"><ArrowCounterClockwise weight="light"/><i/><i/></span>;
}
export default function ProcessLoop(){
 const [active,setActive]=useState(0),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[held,setHeld]=useState(0),[visible,setVisible]=useState(false),[hidden,setHidden]=useState(document.hidden);
 const sectionRef=useRef(null),offsets=useRef([0,0,0,100]);
 const progress=useMotionValue(0),reduced=useReducedMotion();

 useEffect(()=>{
  const segments=['M300 80 A220 220 0 0 1 490.526 410','M490.526 410 A220 220 0 0 1 109.474 410','M109.474 410 A220 220 0 0 1 300 80'];
  const lengths=segments.map(d=>{const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);return path.getTotalLength()});
  const total=lengths.reduce((a,b)=>a+b,0);offsets.current=[0,-lengths[0]/total*100,-(lengths[0]+lengths[1])/total*100,-100];
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});observer.observe(sectionRef.current);
  const visibility=()=>setHidden(document.hidden);document.addEventListener('visibilitychange',visibility);
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',visibility)};
 },[]);
 useEffect(()=>{if(!held)return;const timer=setTimeout(()=>setHeld(0),8000);return()=>clearTimeout(timer)},[held]);
 useEffect(()=>{
  progress.set(offsets.current[active]);
  if(hovered||focused||held||!visible||hidden||reduced)return;
  // One timeline controls the light's arrival, highlighted node and explanatory text.
  const controls=animate(progress,offsets.current[active+1],{delay:2.2,duration:1.8,ease:'easeInOut',onComplete:()=>setActive(stage=>(stage+1)%steps.length)});
  return()=>controls.stop();
 },[active,hovered,focused,held,visible,hidden,reduced,progress]);
 const select=(index)=>{setActive(index);progress.set(offsets.current[index])};
 return <section ref={sectionRef} className="home-process process-loop-section container" aria-labelledby="process-title">
  <ScrollReveal className="process-loop-heading"><h2 id="process-title">Understand. <br/>Adjust. <br/><span>Reflect.</span></h2><Link className="section-page-link" to="/how-it-works">See how it works <ArrowUpRight aria-hidden="true"/></Link></ScrollReveal>
  <ScrollReveal delay={.12} className="process-loop-experience" onPointerEnter={()=>setHovered(true)} onPointerLeave={()=>setHovered(false)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
   <div className="process-loop-diagram" data-stage={active} data-running={visible&&!hidden} role="group" aria-label="A repeating cycle: Understand, Adjust, Reflect, then Understand again">
    <svg className="process-loop-path" viewBox="0 0 600 600" aria-hidden="true">
     <path className="loop-track" d="M300 80 A220 220 0 0 1 490.526 410 A220 220 0 0 1 109.474 410 A220 220 0 0 1 300 80Z"/>
     <LoopBeam progress={progress} running={visible&&!hidden} reduced={reduced}/>
    </svg>
    <div className="process-loop-centre" aria-hidden="true"><div className="loop-core"><span className="core-aura"/><span className="core-sphere"><HeadCircuit weight="light"/></span></div></div>
    {steps.map(({name},i)=><button type="button" key={name} className={`process-loop-node loop-node-${i} ${active===i?'is-active':''}`} onPointerEnter={()=>select(i)} onClick={()=>{select(i);setHeld(Date.now())}} onFocus={e=>{if(e.currentTarget.matches(':focus-visible')){setFocused(true);select(i)}}} aria-pressed={active===i} aria-controls="process-loop-description"><span className="loop-node-icon" aria-hidden="true"><span className="node-orbit"/><StageSymbol index={i}/></span><span>{name}</span></button>)}
   </div>
   <div className="process-loop-description" id="process-loop-description" aria-live={hovered||focused||held?"polite":"off"} aria-atomic="true"><p key={active}>{steps[active].description}</p></div>
  </ScrollReveal>
 </section>;
}
