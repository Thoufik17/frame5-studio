import logo from '../assets/logos/frame5-logo.png'
import { site, nav } from '../data/site.js'

export default function Footer({ goTo }) {
  const go = (id) => (e) => { e.preventDefault(); goTo(id) }
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img src={logo} alt="FRAME5 Studio" width="751" height="234" className="footer-logo" />
          <p>Creative Media. Digital Growth. Smart Solutions.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          {nav.filter(([id]) => id !== 'why').map(([id, label]) => <a key={id} href={`/#${id}`} onClick={go(id)}>{label}</a>)}
        </nav>
        <div>
          <h2>Services</h2>
          {[['cat-media', 'Creative Media'], ['cat-growth', 'Digital Marketing'], ['cat-tech', 'Web Development'], ['cat-tech', 'Software Solutions']]
            .map(([id, label]) => <a key={label} href={`/#${id}`} onClick={go(id)}>{label}</a>)}
        </div>
        <div>
          <h2>Contact</h2>
          <a href={site.tel}>{site.phone}</a>
          <a href={`mailto:${site.email}`} className="break">{site.email}</a>
          <span>Kumbakonam, Tamil Nadu</span>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          {site.facebook && <a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>}
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© 2026 FRAME5 Studio. All Rights Reserved.</p>
        <p className="developed">Developed by FRAME5 Studio.</p>
      </div>
    </footer>
  )
}
