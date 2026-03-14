// Footer.jsx — Pied de page avec liens utiles
// Même couleur que le header pour une cohérence visuelle

export default function Footer() {
  const columns = [
    {
      title: 'À propos',
      links: ['Qui sommes-nous', 'Presse', 'Carrières', 'Développeurs API'],
    },
    {
      title: 'Destinations',
      links: ['Europe', 'Asie', 'Amériques', 'Afrique', 'Océanie'],
    },
    {
      title: 'Partenaires',
      links: ['Booking.com', 'Skyscanner', 'GetYourGuide', 'Devenez partenaire'],
    },
    {
      title: 'Aide',
      links: ['FAQ', 'Contact', 'Remboursements', 'Conditions générales'],
    },
  ]

  return (
    <footer className="bg-[#002244] text-blue-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Grille de 4 colonnes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Séparateur */}
        <div className="border-t border-blue-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌍</span>
            <span className="text-white font-bold text-lg">VoyageIA</span>
          </div>
          <p className="text-sm text-blue-400">
            © {new Date().getFullYear()} VoyageIA — Propulsé par l'IA Claude d'Anthropic
          </p>
          <div className="flex gap-4 text-sm">
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">CGU</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
