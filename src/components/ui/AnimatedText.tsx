import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function AnimatedCharacter({ char, index, total, progress }: { char: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total
  const opacity = useTransform(progress, [start * 0.75, Math.min(start * 0.75 + 0.18, 1)], [0.18, 1])
  return <motion.span style={{ opacity }}>{char}</motion.span>
}

export function AnimatedText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  return (
    <p ref={ref} className={className}>
      {reduceMotion ? text : text.split('').map((char, index) => (
        <AnimatedCharacter key={`${char}-${index}`} char={char} index={index} total={text.length} progress={scrollYProgress} />
      ))}
    </p>
  )
}
