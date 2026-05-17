import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: "Perfecto's AutoSales — Más que una venta, servicio.",
      },
      {
        name: 'description',
        content:
          'Autos nuevos y usados en Puerto Rico. Hyundai, Mitsubishi, RAM y más. Aprobaciones rápidas, orientación personalizada y financiamiento. Fajardo, PR.',
      },
      {
        name: 'keywords',
        content:
          'Autos en Puerto Rico, Hyundai PR, Mitsubishi Puerto Rico, RAM Puerto Rico, SUV Puerto Rico, financiamiento de autos PR, autos usados Puerto Rico, autos nuevos PR, dealer Fajardo',
      },
      {
        property: 'og:title',
        content: "Perfecto's AutoSales — Tu Próximo Auto Comienza Aquí",
      },
      {
        property: 'og:description',
        content:
          'Aprobaciones rápidas, orientación personalizada y las mejores opciones en Puerto Rico.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
    ],
    links: [
      {
        rel: 'icon',
        href: '/favicon.ico',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Oswald:wght@400;500;600;700&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
