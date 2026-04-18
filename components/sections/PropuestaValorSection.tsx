import { Clock, Workflow, BarChart3, TrendingUp } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import IconBlock from '@/components/ui/IconBlock'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function PropuestaValorSection() {
  const { t } = useLanguage()
  
  const beneficios = [
    {
      icon: <Clock size={48} />,
      title: t('value.benefit1Title'),
      description: t('value.benefit1Desc'),
    },
    {
      icon: <Workflow size={48} />,
      title: t('value.benefit2Title'),
      description: t('value.benefit2Desc'),
    },
    {
      icon: <BarChart3 size={48} />,
      title: t('value.benefit3Title'),
      description: t('value.benefit3Desc'),
    },
    {
      icon: <TrendingUp size={48} />,
      title: t('value.benefit4Title'),
      description: t('value.benefit4Desc'),
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('value.subtitle')}
          title={t('value.title')}
          description={t('value.description')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {beneficios.map((beneficio, index) => (
            <AnimatedSection key={beneficio.title} delay={index * 0.1}>
              <div className="bg-gradient-to-br from-neutral-light to-white rounded-xl p-8 h-full border border-gray-100 hover:border-primary-blue transition-colors">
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
