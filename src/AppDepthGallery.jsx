import {asset} from './asset';
import React,{useEffect,useRef} from 'react';
import {animate,motion,useMotionValue,useReducedMotion,useTransform} from 'motion/react';

function GalleryPage({screen,index,count,rotation,active,onSelect,dragged}){
 const angle=useTransform(rotation,value=>(index*360/count-value)*Math.PI/180);
 const x=useTransform(angle,value=>Math.sin(value)*175);
 const z=useTransform(angle,value=>(Math.cos(value)-1)*180);
 const rotateY=useTransform(angle,value=>-Math.sin(value)*48);
 const scale=useTransform(angle,value=>.84+.16*(Math.cos(value)+1)/2);
 const opacity=useTransform(angle,value=>.28+.72*(Math.cos(value)+1)/2);
 const filter=useTransform(angle,value=>`blur(${((1-Math.cos(value))*2.4).toFixed(2)}px)`);
 const zIndex=useTransform(angle,value=>Math.round((Math.cos(value)+1)*50));
 return <motion.button type="button" className="app-depth-page" data-entry={screen.entry} style={{x,z,rotateY,scale,opacity,filter,zIndex}} aria-label={`View ${screen.label} screenshot`} aria-pressed={active===index} tabIndex={active===index?0:-1} onClick={()=>{if(!dragged.current)onSelect(index)}}>
  <img src={asset(`/images/${screen.image}`)} alt={`NeuroX ${screen.label.toLowerCase()} ${screen.entry?"entry on Home":"interface"} in English`} width="1206" height="2622" loading="lazy" draggable="false"/>
 </motion.button>;
}
export default function AppDepthGallery({screens,active,onSelect,onInteracting}){
 const rotation=useMotionValue(0),reduced=useReducedMotion(),controls=useRef(null),dragged=useRef(false),start=useRef(0);
 const step=360/screens.length;
 const settle=(index)=>{
  const target=index*step;
  const nearest=target+Math.round((rotation.get()-target)/360)*360;
  controls.current?.stop();
  controls.current=animate(rotation,nearest,reduced?{duration:0}:{type:'spring',stiffness:115,damping:24,mass:1.1});
 };
 useEffect(()=>{settle(active);return()=>controls.current?.stop()},[active,reduced]);
 const finish=()=>{const index=((Math.round(rotation.get()/step)%screens.length)+screens.length)%screens.length;onSelect(index);settle(index);onInteracting(false)};
 return <motion.div className="app-depth-gallery" role="group" aria-roledescription="carousel" aria-label="NeuroX app screenshots. Swipe or use arrow keys to browse." onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();onSelect((active+(e.key==='ArrowRight'?1:-1)+screens.length)%screens.length)}}}
  onPointerDown={()=>{dragged.current=false}}
  onPanStart={()=>{controls.current?.stop();start.current=rotation.get();dragged.current=true;onInteracting(true)}}
  onPan={(_,info)=>rotation.set(start.current-info.offset.x*.42)}
  onPanEnd={finish} onPointerCancel={()=>{settle(active);onInteracting(false)}}>
  <div className="app-depth-stage">{screens.map((screen,index)=><GalleryPage key={screen.image} {...{screen,index,rotation,active,onSelect,dragged}} count={screens.length}/>)}</div>
 </motion.div>;
}
