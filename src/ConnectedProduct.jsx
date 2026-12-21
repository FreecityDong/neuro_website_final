import {asset} from './asset';
import ScrollReveal from './ScrollReveal';
import React,{useEffect,useRef,useState} from 'react';
import {useReducedMotion} from 'motion/react';
import {Bluetooth,ArrowUpRight} from '@phosphor-icons/react';
import {Link} from 'react-router-dom';
import AppDepthGallery from './AppDepthGallery';

const screens=[
 {label:'Baseline',image:'app-en-baseline.webp',description:'Establish your personal reference before a session.'},
 {label:'State',image:'app-en-learning.webp',description:'View state changes during your session.'},
 {label:'Training',image:'app-en-menu.webp',entry:'training',description:'Open Attention training from Home.'},
 {label:'Recovery',image:'app-en-menu.webp',entry:'recovery',description:'Open Active recovery from Home.'},
 {label:'Review',image:'app-en-report.webp',description:'Revisit your trends and session records.'}
];
export default function ConnectedProduct(){
 const [active,setActive]=useState(0),[dragging,setDragging]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[visible,setVisible]=useState(false),[hidden,setHidden]=useState(document.hidden);
 const appRef=useRef(null),reduced=useReducedMotion();
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.3});observer.observe(appRef.current);
  const visibility=()=>setHidden(document.hidden);document.addEventListener('visibilitychange',visibility);
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',visibility)};
 },[]);
 useEffect(()=>{if(dragging||hovered||focused||!visible||hidden||reduced)return;const timer=setTimeout(()=>setActive(i=>(i+1)%screens.length),5500);return()=>clearTimeout(timer)},[active,dragging,hovered,focused,visible,hidden,reduced]);
 const screen=screens[active];
 return <section className="connected-product" aria-labelledby="connected-title"><div className="container connected-product-inner">
  <ScrollReveal className="connected-heading"><h2 id="connected-title">Your headband. Your app.<br/><span>One connected experience.</span></h2><p>Two-channel EEG, connected via Bluetooth.<br/>View your state, manage training, and review your sessions in the NeuroX app.</p><Link className="section-page-link" to="/product">Discover NeuroX <ArrowUpRight aria-hidden="true"/></Link></ScrollReveal>
  <ScrollReveal className="connected-system" delay={.12}>
   <div className="connected-headband"><img src={asset("/images/hero-round.webp")} alt="NeuroX prototype render with five gold contacts and a white module" width="1536" height="1024" loading="lazy"/><div className="connected-device-label"><h3>Two-channel EEG</h3><p>Captured by your headband.</p></div></div>
   <div className="connected-bridge" aria-label="Bluetooth connection"><span className="connection-line" aria-hidden="true"/><span className="connection-symbol"><Bluetooth weight="light" aria-hidden="true"/></span><span className="connection-line" aria-hidden="true"/><small>Bluetooth</small></div>
   <div className="connected-app" ref={appRef} onPointerEnter={()=>setHovered(true)} onPointerLeave={()=>setHovered(false)} onFocus={()=>setFocused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}><AppDepthGallery screens={screens} active={active} onSelect={setActive} onInteracting={setDragging}/><div className="connected-screen-title">{screen.label}<span>{active+1} / {screens.length}</span></div><div className="connected-screen-options connected-carousel-dots" role="group" aria-label="App interface previews">{screens.map((s,i)=><button key={s.label} type="button" aria-pressed={active===i} aria-label={`Show ${s.label} preview`} onClick={()=>setActive(i)}><span/></button>)}</div><p className="connected-app-description" aria-live={hovered||focused?"polite":"off"}>{screen.description}</p></div>
  </ScrollReveal>
 </div></section>;
}
