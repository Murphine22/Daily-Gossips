import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useToast } from '@/contexts/ToastContext'

export default function BookmarkButton({ postId }: { postId: number }) {
  const [bookmarks, setBookmarks] = useLocalStorage<number[]>('bookmarks', [])
  const saved = bookmarks.includes(postId)
  const { show } = useToast()

  const toggle = () => {
    setBookmarks((prev) => {
      const next = prev.includes(postId) ? prev.filter((id) => id !== postId) : [postId, ...prev]
      show({
        variant: 'success',
        message: next.includes(postId) ? 'Saved to bookmarks' : 'Removed from bookmarks',
      })
      return next
    })
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? 'Remove bookmark' : 'Save bookmark'}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm border focus:outline-none focus:ring-2 focus:ring-brand-500 active:scale-95 ${saved ? 'bg-yellow-50 border-yellow-200 text-yellow-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} className="h-5 w-5 text-yellow-600" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21l-7.5-3-7.5 3V5.507c0-1.108.807-2.057 1.907-2.185a48.507 48.507 0 0110.186 0z" />
      </svg>
    </button>
  )
}
