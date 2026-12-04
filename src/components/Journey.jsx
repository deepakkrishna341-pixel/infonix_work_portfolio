import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { FiX } from 'react-icons/fi'
// Small animated illustrations (pure SVG + CSS) for each milestone.
const Robot = () => (<svg viewBox="0 0 200 200" aria-hidden="true"><g className="fl">
  <line x1="100" y1="30" x2="100" y2="48" stroke="#b9a6ff" strokeWidth="4" /><circle className="pu" cx="100" cy="26" r="7" fill="#ffd56e" />
  <rect x="55" y="48" width="90" height="70" rx="22" fill="#b9a6ff" /><rect x="66" y="62" width="68" height="40" rx="14" fill="#1c1033" />
  <g className="bl"><circle cx="84" cy="80" r="7" fill="#7ff0ff" /><circle cx="116" cy="80" r="7" fill="#7ff0ff" /></g>
  <path d="M90 93 Q100 100 110 93" stroke="#7ff0ff" strokeWidth="3" fill="none" strokeLinecap="round" />
  <rect x="68" y="122" width="64" height="44" rx="14" fill="#8f78e6" /><circle className="pu" cx="100" cy="144" r="6" fill="#ff9fbd" />
  <rect x="32" y="128" width="34" height="12" rx="6" fill="#b9a6ff" /><rect className="wv" x="134" y="128" width="34" height="12" rx="6" fill="#b9a6ff" /></g></svg>)
const Cloud = () => (<svg viewBox="0 0 200 200" aria-hidden="true"><g className="fl" fill="#cfc2ff"><circle cx="76" cy="92" r="26" /><circle cx="108" cy="74" r="34" /><circle cx="142" cy="94" r="24" /><rect x="58" y="92" width="108" height="28" rx="14" /></g>
  <g className="up" stroke="#ffd56e" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M84 176 V144 M74 154 L84 144 L94 154" /></g>
  <g className="dn" stroke="#7ff0ff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M122 144 V176 M112 166 L122 176 L132 166" /></g></svg>)
const Shield = () => (<svg viewBox="0 0 200 200" aria-hidden="true"><g className="fl"><path d="M100 28 L158 50 V104 C158 142 130 166 100 178 C70 166 42 142 42 104 V50Z" fill="#4a2c8a" stroke="#b9a6ff" strokeWidth="4" />
  <rect className="sc" x="66" y="56" width="68" height="4" rx="2" fill="#7ff0ff" /><rect x="80" y="94" width="40" height="34" rx="7" fill="#ffd56e" />
  <path d="M88 94 V84 a12 12 0 0 1 24 0 V94" stroke="#ffd56e" strokeWidth="6" fill="none" /><circle cx="100" cy="110" r="4" fill="#4a2c8a" /></g></svg>)
const VR = () => (<svg viewBox="0 0 200 200" aria-hidden="true"><path className="fy" d="M0 0 L18 7 L0 14 L5 7Z" fill="#ffd56e" /><g className="fl">
  <path d="M40 104 Q18 112 40 132 M160 104 Q182 112 160 132" stroke="#b9a6ff" strokeWidth="6" fill="none" strokeLinecap="round" />
  <rect x="38" y="82" width="124" height="62" rx="24" fill="#3a2380" stroke="#b9a6ff" strokeWidth="4" />
  <circle cx="78" cy="113" r="18" fill="#1c1033" /><circle cx="122" cy="113" r="18" fill="#1c1033" /><circle className="pu" cx="78" cy="113" r="9" fill="#7ff0ff" /><circle className="pu" cx="122" cy="113" r="9" fill="#7ff0ff" /></g></svg>)
export const items = [
  { id: 'ai', label: 'AI Internship', Art: Robot, text: 'A 3-month online internship focused on artificial intelligence. It is also where my interest in AI tools and prompt engineering grew.' },
  { id: 'cloud', label: 'Cloud Computing', Art: Cloud, text: 'Earned the NPTEL Certification in Cloud Computing, and cloud architecture is one of the areas I want to grow in.' },
  { id: 'cyber', label: 'Cybersecurity', Art: Shield, text: 'Completed an add-on certificate in Cloud Computing and Cybersecurity, and I keep cybersecurity fundamentals in my skill set.' },
  { id: 'vr', label: 'Virtual Reality', Art: VR, text: 'Presented a paper comparing VR-based pilot practice, PC-based simulator practice and a control group on altitude, airspeed and cross-track accuracy.' },
]
export default function Journey() {
  const [open, setOpen] = useState(null); const box = useRef(null); const close = useRef(null)
  useEffect(() => { if (!open) return; close.current?.focus()
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(box.current, { scale: 0.8, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)' })
    const k = e => e.key === 'Escape' && setOpen(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [open])
  return (<>
    <div className="jgrid">{items.map(it => (<button key={it.id} className="jtile" onClick={() => setOpen(it)} aria-label={'Open ' + it.label}><span className="art"><it.Art /></span><span>{it.label}</span></button>))}</div>
    {open && (<div className="lb" role="dialog" aria-modal="true" aria-label={open.label} onClick={() => setOpen(null)}>
      <div className="pop" ref={box} onClick={e => e.stopPropagation()}><button ref={close} className="sq x" aria-label="Close" onClick={() => setOpen(null)}><FiX /></button>
        <div className="art big-art"><open.Art /></div><h3>{open.label}</h3><p>{open.text}</p></div></div>)}
  </>)
}
