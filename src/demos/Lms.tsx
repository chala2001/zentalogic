import { useState } from 'react'
import { Icon } from '../components/Icons'

const lessons = ['Forces and motion', 'Work and energy', 'Waves', 'Electric fields', 'Final quiz']

export default function Lms() {
  const [current, setCurrent] = useState(2)
  const [done, setDone] = useState([0, 1])
  const percent = Math.round((done.length / lessons.length) * 100)

  function finish() {
    setDone((list) => (list.includes(current) ? list : [...list, current]))
    setCurrent((value) => Math.min(value + 1, lessons.length - 1))
  }

  return (
    <div className="demo lms">
      <div className="lms-main">
        <div className="lms-board">
          <svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M0 85H320M36 0V170" />
            <path key={current} className="wave" d="M36 85C56 15 86 15 106 85S156 155 176 85S226 15 246 85S296 155 316 85" />
          </svg>
          <span>{lessons[current]}</span>
        </div>
        <div className="lms-bar">
          <div>
            <b>Physics</b>
            <small>{percent}% complete</small>
          </div>
          <button type="button" onClick={finish} disabled={done.length === lessons.length}>
            {done.length === lessons.length ? 'Course done' : 'Finish lesson'}
          </button>
        </div>
        <div className="track">
          <i style={{ width: `${percent}%` }} />
        </div>
      </div>
      <ol>
        {lessons.map((lesson, index) => (
          <li key={lesson}>
            <button type="button" className={index === current ? 'now' : ''} onClick={() => setCurrent(index)}>
              <i className={done.includes(index) ? 'done' : ''}>{done.includes(index) && <Icon name="check" size={12} />}</i>
              {lesson}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
