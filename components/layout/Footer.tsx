import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'
import Image from 'next/image'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: t('footer.home'), href: '#inicio' },
    { name: t('nav.services'), href: '#servicios' },
    { name: t('footer.successStories'), href: '#casos-exito' },
    { name: t('footer.blog'), href: '#blog' },
  ]

  const services = [
    { name: t('footer.makeAutomation'), href: '#servicios' },
    { name: t('footer.mondayImplementation'), href: '#servicios' },
    { name: t('footer.aiEmployees'), href: '#empleados-ai' },
    { name: t('footer.aiIntegration'), href: '#servicios' },
  ]

  const legal = [
    { name: t('footer.privacy'), href: '#' },
    { name: t('footer.terms'), href: '#' },
    { name: t('footer.legal'), href: '#' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="relative h-12 w-48 mb-4">
              <Image
                src="/mundologico-logo-blanco.png"
                alt="Mundológico"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-gray-400 mb-6">
              {t('footer.description')}
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail size={18} />
                <a href="mailto:info@mundologico.com" className="text-sm hover:text-secondary transition-colors">
                  info@mundologico.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone size={18} />
                <a href="https://wa.me/573128315581" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-secondary transition-colors">
                  +57 312 831 5581
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin size={18} />
                <span className="text-sm">Colombia</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-secondary transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">{t('footer.newsletter')}</h4>
            <p className="text-gray-400 text-sm mb-4">
              {t('footer.newsletterDesc')}
            </p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-secondary"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-brand hover:opacity-90 rounded-lg font-medium transition-all shadow-lg shadow-primary-blue/30"
              >
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center gap-6 mb-8">
            <h4 className="font-heading font-semibold text-lg text-gray-300">
              {t('footer.certifications')}
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="relative h-24 w-56">
                <Image
                  src="/make-silver-logo.avif"
                  alt="Make Silver Partner"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="relative h-24 w-56">
                <Image
                  src="/make-certified-logo.avif"
                  alt="Make Certified Partner"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              © {currentYear} Mundológico. {t('footer.rights')}.
            </p>

            <div className="flex items-center gap-6">
              {legal.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-secondary text-sm transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="http://linkedin.com/company/mundologico" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-secondary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-secondary transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
