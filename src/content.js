export const modules = [
 {name:'Personal Baselines',short:'Your own starting point.',text:'Create, save, and select a personal reference for compatible sessions.',image:'app-en-baseline.webp',icon:'baseline'},
 {name:'Focus Training',short:'Make room for practice.',text:'Explore four interactive exercises that pair task-performance records with EEG observations.',image:'app-en-menu.webp',entry:'training',icon:'focus'},
 {name:'Learning Monitoring',short:'Stay aware as you work.',text:'Follow sustained study or focused work, with trends, reminders, and adjustment records in one session.',image:'app-en-learning.webp',icon:'book'},
 {name:'Competitive Training',short:'Respect the rhythm.',text:'Use stage-based workflows for esports, Go, and archery, with comparisons in appropriate stages.',image:'app-en-competition.webp',icon:'target'},
 {name:'Active Recovery',short:'A little space to reset.',text:'Explore breathing, attention-focusing, and relaxation through demonstrations and guided or independent practice.',image:'app-en-menu.webp',entry:'recovery',icon:'leaf'},
];
export const scenarios = [
 {id:'study',label:'Study',title:'Your next chapter.\nA little more awareness.',text:'Reading, revision, and problem-solving take sustained effort. Observe changes, record the breaks you choose, and return to the whole session in your review.',detail:'Follow changes during reading, revision, and problem-solving. Review your session alongside reminders and the breaks you chose to take.',image:'muse-study.webp',icon:'book',cta:'Explore study'},
 {id:'work',label:'Focused work',title:'Space for thought.\nFeedback on your terms.',text:'Writing, coding, and analysis need room for uninterrupted thinking. Choose your reminder settings and review trends alongside your work and adjustments.',detail:'Use the learning-monitoring workflow for focused work. You decide whether to keep going, pause, or record an adjustment.',image:'mendi-work.webp',icon:'work',cta:'Explore focused work'},
 {id:'training',label:'Competitive training',title:'Find your rhythm.\nThen reflect on it.',text:'Preparation, performance, breaks, and recovery each have a different rhythm. Follow stage-based workflows for esports, Go, and archery.',detail:'Use task stages to give observations context. Archery action stages use observation curves rather than state comparisons.',image:'mendi-training.webp',icon:'target',cta:'Explore training'}
];
export const steps=[
 {title:'Connect & prepare',short:'Prepare',text:'Connect your headband and check that the app is receiving usable data. Establish a valid baseline or select a compatible saved reference.'},
 {title:'Begin your task',short:'Begin',text:'Choose a supported task and complete its signal check. Start your session with the reminder settings that suit you.'},
 {title:'Choose your next step',short:'Adjust',text:'A sustained change can prompt a gentle reminder. Keep going, take a break, or record a breathing or posture adjustment.'},
 {title:'Save & reflect',short:'Review',text:'End and save the task. Review trends, usable data, and events together. Start a separate recovery session whenever you choose.'}
];
export const team=[
 {name:'Yutong Cai',image:'team-yutong-cai.webp',role:'CEO',bio:'Leads product direction and competition strategy, drawing on experience in physics research, engineering projects, and entrepreneurship competitions.'},
 {name:'Zaixi Yu',image:'team-zaixi-yu.webp',role:'CTO',bio:'Leads hardware-software integration and algorithm development, connecting signal collection with the app experience.'},
 {name:'Zelin Cheng',image:'team-zelin-cheng.webp',role:'CPO',bio:'Turns user needs and scientific evidence into practical product requirements.'},
 {name:'Ziheng Yuan',image:'team-ziheng-yuan.webp',role:'CFO',bio:'Manages budgeting and financial planning to support each stage of development.'},
 {name:'Zining Luo',image:'team-zining-luo.webp',role:'CMO',bio:'Leads market research and user validation, bringing feedback into product decisions.'}
];
export const faqs=[
 ['What can I try at this stage?','NeuroX is a prototype built around a commercial two-channel EEG headband and an iPhone app. Its software includes personal baselines, learning monitoring, competitive training, focus exercises, and active recovery. Participation arrangements will be discussed when enquiries open.'],
 ['Does NeuroX read my thoughts?','No. NeuroX works with EEG signals and changes relative to a personal reference. It does not read specific thoughts, memories, or intentions.'],
 ['Do I need a new baseline every time?','You can select and reuse a saved baseline under compatible conditions. Establish a new one when needed, and complete the signal check before starting your task.'],
 ['Can I turn reminders off?','Yes. The app offers adjustable reminder channels and a silent option. You decide whether to continue, pause, or make an adjustment.'],
 ['Does it guarantee better grades or performance?','No. Improvements in efficiency, focus, and recovery are goals we plan to evaluate through user testing. Initial device connectivity and software checks do not establish those benefits.'],
 ['Do I need a subscription?','Our planned model includes core local functions with the hardware. Optional annual subscriptions would add longer-term analysis and advanced reports. Final service details will be announced when available.'],
 ['Is NeuroX available on Android or the web?','The current full prototype experience is on iPhone. Android and web work currently focuses on device connection and data collection, rather than the complete experience.'],
 ['Is this a medical device?','NeuroX is being developed as a non-medical personal state-management and training tool. It is not intended to diagnose or treat a medical condition.']
];
