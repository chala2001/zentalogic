import { useRef, useState, type KeyboardEvent } from 'react'
import { whatsapp } from '../config'
import Gym from '../demos/Gym'
import Lms from '../demos/Lms'
import Paadam from '../demos/Paadam'
import Portfolio from '../demos/Portfolio'
import { Icon } from './Icons'
import Reveal from './Reveal'

const products = [
  { id: 'gym', name: 'Gym management', line: 'Members, fees and check-ins from one desk.', hint: 'Check a member in, or mark a fee as paid.', Demo: Gym },
  { id: 'lms', name: 'Learning platform', line: 'Lessons, quizzes and progress for your students.', hint: 'Finish a lesson and watch the progress move.', Demo: Lms },
  { id: 'paadam', name: 'Paadam', line: 'Our own study tracker for O/L and A/L students, by subscription.', hint: 'Start the timer, or tick off a task.', Demo: Paadam },
  { id: 'folio', name: 'Personal portfolio', line: 'A site that looks like you, not like a template.', hint: 'Pick a colour to change the whole look.', Demo: Portfolio },
]

export default function Products() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const { id, name, hint, Demo } = products[active]

  function onKey(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + products.length) % products.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="band" id="products">
      <Reveal className="head">
        <h2>Don't take our word for it. Try one.</h2>
      </Reveal>
      <div className="products">
        <div className="tabs" role="tablist" aria-label="Products" onKeyDown={onKey}>
          {products.map((product, index) => (
            <button
              key={product.id}
              ref={(node) => { tabs.current[index] = node }}
              type="button"
              role="tab"
              id={`tab-${product.id}`}
              aria-selected={index === active}
              aria-controls="product-panel"
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <b>{product.name}</b>
              <span>{product.line}</span>
            </button>
          ))}
        </div>
        <div className={`panel on-${id}`} id="product-panel" role="tabpanel" aria-labelledby={`tab-${id}`}>
          <div className="screen" key={id}>
            <Demo />
          </div>
          <div className="panel-foot">
            <p>{hint} <small>Sample data.</small></p>
            <a href={whatsapp(`Hi Zentalogic, I would like to know more about: ${name}.`)} target="_blank" rel="noreferrer">
              Ask about this
              <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
