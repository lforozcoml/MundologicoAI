import { TrendingUp } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/lib/i18n/LanguageContext'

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
  const { t } = useLanguage()
  
  const casos = [
    {
      empresa: t('success.case1.company'),
      industria: t('success.case1.industry'),
      metrica: 35,
      unidad: t('success.case1.unit'),
      descripcion: t('success.case1.description'),
      testimonio: t('success.case1.testimonial'),
    },
    {
      empresa: t('success.case2.company'),
      industria: t('success.case2.industry'),
      metrica: 90,
      unidad: t('success.case2.unit'),
      descripcion: t('success.case2.description'),
      testimonio: t('success.case2.testimonial'),
    },
    {
      empresa: t('success.case3.company'),
      industria: t('success.case3.industry'),
      metrica: 3,
      unidad: t('success.case3.unit'),
      descripcion: t('success.case3.description'),
      testimonio: t('success.case3.testimonial'),
    },
  ]

  return (
    <section id="casos-exito" className="section-padding bg-gradient-to-br from-neutral-light to-white">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('success.subtitle')}
          title={t('success.title')}
          description={t('success.description')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {casos.map((caso, index) => (
            <AnimatedSection key={caso.empresa} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden h-full"
              >
                <div className="bg-gradient-brand p-6 text-white">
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
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-blue/20 to-secondary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary-blue font-bold">{caso.empresa.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t('success.ceo')}</div>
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
            className="inline-flex items-center gap-2 text-primary-blue font-semibold text-lg hover:text-primary-purple transition-colors"
          >
            {t('success.viewMore')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
