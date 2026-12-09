import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import MovieList from './MovieList.vue'
import { fetchMovies } from '../api/movies'

vi.mock('../api/movies')

describe('MovieList', () => {
  beforeEach(() => vi.resetAllMocks())

  it('成功时渲染列表', async () => {
    vi.mocked(fetchMovies).mockResolvedValue([
      { id: 1, title: '无间道', year: 2002, rating: 9.3, watched: true },
    ])
    const wrapper = mount(MovieList)
    await flushPromises()
    expect(wrapper.findAll('[data-test="item"]')).toHaveLength(1)
    expect(wrapper.text()).toContain('无间道')
  })

  it('失败时显示错误提示', async () => {
    vi.mocked(fetchMovies).mockRejectedValue(new Error('boom'))
    const wrapper = mount(MovieList)
    await flushPromises()
    expect(wrapper.get('[data-test="error"]').text()).toContain('加载失败')
  })
})
