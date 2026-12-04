import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { projects } from '../data/content'
// Card carousel: neighbours show an ornate card back, the active card turns over to reveal the project.
export default function Cards() {
  const [i, setI] = useState(0); const stage = useRef(null); const info = useRef(null); const first = useRef(true)
  const go = d => setI(v => Math.min(projects.length - 1, Math.max(0, v + d)))
  useEffect(() => {
    const quick = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.7
    const ctx = gsap.context(() => {
      stage.current.querySelectorAll('.card').forEach((el, k) => { const o = k - i, a = Math.abs(o), fl = el.querySelector('.flip')
        const to = { xPercent: o * 108, scale: o === 0 ? 1 : 0.74, autoAlpha: a > 2 ? 0 : 1, zIndex: 10 - a, force3D: true, overwrite: true }
        if (a > 2 || !quick) { gsap.set(el, to); gsap.set(fl, { rotationY: o === 0 ? 180 : 0 }) }
        else { gsap.to(el, { ...to, duration: quick, ease: 'power3.out' }); gsap.to(fl, { rotationY: o === 0 ? 180 : 0, duration: quick, ease: 'power2.inOut', overwrite: true, delay: o === 0 ? 0.12 : 0 }) } })
      if (!first.current && quick) gsap.fromTo(info.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, overwrite: true })
      first.current = false
    }, stage); return () => ctx.revert()
  }, [i])
  const key = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
  const p = projects[i]
  return (<div onKeyDown={key}>
    <div className="stage" ref={stage}>{projects.map((q, k) => (<div className="card" key={q.title} onClick={() => setI(k)} aria-hidden={k !== i}>
      <div className="flip"><div className="face back"><i className="gem" /></div>
        <div className="face front">{q.img ? <img src={q.img} alt={'Screenshot of ' + q.title} loading="lazy" /> : <div className="noimg">{q.tech.slice(0, 3).join(' · ')}</div>}
          <div className="cap"><span>{q.kind}</span><b>{q.title}</b></div></div></div></div>))}</div>
    <div className="info" ref={info} aria-live="polite">
      <p className="kind">{p.kind}</p><h3>{p.title}</h3><p className="mu">{p.desc}</p>
      <ul className="feat">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
      <p className="tech">{p.tech.join(', ')}</p>
      {p.live && <a className="btn line sm" href={p.live} target="_blank" rel="noopener noreferrer">Live site <FiArrowUpRight /></a>}</div>
    <div className="ctrl">
      <button className="sq" onClick={() => go(-1)} disabled={i === 0} aria-label="Previous project"><FiChevronLeft /></button>
      <div className="bars" role="tablist">{projects.map((q, k) => <button key={q.title} role="tab" aria-selected={k === i} aria-label={'Project ' + (k + 1)} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
      <button className="sq" onClick={() => go(1)} disabled={i === projects.length - 1} aria-label="Next project"><FiChevronRight /></button></div>
  </div>)
}
