import {asset} from './asset';
import React,{useEffect,useRef,useState} from 'react';
const presets=[
{name:'Red',fabric:'#c96e78',module:'#954c59'},
{name:'Orange',fabric:'#d69968',module:'#a36c43'},
{name:'Yellow',fabric:'#d6bf76',module:'#a18b48'},
{name:'Green',fabric:'#86ab8b',module:'#54785b'},
{name:'Blue',fabric:'#7b9fc7',module:'#506e99'},
{name:'Indigo',fabric:'#8587b5',module:'#575984'},
{name:'Violet',fabric:'#af8cbd',module:'#7d5e91'},
{name:'Black',fabric:'#353239',module:'#28262d'},
{name:'White',fabric:'#eceaf0',module:'#c9c7cf'}
];
const rgb=hex=>[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16));
export default function HeadbandConfigurator({activePart=0,onPartChange=()=>{}}){const [fabric,setFabric]=useState(presets[0].fabric);const [shell,setShell]=useState(presets[0].module);const [autoColor,setAutoColor]=useState(true);const [ready,setReady]=useState(false);const [failed,setFailed]=useState(false);const canvas=useRef();const source=useRef();const painted=useRef(false);
useEffect(()=>{let live=true;const img=new Image();img.onload=()=>{if(!live)return;const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);source.current={data:ctx.getImageData(0,0,img.width,img.height),width:img.width,height:img.height};setReady(true)};img.onerror=()=>live&&setFailed(true);img.src=asset('/images/headband-color-base.webp');return()=>{live=false}},[]);
useEffect(()=>{if(!ready)return;const {data,width,height}=source.current;const c=canvas.current;const previous=document.createElement('canvas');previous.width=width;previous.height=height;previous.getContext('2d').drawImage(c,0,0);if(c.width!==width||c.height!==height){c.width=width;c.height=height;}const output=new ImageData(new Uint8ClampedArray(data.data),width,height);const a=rgb(fabric),b=rgb(shell);const materialPath=new Path2D();materialPath.moveTo(1140,613);materialPath.bezierCurveTo(1138,590,1150,578,1170,570);materialPath.lineTo(1246,541);materialPath.bezierCurveTo(1261,536,1275,543,1284,554);materialPath.bezierCurveTo(1297,574,1283,603,1264,615);materialPath.lineTo(1175,650);materialPath.bezierCurveTo(1150,660,1135,643,1140,613);materialPath.closePath();const maskContext=c.getContext('2d');for(let y=0;y<height;y++){for(let x=0;x<width;x++){const i=(y*width+x)*4;const r=data.data[i],g=data.data[i+1],bl=data.data[i+2];if(!data.data[i+3])continue;
// Preserve the warm gold contacts. Only recolor the cool textile and shell material.
if(r>bl*1.15&&g>bl*1.08)continue;
const nx=x/width,ny=y/height;const enclosure=nx>.73&&nx<.85&&ny>.52&&ny<.65&&maskContext.isPointInPath(materialPath,nx*1536,ny*1024);
const target=enclosure?b:a;const shade=(.2126*r+.7152*g+.0722*bl)/(enclosure?127:163);for(let k=0;k<3;k++)output.data[i+k]=Math.min(255,target[k]*shade);
}}
const ctx=c.getContext('2d');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
if(!painted.current||reduced.matches){ctx.putImageData(output,0,0);painted.current=true;return;}
const targetCanvas=document.createElement('canvas');targetCanvas.width=width;targetCanvas.height=height;targetCanvas.getContext('2d').putImageData(output,0,0);
let frame;const started=performance.now();const duration=autoColor?2400:1100;
function animate(now){const progress=reduced.matches?1:Math.min(1,(now-started)/duration);const t=progress*progress*(3-2*progress);ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1-t;ctx.drawImage(previous,0,0);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=t;ctx.drawImage(targetCanvas,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';if(progress<1)frame=requestAnimationFrame(animate);else ctx.putImageData(output,0,0);}
frame=requestAnimationFrame(animate);return()=>cancelAnimationFrame(frame);
},[ready,fabric,shell]);
useEffect(()=>{if(!ready||!autoColor)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let index=presets.findIndex(p=>p.fabric===fabric&&p.module===shell);const timer=setInterval(()=>{if(document.hidden||reduced.matches)return;const bounds=canvas.current?.getBoundingClientRect();if(!bounds||bounds.bottom<0||bounds.top>window.innerHeight)return;index=(index+1)%presets.length;setFabric(presets[index].fabric);setShell(presets[index].module)},5000);return()=>clearInterval(timer)},[ready,autoColor]);
const current=presets.find(p=>p.fabric===fabric&&p.module===shell)?.name||'Custom';
return <div className="headband-config"><div className="hc-stage">{!ready&&<img src={asset("/images/headband-cutout.webp")} alt="NeuroX headband concept" width="1536" height="1024"/>}<canvas ref={canvas} hidden={!ready} role="img" aria-label={`NeuroX headband color preview. Textile ${fabric}; enclosure ${shell}; five gold contacts.`}/><svg className="hc-leaders" viewBox="0 0 1536 1024" aria-hidden="true"><path className={activePart===0?'is-active':''} d="M 150 860 L 150 790 L 350 690"/><path className={activePart===1?'is-active':''} d="M 768 120 L 768 285"/><path className={activePart===2?'is-active':''} d="M 1440 820 L 1440 720 L 1290 620"/></svg><div className="hc-callouts">{['Headband','Electrodes','EEG module'].map((name,i)=><button key={name} className={`hc-callout hc-callout-${i+1}`} aria-label={`Explore ${name}`} aria-pressed={activePart===i} onClick={()=>onPartChange(i)}>{i+1}</button>)}</div></div><div className="hc-colors"><div className="hc-presets" aria-label="Headband color presets">{presets.map(p=><button key={p.name} aria-label={p.name} aria-pressed={current===p.name} onClick={()=>{setAutoColor(false);setFabric(p.fabric);setShell(p.module)}} style={{'--swatch':p.fabric}}><span/></button>)}<span>{current}</span></div><div className="hc-custom"><span className="hc-custom-label">Customize</span><label><input type="color" value={fabric} onChange={e=>{setAutoColor(false);setFabric(e.target.value)}} disabled={!ready}/>Textile</label><label><input type="color" value={shell} onChange={e=>{setAutoColor(false);setShell(e.target.value)}} disabled={!ready}/>Module</label></div></div><p className="hc-preview-note">{failed?'Color preview unavailable. Please reload to try again.':'Explore color concepts · Final materials and colors may vary'}</p></div>}
