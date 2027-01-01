import { useEffect, useState } from 'react'
import { whatsapp } from '../config'
import { Icon } from './Icons'
import { Logo } from './Logo'

const links = [
  { href: '#products', label: 'Products' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#engineering', label: 'Engineering' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-head ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <a className="brand" href="#main" aria-label="Zentalogic home" onClick={() => setOpen(false)}>
        <Logo />
      </a>
      <nav id="site-nav" aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="nav-wa" href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp</a>
      </nav>
      <a className="btn small" href="#start" onClick={() => setOpen(false)}>Start a project</a>
      <button className="burger" type="button" aria-expanded={open} aria-controls="site-nav" aria-label="Menu" onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} size={24} />
      </button>
    </header>
  )
}
