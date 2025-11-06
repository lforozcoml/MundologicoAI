import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function HeroSection() {
  return (
    <section id="inicio" className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-neutral-light to-white overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6"
            >
              🚀 El futuro de la automatización empresarial
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Automatización Inteligente y{' '}
              <span className="text-gradient">Empleados AI</span>{' '}
              para tu Negocio
            </h1>

            <h2 className="text-xl md:text-2xl text-gray-700 mb-6 font-medium">
              Transforma tus procesos con Make.com, Monday.com y tu equipo de Empleados AI
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Integramos plataformas de automatización y IA para construir una fuerza laboral digital que trabaja por ti 24/7. Ahorra tiempo, reduce errores y escala tu negocio sin fricciones.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" icon={<ArrowRight size={20} />}>
                Descubre cómo funciona
              </Button>
              <Button variant="outline" size="lg" icon={<Play size={20} />}>
                Ver demo
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div>
                <div className="text-3xl font-bold text-primary">40+</div>
                <div className="text-sm text-gray-600">Horas ahorradas/semana</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold text-primary">90%</div>
                <div className="text-sm text-gray-600">Reducción de errores</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-gray-600">Empleados AI activos</div>
              </div>
            </div>
          </motion.div>

          <AnimatedSection delay={0.4} className="relative">
            <motion.div
              animate={{ 
                y: [0, -20, 0],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <div className="w-6 h-6 bg-primary rounded"></div>
                    </div>
                    <div className="flex-1 h-4 bg-gray-200 rounded"></div>
                  </div>
                  <div className="flex items-center gap-3 ml-8">
                    <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-secondary rounded"></div>
                    </div>
                    <div className="flex-1 h-4 bg-gray-200 rounded"></div>
                  </div>
                  <div className="flex items-center gap-3 ml-8">
                    <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-accent rounded"></div>
                    </div>
                    <div className="flex-1 h-4 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="absolute top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
