import Reveal from './Reveal'

const services = [
  { name: 'Business websites', line: 'Fast, clear and easy to find on Google.' },
  { name: 'Management systems', line: 'Replace the notebook and the spreadsheet.' },
  { name: 'Learning platforms', line: 'Teach online, under your own name.' },
  { name: 'Online stores', line: 'Show, sell and track your orders.' },
  { name: 'Portfolios', line: 'One link that gets you remembered.' },
  { name: 'Chat and WhatsApp', line: 'Answer customers while you sleep.' },
]

export default function Services() {
  return (
    <section className="band services" id="services">
      <Reveal className="head">
        <h2>What we build</h2>
      </Reveal>
      <ul>
        {services.map((service, index) => (
          <li key={service.name}>
            <Reveal delay={(index % 2) * 70}>
              <h3>{service.name}</h3>
              <p>{service.line}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
