import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  title: string
  description: string
  image?: string
  icon?: ReactNode
  features?: string[]
  cta?: {
    text: string
    onClick: () => void
  }
  variant?: 'default' | 'featured'
  className?: string
}

export default function Card({ 
  title, 
  description, 
  image, 
  icon, 
  features,
  cta, 
  variant = 'default',
  className = ''
}: CardProps) {
  const isFeatured = variant === 'featured'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-lg p-6 h-full flex flex-col ${
        isFeatured ? 'border-2 border-primary-blue' : ''
      } ${className}`}
    >
      {image && (
        <div className="mb-4 overflow-hidden rounded-lg">
          <img src={image} alt={title} className="w-full h-48 object-cover" />
        </div>
      )}
      
      {icon && (
        <div className="mb-4 text-primary-blue">
          {icon}
        </div>
      )}
      
      <h3 className="text-xl font-heading font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      
      {features && features.length > 0 && (
        <ul className="space-y-2 mb-4 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="w-4 h-4 text-secondary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}
      
      {cta && (
        <button
          onClick={cta.onClick}
          className="text-primary-blue font-medium hover:text-primary-purple transition-colors inline-flex items-center gap-2"
        >
          {cta.text}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </motion.div>
  )
}
