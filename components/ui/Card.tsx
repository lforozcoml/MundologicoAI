import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  title: string
  description: string
  image?: string
  icon?: ReactNode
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
        isFeatured ? 'border-2 border-primary' : ''
      } ${className}`}
    >
      {image && (
        <div className="mb-4 overflow-hidden rounded-lg">
          <img src={image} alt={title} className="w-full h-48 object-cover" />
        </div>
      )}
      
      {icon && (
        <div className="mb-4 text-primary">
          {icon}
        </div>
      )}
      
      <h3 className="text-xl font-heading font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>
      
      {cta && (
        <button
          onClick={cta.onClick}
          className="text-primary font-medium hover:text-blue-600 transition-colors inline-flex items-center gap-2"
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
