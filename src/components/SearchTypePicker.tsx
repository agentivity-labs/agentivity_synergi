'use client'

import { useEffect, useRef, useState } from 'react'
import type { SearchType } from '@/lib/marketplace'

const OPTIONS: { value: SearchType; label: string; line: string }[] = [
  { value: 'all', label: 'Everything', line: 'Solutions and VibeApps' },
  { value: 'solutions', label: 'Solutions', line: 'Teams, agents, workflows' },
  { value: 'vibeapps', label: 'VibeApps', line: 'Apps people talk to' },
]

/** What the search looks in, as a menu in Synergi's style. Its choice goes with the form as `type`. */
export default function SearchTypePicker({ initial }: { initial: SearchType }) {
  const [value, setValue] = useState<SearchType>(initial)
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const current = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0]

  useEffect(() => {
    if (!open) return
    const close = (event: PointerEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className="mk-type-picker" ref={root}>
      <input type="hidden" name="type" value={value} />
      <button type="button" className="mk-type-picker-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {current.label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <ul className="mk-type-menu" role="listbox" aria-label="Look in">
          {OPTIONS.map((option) => (
            <li key={option.value} role="option" aria-selected={option.value === value}>
              <button type="button" onClick={() => { setValue(option.value); setOpen(false) }}>
                <strong>{option.label}</strong>
                <span>{option.line}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
