import { useEffect, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ClientModal from './components/ClientModal.jsx'
import Home from './pages/Home.jsx'
import ClientProject from './pages/ClientProject.jsx'
import { scrollToId } from './utils.js'

const HOME_TITLE = 'FRAME5 Studio – Digital Marketing Agency in Kumbakonam'

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const background = location.state?.background
  const [service, setService] = useState('')

  // Works from any route: go home first if needed, then scroll.
  const goTo = (id) => {
    if (location.pathname === '/') scrollToId(id)
    else navigate('/', { state: { scrollTo: id } })
  }
  const enquire = (name = '') => { if (name) setService(name); goTo('contact') }

  useEffect(() => {
    const id = location.state?.scrollTo
    if (id) requestAnimationFrame(() => scrollToId(id))
    else if (location.pathname.startsWith('/work/') && !background) window.scrollTo({ top: 0, behavior: 'instant' })
    if (!location.pathname.startsWith('/work/')) document.title = HOME_TITLE
  }, [location.key])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar goTo={goTo} />
      <main id="main">
        <Routes location={background || location}>
          <Route path="/work/:slug" element={<ClientProject enquire={enquire} />} />
          <Route path="*" element={<Home goTo={goTo} enquire={enquire} service={service} setService={setService} />} />
        </Routes>
      </main>
      <Footer goTo={goTo} />
      <AnimatePresence>
        {background && <ClientModal key="modal" />}
      </AnimatePresence>
    </>
  )
}
