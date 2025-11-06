import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function PartnersSection() {
  const partners = [
    { name: 'Make.com', badge: 'Partner Certificado' },
    { name: 'Monday.com', badge: 'Partner Certificado' },
    { name: 'Google Cloud', badge: 'Technology Partner' },
  ]

  return (
    <section className="section-padding bg-neutral-light">
      <div className="container-custom">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Partners Tecnológicos
            </h2>
            <p className="text-lg text-gray-600">
              Trabajamos con las mejores plataformas del mercado
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                className="bg-white rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-md"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mb-4">
                  <div className="text-3xl font-bold text-primary">
                    {partner.name.charAt(0)}
                  </div>
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">{partner.name}</h3>
                <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  {partner.badge}
                </span>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
