import {useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import {Menu,X,Github,Linkedin,Mail,Download,ArrowRight,ExternalLink,Eye,Award,GraduationCap,ShieldCheck,Leaf,Home,Lock,ScanSearch,FileLock,Wallet,Send,Sparkles,Boxes} from 'lucide-react';
import {profile,skills,projects,internships,certs,achievements} from './data';

const NAV=['Home','About','Education','Skills','Projects','Internships','Certifications','Achievements','Contact'];
const ICONS={shield:ShieldCheck,leaf:Leaf,home:Home,lock:Lock,scan:ScanSearch,file:FileLock,wallet:Wallet};
const Orbs=()=>(<div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"><div className="orb -left-20 top-10 h-96 w-96 bg-[#F4B8A8]"/><div className="orb right-0 top-1/3 h-[28rem] w-[28rem] bg-[#E9A5B4]" style={{animationDelay:'-5s'}}/><div className="orb bottom-0 left-1/3 h-80 w-80 bg-[#EBC48F]" style={{animationDelay:'-9s'}}/></div>);
const Marquee=()=>{const all=Object.values(skills).flat();return(<div className="overflow-hidden py-6" aria-hidden><div className="marquee">{[...all,...all].map((s,i)=><span key={i} className="glass whitespace-nowrap rounded-full px-5 py-2 text-sm text-lav-700">{s}</span>)}</div></div>)};
const Reveal=({children,delay=0,className=''})=>(<motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay}}>{children}</motion.div>);
const Sec=({id,eyebrow,title,children,className=''})=>(
  <section id={id.toLowerCase()} className={`mx-auto max-w-6xl px-5 py-20 md:py-28 ${className}`}>
    <Reveal><p className="text-xs uppercase tracking-[.3em] text-lav-500">{eyebrow}</p>
    <h2 className="gold-text mt-2 font-serif text-4xl md:text-6xl">{title}</h2><div className="mt-3 h-0.5 w-20 rounded gold-bg"/></Reveal>
    <div className="mt-10">{children}</div>
  </section>);

function Nav(){
  const [open,setOpen]=useState(false);
  return(<header className="fixed inset-x-0 top-0 z-40"><nav className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5" aria-label="Main">
    <a href="#home" className="font-serif text-lg">Sakshi<span className="text-lav-500"> Atole</span></a>
    <ul className="hidden gap-5 text-sm lg:flex">{NAV.slice(1).map(n=><li key={n}><a className="text-ink/70 transition hover:text-lav-700" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
    <button className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </nav>
  <AnimatePresence>{open&&<motion.ul initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="glass mx-4 mt-2 rounded-3xl p-4 lg:hidden">
    {NAV.map(n=><li key={n}><a onClick={()=>setOpen(false)} className="block rounded-xl px-3 py-2.5 hover:bg-lav-100" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</motion.ul>}</AnimatePresence></header>);
}

function Hero(){
  const chips=[['Blockchain',Boxes,'top-6 -left-4 md:-left-12'],['Cybersecurity',ShieldCheck,'top-1/2 -right-3 md:-right-10'],['Software Dev',Sparkles,'bottom-10 -left-2 md:-left-10']];
  return(<section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-32 md:grid-cols-[1.15fr_.85fr] md:pt-40">
    <div>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} className="glass inline-block rounded-full px-4 py-1.5 text-xs tracking-widest text-lav-700">WELCOME TO MY PORTFOLIO</motion.p>
      <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.1}} className="mt-6 font-serif text-4xl leading-tight md:text-7xl">Hello, I’m <span className="gold-text italic">Sakshi Atole.</span></motion.h1>
      <p className="mt-4 text-sm font-medium tracking-wide text-ink/80 md:text-base">Computer Science Engineer | Software Developer | Blockchain Enthusiast | Cybersecurity Learner</p>
      <p className="mt-5 max-w-xl leading-relaxed text-ink/70">I love transforming ideas into practical digital solutions. My interests span software development, blockchain technology and cybersecurity, with a focus on building meaningful, secure and scalable applications.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-dark">View My Projects <ArrowRight size={16}/></a>
        {profile.resume&&<a href={profile.resume} download className="btn btn-soft">Download Resume <Download size={16}/></a>}
        {profile.email&&<a href={`mailto:${profile.email}`} className="btn btn-soft"><Mail size={16}/> Email Me</a>}
      </div>
      <div className="mt-6 flex gap-3">
        {profile.linkedin&&<a className="btn btn-soft !px-3" aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/></a>}
        <a className="btn btn-soft !px-3" aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/></a>
      </div>
      <div className="mt-10 grid max-w-md grid-cols-3 gap-3">{[[projects.length,'Projects'],[internships.length,'Internships'],[certs.length,'Certificates']].map(([n,l])=><div key={l} className="glass rounded-2xl p-4 text-center"><p className="gold-text font-serif text-3xl">{n}</p><p className="text-xs text-ink/60">{l}</p></div>)}</div>
    </div>
    <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} transition={{delay:.2,duration:.8}} className="relative mx-auto w-full max-w-sm">
      <div className="gold-bg absolute -inset-3 rounded-t-[999px] rounded-b-[3rem] opacity-90 blur-[2px]"/><div className="glass absolute -inset-8 -z-10 rounded-[3rem]"/>
      <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-4 border-white/90 shadow-2xl shadow-lav-400/50">
        <img src="/photo.webp" alt="Portrait of Sakshi Atole" className="aspect-[3/4] w-full object-cover object-top" fetchpriority="high"/></div>
      {chips.map(([l,I,pos],i)=><motion.div key={l} animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:4+i,ease:'easeInOut'}} className={`glass absolute ${pos} flex items-center gap-2 rounded-full px-3 py-1.5 text-xs`}><I size={14} className="text-lav-500"/>{l}</motion.div>)}
    </motion.div></section>);
}

