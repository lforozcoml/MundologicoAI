import { Users, TrendingUp, Zap } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function EmpleadosAISection() {
  const empleados = [
    {
      title: 'Empleado AI de Ventas',
      description: 'Calificación automática de leads, seguimiento 24/7 de prospectos, envío de propuestas personalizadas y actualización de CRM en tiempo real.',
      icon: <TrendingUp size={40} />,
    },
    {
      title: 'Empleado AI de Operaciones',
      description: 'Gestión inteligente de inventarios, procesamiento de pedidos automático, coordinación de logística y alertas proactivas de stock.',
      icon: <Zap size={40} />,
    },
    {
      title: 'Empleado AI de Marketing',
      description: 'Publicación automatizada en redes sociales, análisis de métricas en tiempo real, segmentación de audiencias y optimización de campañas.',
      icon: <Users size={40} />,
    },
  ]

  return (
    <section id="empleados-ai" className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          subtitle="La evolución de la automatización"
          title="Conoce a tus Nuevos Empleados AI"
          description="No son simples asistentes. Son empleados digitales completos que ejecutan tareas, toman decisiones y trabajan 24/7 para hacer crecer tu negocio."
        />

        <AnimatedSection className="mb-16">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-heading font-bold mb-4 text-red-600">
                  ❌ Asistentes AI Tradicionales
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Responden preguntas simples</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Requieren supervisión constante</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>Limitados a una sola función</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>No se integran con tus sistemas</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-heading font-bold mb-4 text-secondary">
                  ✓ Empleados AI de Mundológico
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Ejecutan procesos completos end-to-end</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Trabajan de forma autónoma 24/7</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Multifuncionales y adaptables</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>Totalmente integrados con Make y Monday</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {empleados.map((empleado, index) => (
            <AnimatedSection key={empleado.title} delay={index * 0.1}>
              <Card
                title={empleado.title}
                description={empleado.description}
                icon={empleado.icon}
                variant="default"
              />
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center">
          <Button variant="primary" size="lg">
            Descubre cómo implementar Empleados AI
          </Button>
        </div>
      </div>
    </section>
  )
}
