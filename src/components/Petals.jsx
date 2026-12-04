import { useEffect, useRef } from 'react'
// Falling petals on one fixed canvas. Paused when the tab is hidden; disabled for reduced motion.
const cols = ['rgba(255,120,220,.9)', 'rgba(205,110,255,.9)', 'rgba(255,175,235,.85)']
export default function Petals() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, x = c.getContext('2d'); let w, h, raf, ps = []
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight }
    const mk = (y) => ({ x: Math.random() * w, y, r: 4 + Math.random() * 6, v: 0.5 + Math.random() * 0.9, s: Math.random() * 6, a: Math.random() * 6, c: cols[(Math.random() * 3) | 0] })
    size(); ps = Array.from({ length: innerWidth < 700 ? 10 : 22 }, () => mk(Math.random() * h))
    const draw = () => { x.clearRect(0, 0, w, h)
      for (const p of ps) { p.y += p.v; p.s += 0.015; p.a += 0.02; p.x += Math.sin(p.s) * 0.8 + 0.3
        if (p.y > h + 20 || p.x > w + 20) Object.assign(p, mk(-20))
        x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c
        x.beginPath(); x.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 7); x.fill(); x.restore() }
      raf = requestAnimationFrame(draw) }
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) draw() }
    addEventListener('resize', size); document.addEventListener('visibilitychange', vis); draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); document.removeEventListener('visibilitychange', vis) }
  }, [])
  return <canvas ref={ref} className="petals" aria-hidden="true" />
}
