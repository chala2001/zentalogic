import { useEffect, useState } from 'react'
import linux from '../assets/linux.webp'
import motoz from '../assets/motoz.webp'
import paadam from '../assets/paadam.webp'
import tuition from '../assets/tuition.webp'
import velvetspoon from '../assets/velvetspoon.webp'
import { Icon } from './Icons'
import Reveal from './Reveal'

const paadamHome = 'https://paadam.zentalogic.com'

const work = [
  { name: 'MotoZ', line: 'Online store for dirt bike parts', image: motoz, url: 'https://motoz.zentalogic.com' },
  { name: 'Paadam', line: 'Study tracker for O/L and A/L students', image: paadam, url: 'https://paadam-47a.pages.dev' },
  { name: 'Velvet Spoon', line: 'Dessert menu with WhatsApp orders', image: velvetspoon, url: 'https://velvetspoon.zentalogic.com' },
  { name: 'Chalaka Perera Tuition', line: 'Maths classes and free exam papers', image: tuition, url: 'https://chalaka-perera-tuition.zentalogic.com' },
  { name: 'Linux for Beginners', line: 'Hands-on labs in the browser', image: linux, url: 'https://linux.zentalogic.com' },
]

export default function Work() {
  const [paadamReady, setPaadamReady] = useState(false)

  useEffect(() => {
    const probe = new Image()
    probe.onload = () => setPaadamReady(true)
    probe.src = `${paadamHome}/favicon.svg`
    return () => {
      probe.onload = null
    }
  }, [])

  return (
    <section className="band work" id="work">
      <Reveal className="head">
        <h2>Live projects. Open any of them.</h2>
      </Reveal>
      <ul>
        {work.map((item, index) => (
          <li key={item.name}>
            <Reveal delay={(index % 3) * 70}>
              <a href={item.name === 'Paadam' && paadamReady ? paadamHome : item.url} target="_blank" rel="noreferrer">
                <div className="shot">
                  <img src={item.image} alt="" width="1200" height="750" loading="lazy" />
                </div>
                <div className="work-name">
                  <h3>{item.name}</h3>
                  <Icon name="arrow" size={24} />
                </div>
                <p className="work-line">{item.line}</p>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
