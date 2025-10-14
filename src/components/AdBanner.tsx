type Props = { className?: string }

const messages = [
  'Discover your next favorite tool!',
  'Boost your productivity today.',
  'Upgrade your workflow with modern web tools.',
  'Learning React? Try these resources.',
]

export default function AdBanner({ className = '' }: Props) {
  const idx = Math.floor(Math.random() * messages.length)
  const msg = messages[idx]
  const img = `https://picsum.photos/seed/ad-${idx}/1200/200`

  return (
    <aside
      role="complementary"
      aria-label="Sponsored banner"
      className={`overflow-hidden rounded-md border bg-white dark:bg-gray-950 ${className}`}
    >
      <div className="w-full h-40 sm:h-48 overflow-hidden">
        <img src={img} alt="Advertisement" className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-3 text-sm text-gray-700 dark:text-gray-300 flex items-center justify-between gap-3">
        <span>{msg}</span>
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="inline-block px-3 py-1 rounded bg-brand-600 text-white hover:bg-brand-700"
          aria-label="Learn more about this sponsor"
        >
          Learn more
        </a>
      </div>
    </aside>
  )
}
