import { useEffect, useRef, useState, type FormEvent } from 'react'
import { answer, greeting, type Reply } from '../assistant'
import { whatsapp } from '../config'
import { Icon, WhatsAppIcon } from './Icons'
import { Mark } from './Logo'

type Line = { from: 'us' | 'you'; text: string; handoff?: string }

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<Line[]>([{ from: 'us', text: greeting.text }])
  const [next, setNext] = useState(greeting.next)
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const timer = useRef<number>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' })
  }, [lines, typing, open])

  useEffect(() => {
    if (!open) return
    if (matchMedia('(hover: hover)').matches) input.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function ask(question: string) {
    const text = question.trim()
    if (!text || typing) return
    const reply: Reply = answer(text)
    setLines((list) => [...list, { from: 'you', text }])
    setDraft('')
    setTyping(true)
    timer.current = window.setTimeout(() => {
      setTyping(false)
      setNext(reply.next)
      setLines((list) => [...list, { from: 'us', text: reply.text, handoff: reply.handoff ? text : undefined }])
    }, 650)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    ask(draft)
  }

  return (
    <div className="assist">
      {open && (
        <section id="assistant" className="chat" role="dialog" aria-label="Zentalogic assistant">
          <header>
            <Mark size={26} />
            <b>Assistant</b>
            <a href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Open WhatsApp">
              <WhatsAppIcon size={22} />
            </a>
            <button type="button" aria-label="Close chat" onClick={() => { setOpen(false); toggle.current?.focus() }}>
              <Icon name="close" size={22} />
            </button>
          </header>
          <div className="log" ref={log} role="log" aria-live="polite">
            {lines.map((line, index) => (
              <div key={index} className={`line ${line.from}`}>
                <p>{line.text}</p>
                {line.handoff && (
                  <a href={whatsapp(`Hi Zentalogic, I was asking on your website: ${line.handoff}`)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={18} />
                    Continue on WhatsApp
                  </a>
                )}
              </div>
            ))}
            {typing && <div className="line us dots" aria-label="Typing"><i /><i /><i /></div>}
          </div>
          {!typing && (
            <div className="quick">
              {next.map((item) => (
                <button key={item} type="button" onClick={() => ask(item)}>{item}</button>
              ))}
            </div>
          )}
          <form onSubmit={submit}>
            <input id="chat-input" ref={input} value={draft} maxLength={300} placeholder="Ask a question" aria-label="Your question" onChange={(event) => setDraft(event.target.value)} />
            <button type="submit" aria-label="Send" disabled={!draft.trim() || typing}><Icon name="send" /></button>
          </form>
        </section>
      )}
      <div className="floats">
        <a className="float green" href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <WhatsAppIcon size={28} />
        </a>
        <button ref={toggle} className="float" type="button" aria-expanded={open} aria-controls="assistant" aria-label={open ? 'Close assistant' : 'Open assistant'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'chat'} size={26} />
        </button>
      </div>
    </div>
  )
}
