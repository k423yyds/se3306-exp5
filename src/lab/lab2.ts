import type { Movie } from '../types'

/** 返回已看影片，不改变入参数组 */
export function filterWatched(list: Movie[]): Movie[] {
  return list.filter((m) => m.watched)
}

/** 按评分从高到低排序，返回新数组，原数组顺序不变 */
export function sortByRating(list: Movie[]): Movie[] {
  return [...list].sort((a, b) => b.rating - a.rating)
}