function About(){return(<Sec id="About" eyebrow="Who I am" title="About Me"><div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
  <Reveal><p className="font-serif text-xl leading-relaxed md:text-2xl">I’m a final-year B.Tech Computer Science student at MIT ADT University, Pune, specializing in Blockchain Technology.</p>
  <p className="mt-5 leading-relaxed text-ink/70">I enjoy building software that is practical, secure and well-structured. Through projects and internships I’ve worked across Java and Python development, full-stack web applications, blockchain-based systems and hands-on cybersecurity testing. I’m always exploring emerging technologies and looking for opportunities to learn by building.</p></Reveal>
  <Reveal delay={.1} className="glass rounded-3xl p-6"><dl className="space-y-4 text-sm">
    {[['Degree','B.Tech – Computer Science'],['Specialization','Blockchain Technology'],['University','MIT ADT University, Pune'],['Graduating','2027'],['Interests','Software · Blockchain · Cybersecurity']].map(([a,b])=><div key={a} className="flex justify-between gap-4 border-b border-lav-100 pb-3 last:border-0"><dt className="text-ink/50">{a}</dt><dd className="text-right font-medium">{b}</dd></div>)}</dl></Reveal></div></Sec>);}

const Education=()=>(<Sec id="Education" eyebrow="Academics" title="Education"><Reveal className="glass flex max-w-2xl items-start gap-5 rounded-3xl p-6 md:p-8">
  <div className="rounded-2xl bg-lav-100 p-3 text-lav-700"><GraduationCap/></div><div><p className="text-sm text-lav-500">2023 – 2027</p><h3 className="font-serif text-2xl">MIT ADT University, Pune</h3><p className="mt-1">B.Tech – Computer Science</p><p className="text-ink/60">Specialization: Blockchain Technology</p></div></Reveal></Sec>);

function Skills(){
  const [f,setF]=useState('All'); const cats=Object.keys(skills);
  return(<Sec id="Skills" eyebrow="Toolkit" title="Technical Skills">
    <div className="flex flex-wrap gap-2" role="tablist">{['All',...cats].map(c=><button key={c} role="tab" aria-selected={f===c} onClick={()=>setF(c)} className={`btn !py-1.5 ${f===c?'btn-dark':'btn-soft'}`}>{c}</button>)}</div>
    <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{cats.filter(c=>f==='All'||c===f).map((c,i)=>(
      <motion.div layout key={c} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*.05}} className="glass rounded-3xl p-6">
        <h3 className="font-serif text-lg">{c}</h3><div className="mt-4 flex flex-wrap gap-2">{skills[c].map(s=><span key={s} className="cursor-default rounded-full bg-lav-50 px-3 py-1 text-sm text-lav-700 transition hover:-translate-y-0.5 hover:bg-lav-200">{s}</span>)}</div></motion.div>))}</div></Sec>);
}

