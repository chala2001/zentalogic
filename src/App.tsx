import Assistant from './components/Assistant'
import Engineering from './components/Engineering'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Planner from './components/Planner'
import Process from './components/Process'
import Products from './components/Products'
import Services from './components/Services'
import Standards from './components/Standards'
import Work from './components/Work'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Products />
        <Work />
        <Services />
        <Standards />
        <Engineering />
        <Process />
        <Planner />
        <Faq />
      </main>
      <Footer />
      <Assistant />
    </>
  )
}
