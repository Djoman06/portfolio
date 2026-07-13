import { Braces, Code2, Database, Server, TerminalSquare } from 'lucide-react'
import { marqueeTechnologies } from '../../data/skills'

const icons = [Code2, Braces, Database, TerminalSquare, Server]

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const repeated = [...items, ...items]
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
        {repeated.map((name, i) => {
          const Icon = icons[i % icons.length]
          return <div className="tech-tile" key={`${name}-${i}`}><Icon size={24} strokeWidth={1.5} /><span>{name}</span><span className="text-[10px] text-white/25">0{(i % items.length) + 1}</span></div>
        })}
      </div>
    </div>
  )
}

export function MarqueeSection() {
  const split = Math.ceil(marqueeTechnologies.length / 2)
  return (
    <section id="technologies" aria-label="Technologies utilisées" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mb-8 flex items-center gap-4 px-5 text-xs uppercase tracking-[.25em] text-white/40 sm:px-8 md:px-10"><span className="h-px flex-1 bg-white/10" /> Mon environnement technique <span className="h-px flex-1 bg-white/10" /></div>
      <div className="flex flex-col gap-3 rotate-[-1deg] scale-[1.03]">
        <Row items={marqueeTechnologies.slice(0, split)} />
        <Row items={marqueeTechnologies.slice(split)} reverse />
      </div>
    </section>
  )
}
