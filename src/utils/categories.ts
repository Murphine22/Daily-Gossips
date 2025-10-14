import { Post } from '@/types'

export const CATEGORIES = [
  'Technology News',
  'Medical',
  'Military',
  'Finance',
  'Sports',
] as const

export type Category = typeof CATEGORIES[number]

export function getCategoryForPost(p: Post): Category {
  // Deterministic mapping using id to simulate categories
  const idx = p.id % CATEGORIES.length
  return CATEGORIES[idx]
}
