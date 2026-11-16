import React,{useEffect,useRef,useState} from 'react';
import './use-cases.css';
export default function SectionNavigation({items,label,trailing}){
 const [active,setActive]=useState(items[0].id);
 const navigation=useRef(null);
 useEffect(()=>{
  let frame=0;
  const update=()=>{frame=0;let current=items[0].id;const guide=innerHeight*.38;for(const {id} of items){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=guide)current=id;}setActive(current);};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)};
 },[items]);
 useEffect(()=>{const nav=navigation.current;const item=nav?.querySelector('[aria-current]');if(!nav||!item||nav.scrollWidth<=nav.clientWidth)return;const offset=item.offsetLeft-nav.offsetLeft;nav.scrollTo({left:Math.max(0,offset-nav.clientWidth/2+item.offsetWidth/2),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});},[active]);
 return <nav ref={navigation} className={`container uc-navigation ${trailing?'':'section-navigation-four'}`} aria-label={label} style={!trailing?{'--section-count':items.length}:undefined}>{items.map(({id,name,Icon})=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined} onClick={event=>{event.preventDefault();setActive(id);document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});window.history.replaceState(null,'',`#${id}`)}}><Icon weight="light" aria-hidden="true"/><span>{name}</span><span aria-hidden="true">↓</span></a>)}{trailing}</nav>;
}
