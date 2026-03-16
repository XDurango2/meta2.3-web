<template>
  <v-card rounded="lg" elevation="2">
    <v-card-title class="text-h6 pa-4">
      <v-icon icon="mdi-format-list-bulleted" class="mr-2" color="deep-purple" />
      Resultados
      <v-chip size="small" color="deep-purple" variant="tonal" class="ml-2">
        {{ movies.length }}
      </v-chip>
    </v-card-title>

    <v-divider />

    <v-list lines="two" class="py-0">
      <v-list-item
        v-for="movie in movies"
        :key="movie.imdbID"
        :subtitle="`${movie.Year} · ${tipoEtiqueta(movie.Type)}`"
        rounded="0"
        class="py-3 movie-item"
        @click="emit('select-movie', movie.imdbID)"
      >
        <template v-slot:prepend>
          <v-avatar rounded="md" size="56">
            <v-img
              v-if="movie.Poster !== 'N/A'"
              :src="movie.Poster"
              :alt="movie.Title"
              cover
            />
            <v-icon v-else icon="mdi-movie-off" color="grey" />
          </v-avatar>
        </template>

        <template v-slot:title>
          <span class="font-weight-medium text-body-1">{{ movie.Title }}</span>
        </template>

        <template v-slot:append>
          <v-icon icon="mdi-chevron-right" color="grey" />
        </template>
      </v-list-item>

      <v-divider v-if="index < movies.length - 1" :key="`div-${movie.imdbID}`" />
    </v-list>
  </v-card>
</template>

<script setup>
defineProps({
  movies: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select-movie'])

function tipoEtiqueta(type) {
  const mapa = { movie: 'Película', series: 'Serie', episode: 'Episodio' }
  return mapa[type] ?? type
}
</script>

<style scoped>
.movie-item {
  cursor: pointer;
  transition: background 0.15s;
}
.movie-item:hover {
  background: rgba(103, 58, 183, 0.06);
}
</style>
