// results/page.jsx — Page des résultats générés par l'IA
// Affiche l'itinéraire complet avec timeline, budget, et liens de réservation

'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AFFILIATES from '@/config/affiliates'

export default function ResultsPage() {
  const router = useRouter()
  const [itinerary, setItinerary] = useState(null)
  const [params, setParams] = useState(null)
  const [loading, setLoading] = useState(true)

  // Récupère les données depuis le sessionStorage au chargement
  useEffect(() => {
    const saved = sessionStorage.getItem('voyageResult')
    const savedParams = sessionStorage.getItem('voyageParams')

    if (!saved) {
      // Redirige vers l'accueil si pas de données
      router.push('/')
      return
    }

    try {
      setItinerary(JSON.parse(saved))
      if (savedParams) setParams(JSON.parse(savedParams))
    } catch {
      router.push('/')
    } finally {
      setLoading(false)
    }
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🌍</div>
          <p className="text-[#003580] font-semibold text-lg">Chargement de votre voyage...</p>
        </div>
      </div>
    )
  }

  if (!itinerary) return null

  // URLs des partenaires avec la destination injectée
  const bookingUrl = AFFILIATES.booking.getUrl(itinerary.destination)
  const skyscannerUrl = AFFILIATES.skyscanner.getUrl(itinerary.destination)
  const gygUrl = AFFILIATES.getyourguide.getUrl(itinerary.destination)

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Header activeTab="voyage-ia" />

      {/* ---- BANNIÈRE DESTINATION ---- */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={`https://source.unsplash.com/1600x600/?${itinerary.destination},${itinerary.pays},travel`}
          alt={itinerary.destination}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />

        {/* Badge IA */}
        <div className="absolute top-4 right-4 bg-[#FF6600] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          ✨ Généré par IA
        </div>

        {/* Infos destination */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-blue-200 text-sm font-medium mb-1 uppercase tracking-wider">
              Votre itinéraire personnalisé
            </p>
            <h1 className="text-white text-3xl md:text-4xl font-bold font-display">
              {itinerary.emoji_drapeau} {itinerary.destination}, {itinerary.pays}
            </h1>
            <p className="text-blue-100 mt-2 text-lg italic">{itinerary.accroche}</p>
          </div>
        </div>
      </section>

      {/* ---- CONTENU PRINCIPAL ---- */}
      <div className="max-w-5xl mx-auto px-4 py-8 w-full">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ---- COLONNE GAUCHE : ITINÉRAIRE ---- */}
          <div className="flex-1 lg:w-2/3">

            {/* Itinéraire jour par jour */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <h2 className="text-xl font-bold text-[#002244] mb-6 flex items-center gap-2">
                📅 Itinéraire jour par jour
                <span className="text-sm font-normal text-gray-400">— {itinerary.duree}</span>
              </h2>

              {/* Timeline verticale */}
              <div className="space-y-8">
                {itinerary.jours?.map((jour, index) => (
                  <div key={jour.numero} className="relative flex gap-4">

                    {/* Ligne verticale de la timeline */}
                    {index < itinerary.jours.length - 1 && (
                      <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-blue-100" />
                    )}

                    {/* Cercle numéro du jour */}
                    <div className="relative flex-shrink-0 w-10 h-10 bg-[#003580] text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                      {jour.numero}
                    </div>

                    {/* Contenu du jour */}
                    <div className="flex-1 pb-6">
                      <h3 className="font-bold text-[#002244] text-lg mb-3">{jour.titre}</h3>

                      <ul className="space-y-2 mb-4">
                        {jour.activites?.map((activite, i) => (
                          <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                            <span className="mt-0.5 text-base leading-none">{activite.substring(0, 2)}</span>
                            <span>{activite.substring(2)}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Conseil du jour */}
                      {jour.conseil_du_jour && (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-r-lg">
                          <p className="text-yellow-800 text-xs font-medium">
                            💡 <strong>Conseil :</strong> {jour.conseil_du_jour}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conseils pratiques */}
            {itinerary.conseils?.length > 0 && (
              <div className="bg-[#EBF3FF] border border-blue-200 rounded-2xl p-6 mb-6">
                <h2 className="text-xl font-bold text-[#002244] mb-4 flex items-center gap-2">
                  💼 Conseils pratiques
                </h2>
                <ul className="space-y-3">
                  {itinerary.conseils.map((conseil, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#003580]">
                      <span className="text-[#FF6600] font-bold mt-0.5">→</span>
                      {conseil}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Destinations alternatives */}
            {itinerary.destinations_alternatives?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#002244] mb-4">
                  🌟 Vous aimerez aussi
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {itinerary.destinations_alternatives.map((dest, i) => (
                    <div
                      key={i}
                      className="border border-gray-200 rounded-xl p-4 hover:border-[#003580] hover:shadow-md transition-all cursor-pointer"
                      onClick={() => {
                        sessionStorage.setItem('prefill_destination', dest.nom)
                        router.push('/')
                      }}
                    >
                      <div className="text-2xl mb-2">{dest.emoji}</div>
                      <h4 className="font-bold text-[#002244]">{dest.nom}</h4>
                      <p className="text-gray-400 text-xs mb-2">{dest.pays}</p>
                      <p className="text-gray-500 text-xs">{dest.raison}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => router.push('/')}
                  className="mt-6 w-full py-3 border-2 border-[#003580] text-[#003580] rounded-xl font-semibold hover:bg-[#003580] hover:text-white transition-all"
                >
                  🔄 Planifier un autre voyage
                </button>
              </div>
            )}
          </div>

          {/* ---- COLONNE DROITE : RÉCAP + RÉSERVATION ---- */}
          <div className="lg:w-80">
            <div className="sticky top-20 space-y-4">

              {/* Card récapitulatif */}
              <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
                <h3 className="font-bold text-[#002244] text-lg mb-4">📊 Résumé du voyage</h3>

                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-500 text-sm">Destination</span>
                    <span className="font-semibold text-sm">{itinerary.destination}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-500 text-sm">Durée</span>
                    <span className="font-semibold text-sm">{itinerary.duree}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-500 text-sm">Meilleure période</span>
                    <span className="font-semibold text-sm text-right max-w-32">{itinerary.meilleure_periode}</span>
                  </div>
                  {params && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-500 text-sm">Voyageurs</span>
                      <span className="font-semibold text-sm">
                        {params.adultes} adulte{params.adultes > 1 ? 's' : ''}
                        {params.enfants > 0 ? ` + ${params.enfants} enfant${params.enfants > 1 ? 's' : ''}` : ''}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-500 text-sm">Note IA</span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="font-bold text-[#003580]">{itinerary.note}/10</span>
                    </div>
                  </div>
                </div>

                {/* Budget estimé en évidence */}
                <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-green-600 font-medium mb-1">💰 Budget estimé</p>
                  <p className="text-green-700 font-bold text-xl">{itinerary.budget_estime}</p>
                </div>
              </div>

              {/* Section réservation */}
              <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
                <h3 className="font-bold text-[#002244] text-lg mb-1">🎯 Prêt à réserver ?</h3>
                <p className="text-gray-400 text-xs mb-4">Nos partenaires vous proposent les meilleures offres</p>

                <div className="space-y-3">
                  {/* Booking.com */}
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full py-3 px-4 bg-[#003580] text-white rounded-xl font-semibold hover:bg-[#002244] transition-colors text-sm"
                  >
                    <span className="text-xl">🏨</span>
                    <div className="flex-1 text-left">
                      <div>Voir les hôtels</div>
                      <div className="text-blue-200 text-xs">via Booking.com</div>
                    </div>
                    <span>→</span>
                  </a>

                  {/* Skyscanner */}
                  <a
                    href={skyscannerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full py-3 px-4 bg-[#FF6600] text-white rounded-xl font-semibold hover:bg-orange-600 transition-colors text-sm"
                  >
                    <span className="text-xl">✈️</span>
                    <div className="flex-1 text-left">
                      <div>Chercher un vol</div>
                      <div className="text-orange-100 text-xs">via Skyscanner</div>
                    </div>
                    <span>→</span>
                  </a>

                  {/* GetYourGuide */}
                  <a
                    href={gygUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full py-3 px-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors text-sm"
                  >
                    <span className="text-xl">🎭</span>
                    <div className="flex-1 text-left">
                      <div>Activités sur place</div>
                      <div className="text-green-100 text-xs">via GetYourGuide</div>
                    </div>
                    <span>→</span>
                  </a>
                </div>

                {/* Badge transparence */}
                <p className="text-center text-gray-400 text-xs mt-3">
                  🔗 Ces liens sont des liens partenaires
                </p>
              </div>

              {/* Bouton partager */}
              <button
                onClick={() => {
                  const text = `🌍 Mon voyage IA à ${itinerary.destination} — ${itinerary.budget_estime} pendant ${itinerary.duree} !`
                  if (navigator.share) {
                    navigator.share({ title: 'Mon voyage VoyageIA', text, url: window.location.href })
                  } else {
                    navigator.clipboard.writeText(text)
                    alert('Lien copié !')
                  }
                }}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-medium text-sm transition-colors"
              >
                📤 Partager cet itinéraire
              </button>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  )
}
