import { useEffect, useState } from 'react'
import { Icon } from './Icons'
import Reveal from './Reveal'

const stages = [
  { name: 'Push', line: 'GitHub' },
  { name: 'Test', line: 'pytest, Vitest' },
  { name: 'Migrate', line: 'PostgreSQL' },
  { name: 'Deploy', line: 'API, then site' },
  { name: 'Check', line: 'Health endpoint' },
]
const practices = [
  { name: 'Automated tests', line: 'Backend tests run on a real database.' },
  { name: 'Safe data changes', line: 'Migrations are tested before release.' },
  { name: 'Secure architecture', line: 'Encrypted traffic, encrypted secrets and private sessions.' },
]
const upcoming = [
  { name: 'ShipZ', line: 'Our CI/CD pipeline generator and observability platform, for every product we run.' },
  { name: 'Terraform on AWS', line: 'Infrastructure as code (IaC), for products that need to scale.' },
]
const testStage = 1

export default function Engineering() {
  const [step, setStep] = useState(stages.length)
  const [broken, setBroken] = useState(false)
  const failed = broken && step > testStage
  const running = step < stages.length && !failed

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setStep(step + 1), 750)
    return () => clearTimeout(id)
  }, [running, step])

  function run(withFailure: boolean) {
    setBroken(withFailure)
    setStep(0)
  }

  function stateOf(index: number) {
    if (failed) return index < testStage ? 'passed' : index === testStage ? 'failed' : 'skipped'
    if (index < step) return 'passed'
    return index === step ? 'running' : 'waiting'
  }

  const status = failed
    ? 'Test failed. Nothing reached the live product.'
    : running
      ? 'Running...'
      : 'All checks passed. The new version is live.'

  return (
    <section className="band engineering" id="engineering">
      <Reveal className="head">
        <h2>Engineering you can inspect</h2>
      </Reveal>
      <div className="pipe">
        <ol>
          {stages.map((stage, index) => {
            const state = stateOf(index)
            return (
              <li key={stage.name} className={state}>
                <i>
                  {state === 'passed' && <Icon name="check" size={22} />}
                  {state === 'failed' && <Icon name="close" size={22} />}
                </i>
                <b>{stage.name}</b>
                <small>{stage.line}</small>
                <span className="sr">{state}</span>
              </li>
            )
          })}
        </ol>
        <div className="pipe-foot">
          <p>
            <b role="status">{status}</b>
            <small>A demo of the pipeline behind Paadam.</small>
          </p>
          <div className="row">
            <button className="btn small" type="button" disabled={running} onClick={() => run(false)}>Run it</button>
            <button className="btn small plain" type="button" disabled={running} onClick={() => run(true)}>Break a test</button>
          </div>
        </div>
      </div>
      <div className="eng-grid">
        <div>
          <h3>In Paadam today</h3>
          <dl>
            {practices.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.line}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Coming next</h3>
          <ul>
            {upcoming.map((item) => (
              <li key={item.name}>
                <h4>{item.name}</h4>
                <p>{item.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
