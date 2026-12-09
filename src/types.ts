/** 观影清单数据模型（对应实验五 Lab 2） */
export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  watched: boolean
}

/** 新增表单用：去掉 id 和 watched */
export type MovieDraft = Omit<Movie, 'id' | 'watched'>

/** 列表摘要用：只要标题和年份 */
export type MovieSummary = Pick<Movie, 'title' | 'year'>

/** 卡片尺寸只允许这三档（对应 Lab 3 的 size 联合类型） */
export type MovieSize = 'sm' | 'md' | 'lg'
