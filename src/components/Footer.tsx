import { PHONE, whatsapp } from '../config'
import { Mark, WhatsAppIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <h2>Have something in mind?</h2>
        <a className="btn light" href={whatsapp()} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          {PHONE}
        </a>
      </div>
      <div className="wordmark" aria-hidden="true">
        <Mark />
        <span>Zentalogic</span>
      </div>
      <div className="foot-end">
        <span>© {new Date().getFullYear()} Zentalogic, Sri Lanka</span>
        <nav aria-label="Footer">
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#start">Start a project</a>
        </nav>
      </div>
    </footer>
  )
}
