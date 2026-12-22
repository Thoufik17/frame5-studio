import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logos/frame5-logo.png'
import Button from './Button.jsx'
import { nav } from '../data/site.js'

export default function Navbar({ goTo }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // the active section is the last one whose top has passed the upper third
      let current = 'home'
      let best = -Infinity
      for (const [id] of nav) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= window.innerHeight * 0.35 && top > best) { best = top; current = id }
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 1025px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.body.style.overflow = ''
    goTo(id)
  }
  const links = nav.map(([id, label]) => (
    <a key={id} href={`/#${id}`} onClick={(e) => go(e, id)}
      aria-current={pathname === '/' && active === id ? 'true' : undefined}>{label}</a>
  ))

  return (
    <header className={`nav ${scrolled || open ? 'nav-solid' : ''}`}>
      <div className="wrap nav-row">
        <a href="/#home" className="brand" onClick={(e) => go(e, 'home')}>
          <img src={logo} alt="FRAME5 Studio" width="751" height="234" />
        </a>
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <Button className="nav-cta" onClick={(e) => go(e, 'contact')}>Let’s Talk</Button>
        <button type="button" className="burger" aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'calc(100dvh - 72px)', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="mobile-inner">
              {links}
              <Button onClick={(e) => go(e, 'contact')}>Let’s Talk</Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
