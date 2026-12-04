import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const PIN = '0807'
const STORAGE_KEY = 'bf-site-unlock'
const SITE_NAME = 'Blerta Ferati'
const SITE_INITIALS = 'BF'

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
  const [unlocked, setUnlocked] = useState(isUnlocked)
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!unlocked) {
      inputRef.current?.focus()
    }
  }, [unlocked])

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
    <div className="bf-pin">
      <div className="bf-pin__glow" aria-hidden="true" />
      <div className="bf-pin__grid" aria-hidden="true" />

      <div className="bf-pin__panel">
        <p className="bf-pin__initials">{SITE_INITIALS}</p>
        <h1 className="bf-pin__title">Enter the code to continue</h1>
        <p className="bf-pin__copy">
          This site is private. Fill in the PIN to view {SITE_NAME}’s portfolio.
        </p>

        <form onSubmit={submit} className="bf-pin__form">
          <label htmlFor="site-pin" className="bf-pin__sr">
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
            className={`bf-pin__input${error ? ' bf-pin__input--error' : ''}`}
            placeholder="••••"
            aria-invalid={error}
            aria-describedby={error ? 'pin-error' : undefined}
          />
          {error && (
            <p id="pin-error" className="bf-pin__error" role="alert">
              That code isn’t right. Try again.
            </p>
          )}
          <button type="submit" className="bf-pin__submit">
            Enter
          </button>
        </form>
      </div>
    </div>
  )
}
