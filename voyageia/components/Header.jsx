// Header.jsx — Barre de navigation fixe, style Opodo
// Reste visible en haut de l'écran même quand on fait défiler la page

'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Header({ activeTab = 'voyage-ia' }) {
  // État pour le menu mobile (ouvert/fermé)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Onglets de navigation principaux
  const navTabs = [
    { id: 'vols', label: '✈️ Vols', href: '#' },
    { id: 'hotels', label: '🏨 Hôtels', href: '#' },
    { id: 'vol-hotel', label: '📦 Vol+Hôtel', href: '#' },
    { id: 'voyage-ia', label: '🤖 Voyage IA', href: '/' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#002244] shadow-lg">
      {/* Barre principale */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo à gauche */}
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl">
            <span className="text-2xl">🌍</span>
            <span className="font-display text-2xl tracking-wide">VoyageIA</span>
          </Link>

          {/* Navigation centrale — cachée sur mobile */}
          <nav className="hidden md:flex items-center gap-1">
            {navTabs.map((tab) => (
              <Link
                key={tab.id}
                href={tab.href}
                className={`
                  px-4 py-5 text-sm font-medium transition-all duration-200
                  ${activeTab === tab.id
                    ? 'text-white border-b-2 border-white'
                    : 'text-blue-200 hover:text-white hover:border-b-2 hover:border-blue-300'
                  }
                `}
              >
                {tab.label}
              </Link>
            ))}
          </nav>

          {/* Actions à droite */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block text-blue-200 hover:text-white text-sm transition-colors">
              📋 Gérer ma réservation
            </button>
            <button className="text-white bg-blue-700 hover:bg-blue-600 rounded-full w-9 h-9 flex items-center justify-center transition-colors">
              👤
            </button>

            {/* Bouton hamburger mobile */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Menu mobile déroulant */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-blue-700">
            {navTabs.map((tab) => (
              <Link
                key={tab.id}
                href={tab.href}
                className="block py-3 px-4 text-blue-200 hover:text-white hover:bg-blue-800 rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {tab.label}
              </Link>
            ))}
            <button className="block w-full text-left py-3 px-4 text-blue-200 hover:text-white">
              📋 Gérer ma réservation
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
