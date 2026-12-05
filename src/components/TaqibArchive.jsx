import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

// Original asset paths and labels are published on Taqib Creative's portfolio.
const base = 'https://taqibcreative.vercel.app/assets/portfolio/';
const artwork = [
  { title: 'Rollup Banner', category: 'Branding', type: 'Client Work', src: `${base}07%20Rollup%20Banner.jpg`, alt: 'Rollup banner design for Senior Stack' },
  { title: 'Flyer Design', category: 'Flyer Design', type: 'Client Work', src: `${base}11%20Flyer%20Design.webp`, alt: 'Senior Stack flyer design' },
  { title: 'Senior Facebook Cover', category: 'Social Media Design', type: 'Client Work', src: `${base}senior-facebook-cover.webp`, alt: 'Senior Stack Facebook cover design' },
  { title: 'Pento Grid', category: 'Graphic Design', type: 'Self-Initiated', src: `${base}19-2%20%20Pento%20Grid.jpg`, alt: 'Pento Grid graphic design study exploring composition and visual rhythm' },
  { title: 'KACAL Logo', category: 'Logo Design', type: 'Self-Initiated', src: `${base}1712%20copy.jpg`, alt: 'KACAL logo design study' },
  { title: 'KADHSHECRAFT Logo', category: 'Logo Design', type: 'Self-Initiated', src: `${base}LOGO%20%20brand-04.jpg`, alt: 'KADHSHECRAFT logo and brand identity exploration' },
];
const categories = ['All', ...new Set(artwork.map((item) => item.category))];
const archiveUrl = 'https://taqibcreative.vercel.app/';

export function TaqibPreview() {
  return <div className="art art-taqib" aria-hidden="true">
    <div className="taqib-preview-grid">
      <div className="taqib-preview-mark"><small>THE MARK / 01</small><strong>tc<span>.</span></strong><span>TAQIB CREATIVE®</span></div>
      {[artwork[1], artwork[3], artwork[4]].map((item) => <div className="taqib-preview-image" key={item.title}><img src={item.src} alt={item.alt} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} /></div>)}
    </div>
  </div>;
}

export default function TaqibArchive() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const returnFocus = useRef(null);
  const filtered = category === 'All' ? artwork : artwork.filter((item) => item.category === category);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
    if (!selected && dialog?.open) dialog.close();
  }, [selected]);

  const open = (item, event) => { returnFocus.current = event.currentTarget; setSelected(item); };
  const onClose = () => { setSelected(null); returnFocus.current?.focus(); };

  return <div className="taqib-archive">
    <div className="archive-heading">
      <div><div className="eyebrow"><span/> TAQIB CREATIVE ARCHIVE · GRAPHIC DESIGN</div><h3>Selected posters, campaigns &amp; <em>visual craft.</em></h3></div>
      <a href={archiveUrl} target="_blank" rel="noopener noreferrer">View full archive on Taqib Creative <ArrowUpRight aria-hidden="true" size={16}/></a>
    </div>
    <div className="archive-filters" role="group" aria-label="Filter graphic design work">{categories.map((item)=><button key={item} type="button" aria-pressed={category===item} className={category===item?'active':''} onClick={()=>setCategory(item)}>{item}</button>)}</div>
    <div className="archive-grid">{filtered.map((item)=><button className="archive-item" type="button" key={item.title} onClick={(event)=>open(item,event)}><img src={item.src} alt="" loading="lazy" onError={(event)=>{event.currentTarget.hidden=true;}}/><span className="archive-caption"><span><strong>{item.title}</strong><small>{item.category} · {item.type}</small></span><ArrowUpRight aria-hidden="true" size={17}/></span></button>)}</div>
    <dialog ref={dialogRef} className="archive-dialog" onClose={onClose} onClick={(event)=>{if(event.target===event.currentTarget) event.currentTarget.close();}} aria-label={selected ? `${selected.title} artwork` : 'Artwork'}>
      {selected && <div className="lightbox-content"><div className="lightbox-bar"><div><strong>{selected.title}</strong><span>{selected.category} · {selected.type}</span></div><button type="button" onClick={()=>dialogRef.current?.close()} aria-label="Close artwork"><X aria-hidden="true" size={20}/></button></div><img src={selected.src} alt={selected.alt} onError={(event)=>{event.currentTarget.hidden=true;}}/><a href={archiveUrl} target="_blank" rel="noopener noreferrer">Explore on Taqib Creative <span aria-hidden="true">↗</span></a></div>}
    </dialog>
  </div>;
}
