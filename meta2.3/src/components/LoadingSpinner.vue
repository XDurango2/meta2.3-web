<template>
  <v-expand-transition>
    <div v-if="loading" class="d-flex flex-column align-center justify-center py-10">
      <v-progress-circular
        indeterminate
        color="deep-purple"
        size="56"
        width="4"
      />
      <p class="text-body-2 text-medium-emphasis mt-4">Buscando películas...</p>
    </div>
  </v-expand-transition>
</template>

<script setup>
defineProps({
  loading: {
    type: Boolean,
    required: true,
  },
})
</script>
