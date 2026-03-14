// SearchForm.jsx — Le formulaire de recherche principal
// Collecte toutes les infos du voyage et les envoie à l'API

'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

// Destinations qui pré-remplissent le formulaire au clic
const DESTINATIONS_POPULAIRES = [
  { nom: 'Marrakech', pays: 'Maroc', emoji: '🕌', prix: 'Dès 299€', img: 'marrakech,morocco' },
  { nom: 'Barcelone', pays: 'Espagne', emoji: '🏛️', prix: 'Dès 189€', img: 'barcelona,spain' },
  { nom: 'Rome', pays: 'Italie', emoji: '🍕', prix: 'Dès 219€', img: 'rome,italy' },
  { nom: 'Lisbonne', pays: 'Portugal', emoji: '🎭', prix: 'Dès 179€', img: 'lisbon,portugal' },
  { nom: 'Bali', pays: 'Indonésie', emoji: '🌴', prix: 'Dès 799€', img: 'bali,indonesia' },
  { nom: 'Thaïlande', pays: 'Asie', emoji: '🛕', prix: 'Dès 649€', img: 'thailand,bangkok' },
]

const TYPES_VOYAGE = [
  '🏖️ Plage & Détente',
  '🏛️ Culture & Histoire',
  '🌿 Nature & Aventure',
  '🍽️ Gastronomie',
  '🎉 Citytrip',
  '💑 Voyage romantique',
  '👨‍👩‍👧 Voyage en famille',
]

