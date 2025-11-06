import { Clock, Workflow, BarChart3, TrendingUp } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import IconBlock from '@/components/ui/IconBlock'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function PropuestaValorSection() {
  const beneficios = [
    {
      icon: <Clock size={48} />,
      title: 'Ahorra Tiempo',
      description: 'Libera hasta 40 horas semanales automatizando tareas repetitivas con tu equipo de Empleados AI',
    },
    {
      icon: <Workflow size={48} />,
      title: 'Integración Total',
      description: 'Conecta todas tus herramientas en un solo flujo de trabajo sin fricción ni complejidad técnica',
    },
    {
      icon: <BarChart3 size={48} />,
      title: 'Decisiones Inteligentes',
      description: 'Accede a datos y análisis en tiempo real para tomar decisiones basadas en información precisa',
    },
    {
      icon: <TrendingUp size={48} />,
      title: 'Escalabilidad Sin Límites',
      description: 'Crece tu negocio sin aumentar costos operativos ni complejidad en tus procesos',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          subtitle="Ventajas competitivas"
          title="¿Por qué elegir Mundológico?"
          description="Transformamos la forma en que tu empresa opera, entregando resultados medibles desde el primer día"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {beneficios.map((beneficio, index) => (
            <AnimatedSection key={beneficio.title} delay={index * 0.1}>
              <div className="bg-gradient-to-br from-neutral-light to-white rounded-xl p-8 h-full border border-gray-100 hover:border-primary transition-colors">
                <IconBlock
                  icon={beneficio.icon}
                  title={beneficio.title}
                  description={beneficio.description}
                  layout="vertical"
                />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
