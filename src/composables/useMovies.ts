import { ref } from 'vue'
import type { Movie } from '../types'

const KEY = 'movies'

/** 新增时 rating / watched 可缺省，内部补默认值 */
type NewMovie = Omit<Movie, 'id'> & { rating?: number; watched?: boolean }

/**
 * 组合式函数：维护本地影片列表，新增 / 删除后写回 localStorage。
 * 对应实验五 T2：组合式函数与类型契约。
 */
export function useMovies() {
  const list = ref<Movie[]>([])

  function save() {
    localStorage.setItem(KEY, JSON.stringify(list.value))
  }

  function add(input: NewMovie): Movie {
    const movie: Movie = { id: Date.now(), rating: 0, watched: false, ...input }
    list.value.push(movie)
    save()
    return movie
  }

  function remove(id: number): boolean {
    const before = list.value.length
    list.value = list.value.filter((m) => m.id !== id)
    save()
    return list.value.length < before
  }

  return { list, add, remove }
}
