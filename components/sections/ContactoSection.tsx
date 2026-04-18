import { useState } from 'react'
import { Mail, Phone, Clock, Send } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function ContactoSection() {
  const { t } = useLanguage()
  
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    email: '',
    codigoPais: '+57',
    telefono: '',
    servicio: '',
    mensaje: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const codigosPais = [
    { codigo: '+57', pais: 'Colombia', bandera: '🇨🇴' },
    { codigo: '+52', pais: 'México', bandera: '🇲🇽' },
    { codigo: '+1', pais: 'Estados Unidos', bandera: '🇺🇸' },
    { codigo: '+34', pais: 'España', bandera: '🇪🇸' },
    { codigo: '+54', pais: 'Argentina', bandera: '🇦🇷' },
    { codigo: '+56', pais: 'Chile', bandera: '🇨🇱' },
    { codigo: '+51', pais: 'Perú', bandera: '🇵🇪' },
    { codigo: '+593', pais: 'Ecuador', bandera: '🇪🇨' },
    { codigo: '+58', pais: 'Venezuela', bandera: '🇻🇪' },
  ]

  const servicios = [
    t('contact.services.make'),
    t('contact.services.monday'),
    t('contact.services.integration'),
    t('contact.services.ai'),
    t('contact.services.employees'),
    t('contact.services.consulting'),
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.nombre.trim()) {
      newErrors.nombre = t('contact.errorName')
    }

    if (!formData.empresa.trim()) {
      newErrors.empresa = t('contact.errorCompany')
    }

    if (!formData.email.trim()) {
      newErrors.email = t('contact.errorEmail')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('contact.errorEmailInvalid')
    }

    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true)
      
      try {
        const webhookUrl = process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL
        
        if (!webhookUrl) {
          throw new Error('Webhook URL no configurada')
        }

        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        })

        if (!response.ok) {
          throw new Error('Error al enviar el formulario')
        }

        setIsSubmitted(true)
        setTimeout(() => {
          setIsSubmitted(false)
          setFormData({
            nombre: '',
            empresa: '',
            email: '',
            codigoPais: '+57',
            telefono: '',
            servicio: '',
            mensaje: '',
          })
        }, 5000)
      } catch (error) {
        console.error('Error:', error)
        alert('Hubo un error al enviar el formulario. Por favor, intenta nuevamente.')
      } finally {
        setIsSubmitting(false)
      }
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <section id="contacto" className="section-padding bg-gradient-to-br from-primary-blue/5 to-white">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('contact.subtitle')}
          title={t('contact.title')}
          description={t('contact.description')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
              <div className="space-y-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.nameLabel')} {t('contact.required')}
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.nombre ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-primary-blue`}
                    placeholder={t('contact.namePlaceholder')}
                  />
                  {errors.nombre && <p className="mt-1 text-sm text-red-500">{errors.nombre}</p>}
                </div>

                <div>
                  <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.companyLabel')} {t('contact.required')}
                  </label>
                  <input
                    type="text"
                    id="empresa"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.empresa ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-primary-blue`}
                    placeholder={t('contact.companyPlaceholder')}
                  />
                  {errors.empresa && <p className="mt-1 text-sm text-red-500">{errors.empresa}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.emailLabel')} {t('contact.required')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-primary-blue`}
                    placeholder={t('contact.emailPlaceholder')}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.phoneLabel')}
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="codigoPais"
                      value={formData.codigoPais}
                      onChange={handleChange}
                      className="px-3 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue bg-white"
                    >
                      {codigosPais.map((pais) => (
                        <option key={pais.codigo} value={pais.codigo}>
                          {pais.bandera} {pais.codigo}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue"
                      placeholder={t('contact.phonePlaceholder')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="servicio" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.serviceLabel')}
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue"
                  >
                    <option value="">{t('contact.servicePlaceholder')}</option>
                    {servicios.map((servicio) => (
                      <option key={servicio} value={servicio}>
                        {servicio}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.messageLabel')}
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue resize-none"
                    placeholder={t('contact.messagePlaceholder')}
                  />
                </div>

                {isSubmitted ? (
                  <div className="bg-secondary/10 border border-secondary text-secondary px-4 py-3 rounded-lg text-center">
                    {t('contact.success')}
                  </div>
                ) : (
                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg" 
                    className="w-full" 
                    icon={<Send size={20} />}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t('contact.sending') : t('contact.send')}
                  </Button>
                )}
              </div>
            </form>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-heading font-bold mb-6">{t('contact.infoTitle')}</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="text-primary-blue" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('contact.emailTitle')}</h4>
                      <a href="mailto:info@mundologico.com" className="text-gray-600 hover:text-primary-blue transition-colors">
                        info@mundologico.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-secondary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('contact.phoneTitle')}</h4>
                      <a href="https://wa.me/573128315581" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary-blue transition-colors">
                        +57 312 831 5581
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="text-accent" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('contact.scheduleTitle')}</h4>
                      <p className="text-gray-600">{t('contact.scheduleDays')}</p>
                      <p className="text-gray-600">{t('contact.scheduleHours')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-brand rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-heading font-bold mb-4">{t('contact.whyTitle')}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t('contact.why1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t('contact.why2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t('contact.why3')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t('contact.why4')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
