<script setup lang="ts">
import type { Movie, MovieSize } from '../types'

/** 卡片只关心标题、年份与 id，完整模型由列表层持有 */
type CardMovie = Pick<Movie, 'id' | 'title' | 'year'>

const props = withDefaults(
  defineProps<{ movie: CardMovie; size?: MovieSize }>(),
  { size: 'md' },
)

const emit = defineEmits<{ (e: 'remove', id: number): void }>()

function onRemove() {
  emit('remove', props.movie.id)
}
</script>

<template>
  <article class="card" :class="size">
    <h3>
      <span data-test="title">{{ movie.title }}</span>
      <span data-test="year">（{{ movie.year }}）</span>
    </h3>
    <button data-test="remove" type="button" @click="onRemove">移除</button>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #fff;
}

.card.sm {
  padding: 8px 12px;
}

.card.lg {
  padding: 18px 20px;
}

h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

button {
  border: 0;
  border-radius: 8px;
  padding: 6px 12px;
  background: #eef2ff;
  color: #4338ca;
  cursor: pointer;
}
</style>
