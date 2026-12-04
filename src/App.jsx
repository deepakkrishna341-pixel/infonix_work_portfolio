import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiArrowUp } from 'react-icons/fi'
import useSmoothScroll, { goTo } from './hooks/useSmoothScroll'
import Petals from './components/Petals'
import Background from './components/Background'
import { nav } from './data/content'
import { Hero, About, Education, Skills, Projects, Experience, Credentials, Contact, Footer } from './sections/Sections'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
const ids = nav.map(n => n.toLowerCase())

function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const go = id => { setOpen(false); goTo(id) }
  return (<header className="nav">
    <a className="logo" href="#home" onClick={e => { e.preventDefault(); go('home') }}>deepak<span>.dev</span></a>
    <nav className={'pill' + (open ? ' open' : '')} aria-label="Primary">
      {ids.map(id => <a key={id} href={'#' + id} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}
        onClick={e => { e.preventDefault(); go(id) }}>{id[0].toUpperCase() + id.slice(1)}</a>)}
    </nav>
    <a className="talk" href="#contact" onClick={e => { e.preventDefault(); go('contact') }}>Talk</a>
    <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}><i /><i /></button>
  </header>)
}

export default function App() {
  const root = useRef(null); const [active, setActive] = useState('home'); const [top, setTop] = useState(false)
  useSmoothScroll()
  useEffect(() => {
    let cleanup = () => {}
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      ids.forEach(id => ScrollTrigger.create({ trigger: '#' + id, start: 'top 50%', end: 'bottom 50%', onToggle: s => s.isActive && setActive(id) }))
      ScrollTrigger.create({ start: 600, onToggle: s => setTop(s.isActive) })
      if (reduce) return
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.title .ch', { yPercent: 120, opacity: 0, duration: 1.1, stagger: 0.05 })
        .from('.title', { letterSpacing: '0.35em', duration: 1.6, ease: 'power2.out' }, 0)
        .from('.hero-fade', { y: 22, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.8')
      gsap.utils.toArray('[data-split]').forEach(el => gsap.from(el.querySelectorAll('.ch'), { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.025, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true } }))
      gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }))
      const fill = document.querySelector('.tl-fill')
      if (fill) gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 70%', scrub: true } })
      gsap.utils.toArray('.tl-item').forEach(el => gsap.from(el, { x: -40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true } }))
    }, root)
    return () => { cleanup(); ctx.revert() }
  }, [])
  return (<div ref={root}>
    <a className="skip" href="#about">Skip to content</a>
    <Background />
    <Petals />
    <Nav active={active} />
    <main><Hero /><About /><Education /><Skills /><Projects /><Experience /><Credentials /><Contact /></main>
    <Footer />
    <button className={'totop' + (top ? ' show' : '')} aria-label="Back to top" onClick={() => goTo('home')}><FiArrowUp /></button>
  </div>)
}
