import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const SRC = '/images/bg-night.jpg'
// Regions of the picture (x, y, width, height in %, drift seconds) that slide sideways like clouds.
const clouds = [[54, 12, 46, 32, 40], [3, 34, 48, 28, 48], [68, 38, 32, 16, 54]]
const patch = ([x, y, w, h, t]) => ({ left: x + '%', top: y + '%', width: w + '%', height: h + '%', '--t': t + 's',
  backgroundImage: `url(${SRC})`, backgroundSize: `${10000 / w}% ${10000 / h}%`, backgroundPosition: `${(x / (100 - w)) * 100}% ${(y / (100 - h)) * 100}%` })
// Full-page fixed backdrop. It pans down the picture as you scroll, drifts with the mouse, and animates clouds, mist and the robot's eyes.
export default function Background() {
  const pan = useRef(null), img = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let off = () => {}
    const ctx = gsap.context(() => {
      gsap.to(pan.current, { y: () => -Math.max(0, pan.current.offsetHeight - innerHeight), ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true } })
      if (matchMedia('(pointer:fine)').matches) {
        const qx = gsap.quickTo(img.current, 'x', { duration: 1.2, ease: 'power3' }), qy = gsap.quickTo(img.current, 'y', { duration: 1.2, ease: 'power3' })
        const move = e => { qx((e.clientX / innerWidth - 0.5) * -22); qy((e.clientY / innerHeight - 0.5) * -12) }
        addEventListener('pointermove', move); off = () => removeEventListener('pointermove', move) }
    })
    return () => { off(); ctx.revert() }
  }, [])
  return (<div className="bgfx" aria-hidden="true"><div className="bgpan" ref={pan}><div className="bgimg" ref={img}>
    <img src={SRC} alt="" width="1672" height="941" fetchPriority="high" decoding="async" />
    {clouds.map((c, k) => <i key={k} className="cl" style={patch(c)} />)}
    <i className="eye re" /><i className="eye le" /><i className="shoot" />
    <i className="mist m1" /><i className="mist m2" /></div></div></div>)
}
