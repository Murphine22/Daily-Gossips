import { useEffect, useState } from 'react'

export default function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const time = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const date = now.toLocaleDateString()

  return (
    <div aria-live="polite" className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 whitespace-nowrap">
      <span className="hidden sm:inline mr-2">{date}</span>
      <time dateTime={now.toISOString()}>{time}</time>
    </div>
  )
}
