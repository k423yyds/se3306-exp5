<script setup lang="ts">
import MovieList from './components/MovieList.vue'
</script>

<template>
  <div class="app">
    <header class="hero">
      <h1>TypeScript 与 Vitest 练习</h1>
      <p>类型化的观影清单：组件 props / 事件类型、组合式函数、接口 mock 测试。</p>
    </header>
    <main class="container">
      <MovieList />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100%;
}

.hero {
  padding: 32px 24px 20px;
}

.hero h1 {
  margin: 0 0 8px;
  font-size: 26px;
}

.hero p {
  margin: 0;
  color: #6b7280;
}

.container {
  max-width: 760px;
  margin: 0 auto;
  padding: 0 24px 40px;
}
</style>
