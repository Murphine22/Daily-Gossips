import { useEffect } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'

export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  return (
    <button
      aria-label="Toggle dark mode"
      aria-pressed={theme === 'dark'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
    >
      <span className="hidden sm:inline">{theme === 'dark' ? 'Dark' : 'Light'} </span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
      >
        {theme === 'dark' ? (
          <path d="M21.752 15.002A9.718 9.718 0 0112 21.75a9.75 9.75 0 01-8.485-14.63.75.75 0 011.234.832A8.25 8.25 0 0012 20.25c3.487 0 6.476-2.086 7.774-5.082a.75.75 0 011.978-.166z" />
        ) : (
          <path d="M12 18.75a6.75 6.75 0 100-13.5 6.75 6.75 0 000 13.5zm0 3.75a.75.75 0 01-.75-.75V21a.75.75 0 011.5 0v.75a.75.75 0 01-.75.75zM3 12.75a.75.75 0 01-.75-.75v-.75a.75.75 0 011.5 0v.75A.75.75 0 013 12.75zm18 .75a.75.75 0 01-.75-.75v-.75a.75.75 0 011.5 0v.75a.75.75 0 01-.75.75zM5.47 19.53a.75.75 0 01-1.06 0l-.53-.53a.75.75 0 111.06-1.06l.53.53a.75.75 0 010 1.06zm14.12-14.12a.75.75 0 01-1.06 0l-.53-.53a.75.75 0 111.06-1.06l.53.53a.75.75 0 010 1.06zM18.53 19.53a.75.75 0 01-1.06 0l-.53-.53a.75.75 0 111.06-1.06l.53.53a.75.75 0 010 1.06zM6.53 4.47a.75.75 0 01-1.06 0l-.53-.53A.75.75 0 116 2.88l.53.53a.75.75 0 010 1.06z" />
        )}
      </svg>
    </button>
  )
}
