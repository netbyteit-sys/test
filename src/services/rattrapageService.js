import axios from 'axios'

const API_BASE_URL = process.env.VUE_APP_API_BASE_URL || '/api'

/**
 * Recherche un objet dans la base de données selon son type et son ID
 * @param {string} objectType - Type d'objet (personne, service, compteFacturation, mandat)
 * @param {string} objectId - ID de l'objet à rechercher
 * @returns {Promise<Object>} L'objet trouvé
 */
export async function searchObject(objectType, objectId) {
  try {
    // Mapper le type d'objet vers le nom de collection/endpoint
    const collectionMap = {
      personne: 'personnes',
      service: 'services',
      compteFacturation: 'comptesFacturation',
      mandat: 'mandats'
    }

    const collection = collectionMap[objectType]
    if (!collection) {
      throw new Error('Type d\'objet non valide')
    }

    const response = await axios.get(`${API_BASE_URL}/rattrapage/${collection}/${objectId}`)
    return response.data
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('Objet non trouvé')
    }
    if (error.response && error.response.status === 403) {
      throw new Error('Vous n\'avez pas les permissions nécessaires')
    }
    throw new Error(error.response?.data?.message || 'Erreur lors de la recherche de l\'objet')
  }
}

/**
 * Met à jour un objet dans la base de données
 * @param {string} objectType - Type d'objet (personne, service, compteFacturation, mandat)
 * @param {string} objectId - ID de l'objet à mettre à jour
 * @param {Object} formData - Données du formulaire à enregistrer
 * @returns {Promise<Object>} L'objet mis à jour
 */
export async function updateObject(objectType, objectId, formData) {
  try {
    // Mapper le type d'objet vers le nom de collection/endpoint
    const collectionMap = {
      personne: 'personnes',
      service: 'services',
      compteFacturation: 'comptesFacturation',
      mandat: 'mandats'
    }

    const collection = collectionMap[objectType]
    if (!collection) {
      throw new Error('Type d\'objet non valide')
    }

    const response = await axios.put(`${API_BASE_URL}/rattrapage/${collection}/${objectId}`, formData)
    return response.data
  } catch (error) {
    if (error.response && error.response.status === 403) {
      throw new Error('Vous n\'avez pas les permissions nécessaires pour effectuer cette modification')
    }
    if (error.response && error.response.status === 404) {
      throw new Error('Objet non trouvé')
    }
    throw new Error(error.response?.data?.message || 'Erreur lors de l\'enregistrement des modifications')
  }
}
