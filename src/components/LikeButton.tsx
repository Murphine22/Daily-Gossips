import { useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { persistLike } from '@/api/persistence'

type Props = { postId: number }

export default function LikeButton({ postId }: Props) {
  const [likes, setLikes] = useLocalStorage<Record<number, number>>('likes', {})
  const [liked, setLiked] = useLocalStorage<Record<number, boolean>>('liked', {})
  const [pulse, setPulse] = useState(false)

  // Seed a base like count per post for realism (stable per post)
  const base = useMemo(() => (postId * 73) % 120 + 5, [postId])
  const userLikes = likes[postId] ?? 0
  const total = base + userLikes + (liked[postId] ? 1 : 0)

  useEffect(() => {
    if (pulse) {
      const t = setTimeout(() => setPulse(false), 250)
      return () => clearTimeout(t)
    }
  }, [pulse])

  const toggle = () => {
    setLiked((prev) => ({ ...prev, [postId]: !prev[postId] }))
    setLikes((prev) => {
      const next = { ...prev }
      next[postId] = (next[postId] ?? 0) + 1
      void persistLike(postId, next[postId])
      return next
    })
    setPulse(true)
  }

  return (
    <button
      onClick={toggle}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm border focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors active:scale-95 ${liked[postId] ? 'bg-rose-50 border-rose-200' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
      aria-pressed={!!liked[postId]}
      aria-label={liked[postId] ? 'Unlike this post' : 'Like this post'}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={liked[postId] ? 'currentColor' : 'none'} className={`h-5 w-5 text-rose-600 ${pulse ? 'animate-ping' : ''}`} stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.136-4.5-4.772-4.5-1.596 0-3.012.753-3.978 1.94C11.284 4.503 9.868 3.75 8.272 3.75 5.636 3.75 3.5 5.765 3.5 8.25c0 2.482 1.688 4.61 3.989 6.756a25.18 25.18 0 004.244 3.17c.128.072.255.143.383.212.128-.07.255-.14.383-.212a25.18 25.18 0 004.244-3.17C19.312 12.86 21 10.732 21 8.25z" />
      </svg>
      <span aria-live="polite" className="tabular-nums text-gray-700">{total}</span>
    </button>
  )
}
