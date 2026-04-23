import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import WhyChooseMe from '@/components/WhyChooseMe'
import Gallery from '@/components/Gallery'
import Testimonials from '@/components/Testimonials'
import Zones from '@/components/Zones'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import RevealScript from '@/components/RevealScript'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseMe />
        <Gallery />
        <Testimonials />
        <Zones />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      <RevealScript />
    </>
  )
}
