import { Phone, Mail, MapPin, MessageCircle, AtSign } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { site } from '../data/site.js'

export default function Contact({ service, setService }) {
  const links = [
    [Phone, 'Call', site.phone, site.tel],
    [MessageCircle, 'WhatsApp', 'Message us', site.whatsapp],
    [Mail, 'Email', site.email, `mailto:${site.email}`],
    [AtSign, 'Instagram', 'frame5.studio', site.instagram],
  ]
  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <div className="wrap contact-grid">
        <div>
          <SectionHeading id="contact-h" lines={['Have a Project in Mind?', 'Let’s Build Something Great.']} />
          <ul className="contact-list">
            {links.map(([Icon, label, value, href]) => (
              <li key={label}>
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <Icon size={20} aria-hidden="true" /><span><small>{label}</small>{value}</span>
                </a>
              </li>
            ))}
            <li><div><MapPin size={20} aria-hidden="true" /><span><small>Location</small>{site.location}</span></div></li>
          </ul>
        </div>
        <EnquiryForm service={service} setService={setService} />
      </div>
    </section>
  )
}
