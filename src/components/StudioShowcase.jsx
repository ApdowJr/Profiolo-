import { useRef, useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const tabs = ['Web Builds', 'UI Systems', 'Brand Craft'];

function WebBoard() {
  return <div className="studio-board web-board">
    <div className="studio-performance">
      <div className="studio-card-label">PERFORMANCE / 01 <Sparkles size={14} aria-hidden="true"/></div>
      <div className="studio-perf-title">Built to<br/><em>perform.</em></div>
      <div className="studio-rings"><div><span>99<small> / 100</small></span><small>SPEED</small></div><div><span>99<small> / 100</small></span><small>ACCESSIBILITY</small></div></div>
      <div className="studio-load"><span>LOAD TIME</span><b>0.6s</b></div>
    </div>
    <div className="studio-analytics">
      <div className="studio-card-label">CONVERSION OVERVIEW <span>↗</span></div>
      <div className="studio-lift">+44<span>%</span></div>
      <div className="studio-metric-label">Client Enquiry Lift</div>
      <svg className="studio-chart" viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="studio-chart-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#7c3aed" stopOpacity=".18"/><stop offset="1" stopColor="#7c3aed" stopOpacity="0"/></linearGradient></defs><path d="M0 59 C20 55 25 44 42 48 S69 40 81 42 S103 26 118 30 S145 17 158 20 S193 9 220 4 L220 70 L0 70 Z" fill="url(#studio-chart-fill)"/><path d="M0 59 C20 55 25 44 42 48 S69 40 81 42 S103 26 118 30 S145 17 158 20 S193 9 220 4" fill="none" stroke="#6d28d9" strokeWidth="3" strokeLinecap="round"/></svg>
      <div className="studio-tech">{['Next.js','TypeScript','Tailwind','SEO Ready'].map(x=><span key={x}>{x}</span>)}</div>
    </div>
    <div className="studio-example">Illustrative metrics, not measured results.</div>
  </div>;
}
function UiBoard() {
  const [enabled,setEnabled] = useState(true);
  return <div className="studio-board ui-board">
    <div className="studio-type-card"><div className="studio-card-label">TYPE SYSTEM / 01 <span>AA</span></div><div className="studio-type-title">Ideas, made <em>clear.</em></div><p>Plus Jakarta Sans / Instrument Serif</p><div className="studio-type-scale"><span>Aa</span><span>Aa</span><span>Aa</span><span>01 / 03</span></div></div>
    <div className="studio-component-card"><div className="studio-card-label">COMPONENT STATES <span>● READY</span></div><div className="studio-component-row"><span>Interactive toggle</span><button type="button" className={'studio-toggle '+(enabled?'on':'')} role="switch" aria-checked={enabled} onClick={()=>setEnabled(!enabled)} aria-label="Interactive toggle"><i/></button></div><div className="studio-state-pills"><span>Default</span><span className="studio-selected">Selected <Check size={11} aria-hidden="true"/></span></div><div className="studio-wire"><span>WIREFRAME</span><i/><span>COMPONENT</span><i/><span>PRODUCTION</span></div></div>
  </div>;
}
function BrandBoard() {
  return <div className="studio-board brand-board"><div className="studio-mark-card"><div className="studio-card-label">MARK CONSTRUCTION <span>01 / 03</span></div><div className="studio-mark-grid"><span>✳</span></div><div className="studio-mark-note">FORM / FUNCTION / FEELING</div></div><div className="studio-brand-card"><div className="studio-card-label">IDENTITY SYSTEM <span>✳</span></div><div className="studio-brand-title">Every detail,<br/><em>by design.</em></div><div className="studio-swatches"><div><i/><span>#5B21B6</span></div><div><i/><span>#0B0B0F</span></div><div><i/><span>#FAF9F6</span></div></div><div className="studio-guideline"><Check size={13} aria-hidden="true"/> Built to stay consistent</div></div></div>;
}
export default function StudioShowcase() {
  const [active,setActive] = useState(0);
  const tabRefs = useRef([]);
  const handleKeys = (event) => {
    let next;
    if (event.key === 'ArrowRight') next = (active + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (active + tabs.length - 1) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault(); setActive(next); tabRefs.current[next]?.focus();
  };
  return <div className="studio-window">
    <div className="studio-chrome"><div className="studio-chrome-label"><div className="dots" aria-hidden="true"><i/><i/><i/></div><span>APDOW JR · STUDIO ENGINE</span></div><div className="studio-tabs" role="tablist" aria-label="Studio craft previews" onKeyDown={handleKeys}>{tabs.map((tab,i)=><button key={tab} ref={node=>{tabRefs.current[i]=node;}} type="button" role="tab" id={`studio-tab-${i}`} aria-selected={active===i} aria-controls={`studio-panel-${i}`} tabIndex={active===i?0:-1} onClick={()=>setActive(i)}><span>0{i+1} · </span>{tab}</button>)}</div></div>
    <div className="studio-workspace"><div className="studio-rail" aria-hidden="true"><b>✳</b><span>▦</span><span>◫</span><span>◎</span><i>AJ</i></div><div className="studio-content">{tabs.map((tab,i)=><div role="tabpanel" id={`studio-panel-${i}`} aria-labelledby={`studio-tab-${i}`} hidden={active!==i} key={tab}>{i===0?<WebBoard/>:i===1?<UiBoard/>:<BrandBoard/>}</div>)}</div></div>
    <div className="studio-status"><span>Built for speed &amp; conversion</span><div><span>0{active+1} / 03</span><button type="button" onClick={()=>setActive((active+1)%tabs.length)}>Next preview <ArrowRight size={13} aria-hidden="true"/></button></div></div>
  </div>;
}
