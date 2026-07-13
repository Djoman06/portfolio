import type { ReactNode } from 'react'
import { useMagnet } from '../../hooks/useMagnet'

export function Magnet({ children }: { children: ReactNode }) {
  const { ref, transform, onPointerMove, onPointerLeave, isTouch } = useMagnet(8, 120)
  return (
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}
      style={{ transform: isTouch ? undefined : transform, transition: 'transform .45s cubic-bezier(.2,.8,.2,1)', willChange: 'transform' }}>
      {children}
    </div>
  )
}
