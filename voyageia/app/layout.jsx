// app/layout.jsx
// Le "cadre" de toute l'application — enveloppe TOUTES les pages.
// On charge la police Sora via un simple @import CSS (pas via next/font/google)
// pour éviter les erreurs réseau au build.

import './globals.css'

export const metadata = {
  title: 'VoyageIA — Votre voyage idéal, créé par l\'IA',
  description: 'Décrivez vos envies de voyage, notre intelligence artificielle planifie tout pour vous.',
  keywords: 'voyage, IA, itinéraire, planification, intelligence artificielle',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        {/* Chargement de la police Sora directement via une balise link */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
