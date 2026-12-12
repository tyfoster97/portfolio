import { useEffect, useState } from 'react'

export interface Entry {
  _id: string
  updatedAt?: string
  name: string
  start?: string
  end?: string
  description?: string[]
  skills?: string[]
  items?: string[]
  sourceUrl?: string
  demoUrl?: string
  imageUrl?: string
}

export type Section = 'about' | 'projects'

export function useEntries(section: Section) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [status, setStatus] = useState('Loading…')
  useEffect(() => {
    const controller = new AbortController()
    setStatus('Loading…')
    fetch('/api/' + section, { cache: 'no-store', signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error()
        const data = await response.json()
        if (!Array.isArray(data)) throw new Error()
        if (!controller.signal.aborted) {
          setEntries(data)
          setStatus('')
        }
      }).catch(() => {
        if (!controller.signal.aborted) setStatus('Could not load this section. Please refresh to retry.')
      })
    return () => controller.abort()
  }, [section])
  return { entries, setEntries, status }
}
