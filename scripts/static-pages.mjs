import {readFile,writeFile,mkdir} from 'node:fs/promises';
const base=await readFile('dist/index.html','utf8');
const pages={
 product:['The NeuroX Product','Discover how NeuroX connects personal baselines, task feedback, focus exercises, active recovery, and review.'],
 scenarios:['Study, Work & Training with NeuroX','Explore NeuroX workflows for studying, focused work, esports, Go, archery, and recovery practice.'],
 'how-it-works':['How NeuroX Works','Follow a NeuroX session from headband connection and personal baseline to task feedback, saving, and review.'],
 about:['About the NeuroX Team','Meet the five students building NeuroX from a shared challenge during long study sessions.'],
 experience:['Register Your Interest in NeuroX','Explore participation in NeuroX and prepare a local interest draft.'],
 privacy:['Privacy & Data at NeuroX','Learn about local session records and how this website handles interest drafts.']
};
for(const [path,[title,desc]] of Object.entries(pages)){
 await mkdir(`dist/${path}`,{recursive:true});
 await writeFile(`dist/${path}/index.html`,base.replace(/<title>.*?<\/title>/,`<title>${title.replaceAll('&','&amp;')}</title>`).replace(/name="description" content="[^"]*"/,`name="description" content="${desc.replaceAll('&','&amp;')}"`));
}
await writeFile('dist/404.html',base);
console.log(`Prepared ${Object.keys(pages).length} direct-entry routes and 404 fallback.`);
