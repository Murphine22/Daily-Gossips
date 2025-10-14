import { useEffect, useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { getPostById } from '@/api/posts'
import { Post } from '@/types'
import PostCard from '@/components/PostCard'

export default function Bookmarks() {
  const [ids] = useLocalStorage<number[]>('bookmarks', [])
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      const res: Post[] = []
      for (const id of ids) {
        try {
          const p = await getPostById(id)
          if (!cancelled) res.push(p)
        } catch {}
      }
      if (!cancelled) setPosts(res)
      if (!cancelled) setLoading(false)
    }
    load()
    return () => { cancelled = true }
  }, [ids])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">My Bookmarks</h1>
      {loading ? (
        <div className="text-sm text-gray-600">Loading bookmarks…</div>
      ) : posts.length === 0 ? (
        <div className="text-sm text-gray-600">No bookmarks yet.</div>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((p) => (
            <li key={p.id}><PostCard post={p} /></li>
          ))}
        </ul>
      )}
    </div>
  )
}
