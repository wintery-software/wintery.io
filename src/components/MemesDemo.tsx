import { useEffect, useState } from 'react'

// A live Claude Code exchange: the request types itself, the spinner runs, the answer lands.
const ROUNDS = [
  { ask: 'make this 100x faster', answer: 'hell no', secs: 2 },
  { ask: 'fix all the bugs', answer: 'no', secs: 4 },
  { ask: 'rewrite it in rust', answer: 'absolutely not', secs: 3 },
  { ask: 'center this div', answer: 'hell no', secs: 7 },
  { ask: 'ship it on friday', answer: 'not happening', secs: 1 },
]

// Claude Code's own spinner frames, played forward then back.
const BASE = ['·', '✢', '*', '✶', '✻', '✽']
const FRAMES = [...BASE, ...BASE.slice(1, -1).reverse()]

type Phase = 'typing' | 'thinking' | 'done'

function clock() {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export default function MemesDemo() {
  const [round, setRound] = useState(0)
  const [typed, setTyped] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')
  const [frame, setFrame] = useState(0)
  const [time, setTime] = useState('')
  const r = ROUNDS[round]

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(r.ask.length)
      setTime(clock())
      setPhase('done')
      return
    }
    let t: number
    if (phase === 'typing') {
      if (typed < r.ask.length) t = window.setTimeout(() => setTyped(typed + 1), 45 + Math.random() * 60)
      else t = window.setTimeout(() => setPhase('thinking'), 450)
    } else if (phase === 'thinking') {
      t = window.setTimeout(() => { setTime(clock()); setPhase('done') }, 1700)
    } else {
      t = window.setTimeout(() => {
        setRound((round + 1) % ROUNDS.length)
        setTyped(0)
        setPhase('typing')
      }, 2600)
    }
    return () => clearTimeout(t)
  }, [phase, typed, round, r.ask.length])

  useEffect(() => {
    if (phase !== 'thinking') return
    const t = window.setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), 120)
    return () => clearInterval(t)
  }, [phase])

  return (
    <div
      aria-label={`> ${r.ask} — ${r.answer}`}
      role="img"
      className="w-full max-w-[640px] rounded-2xl bg-[#141011] px-5 pt-5 pb-4 text-left font-mono text-[clamp(12px,1.5vw,15px)] leading-[1.65] text-[#f4f4f4] shadow-[0_24px_60px_-20px_rgba(20,16,17,0.55)]"
    >
      <div className="-mx-2 mb-3 truncate rounded-[3px] bg-[#3b3a3a] px-2">
        <span className="text-[#8f8f8f]">&gt; </span>
        {r.ask.slice(0, typed)}
        {phase === 'typing' && <span className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.18em] bg-[#f4f4f4]" />}
      </div>
      <div className="h-[1.65em] truncate">
        {phase === 'thinking' && (
          <span className="text-[#d97757]">
            {FRAMES[frame]} <span className="text-[#f4f4f4]">Churning…</span>
          </span>
        )}
        {phase === 'done' && <>● {r.answer}</>}
      </div>
      <div className="mt-3 h-[1.65em] truncate text-[#a3a3a3]">
        {phase === 'done' && <>✻ Churned for {r.secs}s · done {time}</>}
      </div>
    </div>
  )
}
