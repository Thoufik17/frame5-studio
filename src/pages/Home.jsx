import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Services from '../sections/Services.jsx'
import WhyChooseUs from '../sections/WhyChooseUs.jsx'
import Portfolio from '../sections/Portfolio.jsx'
import Process from '../sections/Process.jsx'
import GrowthSection from '../sections/GrowthSection.jsx'
import Contact from '../sections/Contact.jsx'

export default function Home({ goTo, enquire, service, setService }) {
  return (
    <>
      <Hero goTo={goTo} />
      <About />
      <Services enquire={enquire} />
      <WhyChooseUs />
      <Portfolio />
      <Process />
      <GrowthSection goTo={goTo} />
      <Contact service={service} setService={setService} />
    </>
  )
}
