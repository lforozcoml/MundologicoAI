import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="es">
      <Head>
        <meta charSet="utf-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
        <meta name="theme-color" content="#1E88E5" />
        <meta name="description" content="Mundológico - Agencia especializada en automatización inteligente con Make.com, Monday.com e Inteligencia Artificial. Descubre el poder de los Empleados AI." />
        <meta name="keywords" content="automatización, IA, Make.com, Monday.com, Empleados AI, inteligencia artificial, automatización empresarial" />
        
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Mundológico - Automatización Inteligente y Empleados AI" />
        <meta property="og:description" content="Transforma tus procesos con Make.com, Monday.com y tu equipo de Empleados AI que trabajan 24/7." />
        <meta property="og:image" content="/og-image.jpg" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mundológico - Automatización Inteligente" />
        <meta name="twitter:description" content="Automatización empresarial con IA y Empleados AI" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
