<template>
  <!-- Tarjeta elevada destacada con sombra pronunciada y borde de acento -->
  <v-card
    rounded="xl"
    elevation="16"
    class="mt-4 details-card"
    border="deep-purple sm"
  >
    <v-row no-gutters>
      <!-- Columna izquierda: póster -->
      <v-col cols="12" sm="4" class="poster-col">
        <v-img
          v-if="movie.Poster !== 'N/A'"
          :src="movie.Poster"
          :alt="movie.Title"
          height="100%"
          min-height="320"
          cover
          class="rounded-ts-xl rounded-bs-xl"
        >
          <!-- Calificación IMDb flotante -->
          <div class="imdb-badge" v-if="imdbRating">
            <v-icon icon="mdi-star" color="amber" size="14" class="mr-1" />
            <span class="text-caption font-weight-bold">{{ imdbRating }}</span>
          </div>
        </v-img>

        <div
          v-else
          class="d-flex align-center justify-center bg-grey-darken-3 rounded-ts-xl rounded-bs-xl"
          style="min-height: 320px"
        >
          <v-icon icon="mdi-movie-off" size="72" color="grey" />
        </div>
      </v-col>

      <!-- Columna derecha: info -->
      <v-col cols="12" sm="8">
        <!-- Botón cerrar -->
        <div class="d-flex justify-end pa-3 pb-0">
          <v-btn
            icon="mdi-close"
            variant="text"
            size="small"
            color="grey"
            @click="emit('close-details')"
          />
        </div>

        <v-card-title class="text-h5 font-weight-bold pt-0 pb-1 px-4">
          {{ movie.Title }}
        </v-card-title>

        <v-card-subtitle class="px-4 pb-2">
          <v-icon icon="mdi-calendar" size="14" class="mr-1" />{{ movie.Year }}
          <span class="mx-2 text-disabled">·</span>
          <v-icon icon="mdi-clock-outline" size="14" class="mr-1" />{{ movie.Runtime }}
          <span class="mx-2 text-disabled">·</span>
          <v-chip size="x-small" variant="outlined" color="orange">{{ movie.Rated }}</v-chip>
        </v-card-subtitle>

        <!-- Géneros -->
        <div class="px-4 pb-3">
          <v-chip
            v-for="genre in genres"
            :key="genre"
            size="small"
            color="deep-purple"
            variant="tonal"
            class="mr-1 mb-1"
          >
            {{ genre }}
          </v-chip>
        </div>

        <v-card-text class="pt-0">
          <!-- Puntuaciones -->
          <v-row dense class="mb-3">
            <v-col v-for="rating in movie.Ratings" :key="rating.Source" cols="auto">
              <v-chip
                size="small"
                :color="colorRating(rating.Source)"
                variant="elevated"
                prepend-icon="mdi-star"
              >
                {{ abreviarFuente(rating.Source) }}: {{ rating.Value }}
              </v-chip>
            </v-col>
          </v-row>

          <!-- Sinopsis -->
          <p class="text-body-2 mb-4 text-medium-emphasis">{{ movie.Plot }}</p>

          <v-divider class="mb-3" />

          <!-- Metadatos en grid -->
          <v-row dense>
            <v-col v-if="movie.Director !== 'N/A'" cols="12">
              <div class="meta-row">
                <v-icon icon="mdi-movie-clapperboard" size="15" color="deep-purple" class="mr-2 mt-1 flex-shrink-0" />
                <div>
                  <span class="text-caption text-medium-emphasis d-block">Director</span>
                  <span class="text-body-2 font-weight-medium">{{ movie.Director }}</span>
                </div>
              </div>
            </v-col>

            <v-col v-if="movie.Actors !== 'N/A'" cols="12">
              <div class="meta-row">
                <v-icon icon="mdi-account-group" size="15" color="deep-purple" class="mr-2 mt-1 flex-shrink-0" />
                <div>
                  <span class="text-caption text-medium-emphasis d-block">Reparto</span>
                  <span class="text-body-2">{{ movie.Actors }}</span>
                </div>
              </div>
            </v-col>

            <v-col v-if="movie.Language !== 'N/A'" cols="12" sm="6">
              <div class="meta-row">
                <v-icon icon="mdi-translate" size="15" color="deep-purple" class="mr-2 mt-1 flex-shrink-0" />
                <div>
                  <span class="text-caption text-medium-emphasis d-block">Idioma</span>
                  <span class="text-body-2">{{ movie.Language }}</span>
                </div>
              </div>
            </v-col>

            <v-col v-if="movie.BoxOffice && movie.BoxOffice !== 'N/A'" cols="12" sm="6">
              <div class="meta-row">
                <v-icon icon="mdi-currency-usd" size="15" color="deep-purple" class="mr-2 mt-1 flex-shrink-0" />
                <div>
                  <span class="text-caption text-medium-emphasis d-block">Taquilla</span>
                  <span class="text-body-2 font-weight-medium">{{ movie.BoxOffice }}</span>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="px-4 pb-4">
          <v-spacer />
          <v-btn
            color="deep-purple"
            variant="tonal"
            prepend-icon="mdi-arrow-left"
            rounded="lg"
            @click="emit('close-details')"
          >
            Volver a resultados
          </v-btn>
        </v-card-actions>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close-details'])

const genres = computed(() =>
  props.movie.Genre ? props.movie.Genre.split(', ') : []
)

const imdbRating = computed(() => {
  const r = props.movie.Ratings?.find(r => r.Source.includes('Internet Movie'))
  return r ? r.Value : null
})

function colorRating(source) {
  if (source.includes('Internet Movie')) return 'amber'
  if (source.includes('Rotten'))         return 'red'
  if (source.includes('Metacritic'))     return 'blue'
  return 'grey'
}

function abreviarFuente(source) {
  if (source.includes('Internet Movie')) return 'IMDb'
  if (source.includes('Rotten'))         return 'RT'
  if (source.includes('Metacritic'))     return 'MC'
  return source
}
</script>

<style scoped>
.details-card {
  border: 1.5px solid rgb(var(--v-theme-deep-purple)) !important;
}

.poster-col {
  max-height: 520px;
}

.imdb-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(0, 0, 0, 0.75);
  color: white;
  padding: 3px 8px;
  border-radius: 6px;
  display: flex;
  align-items: center;
}

.meta-row {
  display: flex;
  align-items: flex-start;
  padding: 4px 0;
}
</style>
