'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Image from 'next/image'

export default function TestimonialsSection() {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const testimonials = [
    {
      id: 1,
      name: t('testimonials.testimonial1.name'),
      position: t('testimonials.testimonial1.position'),
      company: t('testimonials.testimonial1.company'),
      content: t('testimonials.testimonial1.content'),
      image: '/images/testimonial-1.jpg',
      rating: 5,
    },
    {
      id: 2,
      name: t('testimonials.testimonial2.name'),
      position: t('testimonials.testimonial2.position'),
      company: t('testimonials.testimonial2.company'),
      content: t('testimonials.testimonial2.content'),
      image: '/images/testimonial-2.jpg',
      rating: 5,
    },
    {
      id: 3,
      name: t('testimonials.testimonial3.name'),
      position: t('testimonials.testimonial3.position'),
      company: t('testimonials.testimonial3.company'),
      content: t('testimonials.testimonial3.content'),
      image: '/images/testimonial-3.jpg',
      rating: 5,
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextTestimonial()
    }, 5000)

    return () => clearInterval(interval)
  }, [currentIndex, isAutoPlaying])

  const handleInteraction = () => {
    setIsAutoPlaying(false)
  }

  return (
    <section className="section-padding bg-gradient-to-br from-neutral-light to-white">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('testimonials.subtitle')}
          title={t('testimonials.title')}
          description={t('testimonials.description')}
        />

        <AnimatedSection className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-8 left-8 opacity-10">
              <Quote size={80} className="text-primary" />
            </div>

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 flex-shrink-0">
                  <Image
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="text-center md:text-left">
                  <h4 className="font-heading text-2xl font-bold text-primary mb-1">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-gray-600 font-medium">
                    {testimonials[currentIndex].position}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonials[currentIndex].company}
                  </p>
                  <div className="flex gap-1 mt-2 justify-center md:justify-start">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed italic">
                "{testimonials[currentIndex].content}"
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => {
                handleInteraction()
                prevTestimonial()
              }}
              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-blue transition-colors shadow-lg"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    handleInteraction()
                    setCurrentIndex(index)
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-primary w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => {
                handleInteraction()
                nextTestimonial()
              }}
              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-blue transition-colors shadow-lg"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
