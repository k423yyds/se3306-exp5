import { beforeEach } from 'vitest'

// 每个用例前清空本地存储，保证用例互不影响
beforeEach(() => {
  localStorage.clear()
})
