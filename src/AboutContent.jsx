import {asset} from './asset';
import React from 'react';
import {Link} from 'react-router-dom';
import {Waveform,SlidersHorizontal,Flask,ArrowUpRight} from '@phosphor-icons/react';
import ScrollReveal from './ScrollReveal';
import {team} from './content';
import './about.css';
const contributions={
 'Yutong Cai':'Connects product direction, engineering insight, and the shared vision for NeuroX.',
 'Zaixi Yu':'Brings EEG hardware, signal processing, and the app experience together.',
 'Zelin Cheng':'Turns user needs and scientific evidence into practical product decisions.',
 'Ziheng Yuan':'Plans resources and finances to support sustainable product development.',
 'Zining Luo':'Connects market research and user feedback with the way NeuroX develops.'
};
const principles=[{Icon:Waveform,title:'Start with the individual',text:'Personal baselines give feedback a reference grounded in each user. Real tasks give those observations context.'},{Icon:SlidersHorizontal,title:'Keep the choice with you',text:'Feedback should inform your decisions. You choose your reminders and decide when to continue, pause, or adjust.'},{Icon:Flask,title:'Build through evidence',text:'We connect scientific input, engineering checks, and user feedback to guide product decisions and evaluate what helps in everyday use.'}];
export default function AboutContent(){return <div className="about-content">
<section className="ab-story-surface"><div className="container ab-story"><ScrollReveal className="ab-story-heading"><div><span className="ab-eyebrow">OUR STORY</span><h2>A familiar challenge<br/>A shared purpose</h2></div><div className="ab-story-copy"><p>During long study sessions, we sometimes noticed our concentration slipping only after time had passed.</p><p>That experience led us to build NeuroX: a way to bring personal state awareness into the tasks people already do. We combine engineering, design, and an understanding of everyday routines to connect awareness with practical choices.</p></div></ScrollReveal><ScrollReveal className="ab-group"><img src={asset("/images/team-group.webp")} width="1536" height="1024" alt="The NeuroX team together" loading="lazy"/></ScrollReveal></div>
<ScrollReveal className="container ab-approach"><div><span className="ab-eyebrow">OUR APPROACH</span><h2>What guides<br/>our decisions</h2><p className="ab-lead">Personal relevance, user choice, and evidence shape how we build NeuroX.</p></div><div className="ab-principles">{principles.map(({Icon,title,text})=><article key={title}><Icon weight="light" aria-hidden="true"/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></ScrollReveal></section>
<section className="ab-light ab-team-surface"><div className="container ab-team"><ScrollReveal><span className="ab-eyebrow">OUR TEAM</span><h2>Different strengths<br/>One shared direction</h2><p className="ab-lead">Hardware, software, product, operations, and user understanding come together in one team.</p></ScrollReveal><div className="ab-members">{team.map((member,i)=><ScrollReveal key={member.name} delay={i*.06} className="ab-member"><div className="ab-portrait"><img src={asset("/images/team-portrait-placeholder.webp")} alt={member.name==='Zining Luo'?'Zining Luo':'Temporary team portrait'} loading="lazy" width="1086" height="1448"/></div><span className="ab-role">{member.role}</span><h3>{member.name}</h3><p>{contributions[member.name]}</p></ScrollReveal>)}</div>
<ScrollReveal className="ab-closing-layout ab-closing"><div><h2>Get to know NeuroX</h2><p>Explore the product, or see how it fits into your everyday life.</p></div><div className="ab-links"><Link className="section-page-link" to="/product">Explore NeuroX <ArrowUpRight aria-hidden="true"/></Link><Link className="section-page-link" to="/experience">Try NeuroX <ArrowUpRight aria-hidden="true"/></Link></div></ScrollReveal></div></section>
</div>}
