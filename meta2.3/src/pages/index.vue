<template>
  <v-container class="pa-8">
    <v-row>
      <v-col cols="12">
        <h1 class="text-h3 mb-6 text-center">🎬 Buscador de Películas</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" md="4">
        <movie-search
          @search-movies="handleSearch"
          @clear-results="handleClear"
        />
      </v-col>

      <v-col cols="12" md="8">
        <loading-spinner :loading="loading" />

        <!-- Encabezado dinámico de sección -->
        <div v-if="movies.length > 0 && !loading && !selectedMovie" class="d-flex align-center mb-3">
          <v-icon
            :icon="isPopular ? 'mdi-fire' : 'mdi-magnify'"
            color="deep-purple"
            class="mr-2"
          />
          <span class="text-subtitle-1 font-weight-medium">
            {{ isPopular ? 'Películas populares' : 'Resultados de búsqueda' }}
          </span>
          <v-chip size="small" color="deep-purple" variant="tonal" class="ml-2">
            {{ movies.length }}
          </v-chip>
        </div>

        <movie-list
          v-if="movies.length > 0 && !loading && !selectedMovie"
          :movies="movies"
          @select-movie="handleMovieSelect"
        />

        <movie-details
          v-if="selectedMovie && !loading"
          :movie="selectedMovie"
          @close-details="handleCloseDetails"
        />

        <v-alert v-if="error" type="error" class="mt-4">
          {{ error }}
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MovieSearch    from '../components/MovieSearch.vue'
import MovieList      from '../components/MovieList.vue'
import MovieDetails   from '../components/MovieDetails.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import { searchMovies, getMovieDetails, getPopularMovies } from '../services/movieApi'

const movies        = ref([])
const selectedMovie = ref(null)
const loading       = ref(false)
const error         = ref('')
const isPopular     = ref(true)

onMounted(async () => {
  loading.value = true
  try {
    movies.value = await getPopularMovies()
    isPopular.value = true
  } catch {
    // Si la API key no está configurada no mostramos error en el arranque
  } finally {
    loading.value = false
  }
})

const handleSearch = async (searchParams) => {
  loading.value = true
  error.value   = ''
  selectedMovie.value = null
  isPopular.value = false

  try {
    const response = await searchMovies(searchParams)
    if (response.Search) {
      movies.value = response.Search
    } else {
      movies.value = []
      error.value  = response.Error || 'No se encontraron películas'
    }
  } catch (err) {
    error.value = 'Error al buscar películas. Verifica tu API key.'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const handleMovieSelect = async (imdbID) => {
  loading.value = true
  error.value   = ''

  try {
    selectedMovie.value = await getMovieDetails(imdbID)
  } catch (err) {
    error.value = 'Error al cargar detalles de la película'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const handleCloseDetails = () => {
  selectedMovie.value = null
}

const handleClear = async () => {
  movies.value        = []
  selectedMovie.value = null
  error.value         = ''
  loading.value       = true
  try {
    movies.value = await getPopularMovies()
    isPopular.value = true
  } catch {
    // silencioso
  } finally {
    loading.value = false
  }
}
</script>
