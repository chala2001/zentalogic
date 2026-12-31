import { useEffect, useState } from 'react'
import { Icon } from '../components/Icons'

const tasks = ['Combined Maths past paper', 'Revise Chemistry unit 4', 'Tuition homework']
const week = [
  { name: 'Physics', height: 62 },
  { name: 'Chemistry', height: 45 },
  { name: 'Maths', height: 80 },
]

export default function Paadam() {
  const [ticked, setTicked] = useState([0])
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(1500)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((value) => (value > 0 ? value - 1 : 1500)), 1000)
    return () => clearInterval(id)
  }, [running])

  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

  return (
    <div className="demo paadam">
      <div className="pd-now">
        <span>Study now</span>
        <b>Physics</b>
        <strong>{clock}</strong>
        <button type="button" onClick={() => setRunning(!running)}>
          {running ? 'Pause' : 'Start studying'}
        </button>
      </div>
      <div className="pd-side">
        <b>Do next</b>
        <ul>
          {tasks.map((task, index) => {
            const on = ticked.includes(index)
            return (
              <li key={task}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTicked(on ? ticked.filter((item) => item !== index) : [...ticked, index])}
                >
                  <i>{on && <Icon name="check" size={12} />}</i>
                  {task}
                </button>
              </li>
            )
          })}
        </ul>
        <b>This week</b>
        <div className="pd-bars">
          {week.map((bar) => (
            <span key={bar.name}>
              <i style={{ height: `${bar.height * 0.6 + ticked.length * 8}%` }} />
              <small>{bar.name}</small>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
