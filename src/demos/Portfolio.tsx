import { useState, type CSSProperties } from 'react'

const looks = [
  { name: 'Clay', bg: '#f0d9cb', ink: '#3b1a14', pop: '#c8452b' },
  { name: 'Sea', bg: '#c9e6ea', ink: '#0b2f3a', pop: '#0d7f8c' },
  { name: 'Night', bg: '#221a33', ink: '#f5ecff', pop: '#e88fb4' },
]

export default function Portfolio() {
  const [index, setIndex] = useState(0)
  const look = looks[index]
  const style = { '--pb': look.bg, '--pi': look.ink, '--pp': look.pop } as CSSProperties

  return (
    <div className="demo folio" style={style}>
      <header>
        <b>Amaya Silva</b>
        <span>Work</span>
        <span>About</span>
      </header>
      <div className="folio-body">
        <div>
          <strong>Photographs of quiet places</strong>
          <div className="folio-looks" role="group" aria-label="Try a colour theme">
            {looks.map((item, position) => (
              <button
                key={item.name}
                type="button"
                aria-label={`${item.name} theme`}
                aria-pressed={position === index}
                style={{ background: item.pop }}
                onClick={() => setIndex(position)}
              />
            ))}
          </div>
        </div>
        <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="240" height="300" fill="var(--pp)" />
          <circle cx="160" cy="96" r="38" fill="var(--pb)" />
          <path d="M0 190C50 130 80 150 120 178S200 150 240 128V300H0z" fill="var(--pi)" opacity=".45" />
          <path d="M0 232C60 190 120 240 170 214S220 190 240 196V300H0z" fill="var(--pi)" />
        </svg>
      </div>
    </div>
  )
}
