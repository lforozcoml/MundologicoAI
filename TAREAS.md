# TAREAS - Sitio Web Mundológico

## 📋 Desglose Detallado de Implementación

### FASE 1: Configuración Base del Proyecto ✅

#### 1.1 Setup Inicial
- [x] Crear proyecto Next.js 14 con TypeScript
- [x] Instalar dependencias principales
  - Next.js 14
  - React 18
  - TypeScript
  - Tailwind CSS
  - Framer Motion
  - Lucide-react
- [x] Configurar Tailwind CSS con paleta de colores personalizada
- [x] Configurar tipografías (Poppins para títulos, Inter para cuerpo)
- [x] Configurar PostCSS y Autoprefixer
- [x] Configurar ESLint

#### 1.2 Estructura de Directorios
```
/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── EmpleadosAISection.tsx
│   │   ├── PartnersSection.tsx
│   │   ├── PropuestaValorSection.tsx
│   │   ├── ProcesoSection.tsx
│   │   ├── ServiciosSection.tsx
│   │   ├── CasosExitoSection.tsx
│   │   └── ContactoSection.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── SectionTitle.tsx
│       ├── IconBlock.tsx
│       └── AnimatedSection.tsx
├── pages/
│   ├── _app.tsx
│   ├── _document.tsx
│   └── index.tsx
├── styles/
│   └── globals.css
└── public/
    ├── images/
    └── favicon.ico
```

---

### FASE 2: Componentes Base Reutilizables

#### 2.1 Componente Button
- [ ] Crear componente Button con variantes (primary, secondary, outline)
- [ ] Agregar estados hover y active
- [ ] Implementar sizes (sm, md, lg)
- [ ] Agregar soporte para iconos (lucide-react)
- [ ] Tipado con TypeScript

**Props esperados:**
- variant: 'primary' | 'secondary' | 'outline'
- size: 'sm' | 'md' | 'lg'
- icon?: ReactNode
- onClick?: () => void
- children: ReactNode

#### 2.2 Componente Card
- [ ] Crear componente Card base
- [ ] Agregar variantes (default, hover, featured)
- [ ] Implementar efecto hover con Framer Motion
- [ ] Soporte para imagen, título, descripción y CTA
- [ ] Tipado con TypeScript

**Props esperados:**
- title: string
- description: string
- image?: string
- icon?: ReactNode
- cta?: { text: string, onClick: () => void }
- variant?: 'default' | 'featured'

#### 2.3 Componente SectionTitle
- [ ] Crear componente para títulos de sección
- [ ] Soporte para título, subtítulo y descripción
- [ ] Centrado y alineación configurable
- [ ] Animación de entrada con Framer Motion

**Props esperados:**
- title: string
- subtitle?: string
- description?: string
- align?: 'left' | 'center'

#### 2.4 Componente IconBlock
- [ ] Crear componente para bloques con icono + texto
- [ ] Soporte para iconos de lucide-react
- [ ] Variantes de layout (vertical, horizontal)
- [ ] Animación hover

**Props esperados:**
- icon: ReactNode
- title: string
- description: string
- layout?: 'vertical' | 'horizontal'

#### 2.5 Componente AnimatedSection
- [ ] Wrapper para animaciones de scroll
- [ ] Fade-in y slide-up effects
- [ ] Configuración de delays y duración
- [ ] Integración con Framer Motion

---

### FASE 3: Layout Principal

#### 3.1 Header
- [ ] Logo de Mundológico (placeholder SVG o imagen)
- [ ] Menú de navegación responsive
  - Inicio
  - Servicios
  - Empleados AI
  - Casos de Éxito
  - Contacto
- [ ] Botón CTA: "Agenda una consulta"
- [ ] Menú hamburguesa para móvil
- [ ] Efecto scroll (cambio de fondo al hacer scroll)
- [ ] Animación de entrada con Framer Motion

#### 3.2 Footer
- [ ] Columnas de enlaces:
  - Enlaces rápidos
  - Servicios
  - Recursos
  - Legal
- [ ] Información de contacto
- [ ] Iconos de redes sociales (lucide-react)
- [ ] Mini formulario de newsletter
- [ ] Copyright y links legales
- [ ] Diseño responsive (columnas en desktop, stack en móvil)

---

### FASE 4: Secciones de la Landing Page

#### 4.1 Hero Section
- [ ] Título principal: "Automatización Inteligente y Empleados AI para tu Negocio"
- [ ] Subtítulo: "Transforma tus procesos con Make.com, Monday.com y tu equipo de Empleados AI"
- [ ] Descripción breve del servicio
- [ ] Botón CTA destacado: "Descubre cómo funciona"
- [ ] Botón secundario: "Agenda una consulta"
- [ ] Imagen/animación de flujo automatizado (placeholder)
- [ ] Fondo con gradiente sutil
- [ ] Animación de entrada espectacular con Framer Motion
- [ ] Diseño responsive (imagen a la derecha en desktop, arriba en móvil)

