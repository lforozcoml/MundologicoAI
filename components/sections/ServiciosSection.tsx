import { Workflow, Calendar, Link, Sparkles, Bot } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function ServiciosSection() {
  const servicios = [
    {
      title: 'Automatización con Make.com',
      description: 'Integra aplicaciones y automatiza procesos sin necesidad de programar. Conecta más de 1000 herramientas en flujos inteligentes.',
      icon: <Workflow size={40} />,
      features: ['Integración de apps', 'Flujos personalizados', 'Sin código necesario'],
    },
    {
      title: 'Implementación Monday.com',
      description: 'Gestiona proyectos, tareas y equipos de forma eficiente con dashboards visuales y automatizaciones inteligentes.',
      icon: <Calendar size={40} />,
      features: ['Gestión de proyectos', 'Dashboards visuales', 'Colaboración en tiempo real'],
    },
    {
      title: 'Integración Make + Monday',
      description: 'Combina el poder de ambas plataformas para crear un ecosistema de trabajo completamente automatizado y sincronizado.',
      icon: <Link size={40} />,
      features: ['Sincronización automática', 'Flujos bidireccionales', 'Máxima eficiencia'],
    },
    {
      title: 'Potenciación con IA',
      description: 'Agrega inteligencia artificial a tus procesos: análisis predictivo, procesamiento de lenguaje natural y toma de decisiones automática.',
      icon: <Sparkles size={40} />,
      features: ['Análisis predictivo', 'Procesamiento de texto', 'Decisiones inteligentes'],
    },
    {
      title: 'Empleados AI',
      description: 'La nueva generación de automatización. Empleados digitales completos que ejecutan tareas complejas de forma autónoma 24/7.',
      icon: <Bot size={40} />,
      features: ['Trabajo autónomo 24/7', 'Múltiples roles', 'Integración total'],
      featured: true,
    },
  ]

  return (
    <section id="servicios" className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          subtitle="Soluciones completas"
          title="Nuestros Servicios"
          description="Todo lo que necesitas para transformar digitalmente tu negocio con automatización e IA"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {servicios.map((servicio, index) => (
            <AnimatedSection key={servicio.title} delay={index * 0.1}>
              <div className="relative h-full">
                {servicio.featured && (
                  <div className="absolute -top-3 -right-3 z-10">
                    <span className="inline-block px-3 py-1 bg-accent text-white text-xs font-bold rounded-full shadow-lg">
                      ⭐ NUEVO
                    </span>
                  </div>
                )}
                <Card
                  title={servicio.title}
                  description={servicio.description}
                  icon={servicio.icon}
                  variant={servicio.featured ? 'featured' : 'default'}
                  cta={{
                    text: 'Más información',
                    onClick: () => console.log(`Ver más: ${servicio.title}`),
                  }}
                />
                <div className="mt-4 px-6 pb-6">
                  <ul className="space-y-2">
                    {servicio.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center">
          <Button variant="primary" size="lg">
            Explora todos nuestros servicios
          </Button>
        </div>
      </div>
    </section>
  )
}
