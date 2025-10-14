import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getPostById, getUserById, getPostsByUserId } from '@/api/posts'
import { Post, User } from '@/types'
import { postImageUrl } from '@/utils/images'
import LikeButton from '@/components/LikeButton'
import ShareButton from '@/components/ShareButton'
import Comments from '@/components/Comments'
import SkeletonDetails from '@/components/SkeletonDetails'
import PostCard from '@/components/PostCard'
import ReadingProgress from '@/components/ReadingProgress'
import BookmarkButton from '@/components/BookmarkButton'
import { useCommentsCount } from '@/hooks/useCommentsCount'

export default function PostDetails() {
  const { id } = useParams()
  const [post, setPost] = useState<Post | null>(null)
  const [author, setAuthor] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [related, setRelated] = useState<Post[]>([])
  const { count: commentsCount } = useCommentsCount(post?.id ?? 0)

  useEffect(() => {
    let cancelled = false
    if (!id) return

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const p = await getPostById(Number(id))
        if (cancelled) return
        setPost(p)
        const u = await getUserById(p.userId)
        if (cancelled) return
        setAuthor(u)
        // related posts by same author (exclude current)
        const others = await getPostsByUserId(p.userId)
        if (cancelled) return
        setRelated(others.filter((op) => op.id !== p.id).slice(0, 6))
      } catch (e) {
        console.error(e)
        if (!cancelled) setError('Failed to load post.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) return <SkeletonDetails />
  if (error) return <div className="text-red-600 bg-red-50 border border-red-200 p-3 rounded">{error}</div>
  if (!post) return <div>Post not found.</div>

  return (
    <article className="space-y-4">
      <ReadingProgress />
      <Link to="/" className="text-brand-700 hover:underline">← Back to Home</Link>
      <div id="article-content" className="overflow-hidden rounded-lg border bg-white dark:bg-gray-950 max-h-[70vh] overflow-y-auto">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={postImageUrl(post.id, 1200, 675)}
            alt="Post header"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-4 sm:p-6 space-y-4">
          <header className="space-y-2">
            <h1 className="text-3xl font-bold leading-tight">{post.title}</h1>
            {author && (
              <div className="text-sm text-gray-700 flex flex-wrap items-center gap-2">
                <span>By <Link to={`/authors/${author.id}`} className="font-medium text-brand-700 hover:underline">{author.name}</Link></span>
                {author.company?.name && <span>• {author.company.name}</span>}
                {author.website && (
                  <>
                    <span>•</span>
                    <a className="text-brand-700 hover:underline" href={`https://${author.website}`} target="_blank" rel="noreferrer">{author.website}</a>
                  </>
                )}
              </div>
            )}
          </header>
          <div className="flex items-center gap-2 flex-wrap">
            <LikeButton postId={post.id} />
            <button
              onClick={() => document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm border hover:bg-gray-100 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="View comments"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3h6.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-3 4.5l-3-1.5-2.25 2.25" />
              </svg>
              <span className="tabular-nums text-gray-700 dark:text-gray-300">{commentsCount == null ? '…' : commentsCount}</span>
            </button>
            <ShareButton postId={post.id} title={post.title} />
            <BookmarkButton postId={post.id} />
          </div>
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="whitespace-pre-line">{post.body}</p>
          </div>
        </div>
      </div>

      <Comments postId={post.id} />

      {related.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">More from this author</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((rp) => (
              <li key={rp.id}><PostCard post={rp} /></li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
