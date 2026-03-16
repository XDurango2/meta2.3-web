import axios from 'axios'

const API_KEY = '13e40196' // Reemplaza con tu API key
const BASE_URL = 'https://www.omdbapi.com/'

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
})

/**
 * Busca películas por título, tipo y año.
 * @param {{ query: string, type?: string, year?: string, page?: number }} params
 * @returns {Promise<{ Search: Array, totalResults: string, Response: string }>}
 */
export const searchMovies = async (params) => {
  const response = await api.get('', {
    params: {
      s:    params.query,
      type: params.type || 'movie',
      y:    params.year || '',
      page: params.page || 1,
    },
  })
  return response.data
}

/**
 * Devuelve una selección de películas populares buscando títulos conocidos.
 * OMDb no tiene un endpoint de "populares", así que buscamos un título
 * representativo y devolvemos los primeros resultados.
 * @returns {Promise<Array>}
 */
export const getPopularMovies = async () => {
  const queries = ['avengers', 'batman', 'star wars']
  const query   = queries[Math.floor(Math.random() * queries.length)]
  const response = await api.get('', {
    params: { s: query, type: 'movie', page: 1 },
  })
  return response.data.Search ?? []
}

/**
 * Obtiene los detalles completos de una película por su IMDb ID.
 * @param {string} imdbID
 * @returns {Promise<Object>}
 */
export const getMovieDetails = async (imdbID) => {
  const response = await api.get('', {
    params: {
      i:    imdbID,
      plot: 'full',
    },
  })
  return response.data
}