export default function SearchForm({ onDestinationSelect }) {
  const router = useRouter()

  // État du formulaire — toutes les valeurs saisies par l'utilisateur
  const [formData, setFormData] = useState({
    typeVoyage: '',
    destination: '',
    dateAller: '',
    dateRetour: '',
    adultes: 2,
    enfants: 0,
    budget: '',
    preferences: '',
  })

  const [loading, setLoading] = useState(false)
  const [activeFormTab, setActiveFormTab] = useState('voyage-ia')
  const [error, setError] = useState('')

  // Met à jour un champ du formulaire
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (error) setError('')
  }

  // Pré-remplit la destination depuis les cards populaires
  const handleDestinationCard = (dest) => {
    setFormData(prev => ({ ...prev, destination: dest.nom }))
    if (onDestinationSelect) onDestinationSelect(dest)
    // Scroll vers le formulaire
    document.getElementById('search-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Valide et envoie le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.destination.trim()) {
      setError('Veuillez indiquer une destination ou cliquer sur "Inspirez-moi !"')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Appel à notre API route /api/travel
      const response = await fetch('/api/travel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la génération')
      }

      // Stocke les résultats et navigue vers /results
      sessionStorage.setItem('voyageResult', JSON.stringify(data))
      sessionStorage.setItem('voyageParams', JSON.stringify(formData))
      router.push('/results')

    } catch (err) {
      setError(err.message || 'Une erreur est survenue. Réessayez !')
    } finally {
      setLoading(false)
    }
  }

  // Choisit une destination au hasard
  const handleInspireMe = () => {
    const random = DESTINATIONS_POPULAIRES[Math.floor(Math.random() * DESTINATIONS_POPULAIRES.length)]
    handleChange('destination', random.nom)
  }

  return (
    <div className="w-full">
      {/* ---- FORMULAIRE DE RECHERCHE ---- */}
      <div
        id="search-form"
        className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Onglets du formulaire */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'voyage-ia', label: '🤖 Voyage IA' },
            { id: 'vols', label: '✈️ Vols' },
            { id: 'hotels', label: '🏨 Hôtels' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFormTab(tab.id)}
              className={`
                flex-1 py-3 text-sm font-semibold transition-all
                ${activeFormTab === tab.id
                  ? 'text-[#003580] border-b-2 border-[#003580] bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Champs du formulaire */}
        <form onSubmit={handleSubmit} className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">

            {/* Type de voyage */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Type de voyage
              </label>
              <select
                value={formData.typeVoyage}
                onChange={(e) => handleChange('typeVoyage', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580] bg-white"
              >
                <option value="">Tous types</option>
                {TYPES_VOYAGE.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Destination */}
            <div className="relative md:col-span-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Destination
              </label>
              <div className="flex gap-1">
                <input
                  type="text"
                  placeholder="Paris, Bali, Rome..."
                  value={formData.destination}
                  onChange={(e) => handleChange('destination', e.target.value)}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580]"
                />
                <button
                  type="button"
                  onClick={handleInspireMe}
                  title="Inspirez-moi !"
                  className="px-2 py-2 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 rounded-lg text-sm font-bold transition-colors"
                >
                  🎲
                </button>
              </div>
            </div>

            {/* Dates */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Aller — Retour
              </label>
              <div className="flex gap-1">
                <input
                  type="date"
                  value={formData.dateAller}
                  onChange={(e) => handleChange('dateAller', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-2 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580]"
                />
                <input
                  type="date"
                  value={formData.dateRetour}
                  onChange={(e) => handleChange('dateRetour', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-2 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580]"
                />
              </div>
            </div>

            {/* Voyageurs */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Voyageurs
              </label>
              <div className="flex gap-2">
                <div className="flex items-center gap-1 border border-gray-300 rounded-lg px-2 py-1">
                  <button type="button" onClick={() => handleChange('adultes', Math.max(1, formData.adultes - 1))} className="text-gray-500 hover:text-gray-700 w-5 h-5 flex items-center justify-center">−</button>
                  <span className="text-sm min-w-[60px] text-center">{formData.adultes} adulte{formData.adultes > 1 ? 's' : ''}</span>
                  <button type="button" onClick={() => handleChange('adultes', Math.min(9, formData.adultes + 1))} className="text-gray-500 hover:text-gray-700 w-5 h-5 flex items-center justify-center">+</button>
                </div>
                <div className="flex items-center gap-1 border border-gray-300 rounded-lg px-2 py-1">
                  <button type="button" onClick={() => handleChange('enfants', Math.max(0, formData.enfants - 1))} className="text-gray-500 hover:text-gray-700 w-5 h-5 flex items-center justify-center">−</button>
                  <span className="text-sm min-w-[60px] text-center">{formData.enfants} enfant{formData.enfants > 1 ? 's' : ''}</span>
                  <button type="button" onClick={() => handleChange('enfants', Math.min(6, formData.enfants + 1))} className="text-gray-500 hover:text-gray-700 w-5 h-5 flex items-center justify-center">+</button>
                </div>
              </div>
            </div>

            {/* Bouton générer */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className={`
                  w-full py-2.5 px-4 rounded-lg font-bold text-white text-sm transition-all
                  ${loading
                    ? 'bg-orange-400 cursor-not-allowed'
                    : 'bg-[#FF6600] hover:bg-orange-600 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                  }
                `}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    L'IA planifie...
                  </span>
                ) : (
                  '🚀 Générer mon voyage'
                )}
              </button>
            </div>
          </div>

          {/* Champ optionnel — préférences détaillées */}
          <div className="mt-3">
            <input
              type="text"
              placeholder="💬 Précisez vos envies : 'J'aime la gastronomie locale et les musées, budget moyen...'"
              value={formData.preferences}
              onChange={(e) => handleChange('preferences', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580] bg-gray-50"
            />
          </div>

          {/* Message d'erreur */}
          {error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              ⚠️ {error}
            </div>
          )}
        </form>
      </div>

      {/* ---- DESTINATIONS POPULAIRES ---- */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-[#002244] mb-2">
          Les destinations préférées de nos voyageurs
        </h2>
        <p className="text-gray-500 mb-6">Cliquez sur une destination pour générer votre itinéraire</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DESTINATIONS_POPULAIRES.map((dest) => (
            <div
              key={dest.nom}
              className="group relative rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              onClick={() => handleDestinationCard(dest)}
            >
              {/* Photo de destination via Unsplash */}
              <img
                src={`https://source.unsplash.com/400x250/?${dest.img}`}
                alt={dest.nom}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {/* Overlay au hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Infos en bas de la card */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight">
                      {dest.emoji} {dest.nom}
                    </h3>
                    <p className="text-blue-200 text-sm">{dest.pays}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-yellow-300 font-semibold text-sm">{dest.prix}</p>
                    <span className="inline-block mt-1 bg-[#FF6600] text-white text-xs px-3 py-1 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Découvrir →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Exporte aussi la liste des destinations pour d'autres composants
export { DESTINATIONS_POPULAIRES }
