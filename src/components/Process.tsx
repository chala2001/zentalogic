import Reveal from './Reveal'

const steps = [
  { name: 'Talk', line: 'Tell us the problem. We reply with a plan and a price.', art: <><path d="M20 26h84v48H58L38 92V74H20z" /><path className="hot" d="M66 52h76v44h-14v16l-18-16H66z" /></> },
  { name: 'Design', line: 'See how it looks before we write the code.', art: <><rect x="20" y="24" width="120" height="86" rx="8" /><path d="M20 44h120" /><rect className="hot" x="34" y="58" width="44" height="38" rx="4" /><path d="M92 64h34M92 78h34M92 92h20" /></> },
  { name: 'Build', line: 'Follow the progress on a private link.', art: <><path d="M80 18l54 28-54 28-54-28z" /><path className="hot" d="M26 66l54 28 54-28-20-10-34 18-34-18z" /><path d="M26 86l54 28 54-28" /></> },
  { name: 'Launch', line: 'We put it live and stay close after.', art: <><circle cx="80" cy="66" r="46" /><path d="M34 66h92M80 20c-28 28-28 64 0 92M80 20c28 28 28 64 0 92" /><circle className="hot" cx="112" cy="33" r="13" /></> },
]

export default function Process() {
  return (
    <section className="band" id="process">
      <Reveal className="head">
        <h2>From first message to live site</h2>
      </Reveal>
      <ol className="steps">
        {steps.map((step, index) => (
          <li key={step.name}>
            <Reveal delay={index * 90}>
              <svg viewBox="0 0 160 130" aria-hidden="true">{step.art}</svg>
              <h3>{step.name}</h3>
              <p>{step.line}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
