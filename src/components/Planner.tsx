import { useState } from 'react'
import { PHONE, whatsapp } from '../config'
import { WhatsAppIcon } from './Icons'
import { Mark } from './Logo'
import Reveal from './Reveal'

const kinds: Record<string, string[]> = {
  Website: ['Contact form', 'Photo gallery', 'Booking', 'Blog', 'Sinhala and Tamil'],
  'Gym system': ['Member check-in', 'Fee reminders', 'Trainer schedule', 'Reports', 'Member app'],
  'Learning platform': ['Video lessons', 'Quizzes', 'Student progress', 'Online payment', 'Certificates'],
  'Online store': ['Card payment', 'Stock tracking', 'Delivery status', 'Discount codes', 'WhatsApp orders'],
  Portfolio: ['Project pages', 'CV download', 'Blog', 'Contact form', 'Own domain'],
  'Something else': ['User login', 'Admin panel', 'Reports', 'Mobile friendly', 'Chat assistant'],
}
const times = ['As soon as possible', 'In a month or two', 'Just exploring']

export default function Planner() {
  const [kind, setKind] = useState('Website')
  const [extras, setExtras] = useState<string[]>([])
  const [time, setTime] = useState(times[1])
  const [note, setNote] = useState('')

  const message = [
    'Hi Zentalogic, I have a project.',
    `Type: ${kind}`,
    extras.length > 0 && `Needs: ${extras.join(', ')}`,
    `Timing: ${time}`,
    note.trim() && `Note: ${note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

  function toggle(extra: string) {
    setExtras((list) => (list.includes(extra) ? list.filter((item) => item !== extra) : [...list, extra]))
  }

  return (
    <section className="band planner" id="start">
      <Reveal className="head">
        <h2>Plan it in a minute</h2>
      </Reveal>
      <div className="plan">
        <div className="plan-form">
          <fieldset>
            <legend>What do you need?</legend>
            {Object.keys(kinds).map((item) => (
              <label key={item} className="chip">
                <input type="radio" name="kind" checked={kind === item} onChange={() => { setKind(item); setExtras([]) }} />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>What should it do?</legend>
            {kinds[kind].map((item) => (
              <label key={item} className="chip">
                <input type="checkbox" checked={extras.includes(item)} onChange={() => toggle(item)} />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>When?</legend>
            {times.map((item) => (
              <label key={item} className="chip">
                <input type="radio" name="time" checked={time === item} onChange={() => setTime(item)} />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
          <label className="note" htmlFor="plan-note">
            Anything else?
            <input id="plan-note" value={note} maxLength={300} placeholder="Optional" onChange={(event) => setNote(event.target.value)} />
          </label>
        </div>
        <div className="phone">
          <div className="phone-head">
            <Mark size={26} />
            <span>
              <b>Zentalogic</b>
              <small>{PHONE}</small>
            </span>
          </div>
          <div className="phone-body">
            <p className="bubble" aria-live="polite">{message}</p>
          </div>
          <a className="btn wa" href={whatsapp(message)} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            Send on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
