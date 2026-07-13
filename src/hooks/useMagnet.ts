import { useCallback, useEffect, useRef, useState } from 'react'

export function useMagnet(strength = 3, padding = 80) {
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('translate3d(0,0,0)')
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => setIsTouch(window.matchMedia('(pointer: coarse)').matches), [])

  const onPointerMove = useCallback((event: React.PointerEvent) => {
    if (isTouch || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    if (Math.abs(x) <= rect.width / 2 + padding && Math.abs(y) <= rect.height / 2 + padding) {
      setTransform(`translate3d(${x / strength}px, ${y / strength}px, 0)`)
    }
  }, [isTouch, padding, strength])

  const reset = useCallback(() => setTransform('translate3d(0,0,0)'), [])
  return { ref, transform, onPointerMove, onPointerLeave: reset, isTouch }
}
