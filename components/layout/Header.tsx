import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Button from '@/components/ui/Button'
import LanguageSelector from '@/components/ui/LanguageSelector'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: t('nav.home'), href: '#inicio' },
    { name: t('nav.aiEmployees'), href: '#empleados-ai' },
    { name: t('nav.successStories'), href: '#casos-exito' },
    { name: t('nav.partners'), href: '#partners' },
    { name: t('nav.contact'), href: '#contacto' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <motion.a
            href="#inicio"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative h-12 w-48"
          >
            <Image
              src="/mundologico-logo.png"
              alt="Mundológico"
              fill
              className="object-contain object-left"
              priority
            />
          </motion.a>

          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-gray-700 hover:text-primary-blue font-medium transition-colors"
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <LanguageSelector />
            <Button variant="primary" size="md" onClick={() => window.location.href = '#contacto'}>
              {t('nav.getStarted')}
            </Button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-primary-blue"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="container-custom py-4 space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-gray-700 hover:text-primary-blue font-medium py-2"
                >
                  {item.name}
                </a>
              ))}
              <div className="flex items-center gap-2 py-2">
                <LanguageSelector />
              </div>
              <Button variant="primary" size="md" className="w-full" onClick={() => { setIsMenuOpen(false); window.location.href = '#contacto' }}>
                {t('nav.getStarted')}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