#### 4.2 Sección Empleados AI
- [ ] Título: "Conoce a tus Nuevos Empleados AI"
- [ ] Subtítulo: "La evolución natural de la automatización inteligente"
- [ ] Comparativa visual: "Asistentes AI vs Empleados AI" (tabla o grid)
- [ ] 3 tarjetas de casos de uso:
  - **Empleado AI de Ventas**: Calificación automática de leads, seguimiento 24/7
  - **Empleado AI de Operaciones**: Gestión de inventarios, pedidos automáticos
  - **Empleado AI de Marketing**: Publicación automatizada, análisis de métricas
- [ ] Cada tarjeta con icono, título, descripción y beneficio clave
- [ ] CTA: "Descubre cómo implementarlos"
- [ ] Animación staggered de tarjetas con Framer Motion

#### 4.3 Sección Partners
- [ ] Título: "Partners Tecnológicos"
- [ ] Logos de:
  - Make.com
  - Monday.com
  - Google Cloud
- [ ] Badges de "Partner Certificado"
- [ ] Diseño en grid responsive
- [ ] Efecto hover en logos
- [ ] Fondo contrastante (neutral-light)

#### 4.4 Propuesta de Valor
- [ ] Título: "¿Por qué elegir Mundológico?"
- [ ] 4 tarjetas con beneficios:
  1. **Ahorra tiempo**: "Hasta 40 horas semanales con Empleados AI"
  2. **Integración total**: "Todas tus herramientas en un solo flujo"
  3. **Decisiones inteligentes**: "Datos en tiempo real para tu negocio"
  4. **Escalabilidad**: "Crece sin fricciones operativas"
- [ ] Cada tarjeta con:
  - Icono destacado (lucide-react)
  - Título
  - Descripción breve
  - Métrica o dato relevante
- [ ] Grid responsive (2x2 en desktop, stack en móvil)
- [ ] Animación de entrada por tarjeta

#### 4.5 Nuestro Proceso
- [ ] Título: "Cómo trabajamos contigo"
- [ ] Video embed placeholder (YouTube/Vimeo)
- [ ] 5 pasos del proceso:
  1. **Diagnóstico**: Análisis de necesidades
  2. **Diseño**: Creación de flujos personalizados
  3. **Implementación**: Configuración de Make + Monday + AI
  4. **Capacitación**: Entrenamiento de tu equipo
  5. **Soporte**: Acompañamiento continuo
- [ ] Timeline visual o cards horizontales
- [ ] Iconos para cada paso
- [ ] Animación progresiva con scroll
- [ ] Diseño responsive

#### 4.6 Servicios
- [ ] Título: "Nuestros Servicios"
- [ ] 5 tarjetas de servicio:
  1. **Automatización con Make.com**: Integra apps sin código
  2. **Implementación Monday.com**: Gestiona proyectos eficientemente
  3. **Integración Make + Monday**: El poder de ambas plataformas
  4. **Potenciación con IA**: Agrega inteligencia a tus procesos
  5. **Empleados AI**: Tu nueva fuerza laboral digital ⭐ (destacado)
- [ ] Cada tarjeta con:
  - Icono
  - Título
  - Descripción
  - Características clave (lista)
  - CTA "Más información"
- [ ] Grid responsive (3 columnas en desktop, 1 en móvil)
- [ ] Tarjeta de "Empleados AI" con badge "Nuevo"
- [ ] CTA global: "Explora todos nuestros servicios"

#### 4.7 Casos de Éxito
- [ ] Título: "Resultados que Inspiran"
- [ ] 3 casos de éxito (testimonios/métricas):
  - Empresa retail: 35 horas ahorradas/semana
  - Agencia digital: 90% reducción de errores manuales
  - Startup tech: 3x crecimiento sin aumentar personal
- [ ] Cada caso con:
  - Logo/nombre empresa
  - Industria
  - Métricas destacadas (números grandes)
  - Testimonio breve (opcional)
- [ ] Diseño en cards con fondo blanco
- [ ] CTA: "Ver más casos de éxito"
- [ ] Animación de contadores numéricos

#### 4.8 Formulario de Contacto
- [ ] Título: "¿Listo para transformar tu negocio?"
- [ ] Campos del formulario:
  - Nombre completo (required)
  - Empresa (required)
  - Email (required, validación)
  - Teléfono (optional)
  - Servicio de interés (select dropdown)
  - Mensaje (textarea, optional)
