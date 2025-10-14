import { useEffect, useMemo, useState } from 'react'

const baseMessages = [
  'Discover your next favorite tool!',
  'Boost your productivity today.',
  'Upgrade your workflow with modern web tools.',
  'Learning React? Try these resources.',
  'Ship faster with solid foundations.',
]

export default function AdCarousel() {
  const [index, setIndex] = useState(0)
  const items = useMemo(() => {
    // Shuffle copy to ensure varied sequences per mount
    const copy = [...baseMessages]
    return copy.map((msg, i) => ({ msg, img: `https://picsum.photos/seed/ad-${i + Math.floor(Math.random()*1000)}/1200/200` }))
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 4000)
    return () => clearInterval(id)
  }, [items.length])

  const current = items[index]

  return (
    <aside
      role="complementary"
      aria-label="Sponsored banner"
      className="overflow-hidden rounded-md border bg-white dark:bg-gray-950"
    >
      <div className="relative w-full h-40 sm:h-48 overflow-hidden" aria-live="polite">
        <img src={current.img} alt="Advertisement" className="w-full h-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-black/40 text-white text-sm px-3 py-2 flex items-center justify-between gap-3">
          <span>{current.msg}</span>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-block px-3 py-1 rounded bg-brand-600 text-white hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
            aria-label="Learn more about this sponsor"
          >
            Learn more
          </a>
        </div>
      </div>
      <div className="flex items-center gap-1 p-2 justify-center" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === index ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-700'}`} />
        ))}
      </div>
    </aside>
  )
}
