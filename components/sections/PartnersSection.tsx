import { motion } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function PartnersSection() {
  const { t } = useLanguage()
  
  const partners = [
    { 
      name: 'Make.com', 
      badge: t('partners.silverPartner'),
      logo: '/make-logo.png',
      url: 'https://www.make.com/en/partners-directory/mundologico'
    },
    { 
      name: 'Monday.com', 
      badge: t('partners.certifiedPartner'),
      logo: '/monday-logo.png',
      url: '#'
    },
    { 
      name: 'Google Partner', 
      badge: t('partners.technologyPartner'),
      logo: '/google-partner-logo.png',
      url: 'https://cloud.google.com/find-a-partner/partner/mundo-l%C3%B3gico'
    },
  ]

  return (
    <section className="section-padding bg-neutral-light">
      <div className="container-custom">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              {t('partners.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('partners.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <motion.a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: '0 20px 40px rgba(23, 107, 236, 0.15)'
                }}
                className="bg-white rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              >
                <motion.div 
                  className="relative w-full h-40 mb-6 flex items-center justify-center p-6"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="relative w-full h-full filter grayscale group-hover:grayscale-0 transition-all duration-300">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </motion.div>
                <span className="inline-block px-5 py-2 bg-gradient-to-r from-primary-blue/10 to-primary-purple/10 text-primary-blue text-sm font-semibold rounded-full border border-primary-blue/20">
                  {partner.badge}
                </span>
              </motion.a>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
