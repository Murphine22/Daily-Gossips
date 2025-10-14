import { useEffect, useState } from 'react'

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById('article-content')
      if (!el) return setProgress(0)
      const total = el.scrollHeight - el.clientHeight
      const scrolled = el.scrollTop
      const pct = total > 0 ? Math.min(100, Math.max(0, (scrolled / total) * 100)) : 0
      setProgress(pct)
    }
    const el = document.getElementById('article-content')
    if (el) el.addEventListener('scroll', onScroll, { passive: true })
    return () => { if (el) el.removeEventListener('scroll', onScroll as any) }
  }, [])

  return (
    <div className="sticky top-0 z-10 h-1 w-full bg-gray-200 rounded">
      <div className="h-1 bg-brand-600 rounded transition-[width] duration-150" style={{ width: `${progress}%` }} />
    </div>
  )
}
