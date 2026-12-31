import { useEffect, useRef } from 'react'
import { whatsapp } from '../config'
import Gym from '../demos/Gym'
import Lms from '../demos/Lms'
import Paadam from '../demos/Paadam'
import { Icon, WhatsAppIcon } from './Icons'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let x = 0
    let y = 0
    const paint = () => {
      frame = 0
      node.style.setProperty('--x', x.toFixed(3))
      node.style.setProperty('--y', y.toFixed(3))
      node.style.setProperty('--s', Math.min(window.scrollY / window.innerHeight, 1).toFixed(3))
    }
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x = event.clientX / window.innerWidth - 0.5
      y = event.clientY / window.innerHeight - 0.5
      ask()
    }
    node.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', ask, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      node.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', ask)
    }
  }, [])

  return (
    <section className="hero" ref={ref}>
      <div className="hero-copy">
        <h1>Software that runs your business</h1>
        <p>Websites and management systems, engineered in Sri Lanka and priced fairly.</p>
        <div className="row">
          <a className="btn light" href={whatsapp()} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
          <a className="btn ghost" href="#products">
            Try our products
            <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="stage" aria-hidden="true" inert>
        <div className="stack">
          <div className="base" />
          <div className="layer one"><Lms /></div>
          <div className="layer two"><Paadam /></div>
          <div className="layer three"><Gym /></div>
        </div>
      </div>
    </section>
  )
}
