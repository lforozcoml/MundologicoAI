import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface IconBlockProps {
  icon: ReactNode
  title: string
  description: string
  layout?: 'vertical' | 'horizontal'
  className?: string
}

export default function IconBlock({ 
  icon, 
  title, 
  description, 
  layout = 'vertical',
  className = ''
}: IconBlockProps) {
  const isVertical = layout === 'vertical'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isVertical ? 'flex-col items-center text-center' : 'flex-row items-start gap-4'} ${className}`}
    >
      <div className={`${isVertical ? 'mb-4' : ''} text-primary-blue`}>
        {icon}
      </div>
      
      <div className={isVertical ? 'w-full' : 'flex-1'}>
        <h3 className="text-xl font-heading font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  )
}