- [ ] Validación frontend (sin backend)
- [ ] Estados de error y éxito
- [ ] Botón CTA: "Enviar mensaje"
- [ ] Diseño en 2 columnas (formulario + info contacto)
- [ ] Info de contacto:
  - Email: contacto@mundologico.com
  - Teléfono: +52 XXX XXX XXXX
  - Horario: Lun-Vie 9am-6pm
- [ ] Animación de envío (simulada)

---

### FASE 5: Estilos y Animaciones

#### 5.1 Archivo globals.css
- [ ] Importar fuentes de Google Fonts (Poppins, Inter)
- [ ] Reset CSS y base styles
- [ ] Clases utility personalizadas
- [ ] Smooth scroll behavior
- [ ] Estilos para focus states (accesibilidad)

#### 5.2 Animaciones con Framer Motion
- [ ] Fade-in al cargar página (Hero)
- [ ] Slide-up para secciones al hacer scroll
- [ ] Stagger animations para listas y grids
- [ ] Hover effects en cards y botones
- [ ] Page transitions (opcional)
- [ ] Animación de contadores numéricos (Casos de Éxito)
- [ ] Animación de formulario al enviar

#### 5.3 Efectos Hover
- [ ] Botones: cambio de color + scale
- [ ] Cards: elevación (shadow) + scale sutil
- [ ] Logos: opacity change
- [ ] Links: underline animation

---

### FASE 6: Optimización y SEO

#### 6.1 SEO On-Page
- [ ] Meta tags en _document.tsx:
  - title
  - description
  - keywords
  - og:tags (Open Graph para redes sociales)
  - twitter:card
- [ ] Estructura semántica HTML5:
  - header, main, section, footer
  - h1, h2, h3 jerárquicos
- [ ] Alt text en todas las imágenes
- [ ] favicon.ico en /public

#### 6.2 Optimización de Rendimiento
- [ ] Lazy loading de imágenes (Next.js Image component)
- [ ] Code splitting automático (Next.js)
- [ ] Optimizar fuentes con next/font
- [ ] Minificación CSS/JS (Next.js build)
- [ ] Comprimir imágenes (WebP cuando sea posible)

#### 6.3 Accesibilidad
- [ ] ARIA labels donde sea necesario
- [ ] Focus states visibles
- [ ] Contraste de colores WCAG AA
- [ ] Navegación por teclado
- [ ] Skip to main content link

---

### FASE 7: Responsive Design

#### 7.1 Breakpoints Tailwind
- [ ] Mobile: < 640px
- [ ] Tablet: 640px - 1024px
- [ ] Desktop: > 1024px

#### 7.2 Testing Responsive
- [ ] Verificar Hero en móvil (stack vertical)
- [ ] Verificar grids (servicios, propuesta valor) en tablet y móvil
- [ ] Menu hamburguesa funcional en móvil
- [ ] Footer stacked en móvil
- [ ] Formulario responsive (1 columna en móvil)

---

### FASE 8: Testing y QA

#### 8.1 Funcionalidad
- [ ] Navegación funciona correctamente
- [ ] CTAs ejecutan acciones correctas (scroll, abrir modal)
- [ ] Formulario valida campos
- [ ] Links externos abren en nueva pestaña

#### 8.2 Cross-browser
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

#### 8.3 Performance
- [ ] Lighthouse score > 90
- [ ] Tiempo de carga < 3 segundos
- [ ] No errores en consola

---

### FASE 9: Deployment

#### 9.1 Pre-deployment
- [ ] Verificar variables de entorno (si las hay)
- [ ] Build exitoso (`npm run build`)
- [ ] Test en modo producción (`npm run start`)

#### 9.2 Deploy
- [ ] Configurar Replit para deployment
- [ ] Verificar URL de producción funcional
- [ ] Verificar meta tags en producción

---

## 📊 Resumen de Entregables

✅ **Proyecto configurado**
- Next.js 14 con TypeScript
- Tailwind CSS + Framer Motion + Lucide-react
- Paleta de colores y tipografías configuradas

⏳ **En desarrollo**
- Componentes base reutilizables
- 8 secciones de landing page
- Header y Footer
- Animaciones y efectos
- SEO y optimización

🎯 **Objetivo final**
Landing page profesional, moderna y completamente funcional para Mundológico, optimizada para conversión y rendimiento.

---

## 🚀 Próximos Pasos Inmediatos

1. Crear archivo `styles/globals.css` con fuentes y estilos base
2. Crear `pages/_app.tsx` y `pages/_document.tsx`
3. Crear página principal `pages/index.tsx`
4. Desarrollar componentes UI base (Button, Card, etc.)
5. Implementar Header y Footer
6. Desarrollar cada sección de la landing page
7. Agregar animaciones con Framer Motion
8. Optimizar SEO y rendimiento
9. Testing responsive
10. Deploy final
