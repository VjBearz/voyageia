// route.js — L'API qui appelle Claude (Anthropic)
// Cette route reçoit les données du formulaire et retourne un itinéraire JSON

import Anthropic from '@anthropic-ai/sdk'

// Initialise le client Anthropic avec la clé API depuis .env.local
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(request) {
  try {
    // Récupère les données envoyées par le formulaire
    const body = await request.json()
    const {
      destination,
      typeVoyage,
      dateAller,
      dateRetour,
      adultes,
      enfants,
      preferences,
    } = body

    // Vérifie qu'une destination a bien été fournie
    if (!destination) {
      return Response.json(
        { error: 'Veuillez indiquer une destination' },
        { status: 400 }
      )
    }

    // Calcule la durée du séjour si les dates sont fournies
    let dureeText = '7 jours'
    if (dateAller && dateRetour) {
      const diff = Math.ceil(
        (new Date(dateRetour) - new Date(dateAller)) / (1000 * 60 * 60 * 24)
      )
      if (diff > 0) dureeText = `${diff} jours`
    }

    // Prompt envoyé à Claude — très précis pour obtenir du JSON valide
    const userPrompt = `
      Génère un itinéraire de voyage complet pour :
      - Destination : ${destination}
      - Type de voyage : ${typeVoyage || 'Non précisé'}
      - Durée : ${dureeText}
      - Voyageurs : ${adultes} adulte(s) et ${enfants} enfant(s)
      - Préférences : ${preferences || 'Aucune préférence particulière'}
      ${dateAller ? `- Dates : du ${dateAller} au ${dateRetour}` : ''}

      Réponds UNIQUEMENT avec un objet JSON valide, sans texte avant ni après, sans balises markdown.
      Le JSON doit suivre exactement cette structure :

      {
        "destination": "nom de la ville",
        "pays": "nom du pays",
        "emoji_drapeau": "🇫🇷",
        "accroche": "une phrase accrocheuse sur cette destination",
        "budget_estime": "ex: 1200-1800€ par personne",
        "note": "9.2",
        "meilleure_periode": "ex: Avril à Octobre",
        "duree": "${dureeText}",
        "jours": [
          {
            "numero": 1,
            "titre": "Titre du jour ex: Arrivée et découverte du centre historique",
            "activites": [
              "🌅 Matin : description de l'activité matinale",
              "🍽️ Midi : restaurant ou marché recommandé avec spécialités",
              "🏛️ Après-midi : activité culturelle ou touristique",
              "🌙 Soir : dîner et activité nocturne recommandée"
            ],
            "conseil_du_jour": "Un conseil pratique spécifique à cette journée"
          }
        ],
        "conseils": [
          "Conseil pratique 1 (transport, visa, etc.)",
          "Conseil pratique 2 (monnaie, sécurité)",
          "Conseil pratique 3 (culture, coutumes locales)",
          "Conseil pratique 4 (gastronomie, shopping)"
        ],
        "destinations_alternatives": [
          {
            "nom": "Destination similaire 1",
            "pays": "Pays",
            "raison": "Pourquoi cette destination est similaire",
            "emoji": "🌍"
          },
          {
            "nom": "Destination similaire 2",
            "pays": "Pays",
            "raison": "Pourquoi cette destination est similaire",
            "emoji": "🌏"
          },
          {
            "nom": "Destination similaire 3",
            "pays": "Pays",
            "raison": "Pourquoi cette destination est similaire",
            "emoji": "🌎"
          }
        ]
      }

      Important : génère exactement ${Math.min(parseInt(dureeText), 7)} jours dans le tableau "jours".
    `

    // Appel à l'API Claude
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      system: `Tu es un expert en voyages et planification touristique. 
               Tu réponds TOUJOURS et UNIQUEMENT avec un objet JSON valide, 
               sans aucun texte supplémentaire, sans balises markdown comme \`\`\`json.
               Commence directement par { et termine par }.`,
      messages: [{ role: 'user', content: userPrompt }],
    })

    // Extrait le texte de la réponse Claude
    const responseText = message.content[0].text.trim()

    // Parse le JSON retourné par Claude
    let itinerary
    try {
      itinerary = JSON.parse(responseText)
    } catch (parseError) {
      // Si le JSON est mal formé, on essaie d'extraire la partie JSON
      const jsonMatch = responseText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        itinerary = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('Réponse IA invalide. Veuillez réessayer.')
      }
    }

    // Retourne l'itinéraire au client
    return Response.json(itinerary)

  } catch (error) {
    console.error('Erreur API travel:', error)

    // Messages d'erreur lisibles pour l'utilisateur
    if (error.message?.includes('API key')) {
      return Response.json(
        { error: 'Clé API manquante. Vérifiez votre fichier .env.local' },
        { status: 500 }
      )
    }

    return Response.json(
      { error: error.message || 'Erreur lors de la génération. Réessayez !' },
      { status: 500 }
    )
  }
}
