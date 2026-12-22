export const categories = [
  { id: 'media', title: 'Creative Media & Production', intro: 'Pictures, film and design that show your business properly.', services: [
    { n: 1, title: 'Video Editing', text: 'Promotional videos, reels, business videos and social media content.', benefit: 'Footage becomes something people watch to the end.' },
    { n: 2, title: 'Photography & Videography', text: 'Business, product and promotional shoots, and event coverage.', benefit: 'Customers see your real products, people and place.' },
    { n: 3, title: 'Business Poster Design', text: 'Promotional posters, festival creatives, advertisements and business graphics.', benefit: 'Offers and occasions reach customers in your brand’s own look.' },
    { n: 4, title: 'Creative Content Production', text: 'Branded content, visual storytelling and social media creatives.', benefit: 'A steady, consistent voice across every post.' },
  ] },
  { id: 'growth', title: 'Digital Marketing & Growth', intro: 'Getting that work in front of the right people.', services: [
    { n: 5, title: 'Social Media Management', text: 'Business account management, content planning and social media presence.', benefit: 'Your pages stay active while you run the business.' },
    { n: 6, title: 'Digital Marketing', text: 'Campaign planning, audience targeting and online brand promotion.', benefit: 'Promotion follows a plan tied to your goals.' },
    { n: 7, title: 'Paid Advertising', text: 'Meta, Instagram and Facebook ads with campaign management.', benefit: 'Your budget is aimed at chosen locations and audiences.' },
    { n: 8, title: 'Lead Generation', text: 'Campaigns designed to attract potential customers and business enquiries.', benefit: 'Interested people get a direct way to reach you.' },
  ] },
  { id: 'tech', title: 'Web & Technology', intro: 'Websites and systems your business can work on.', services: [
    { n: 9, title: 'Website Development', text: 'Business websites, landing pages and professional portfolios.', benefit: 'A home online that you control.' },
    { n: 10, title: 'E-commerce Development', text: 'Online stores and digital selling solutions.', benefit: 'Customers can browse and order at any hour.' },
    { n: 11, title: 'ERP Software Solutions', text: 'Business workflow, operational management and customised software.', benefit: 'Daily operations recorded and managed in one system.' },
    { n: 12, title: 'Business Automation', text: 'Digital systems that improve business operations.', benefit: 'Less repeated manual work and fewer missed steps.' },
  ] },
  { id: 'manage', title: 'Business Management Solutions', intro: 'Ongoing support for your presence and accounts.', services: [
    { n: 13, title: 'Account Management', text: 'Client account handling, social media coordination and digital presence management.', benefit: 'One point of contact who keeps things moving.' },
    { n: 14, title: 'Business Digital Profile', text: 'Google Business Profile help, business information and online visibility support.', benefit: 'People nearby find accurate details about you.' },
    { n: 15, title: 'Customized Digital Solutions', text: 'Solutions built around individual business requirements.', benefit: 'You get what your business needs, not a fixed package.' },
  ] },
]

export const serviceNames = categories.flatMap((c) => c.services.map((s) => s.title))
