import { useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useToast } from '@/contexts/ToastContext'

type Comment = {
  id: string
  author: string
  body: string
  createdAt: number
}

type Props = { postId: number }

export default function Comments({ postId }: Props) {
  const storageKey = `comments:${postId}`
  const draftKey = `comments:draft:${postId}`
  const seededKey = `comments:seeded:${postId}`

  const [comments, setComments] = useLocalStorage<Comment[]>(storageKey, [])
  const [draft, setDraft] = useLocalStorage<string>(draftKey, '')
  const [author, setAuthor] = useLocalStorage<string>('comments:author', '')
  const [error, setError] = useState<string | null>(null)
  const [seeded, setSeeded] = useLocalStorage<boolean>(seededKey, false)
  const { show } = useToast()

  const canPost = useMemo(() => author.trim().length > 0 && draft.trim().length > 0, [author, draft])

  useEffect(() => {
    setError(null)
  }, [draft, author])

  useEffect(() => {
    if (seeded || comments.length > 0) return
    const names = ['Amelia', 'Noah', 'Olivia', 'Liam', 'Emma', 'Ava', 'Sophia', 'Mason', 'Isabella', 'Lucas']
    const bodies = [
      'Amazing read! Learned a lot from this.',
      'Thanks for sharing these insights.',
      'I have a slightly different take on this…',
      'Could you elaborate more on the third point?',
      'This is exactly what I needed today.',
      'Great write-up. Bookmarked!',
      'I tried this and it worked well.',
      'Concise and very helpful. Kudos!',
      'Interesting perspective. Following for more.',
      'Loved the examples you provided.',
    ]
    const now = Date.now()
    const n = 4 + Math.floor(Math.random() * 6) // 4-9 comments
    const seededComments: Comment[] = Array.from({ length: n }).map((_, i) => ({
      id: crypto.randomUUID(),
      author: names[(i * 3 + postId) % names.length],
      body: bodies[(i * 5 + postId) % bodies.length],
      createdAt: now - (i + 1) * 60 * 60 * 1000,
    }))
    setComments(seededComments)
    setSeeded(true)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId])

  const publish = () => {
    if (!canPost) {
      setError('Please enter your name and a comment before posting.')
      return
    }
    const c: Comment = {
      id: crypto.randomUUID(),
      author: author.trim(),
      body: draft.trim(),
      createdAt: Date.now(),
    }
    setComments([c, ...comments])
    setDraft('')
    show({ variant: 'success', message: 'Comment posted' })
  }

  return (
    <section id="comments" className="space-y-3">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs border">💬</span>
        Comments
      </h3>

      <div className="space-y-2">
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Your name"
          className="w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900"
        />
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a comment..."
          rows={3}
          className="w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-900"
        />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <div className="flex items-center gap-2">
          <button
            onClick={publish}
            className="inline-flex items-center gap-2 rounded-md bg-brand-600 text-white px-3 py-2 text-sm hover:bg-brand-700"
          >
            Post Comment
          </button>
          {draft && (
            <span className="text-xs text-gray-500">Draft saved</span>
          )}
        </div>
      </div>

      <ul className="space-y-3">
        {comments.map((c) => (
          <li key={c.id} className="border rounded-md p-3 bg-white">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium text-gray-900">{c.author}</span>
              {' • '}
              <time dateTime={new Date(c.createdAt).toISOString()}>{new Date(c.createdAt).toLocaleString()}</time>
            </div>
            <p className="mt-1 whitespace-pre-line">{c.body}</p>
          </li>
        ))}
        {comments.length === 0 && (
          <li className="text-sm text-gray-500">No comments yet. Be the first to comment.</li>
        )}
      </ul>
    </section>
  )
}
