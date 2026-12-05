import { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

const projects = [
  { name: 'MideSync', domain: 'midesync.com', role: 'Product UI/UX & Front-End', href: 'https://midesync.com', link: 'midesync.com', external: true },
  { name: 'Muke E', domain: 'muke-e.vercel.app', role: 'UI Direction & Web Build', href: '#work', link: 'View in work', external: false },
  { name: 'Taqib Creative', domain: 'taqibcreative.vercel.app', role: 'Founder & Creative Director', href: 'https://taqibcreative.vercel.app/', link: 'taqibcreative.vercel.app', external: true },
];

function MideSpotlight() {
  return <div className="spotlight-art spotlight-mide">
    <div className="spotlight-mide-top"><div className="spotlight-mide-mark" aria-hidden="true">↻</div><span>PRODUCT / 01</span></div>
    <div className="spotlight-mide-title">MideSync <span>—</span><br/>Omnichannel SaaS</div>
    <div className="spotlight-channels"><span>WhatsApp</span><span>Instagram</span><span>Telegram</span><span>AI Inbox</span></div>
    <div className="spotlight-conversations"><div><span className="channel-icon">W</span><span>WhatsApp <small>Shared inbox</small></span><span className="conversation-tag">Team</span></div><div><span className="channel-icon instagram">I</span><span>Instagram <small>Shared inbox</small></span><span className="conversation-tag">AI assisted</span></div></div>
  </div>;
}
function MukeSpotlight() {
  return <div className="spotlight-art spotlight-muke"><div className="spotlight-art-top"><span>MUKE E / WEB EXPERIENCE</span><span>01 — 03</span></div><div className="spotlight-muke-title">Digital<br/>experiences<br/>with <em>depth.</em></div><div className="spotlight-viewports"><span>Desktop</span><span>Tablet</span><span>Mobile</span></div></div>;
}
function TaqibSpotlight() {
  return <div className="spotlight-art spotlight-taqib"><div className="spotlight-art-top"><span>TAQIB CREATIVE / IDENTITY</span><span>03 — 03</span></div><div className="spotlight-taqib-content"><div className="spotlight-monogram">tc<span>.</span></div><div className="spotlight-taqib-text"><div>Brand Identity &amp;<br/>Campaign Direction</div><div className="spotlight-swatches" aria-label="Brand colors: violet, obsidian and off-white"><span/><span/><span/></div></div></div><div className="spotlight-taqib-foot">FORM / FUNCTION / IDENTITY</div></div>;
}
export default function StudioShowcase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const handleKeys = (event) => {
    let next;
    if (event.key === 'ArrowRight') next = (active + 1) % projects.length;
    else if (event.key === 'ArrowLeft') next = (active + projects.length - 1) % projects.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = projects.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  return <div className="studio-window">
    <div className="studio-chrome"><div className="spotlight-browser"><div className="dots" aria-hidden="true"><i/><i/><i/></div><div className="spotlight-url"><span className="spotlight-live-dot" aria-hidden="true"/><span>{projects[active].domain}</span><span className="spotlight-live">LIVE</span></div></div>
      <div className="studio-tabs" role="tablist" aria-label="Featured live builds" onKeyDown={handleKeys}>{projects.map((project, i)=><button key={project.name} ref={node=>{tabRefs.current[i]=node;}} type="button" role="tab" id={`studio-tab-${i}`} aria-selected={active===i} aria-controls={`studio-panel-${i}`} tabIndex={active===i?0:-1} onClick={()=>setActive(i)}><span>0{i+1} · </span>{project.name}</button>)}</div>
    </div>
    <div className="spotlight-workspace">{projects.map((project,i)=><div className="spotlight-panel" role="tabpanel" id={`studio-panel-${i}`} aria-labelledby={`studio-tab-${i}`} hidden={active!==i} key={project.name}>
      {i===0?<MideSpotlight/>:i===1?<MukeSpotlight/>:<TaqibSpotlight/>}
      <div className="spotlight-spec"><div><span>ROLE</span><p>{project.role}</p></div><a href={project.href} {...(project.external?{target:'_blank',rel:'noopener noreferrer'}:{})}>{project.link} {project.external?<ArrowUpRight size={15} aria-hidden="true"/>:<ArrowDown size={15} aria-hidden="true"/>}</a></div>
    </div>)}</div>
    <div className="studio-status"><span>Shipped work · Built to convert</span><div><span>0{active+1} / 03</span><button type="button" onClick={()=>setActive((active+1)%projects.length)}>Next <ArrowRight size={13} aria-hidden="true"/></button></div></div>
  </div>;
}