function Projects(){
  const [p,setP]=useState(null);
  return(<Sec id="Projects" eyebrow="Selected work" title="Projects">
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map((pr,i)=>{const I=ICONS[pr.icon];return(
      <Reveal key={pr.id} delay={(i%3)*.08} className={`glass group flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1 ${i===0?'lg:col-span-2':''}`}>
        <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-lav-200 via-lav-100 to-[#F3DDB8]"><div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/50 blur-xl"/><div className="glass relative rounded-3xl p-5 transition group-hover:scale-110 group-hover:rotate-3"><I size={38} strokeWidth={1.3} className="text-lav-700"/></div></div>
        <div className="flex flex-1 flex-col p-6"><h3 className="font-serif text-xl">{pr.title}</h3><p className="text-xs text-lav-500">{pr.sub}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{pr.desc}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{pr.tech.map(t=><span key={t} className="rounded-full bg-lav-50 px-2.5 py-0.5 text-xs text-lav-700">{t}</span>)}</div>
          <div className="mt-5 flex flex-wrap items-center gap-2"><button className="btn btn-dark !py-2" onClick={()=>setP(pr)}>View Details</button>
            {pr.github&&<a className="btn btn-soft !py-2" href={pr.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>}
            {pr.demo&&<a className="btn btn-soft !py-2" href={pr.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live Demo</a>}</div></div></Reveal>)})}</div>
    <AnimatePresence>{p&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm" onClick={()=>setP(null)}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.title} initial={{y:30,scale:.97}} animate={{y:0,scale:1}} exit={{y:20}} onClick={e=>e.stopPropagation()} className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-pearl p-7 shadow-2xl">
        <div className="flex items-start justify-between"><div><h3 className="font-serif text-2xl">{p.title}</h3><p className="text-sm text-lav-500">{p.sub}</p></div><button aria-label="Close" onClick={()=>setP(null)} className="rounded-full p-2 hover:bg-lav-100"><X/></button></div>
        {[['Problem Statement',p.problem],['Architecture',p.arch],['Implementation',p.impl]].map(([h,t])=><div key={h} className="mt-5"><h4 className="text-xs uppercase tracking-widest text-lav-500">{h}</h4><p className="mt-1 text-sm leading-relaxed text-ink/80">{t}</p></div>)}
        <div className="mt-5"><h4 className="text-xs uppercase tracking-widest text-lav-500">Objectives</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink/80">{p.objectives.map(o=><li key={o}>{o}</li>)}</ul></div>
        <div className="mt-5"><h4 className="text-xs uppercase tracking-widest text-lav-500">Technology Stack</h4><div className="mt-2 flex flex-wrap gap-1.5">{p.tech.map(t=><span key={t} className="rounded-full bg-lav-100 px-3 py-1 text-xs text-lav-700">{t}</span>)}</div></div>
        {(p.github||p.demo)&&<div className="mt-6 flex gap-2">{p.github&&<a className="btn btn-dark" href={p.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>}{p.demo&&<a className="btn btn-soft" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live Demo</a>}</div>}
      </motion.div></motion.div>}</AnimatePresence></Sec>);
}

const Experience=()=>(<Sec id="Internships" eyebrow="Professional experience" title="Internship Experience"><div className="relative ml-3 border-l border-lav-300 pl-8 md:ml-6">
  {internships.map((x,i)=>(<Reveal key={x.role+x.org} delay={i*.05} className="relative mb-10 last:mb-0"><span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-4 border-pearl bg-lav-500"/>
    <div className="glass rounded-3xl p-6"><p className="text-xs uppercase tracking-widest text-lav-500">{x.when}</p><h3 className="mt-1 font-serif text-xl">{x.role}</h3><p className="text-sm text-ink/60">{x.org}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/75">{x.points.map(p=><li key={p}>{p}</li>)}</ul>
      <div className="mt-4 flex flex-wrap gap-1.5">{x.tech.map(t=><span key={t} className="rounded-full bg-lav-50 px-2.5 py-0.5 text-xs text-lav-700">{t}</span>)}</div>
      {x.cert&&<div className="mt-5 border-t border-lav-100 pt-5"><p className="mb-3 text-xs uppercase tracking-widest text-lav-500">Internship certificate / experience letter</p><div className="flex flex-wrap items-center gap-3"><img src={`/certs/thumbs/${x.cert}.jpg`} alt={`${x.org} certificate preview`} onError={e=>{e.currentTarget.style.display='none';}} className="h-20 w-32 rounded-xl border border-white object-cover object-top"/><div className="flex flex-wrap gap-2"><a className="btn btn-dark !py-2" href={`/certs/${x.cert}.${x.cert==='future-interns'?'png':'pdf'}`} target="_blank" rel="noreferrer"><Eye size={15}/> View certificate</a><a className="btn btn-soft !py-2" href={`/certs/${x.cert}.${x.cert==='future-interns'?'png':'pdf'}`} download><Download size={15}/> Download</a></div></div></div>}</div></Reveal>))}</div></Sec>);

const Certs=()=>(<Sec id="Certifications" eyebrow="Credentials" title="Certifications"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {certs.map((c,i)=>(<Reveal key={c.slug} delay={(i%3)*.07} className="glass group overflow-hidden rounded-3xl">
    <div className="overflow-hidden bg-lav-50"><img loading="lazy" src={c.thumb} alt={`${c.title} certificate preview`} className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-105"/></div>
    <div className="p-5"><p className="text-xs text-lav-500">{c.date}</p><h3 className="mt-1 font-serif text-lg leading-snug">{c.title}</h3><p className="text-sm text-ink/60">{c.org}</p>
      <div className="mt-4 flex gap-2"><a className="btn btn-dark !py-2" href={c.file} target="_blank" rel="noreferrer"><Eye size={15}/> View</a><a className="btn btn-soft !py-2" href={c.file} download><Download size={15}/> Download</a></div></div></Reveal>))}</div></Sec>);

const Achievements=()=>(<Sec id="Achievements" eyebrow="Milestones" title="Achievements"><div className="grid gap-5 md:grid-cols-2">{achievements.map((a,i)=>(
  <Reveal key={a} delay={i*.06} className={`flex gap-4 rounded-3xl p-6 ${i%3===0?'bg-lav-100/70':'glass'}`}><Award className="mt-0.5 shrink-0 text-lav-500"/><p className="leading-relaxed">{a}</p></Reveal>))}</div></Sec>);

function Contact(){
  const [f,setF]=useState({n:'',e:'',m:''});
  const submit=e=>{e.preventDefault();window.location.href=`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from '+f.n)}&body=${encodeURIComponent(f.m+'\n\n'+f.n+' ('+f.e+')')}`;};
  const inp='w-full rounded-2xl border border-lav-200 bg-white/70 px-4 py-3 text-sm outline-none focus:border-lav-500';
  return(<Sec id="Contact" eyebrow="Let’s talk" title="Get in Touch"><div className="grid gap-8 md:grid-cols-2">
    <Reveal><p className="font-serif text-2xl leading-relaxed">I’m open to internships and entry-level opportunities in software development, blockchain and cybersecurity.</p>
      <div className="mt-6 flex flex-wrap gap-3">{profile.email&&<a className="btn btn-soft" href={`mailto:${profile.email}`}><Mail size={16}/> {profile.email}</a>}
      {profile.linkedin&&<a className="btn btn-soft" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>}
      <a className="btn btn-soft" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a></div></Reveal>
    {profile.email&&<Reveal delay={.1}><form onSubmit={submit} className="glass space-y-3 rounded-3xl p-6">
      <input required className={inp} placeholder="Your name" aria-label="Your name" value={f.n} onChange={e=>setF({...f,n:e.target.value})}/>
      <input required type="email" className={inp} placeholder="Your email" aria-label="Your email" value={f.e} onChange={e=>setF({...f,e:e.target.value})}/>
      <textarea required rows={4} className={inp} placeholder="Your message" aria-label="Your message" value={f.m} onChange={e=>setF({...f,m:e.target.value})}/>
      <button className="btn btn-dark">Send Message <Send size={15}/></button></form></Reveal>}</div></Sec>);
}

export default function App(){return(<><Nav/><Orbs/><main><Hero/><Marquee/><About/><Education/><Skills/><Projects/><Experience/><Certs/><Achievements/><Contact/></main>
  <footer className="border-t border-lav-100 py-10 text-center text-sm text-ink/50"><p className="font-serif text-lg text-ink">Sakshi Atole</p><p className="mt-1">B.Tech CSE (Blockchain) · MIT ADT University · © {new Date().getFullYear()}</p></footer></>);}
