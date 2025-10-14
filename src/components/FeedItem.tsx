import { Link } from 'react-router-dom'
import { Post } from '@/types'

function excerpt(text: string, len = 140) {
  if (text.length <= len) return text
  return text.slice(0, len).trim() + '…'
}

export default function FeedItem({ post }: { post: Post }) {
  return (
    <article className="border rounded-md bg-white dark:bg-gray-950 p-4 hover:shadow-sm transition-shadow">
      <h3 className="font-semibold text-base mb-1">
        <Link to={`/posts/${post.id}`} className="hover:underline">
          {post.title}
        </Link>
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{excerpt(post.body)}</p>
      <div className="flex items-center gap-3">
        <Link
          to={`/posts/${post.id}`}
          className="inline-block px-3 py-1.5 text-sm rounded bg-brand-600 text-white hover:bg-brand-700"
        >
          Read More
        </Link>
      </div>
    </article>
  )
}
