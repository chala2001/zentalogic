import { whatsapp } from '../config'
import { WhatsAppIcon } from './Icons'
import { Logo } from './Logo'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <h2>Have something in mind?</h2>
        <a className="btn light" href={whatsapp()} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          Chat on WhatsApp
        </a>
      </div>
      <div className="wordmark" aria-hidden="true">
        <Logo />
      </div>
      <div className="foot-end">
        <span>© {new Date().getFullYear()} Zentalogic, Sri Lanka</span>
        <nav aria-label="Footer">
          <a href="#products">Products</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#engineering">Engineering</a>
          <a href="#process">Process</a>
          <a href="#start">Start a project</a>
        </nav>
      </div>
    </footer>
  )
}
