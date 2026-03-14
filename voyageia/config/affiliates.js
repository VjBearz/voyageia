// config/affiliates.js
// CENTRALISE tous les liens partenaires (affiliation).
// Modifiez uniquement ce fichier pour mettre à jour tous les liens du site.
// Remplacez "TON_ID_ICI" par vos vrais IDs d'affiliation.

const AFFILIATE_IDS = {
  booking: 'TON_ID_BOOKING',    // Inscrivez-vous : https://www.booking.com/affiliate-program/
  skyscanner: 'TON_ID_SKY',     // Inscrivez-vous : https://www.partners.skyscanner.net/
  getyourguide: 'TON_ID_GYG',   // Inscrivez-vous : https://partner.getyourguide.com/
}

/**
 * Génère les URLs des partenaires avec la destination injectée dynamiquement.
 * @param {string} destination - La ville ou pays de destination
 * @param {string} depart - La ville de départ (pour les vols)
 * @returns {Object} - Objet avec les 3 URLs partenaires
 */
export function getAffiliateLinks(destination = '', depart = 'PAR') {
  // On encode la destination pour l'URL (ex: "Bali" → "Bali", "New York" → "New%20York")
  const dest = encodeURIComponent(destination)
  const dep = encodeURIComponent(depart)

  return {
    // Booking.com : recherche d'hôtels dans la destination
    booking: `https://www.booking.com/search.html?ss=${dest}&aid=${AFFILIATE_IDS.booking}&lang=fr`,

    // Skyscanner : recherche de vols depuis Paris vers la destination
    skyscanner: `https://www.skyscanner.fr/transport/vols/${dep}/${dest}/`,

    // GetYourGuide : activités et expériences sur place
    getyourguide: `https://www.getyourguide.fr/s/?q=${dest}&partner_id=${AFFILIATE_IDS.getyourguide}&lang=fr`,
  }
}

export default AFFILIATE_IDS
