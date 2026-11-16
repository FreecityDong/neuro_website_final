import React from 'react';
import {motion,useReducedMotion} from 'motion/react';

// Reveal content, not section backgrounds, so chapter transitions stay stationary.
export default function ScrollReveal({children,delay=0,className='',...props}){
 const reduced=useReducedMotion();
 return <motion.div {...props} className={`scroll-reveal ${className}`} initial={reduced?false:{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:reduced?0:1.8,delay:reduced?0:delay*3,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
