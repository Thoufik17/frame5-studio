import jb from '../assets/logos/jb.jpg'
import bs from '../assets/logos/bs.jpg'
import ke from '../assets/logos/ke.jpg'

// Add only confirmed information:
//   services: ['Business Poster Design', ...]  -> services FRAME5 actually delivered
//   gallery:  [{ src: importedImage, alt: 'What the image shows' }]  -> real, approved project work
export const clients = [
  { slug: 'jb-drone-technologies', name: 'JB Drone Technologies', initials: 'JB', logo: jb,
    category: 'Agricultural drone technology',
    summary: 'Smart agricultural drone solutions for modern farming.',
    highlights: [], services: [], gallery: [] },
  { slug: 'bs-electrical', name: 'BS Electrical, Kumbakonam', initials: 'BS', logo: bs,
    category: 'Business Profile Client',
    summary: 'An electrical business in Kumbakonam, featured here as a FRAME5 business profile client.',
    highlights: [], services: [], gallery: [] },
  { slug: 'kumbakonam-electrical', name: 'Kumbakonam Electrical', initials: 'KE', logo: ke,
    category: 'Electrical services',
    summary: 'Electrical services for homes, commercial premises and industry, including profile light work.',
    highlights: ['Home Electrical Services', 'Commercial Electrical Services', 'Industrial Electrical Services', 'Profile Light Work'],
    services: [], gallery: [] },
]
