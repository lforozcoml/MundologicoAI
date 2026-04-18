import { useLanguage } from '@/lib/i18n/LanguageContext'
import Image from 'next/image'

export default function BannerSection() {
  const { t } = useLanguage()

  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/banner-bg.jpg"
          alt="Banner background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-primary-blue/85 to-accent/75"></div>

      <div className="relative z-10 container-custom h-full flex items-center justify-between">
        <div className="max-w-xl text-white">
          <p className="text-base md:text-lg mb-3 font-light tracking-wide">
            {t('banner.subtitle')}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {t('banner.title')}
          </h2>
        </div>

        <div className="hidden lg:block absolute right-0 top-0 bottom-0 pointer-events-none overflow-visible" style={{width: '55%'}}>
          <svg width="100%" height="100%" viewBox="0 0 600 500" preserveAspectRatio="xMaxYMid meet" className="absolute right-0">
            <defs>
              <linearGradient id="gradTurquoise" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#04BCA6" />
                <stop offset="100%" stopColor="#04BCA6" stopOpacity="0.75" />
              </linearGradient>
              <linearGradient id="gradPurple" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#513EF5" />
                <stop offset="100%" stopColor="#6F6DFB" stopOpacity="0.75" />
              </linearGradient>
            </defs>
            
            <path
              d="M 580 40 C 340 40, 270 120, 270 250 C 270 380, 340 460, 580 460"
              fill="none"
              stroke="url(#gradTurquoise)"
              strokeWidth="115"
              strokeLinecap="round"
              opacity="0.9"
            />
            
            <path
              d="M 50 140 C 260 140, 300 180, 300 250 C 300 320, 260 360, 50 360"
              fill="none"
              stroke="url(#gradPurple)"
              strokeWidth="95"
              strokeLinecap="round"
              opacity="0.9"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
