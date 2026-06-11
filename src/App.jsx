import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Chrome from './components/Chrome.jsx'
import Hero from './components/Hero.jsx'
import Position from './components/Position.jsx'
import Capabilities from './components/Capabilities.jsx'
import Method from './components/Method.jsx'
import Standards from './components/Standards.jsx'
import Disposition from './components/Disposition.jsx'
import Contact from './components/Contact.jsx'
import Colophon from './components/Colophon.jsx'
import RequestBriefing from './components/RequestBriefing.jsx'
import ClientIntake from './components/ClientIntake.jsx'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function Home() {
  return (
    <>
      <Chrome />
      <div className="page">
        <Hero />
        <main>
          <Position />
          <Capabilities />
          <Method />
          <Standards />
          <Disposition />
          <Contact />
        </main>
        <Colophon />
      </div>
    </>
  )
}

export default function App() {
  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <i key={i} />)}
      </div>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/request-briefing" element={<RequestBriefing />} />
        <Route path="/client-intake" element={<ClientIntake />} />
      </Routes>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
