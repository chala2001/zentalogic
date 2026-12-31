import Reveal from './Reveal'

const standards = [
  { name: 'Qualified engineers', line: 'University educated, and hands on with your project.' },
  { name: 'Clear pricing', line: 'You know the cost before any work starts.' },
  { name: 'Built to last', line: 'Secure, tested code that can grow with you.' },
  { name: 'Direct contact', line: 'Talk to the people who build it, on WhatsApp.' },
]

export default function Standards() {
  return (
    <section className="band standards">
      <Reveal>
        <h2>Premium engineering should not need a premium budget.</h2>
      </Reveal>
      <dl>
        {standards.map((item, index) => (
          <Reveal key={item.name} delay={index * 70}>
            <dt>{item.name}</dt>
            <dd>{item.line}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
