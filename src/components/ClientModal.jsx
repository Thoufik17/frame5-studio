import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import ClientDetails from './ClientDetails.jsx'
import { clients } from '../data/clients.js'
import { scrollToId } from '../utils.js'

export default function ClientModal() {
  const location = useLocation()
  const navigate = useNavigate()
  // remember the client so the content stays in place during the exit animation
  const slug = useRef(location.pathname.split('/').pop()).current
  const client = clients.find((c) => c.slug === slug)
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    document.body.style.overflow = 'hidden'
    document.title = `${client.name} | FRAME5 Studio`
    dialog.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') navigate(-1)
      if (e.key !== 'Tab') return
      const f = [...dialog.querySelectorAll('button, a[href]')]
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  const enquire = () => {
    navigate(-1)
    setTimeout(() => scrollToId('contact'), 350)
  }

  return (
    <motion.div className="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && navigate(-1)}>
      <motion.div ref={ref} className="modal" role="dialog" aria-modal="true" aria-labelledby="client-title" tabIndex="-1"
        initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} transition={{ duration: 0.3 }}>
        <button type="button" className="close" aria-label="Close" onClick={() => navigate(-1)}><X /></button>
        <ClientDetails client={client} onEnquire={enquire} titleAs="h2" />
      </motion.div>
    </motion.div>
  )
}
