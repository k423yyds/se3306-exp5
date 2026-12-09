import type { Movie } from '../types'

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** 本地假数据，接口层保持异步签名，便于 T3 整体 mock 掉 */
const seed: Movie[] = [
  { id: 1, title: '肖申克的救赎', year: 1994, rating: 9.7, watched: true },
  { id: 2, title: '霸王别姬', year: 1993, rating: 9.6, watched: false },
  { id: 3, title: '无间道', year: 2002, rating: 9.3, watched: true },
  { id: 4, title: '大话西游', year: 1995, rating: 9.2, watched: false },
  { id: 5, title: '活着', year: 1994, rating: 9.3, watched: true },
]

/** 模拟一次远端取片，300ms 延迟后返回影片列表 */
export async function fetchMovies(): Promise<Movie[]> {
  await delay(300)
  return seed.map((movie) => ({ ...movie }))
}
