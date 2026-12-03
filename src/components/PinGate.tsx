import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { site } from '../data/content'

const PIN = '0807'
const STORAGE_KEY = 'bf-site-unlock'

type Props = {
  children: ReactNode
}

function isUnlocked(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function PinGate({ children }: Props) {
  const [unlocked, setUnlocked] = useState(false)
  const [ready, setReady] = useState(false)
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setUnlocked(isUnlocked())
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready && !unlocked) {
      inputRef.current?.focus()
    }
  }, [ready, unlocked])

  if (!ready) {
    return (
      <div className="fixed inset-0 z-[100] bg-bg" aria-busy="true" aria-label="Loading" />
    )
  }

  if (unlocked) {
    return children
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (value.trim() === PIN) {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        /* ignore */
      }
      setError(false)
      setUnlocked(true)
      return
    }
    setError(true)
    setValue('')
    inputRef.current?.focus()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-bg">
      <div className="pink-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="grid-faint pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md px-6 text-center">
        <p className="font-serif text-3xl tracking-wide text-text">{site.initials}</p>
        <h1 className="font-serif mt-6 text-[clamp(1.8rem,5vw,2.4rem)] leading-tight tracking-[-0.02em]">
          Enter the code to continue
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text/60">
          This site is private. Fill in the PIN to view {site.name}’s portfolio.
        </p>

        <form onSubmit={submit} className="mt-10">
          <label htmlFor="site-pin" className="sr-only">
            Access PIN
          </label>
          <input
            ref={inputRef}
            id="site-pin"
            name="pin"
            type="password"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={8}
            value={value}
            onChange={(e) => {
              setError(false)
              setValue(e.target.value.replace(/\D/g, '').slice(0, 8))
            }}
            className={`w-full border bg-bg/80 px-4 py-3.5 text-center font-serif text-2xl tracking-[0.45em] text-text outline-none transition-colors ${
              error
                ? 'border-red-400/70 focus:border-red-400'
                : 'border-accent/30 focus:border-accent'
            }`}
            placeholder="••••"
            aria-invalid={error}
            aria-describedby={error ? 'pin-error' : undefined}
          />
          {error && (
            <p id="pin-error" className="mt-3 text-sm text-red-500/90" role="alert">
              That code isn’t right. Try again.
            </p>
          )}
          <button
            type="submit"
            className="mt-6 w-full border border-accent/35 bg-primary/70 px-6 py-3.5 text-sm tracking-[0.16em] text-text uppercase transition-colors hover:bg-primary"
          >
            Enter
          </button>
        </form>
      </div>
    </div>
  )
}
