import { useEffect, useState } from 'react'

export function useCommentsCount(postId: number) {
  const [count, setCount] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setCount(null)
    setError(null)
    try {
      // Stable seeded base per post
      const base = (postId * 97) % 120 + 3
      // Include any locally stored comments for this post
      const key = `comments:${postId}`
      const stored = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
      const userCount = stored ? (JSON.parse(stored) as Array<unknown>).length : 0
      if (!cancelled) setCount(base + userCount)
    } catch (e) {
      if (!cancelled) setError('Failed to load comments')
    }
    return () => {
      cancelled = true
    }
  }, [postId])

  return { count, error }
}
