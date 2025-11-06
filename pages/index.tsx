import Head from 'next/head'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import EmpleadosAISection from '@/components/sections/EmpleadosAISection'
import PartnersSection from '@/components/sections/PartnersSection'
import PropuestaValorSection from '@/components/sections/PropuestaValorSection'
import ProcesoSection from '@/components/sections/ProcesoSection'
import ServiciosSection from '@/components/sections/ServiciosSection'
import CasosExitoSection from '@/components/sections/CasosExitoSection'
import ContactoSection from '@/components/sections/ContactoSection'

export default function Home() {
  return (
    <>
      <Head>
        <title>Mundológico - Automatización Inteligente y Empleados AI</title>
      </Head>
      
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <EmpleadosAISection />
          <PartnersSection />
          <PropuestaValorSection />
          <ProcesoSection />
          <ServiciosSection />
          <CasosExitoSection />
          <ContactoSection />
        </main>
        <Footer />
      </div>
    </>
  )
}
