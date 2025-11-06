import { TrendingUp } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [target])

  return <span>{count}{suffix}</span>
}

export default function CasosExitoSection() {
  const casos = [
    {
      empresa: 'RetailMax',
      industria: 'Retail & E-commerce',
      metrica: 35,
      unidad: 'horas',
      descripcion: 'ahorradas por semana en gestión de inventario y pedidos',
      testimonio: 'La automatización con Make y Monday nos permitió escalar 3x sin aumentar personal operativo.',
    },
    {
      empresa: 'Digital Marketing Pro',
      industria: 'Agencia Digital',
      metrica: 90,
      unidad: '%',
      descripcion: 'de reducción en errores manuales de reportes',
      testimonio: 'Los Empleados AI gestionan nuestros reportes automáticamente. Ahora nos enfocamos en estrategia pura.',
    },
    {
      empresa: 'TechStartup Inc',
      industria: 'Tecnología',
      metrica: 3,
      unidad: 'x',
      descripcion: 'crecimiento sin aumentar equipo operativo',
      testimonio: 'Crecimos de 100 a 300 clientes manteniendo el mismo equipo gracias a la automatización integral.',
    },
  ]

  return (
    <section id="casos-exito" className="section-padding bg-gradient-to-br from-neutral-light to-white">
      <div className="container-custom">
        <SectionTitle
          subtitle="Casos reales"
          title="Resultados que Inspiran"
          description="Empresas que ya transformaron sus operaciones con nuestra ayuda"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {casos.map((caso, index) => (
            <AnimatedSection key={caso.empresa} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden h-full"
              >
                <div className="bg-gradient-to-br from-primary to-secondary p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp size={20} />
                    <span className="text-sm font-semibold opacity-90">{caso.industria}</span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-4">{caso.empresa}</h3>
                  <div className="text-5xl font-bold">
                    <AnimatedCounter target={caso.metrica} suffix={caso.unidad} />
                  </div>
                  <p className="text-sm mt-2 opacity-90">{caso.descripcion}</p>
                </div>

                <div className="p-6">
                  <p className="text-gray-700 italic mb-4">"{caso.testimonio}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold">{caso.empresa.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm">CEO & Founder</div>
                      <div className="text-xs text-gray-500">{caso.empresa}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center">
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:text-blue-600 transition-colors"
          >
            Ver más casos de éxito
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
