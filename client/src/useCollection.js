import { useEffect, useState } from 'react'
import { fallback } from './fallbackData.js'

// Kinukuha ang data mula sa Express API; kapag hindi abot ang server,
// ang bundled fallback content ang ipapakita.
export function useCollection(name) {
  const [items, setItems] = useState(fallback[name])

  useEffect(() => {
    let cancelled = false
    fetch(`/api/${name}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length) setItems(data)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [name])

  return items
}
