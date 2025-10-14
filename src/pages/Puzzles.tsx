import { useEffect, useMemo, useState } from 'react'

const WORDS = ['react', 'router', 'component', 'types', 'tailwind', 'axios', 'context', 'hook', 'state', 'effect']

function shuffle(s: string) {
  const arr = s.split('')
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr.join('')
}

export default function Puzzles() {
  type Mode = 'scramble' | 'wordlink' | 'math'
  const [mode, setMode] = useState<Mode>('scramble')
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState<string | null>(null)
  const [timeLeft, setTimeLeft] = useState(60)
  const [disabled, setDisabled] = useState(false)

  const word = useMemo(() => WORDS[index % WORDS.length], [index])
  const scrambled = useMemo(() => {
    let s = shuffle(word)
    // Ensure it's not identical to the original
    if (s === word) s = shuffle(word)
    return s
  }, [word])

  // Word Link round generator
  const LINK_BANK: Record<string, string[]> = {
    react: ['jsx', 'hook', 'component', 'router', 'spring', 'kernel'],
    router: ['link', 'navigate', 'route', 'history', 'socket', 'ladder'],
    tailwind: ['utility', 'class', 'css', 'design', 'ocean', 'sail'],
    context: ['provider', 'global', 'state', 'value', 'desert', 'river'],
  }
  const linkBase = useMemo(() => Object.keys(LINK_BANK)[index % Object.keys(LINK_BANK).length], [index])
  const linkOptions = useMemo(() => {
    const correct = LINK_BANK[linkBase]
    // 3 correct, 3 distractors (already mixed in the bank values)
    const opts = [...correct]
    // Basic shuffle
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[opts[i], opts[j]] = [opts[j], opts[i]]
    }
    return opts.slice(0, 6)
  }, [linkBase])
  const [selectedLinks, setSelectedLinks] = useState<string[]>([])

  // Quick Math generator
  const [a, b, op] = useMemo(() => {
    const A = 1 + Math.floor(Math.random() * 19)
    const B = 1 + Math.floor(Math.random() * 19)
    const O: ('+' | '-')[] = ['+', '-']
    return [A, B, O[(index + 1) % 2]]
  }, [index])
  const correctMath = useMemo(() => (op === '+' ? a + b : a - b), [a, b, op])

  useEffect(() => {
    const id = setInterval(() => setTimeLeft((t) => (t > 0 ? t - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [])

  const submit = () => {
    if (disabled || timeLeft === 0) return
    if (mode === 'scramble') {
      if (!input.trim()) return
      if (input.trim().toLowerCase() === word.toLowerCase()) {
        setScore((s) => s + 1)
        setMessage('✅ Correct!')
        setIndex((i) => i + 1)
        setInput('')
      } else {
        setMessage('❌ Try again')
      }
      setTimeout(() => setMessage(null), 900)
      return
    }
    if (mode === 'wordlink') {
      const correctSet = new Set(LINK_BANK[linkBase].slice(0, 3))
      const selected = new Set(selectedLinks)
      let gained = 0
      correctSet.forEach((w) => { if (selected.has(w)) gained += 1 })
      setScore((s) => s + gained)
      setMessage(gained >= 2 ? `✅ Nice! +${gained}` : `➖ +${gained}`)
      setDisabled(true)
      setTimeout(() => {
        setDisabled(false)
        setSelectedLinks([])
        setMessage(null)
        setIndex((i) => i + 1)
      }, 900)
      return
    }
    if (mode === 'math') {
      if (!input.trim()) return
      const val = Number(input.trim())
      if (!Number.isNaN(val) && val === correctMath) {
        setScore((s) => s + 1)
        setMessage('✅ Correct!')
      } else {
        setMessage(`❌ ${a} ${op} ${b} = ${correctMath}`)
      }
      setDisabled(true)
      setTimeout(() => {
        setDisabled(false)
        setInput('')
        setMessage(null)
        setIndex((i) => i + 1)
      }, 900)
    }
  }

  const skip = () => {
    if (disabled || timeLeft === 0) return
    setIndex((i) => i + 1)
    setInput('')
    setSelectedLinks([])
  }

  const reset = () => {
    setIndex(0)
    setInput('')
    setScore(0)
    setMessage(null)
    setTimeLeft(60)
    setSelectedLinks([])
    setDisabled(false)
  }

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Puzzle Arcade</h1>
        <div className="text-sm text-gray-700">Time left: <span aria-live="polite" className="font-semibold">{timeLeft}s</span></div>
      </header>

      <nav role="tablist" aria-label="Puzzle Modes" className="flex flex-wrap gap-2">
        {[
          { k: 'scramble', label: 'Word Scramble' },
          { k: 'wordlink', label: 'Word Link' },
          { k: 'math', label: 'Quick Math' },
        ].map((t) => (
          <button
            key={t.k}
            role="tab"
            aria-selected={mode === t.k}
            onClick={() => setMode(t.k as Mode)}
            className={`px-3 py-1.5 rounded-md text-sm border transition-colors ${mode === t.k ? 'bg-brand-600 text-white border-brand-600' : 'bg-white hover:bg-gray-100'}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {mode === 'scramble' && (
        <section role="tabpanel" className="space-y-3">
          <p className="text-sm text-gray-700">Unscramble the word. Earn 1 point per correct answer.</p>
          <div className="border rounded-lg bg-white p-4 flex flex-col sm:flex-row items-center gap-4">
            <div className="text-3xl font-bold tracking-widest">{scrambled}</div>
            <div className="flex-1 flex items-center gap-2">
              <input
                aria-label="Your guess"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={timeLeft === 0 || disabled}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Type your guess..."
                onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
              />
              <button onClick={submit} disabled={timeLeft === 0 || disabled} className="px-3 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-60">Submit</button>
              <button onClick={skip} disabled={timeLeft === 0 || disabled} className="px-3 py-2 rounded-md border hover:bg-gray-100 disabled:opacity-60">Skip</button>
            </div>
          </div>
          {message && <div className="text-sm" aria-live="polite">{message}</div>}
        </section>
      )}

      {mode === 'wordlink' && (
        <section role="tabpanel" className="space-y-3">
          <p className="text-sm text-gray-700">Select the words that are related to the base word to score points.</p>
          <div className="border rounded-lg bg-white p-4 space-y-4">
            <div className="text-sm">Base word:</div>
            <div className="text-2xl font-bold">{linkBase}</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {linkOptions.map((opt) => {
                const active = selectedLinks.includes(opt)
                return (
                  <button
                    key={opt}
                    onClick={() => setSelectedLinks((prev) => active ? prev.filter((x) => x !== opt) : [...prev, opt])}
                    disabled={timeLeft === 0 || disabled}
                    className={`px-3 py-2 rounded-md border text-sm transition-colors ${active ? 'bg-brand-50 border-brand-200 text-brand-800' : 'bg-white hover:bg-gray-100'}`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={submit} disabled={timeLeft === 0 || disabled} className="px-3 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-60">Submit</button>
              <button onClick={skip} disabled={timeLeft === 0 || disabled} className="px-3 py-2 rounded-md border hover:bg-gray-100 disabled:opacity-60">Skip</button>
            </div>
          </div>
          {message && <div className="text-sm" aria-live="polite">{message}</div>}
        </section>
      )}

      {mode === 'math' && (
        <section role="tabpanel" className="space-y-3">
          <p className="text-sm text-gray-700">Answer as many as you can. 1 point per correct answer.</p>
          <div className="border rounded-lg bg-white p-4 flex items-center gap-4">
            <div className="text-3xl font-bold tabular-nums">{a} {op} {b} =</div>
            <input
              aria-label="Your answer"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={timeLeft === 0 || disabled}
              className="w-40 px-3 py-2 border rounded-md"
              placeholder="Answer"
              onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
            />
            <button onClick={submit} disabled={timeLeft === 0 || disabled} className="px-3 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-60">Submit</button>
            <button onClick={skip} disabled={timeLeft === 0 || disabled} className="px-3 py-2 rounded-md border hover:bg-gray-100 disabled:opacity-60">Next</button>
          </div>
          {message && <div className="text-sm" aria-live="polite">{message}</div>}
        </section>
      )}

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700">Score: <span className="font-semibold" aria-live="polite">{score}</span></div>
        <button onClick={reset} className="px-3 py-2 rounded-md border hover:bg-gray-100">Reset</button>
      </div>

      {timeLeft === 0 && (
        <div className="p-4 border rounded-md bg-white">
          <div className="font-semibold mb-1">Time up!</div>
          <div className="text-sm text-gray-700">Your score: {score}</div>
          <button onClick={reset} className="mt-3 px-3 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700">Play again</button>
        </div>
      )}
    </div>
  )
}
