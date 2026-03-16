<template>
  <v-card rounded="lg" elevation="2" class="pa-4">
    <v-card-title class="text-h6 mb-4">
      <v-icon icon="mdi-magnify" class="mr-2" color="deep-purple" />
      Buscar Película
    </v-card-title>

    <v-text-field
      v-model="query"
      label="Título de la película"
      placeholder="Ej. Inception, Avatar..."
      variant="outlined"
      density="comfortable"
      prepend-inner-icon="mdi-movie-search"
      clearable
      @keyup.enter="emitSearch"
    />

    <v-select
      v-model="type"
      :items="tiposDeContenido"
      item-title="label"
      item-value="value"
      label="Tipo de contenido"
      variant="outlined"
      density="comfortable"
      prepend-inner-icon="mdi-filter"
      class="mt-2"
    />

    <v-text-field
      v-model="year"
      label="Año (opcional)"
      placeholder="Ej. 2023"
      variant="outlined"
      density="comfortable"
      prepend-inner-icon="mdi-calendar"
      type="number"
      :rules="[validarAnio]"
      class="mt-2"
    />

    <v-row class="mt-2" dense>
      <v-col>
        <v-btn
          color="deep-purple"
          block
          :disabled="!query.trim()"
          prepend-icon="mdi-magnify"
          @click="emitSearch"
        >
          Buscar
        </v-btn>
      </v-col>
      <v-col cols="auto">
        <v-btn
          variant="outlined"
          color="grey"
          icon="mdi-close"
          @click="emitClear"
        />
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search-movies', 'clear-results'])

const query = ref('')
const type  = ref('movie')
const year  = ref('')

const tiposDeContenido = [
  { label: 'Película',     value: 'movie'   },
  { label: 'Serie de TV',  value: 'series'  },
  { label: 'Episodio',     value: 'episode' },
]

function validarAnio(v) {
  if (!v) return true
  const n = Number(v)
  return (n >= 1888 && n <= new Date().getFullYear()) || 'Año inválido'
}

function emitSearch() {
  if (!query.value.trim()) return
  emit('search-movies', {
    query: query.value.trim(),
    type:  type.value,
    year:  year.value || '',
    page:  1,
  })
}

function emitClear() {
  query.value = ''
  type.value  = 'movie'
  year.value  = ''
  emit('clear-results')
}
</script>
