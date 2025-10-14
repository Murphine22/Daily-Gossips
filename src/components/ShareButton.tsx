import { useState } from 'react'
import { useToast } from '@/contexts/ToastContext'

type Props = { postId: number; title: string }

export default function ShareButton({ postId, title }: Props) {
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? `${window.location.origin}/posts/${postId}` : ''
  const { show } = useToast()

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        show({ variant: 'success', message: 'Shared successfully' })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 1200)
        show({ variant: 'success', message: 'Link copied to clipboard' })
      } else {
        window.open(url, '_blank')
      }
    } catch (e) {
      // cancelled or failed
    }
  }

  return (
    <div className="relative inline-block">
      <button
        onClick={share}
        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500"
        aria-label="Share this post"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186a2.25 2.25 0 112.25 2.25m-2.25-2.25V8.25a2.25 2.25 0 012.25-2.25h7.5m-9.75 9.75v1.5a2.25 2.25 0 002.25 2.25h7.5m0-15l-3 3m3-3l-3-3m3 3H9.75" />
        </svg>
      </button>
      {copied && (
        <span
          role="status"
          aria-live="polite"
          className="absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-gray-900 text-white text-xs px-2 py-1 shadow transition-opacity animate-fade-in"
        >
          Copied!
        </span>
      )}
    </div>
  )
}
