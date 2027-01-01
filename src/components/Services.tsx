import type { ReactNode } from 'react'
import Reveal from './Reveal'

const art: Record<string, ReactNode> = {
  'Subscription products': <><rect x="2" y="8" width="84" height="56" rx="8" /><path d="M2 24h84" /><circle className="hot" cx="90" cy="44" r="20" /><path className="tick" d="M81 44l6 6 12-12" /></>,
  'Multi-tenant systems': <><rect className="hot" x="2" y="46" width="116" height="20" rx="6" /><rect x="2" y="6" width="32" height="30" rx="6" /><rect x="44" y="6" width="32" height="30" rx="6" /><rect x="86" y="6" width="32" height="30" rx="6" /><path d="M18 36v10M60 36v10M102 36v10" /></>,
  'Custom products': <><rect x="2" y="6" width="44" height="60" rx="8" /><rect className="hot" x="56" y="6" width="62" height="26" rx="8" /><rect x="56" y="42" width="27" height="24" rx="8" /><rect x="91" y="42" width="27" height="24" rx="8" /></>,
}

const services = [
  { name: 'Business websites', line: 'Fast, clear and easy to find on Google.' },
  { name: 'Management systems', line: 'Replace the notebook and the spreadsheet.' },
  { name: 'Learning platforms', line: 'Teach online, under your own name.' },
  { name: 'Online stores', line: 'Show, sell and track your orders.' },
  { name: 'Portfolios', line: 'One link that gets you remembered.' },
  { name: 'Chat and WhatsApp', line: 'Answer customers while you sleep.' },
]

const models = [
  { name: 'Subscription products', line: 'Ready to use, like Paadam. We run it, you just log in.' },
  { name: 'Multi-tenant systems', line: 'One platform for many branches or clients, each with private data.' },
  { name: 'Custom products', line: 'Designed and built around how your business works.' },
]

export default function Services() {
  return (
    <section className="band services" id="services">
      <Reveal className="head">
        <h2>What we build</h2>
      </Reveal>
      <ul className="service-list">
        {services.map((service, index) => (
          <li key={service.name}>
            <Reveal delay={(index % 2) * 70}>
              <h3>{service.name}</h3>
              <p>{service.line}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <h3 className="models-title">Three ways to get your software</h3>
      <ul className="models">
        {models.map((model) => (
          <li key={model.name}>
            <svg viewBox="0 0 120 72" aria-hidden="true">{art[model.name]}</svg>
            <h4>{model.name}</h4>
            <p>{model.line}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
