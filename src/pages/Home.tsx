import { useEffect, useMemo, useRef, useState } from 'react'
import { getPostsPage } from '@/api/posts'
import { Post } from '@/types'
import PostCard from '@/components/PostCard'
import SearchBar from '@/components/SearchBar'
import SkeletonCard from '@/components/SkeletonCard'
import AdCarousel from '@/components/AdCarousel'
import { CATEGORIES, getCategoryForPost } from '@/utils/categories'
import FeedItem from '@/components/FeedItem'
import BookmarkButton from '@/components/BookmarkButton'
import { postImageUrl } from '@/utils/images'

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const [supportsIO, setSupportsIO] = useState<boolean>(true)

  useEffect(() => {
    let cancelled = false
    async function loadFirst() {
      setLoading(true)
      setError(null)
      try {
        const data = await getPostsPage(1, 12)
        if (cancelled) return
        setPosts(data)
        setPage(1)
        setHasMore(data.length > 0)
      } catch (e) {
        console.error(e)
        if (!cancelled) setError('Failed to fetch posts. Please try again.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    loadFirst()
    return () => {
      cancelled = true
    }
  }, [])

  // Feature detect IntersectionObserver for progressive enhancement
  useEffect(() => {
    setSupportsIO(typeof window !== 'undefined' && 'IntersectionObserver' in window)
  }, [])

  // Infinite scroll observer
  useEffect(() => {
    if (!hasMore || loading || loadingMore) return
    const el = sentinelRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        const first = entries[0]
        if (first.isIntersecting) {
          void loadMore()
        }
      },
      { rootMargin: '200px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sentinelRef.current, hasMore, loading, loadingMore])

  async function loadMore() {
    if (loadingMore) return
    setLoadingMore(true)
    try {
      const nextPage = page + 1
      const data = await getPostsPage(nextPage, 12)
      setPosts((p) => [...p, ...data])
      setPage(nextPage)
      setHasMore(data.length > 0)
    } catch (e) {
      console.error(e)
    } finally {
      setLoadingMore(false)
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) => p.title.toLowerCase().includes(q))
  }, [posts, query])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-semibold">Advertisements</h1>
        <SearchBar value={query} onChange={setQuery} placeholder="Search by title..." />
      </div>

      <AdCarousel />

      {/* Featured Hero */}
      {!loading && !error && !query && posts.length > 0 && (
        <section className="overflow-hidden rounded-xl border bg-white">
          <div className="relative">
            <img src={postImageUrl(posts[0].id, 1280, 640)} alt="Featured" className="w-full h-64 sm:h-80 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white space-y-3">
              <div className="flex items-center gap-2">
                <span className="inline-block rounded-full bg-white/20 text-white text-xs px-2 py-1 border border-white/30">{getCategoryForPost(posts[0])}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight drop-shadow">{posts[0].title}</h2>
              <div className="flex items-center gap-2">
                <a href={`/posts/${posts[0].id}`} className="inline-block px-4 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700">Read Featured</a>
                <div className="[&>*]:!text-white [&>button]:border-white/40">
                  <BookmarkButton postId={posts[0].id} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {loading && (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i}><SkeletonCard /></li>
          ))}
        </ul>
      )}

      {error && (
        <div className="text-red-600 bg-red-50 border border-red-200 p-3 rounded">{error}</div>
      )}

      {/* When searching, show a single Results list */}
      {!loading && !error && query && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Search Results</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((post) => (
              <li key={post.id}><PostCard post={post} /></li>
            ))}
          </ul>
        </section>
      )}

      {/* When not searching, render sections */}
      {!loading && !error && !query && (
        <div className="space-y-10">
          {/* Latest News (excluding hero) */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Latest News</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {posts.slice(1, 7).map((post) => (
                <li key={post.id}><PostCard post={post} /></li>
              ))}
            </ul>
          </section>

          {/* Category sections without duplicates */}
          {(() => {
            const used = new Set<number>(posts.slice(0, 7).map((p) => p.id))
            const byCategory = CATEGORIES.map((cat) => ({
              cat,
              items: posts.filter((p) => getCategoryForPost(p) === cat && !used.has(p.id)).slice(0, 6),
            }))
            byCategory.forEach(({ items }) => items.forEach((p) => used.add(p.id)))
            const older = posts.filter((p) => !used.has(p.id)).slice(0, 12)
            return (
              <>
                {byCategory.map(({ cat, items }) => (
                  items.length > 0 && (
                    <section className="space-y-3" key={cat}>
                      <h2 className="text-xl font-semibold">{cat}</h2>
                      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {items.map((post) => (
                          <li key={post.id}><PostCard post={post} /></li>
                        ))}
                      </ul>
                    </section>
                  )
                ))}
                {older.length > 0 && (
                  <section className="space-y-3">
                    <h2 className="text-xl font-semibold">Older Posts</h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {older.map((post) => (
                        <li key={post.id}><FeedItem post={post} /></li>
                      ))}
                    </ul>
                  </section>
                )}
              </>
            )
          })()}
        </div>
      )}

      {!loading && hasMore && !query && supportsIO && (
        <div ref={sentinelRef} aria-hidden="true" />
      )}

      {loadingMore && !query && (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <li key={i}><SkeletonCard /></li>
          ))}
        </ul>
      )}

      {!loading && !hasMore && !query && (
        <div className="text-center text-sm text-gray-500">You have reached the end.</div>
      )}

      {!loading && hasMore && !query && !supportsIO && (
        <div className="flex justify-center">
          <button
            onClick={() => void loadMore()}
            className="px-4 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  )
}
