// 实验五 Lab 1：类型基础（TS Playground 题目的本地落地）

// ① 给变量标类型
let movieTitle: string = '哪吒之魔童闹海'
let year: number = 2025
let watched: boolean = false

// ② 数组
const tags: string[] = ['动画', '神话', '合家欢']

// ③ 联合类型：状态只允许这三种
type Status = 'idle' | 'loading' | 'done'
let status: Status = 'idle'

// ④ 函数：参数与返回值
function formatYear(y: number): string {
  return y + ' 年'
}

// ⑤ 可选参数 + 默认值（泛型保证返回元素类型与入参一致）
function topN<T>(list: T[], n: number = 3): T[] {
  return list.slice(0, n)
}

export { movieTitle, year, watched, tags, status, formatYear, topN }
