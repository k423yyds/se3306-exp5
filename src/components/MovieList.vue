<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Movie } from '../types'
import { fetchMovies } from '../api/movies'
import MovieCard from './MovieCard.vue'

const list = ref<Movie[]>([])
const error = ref('')
const loading = ref(true)

async function load() {
  loading.value = true
  error.value = ''
  try {
    list.value = await fetchMovies()
  } catch {
    error.value = '加载失败，请稍后再试'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <section class="movie-list">
    <p v-if="loading" data-test="loading">正在载入……</p>
    <p v-else-if="error" data-test="error">{{ error }}</p>
    <MovieCard
      v-else
      v-for="movie in list"
      :key="movie.id"
      data-test="item"
      :movie="movie"
      size="md"
    />
  </section>
</template>

<style scoped>
.movie-list {
  display: grid;
  gap: 12px;
}

p {
  margin: 0;
  padding: 18px;
  border-radius: 12px;
  background: #fff;
  color: #6b7280;
}
</style>
