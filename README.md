# 🚀 Mundológico - Sitio Web Oficial

Sitio web profesional para **Mundológico**, agencia especializada en automatización inteligente mediante Make.com, Monday.com e Inteligencia Artificial.

## 📋 Descripción

Landing page moderna y completamente funcional que comunica el concepto diferencial de **"Empleados AI"** - una fuerza laboral digital que trabaja 24/7 para optimizar procesos empresariales.

## ✨ Características Principales

### 🎨 Diseño y UX
- **Diseño responsive** optimizado para móvil, tablet y desktop
- **Animaciones suaves** con Framer Motion
- **Tipografía profesional** (Poppins para títulos, Inter para cuerpo)
- **Paleta de colores personalizada**:
  - Azul `#1E88E5` (primario)
  - Verde `#4CAF50` (secundario)
  - Naranja `#FF9800` (acento)
  - Grises neutros

### 📄 Secciones Implementadas

1. **Header** - Navegación responsive con menú hamburguesa
2. **Hero Section** - Presentación principal con métricas destacadas
3. **Empleados AI** - Comparativa y casos de uso (Ventas, Operaciones, Marketing)
4. **Partners** - Make.com, Monday.com, Google Cloud
5. **Propuesta de Valor** - 4 beneficios clave
6. **Nuestro Proceso** - 5 pasos del servicio
7. **Servicios** - 5 servicios con tarjetas interactivas
8. **Casos de Éxito** - 3 testimonios con métricas animadas
9. **Formulario de Contacto** - Con validación frontend
10. **Footer** - Enlaces, newsletter y redes sociales

## 🛠️ Tecnologías

- **Framework**: Next.js 14 (Pages Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS v4
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **SEO**: Meta tags, Open Graph, estructura semántica

## 🚀 Inicio Rápido

### Prerequisitos
- Node.js 20+
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start
```

El sitio estará disponible en `http://localhost:5000`

## 📁 Estructura del Proyecto

```
/
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Navegación principal
│   │   └── Footer.tsx          # Pie de página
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
│       ├── Button.tsx          # Botón reutilizable
│       ├── Card.tsx            # Tarjeta con animaciones
│       ├── SectionTitle.tsx    # Título de sección
│       ├── IconBlock.tsx       # Bloque con icono
│       └── AnimatedSection.tsx # Wrapper de animaciones
├── pages/
│   ├── _app.tsx               # Configuración de la app
│   ├── _document.tsx          # HTML base y SEO
│   └── index.tsx              # Página principal
├── styles/
│   └── globals.css            # Estilos globales y tema
├── public/                    # Archivos estáticos
├── TAREAS.md                  # Desglose de implementación
├── next.config.js             # Configuración Next.js
├── tailwind.config.js         # Configuración Tailwind
├── tsconfig.json              # Configuración TypeScript
└── package.json               # Dependencias
```

## 🎯 Componentes Reutilizables

### Button
```tsx
<Button variant="primary" size="lg" icon={<ArrowRight />}>
  Descubre más
</Button>
```

### Card
```tsx
<Card
  title="Título"
  description="Descripción"
  icon={<Icon />}
  variant="featured"
/>
```

### SectionTitle
```tsx
<SectionTitle
  subtitle="Subtítulo"
  title="Título Principal"
  description="Descripción de la sección"
  align="center"
/>
```

## 🔧 Configuración

### Tailwind CSS v4
El proyecto utiliza Tailwind CSS v4 con configuración mediante `@theme` en `globals.css`:

```css
@theme {
  --color-primary: #1E88E5;
  --color-secondary: #4CAF50;
  --color-accent: #FF9800;
}
```

### Animaciones
Todas las secciones incluyen animaciones de entrada con Framer Motion:
- Fade-in al scroll
- Stagger animations para listas
- Hover effects interactivos
- Contadores animados

## 📱 Responsive Design

El sitio se adapta perfectamente a:
- **Móvil**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ⚡ Optimización

- ✅ SEO optimizado con meta tags
- ✅ Estructura semántica HTML5
- ✅ Lazy loading de componentes
- ✅ Code splitting automático
- ✅ Fuentes optimizadas con Google Fonts
- ✅ Animaciones con rendimiento GPU

## 📝 Licencia

Copyright © 2025 Mundológico. Todos los derechos reservados.

## 👨‍💻 Desarrollo

Desarrollado con ❤️ usando Next.js 14 y Tailwind CSS v4

---

**Mundológico** - Automatización Inteligente y Empleados AI para tu Negocio
