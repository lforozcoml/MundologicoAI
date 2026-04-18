import { Users, TrendingUp, Zap } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function EmpleadosAISection() {
  const { t } = useLanguage()
  
  const empleados = [
    {
      title: t('aiEmployees.sales.title'),
      description: t('aiEmployees.sales.desc'),
      icon: <TrendingUp size={40} />,
    },
    {
      title: t('aiEmployees.operations.title'),
      description: t('aiEmployees.operations.desc'),
      icon: <Zap size={40} />,
    },
    {
      title: t('aiEmployees.marketing.title'),
      description: t('aiEmployees.marketing.desc'),
      icon: <Users size={40} />,
    },
  ]

  return (
    <section id="empleados-ai" className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('aiEmployees.subtitle')}
          title={t('aiEmployees.title')}
          description={t('aiEmployees.description')}
        />

        <AnimatedSection className="mb-16">
          <div className="bg-gradient-to-r from-primary-blue/10 to-secondary/10 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-heading font-bold mb-4 text-red-600">
                  ❌ {t('aiEmployees.traditionalTitle')}
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{t('aiEmployees.traditional1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{t('aiEmployees.traditional2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{t('aiEmployees.traditional3')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{t('aiEmployees.traditional4')}</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-heading font-bold mb-4 text-secondary">
                  ✓ {t('aiEmployees.mundologicoTitle')}
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t('aiEmployees.mundologico1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t('aiEmployees.mundologico2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t('aiEmployees.mundologico3')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t('aiEmployees.mundologico4')}</span>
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
            {t('aiEmployees.cta')}
          </Button>
        </div>
      </div>
    </section>
  )
}
