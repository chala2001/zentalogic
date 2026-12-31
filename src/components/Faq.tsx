import { faqs } from '../answers'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function Faq() {
  return (
    <section className="band faq" id="faq">
      <Reveal>
        <h2>Good questions</h2>
      </Reveal>
      <div>
        {faqs.map((item) => (
          <details key={item.q} name="faq">
            <summary>
              {item.q}
              <Icon name="plus" size={22} />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
