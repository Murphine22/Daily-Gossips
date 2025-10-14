import { Link } from 'react-router-dom'
import { Post } from '@/types'
import { postImageUrl } from '@/utils/images'
import LikeButton from '@/components/LikeButton'
import ShareButton from '@/components/ShareButton'
import { useCommentsCount } from '@/hooks/useCommentsCount'
import { getCategoryForPost } from '@/utils/categories'
import BookmarkButton from '@/components/BookmarkButton'

function excerpt(text: string, len = 80) {
  if (text.length <= len) return text
  return text.slice(0, len).trim() + '…'
}

export default function PostCard({ post }: { post: Post }) {
  const { count } = useCommentsCount(post.id)
  const cat = getCategoryForPost(post)
  return (
    <div className="group h-full bg-white dark:bg-gray-950 border rounded-lg overflow-hidden flex flex-col transition-shadow hover:shadow-lg">
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={postImageUrl(post.id, 800, 450)}
          alt="Post cover"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 tracking-tight group-hover:underline underline-offset-2 decoration-brand-400">
          {post.title}
          </h3>
          <span className="shrink-0 inline-block rounded-full bg-brand-50 text-brand-700 text-xs px-2 py-1 border border-brand-100">{cat}</span>
        </div>
        <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{excerpt(post.body, 90)}</p>
        <div className="mt-4 flex items-center justify-between gap-2 flex-wrap">
          <Link
            to={`/posts/${post.id}`}
            className="inline-block px-3 py-2 text-sm rounded bg-brand-600 text-white hover:bg-brand-700"
          >
            Read More
          </Link>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <LikeButton postId={post.id} />
            <Link
              to={`/posts/${post.id}#comments`}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 border hover:bg-gray-100 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="View comments"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3h6.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-3 4.5l-3-1.5-2.25 2.25" />
              </svg>
              <span className="tabular-nums text-gray-700">{count == null ? '…' : count}</span>
            </Link>
            <ShareButton postId={post.id} title={post.title} />
            <BookmarkButton postId={post.id} />
          </div>
        </div>
      </div>
    </div>
  )
}
