// page.jsx — Page d'accueil (route "/")
// C'est la première page que voit l'utilisateur

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SearchForm from '@/components/SearchForm'

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Navigation fixe */}
      <Header activeTab="voyage-ia" />

      {/* ---- HERO SECTION ---- */}
      <section className="relative min-h-[580px] flex items-center justify-center overflow-hidden">
        {/* Photo de fond Unsplash */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80')`,
          }}
        />

        {/* Overlay sombre semi-transparent */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        {/* Contenu centré */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-12">
          {/* Titre principal */}
          <div className="text-center mb-8">
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-white text-sm font-medium mb-4">
              ✨ Planification IA en 30 secondes
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3">
              Votre voyage idéal,
              <br />
              <span className="text-yellow-300">créé par l'IA</span>
            </h1>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
              Décrivez vos envies, notre IA planifie tout — itinéraire, budget, conseils locaux
            </p>
          </div>

          {/* Formulaire de recherche */}
          <SearchForm />
        </div>
      </section>

      {/* ---- COMMENT ÇA MARCHE ---- */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#002244] text-center mb-10">
            Comment ça marche ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: '✏️',
                title: 'Décrivez vos envies',
                desc: 'Indiquez votre destination, vos dates, vos centres d\'intérêt et votre budget approximatif.',
              },
              {
                step: '02',
                icon: '🧠',
                title: 'L\'IA planifie tout',
                desc: 'Claude analyse vos préférences et génère un itinéraire personnalisé jour par jour en quelques secondes.',
              },
              {
                step: '03',
                icon: '✈️',
                title: 'Réservez en 1 clic',
                desc: 'Accédez directement aux meilleures offres de vols, hôtels et activités via nos partenaires.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="inline-block text-xs font-bold text-[#FF6600] bg-orange-100 rounded-full px-3 py-1 mb-3">
                  ÉTAPE {item.step}
                </div>
                <h3 className="font-bold text-[#002244] text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- SECTION CONFIANCE ---- */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex flex-wrap justify-center gap-8 text-gray-400">
            {[
              { nb: '10 000+', label: 'Voyages générés' },
              { nb: '4.9/5', label: 'Note moyenne' },
              { nb: '98%', label: 'Clients satisfaits' },
              { nb: '120+', label: 'Destinations couvertes' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-[#003580]">{stat.nb}</div>
                <div className="text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
