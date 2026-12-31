import { useState } from 'react'

const members = [
  { name: 'Kasun R.', plan: 'Yearly', due: false },
  { name: 'Dilini S.', plan: 'Monthly', due: false },
  { name: 'Ruwan P.', plan: 'Monthly', due: true },
  { name: 'Tharushi M.', plan: 'Quarterly', due: false },
]
const hours = [28, 62, 84, 45, 22, 30, 58, 96, 74, 38]

export default function Gym() {
  const [inside, setInside] = useState([0])
  const [paid, setPaid] = useState(false)

  function press(index: number) {
    if (members[index].due && !paid) return setPaid(true)
    setInside((list) => (list.includes(index) ? list.filter((item) => item !== index) : [...list, index]))
  }

  return (
    <div className="demo gym">
      <header>
        <b>Front desk</b>
        <span>Thursday</span>
      </header>
      <div className="gym-top">
        <div className="gym-count">
          <strong>{41 + inside.length}</strong>
          <span>training now</span>
        </div>
        <div className="gym-chart" aria-hidden="true">
          {hours.map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} className={index === 7 ? 'on' : ''} />
          ))}
          <small>6 am</small>
          <small>9 pm</small>
        </div>
      </div>
      <ul>
        {members.map((member, index) => {
          const owes = member.due && !paid
          const isIn = inside.includes(index)
          return (
            <li key={member.name}>
              <i className="face">{member.name[0]}</i>
              <span>
                <b>{member.name}</b>
                <small>{owes ? 'Fee due' : `${member.plan}, paid`}</small>
              </span>
              <button type="button" className={owes ? 'owes' : isIn ? 'in' : ''} onClick={() => press(index)}>
                {owes ? 'Mark paid' : isIn ? 'Check out' : 'Check in'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
