import { Search, PenTool, Rocket, GraduationCap, HeadphonesIcon } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { motion } from 'framer-motion'

export default function ProcesoSection() {
  const pasos = [
    {
      icon: <Search size={32} />,
      title: 'Diagnóstico',
      description: 'Analizamos tus procesos actuales e identificamos oportunidades de automatización',
    },
    {
      icon: <PenTool size={32} />,
      title: 'Diseño',
      description: 'Creamos flujos personalizados que se adaptan perfectamente a tu negocio',
    },
    {
      icon: <Rocket size={32} />,
      title: 'Implementación',
      description: 'Configuramos Make, Monday y tus Empleados AI con integración completa',
    },
    {
      icon: <GraduationCap size={32} />,
      title: 'Capacitación',
      description: 'Entrenamos a tu equipo para sacar el máximo provecho de la automatización',
    },
    {
      icon: <HeadphonesIcon size={32} />,
      title: 'Soporte Continuo',
      description: 'Te acompañamos en cada paso con soporte técnico y optimización constante',
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container-custom">
        <SectionTitle
          subtitle="Metodología probada"
          title="Cómo trabajamos contigo"
          description="Un proceso estructurado que garantiza resultados desde el primer día"
        />

        <AnimatedSection className="mb-12">
          <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center shadow-2xl">
            <div className="text-center text-white">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-0 h-0 border-l-8 border-l-white border-y-8 border-y-transparent ml-2"></div>
              </div>
              <p className="text-lg font-medium">Video explicativo del proceso</p>
              <p className="text-sm text-gray-400 mt-2">Próximamente</p>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {pasos.map((paso, index) => (
            <motion.div
              key={paso.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white mb-4">
                    {paso.icon}
                  </div>
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mb-3">
                    {index + 1}
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{paso.title}</h3>
                  <p className="text-gray-600 text-sm">{paso.description}</p>
                </div>
              </div>

              {index < pasos.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <div className="w-6 h-0.5 bg-gradient-to-r from-primary to-secondary"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
