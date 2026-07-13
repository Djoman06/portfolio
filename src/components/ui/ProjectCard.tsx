import { motion, useScroll, useTransform } from 'framer-motion'
import { Code2, ExternalLink } from 'lucide-react'
import { useRef } from 'react'
import type { Project } from '../../types'

export function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const targetScale = 1 - (total - 1 - index) * .035
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])
  const linkClass = 'inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-xs font-medium uppercase tracking-wider transition-colors'

  return (
    <div ref={ref} className="relative min-h-[115vh] last:min-h-[90vh]">
      <motion.article style={{ scale, top: `calc(5.5rem + ${index * 22}px)` }} className="sticky overflow-hidden rounded-[38px] border border-white/20 bg-[#111] p-5 shadow-[0_-25px_80px_rgba(0,0,0,.55)] sm:rounded-[52px] sm:p-7 md:p-9">
        <div className="grid gap-7 lg:grid-cols-[.8fr_1.2fr]">
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <span className="text-[clamp(4.5rem,10vw,9rem)] font-black leading-[.8] tracking-[-.08em] text-mist">{project.number}</span>
              <span className="rounded-full border border-white/15 px-4 py-2 text-[10px] uppercase tracking-[.2em] text-white/50">{project.category}</span>
            </div>
            <h3 className="mt-8 text-3xl font-semibold uppercase leading-[.95] text-white sm:text-4xl md:text-5xl">{project.name}</h3>
            <p className="mt-5 max-w-xl leading-relaxed text-white/55">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(project.technologies.length ? project.technologies : ['Technologies à renseigner']).map(tech => <span key={tech} className={`rounded-full border px-3 py-1 text-xs ${project.technologies.length ? 'border-acid/25 bg-acid/5 text-acid' : 'border-white/10 text-white/30'}`}>{tech}</span>)}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-white/45">
              {project.features.slice(0, 6).map(feature => <li key={feature} className="flex gap-2 before:mt-1.5 before:size-1 before:shrink-0 before:rounded-full before:bg-violet">{feature}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
              {project.liveUrl ? <a className={`${linkClass} hover:bg-white hover:text-black`} href={project.liveUrl} target="_blank" rel="noreferrer">Voir le projet <ExternalLink size={15} /></a> : <span aria-disabled="true" title="Lien à renseigner" className={`${linkClass} cursor-not-allowed opacity-35`}>Voir le projet <ExternalLink size={15} /></span>}
              {project.sourceUrl ? <a className={`${linkClass} hover:bg-white hover:text-black`} href={project.sourceUrl} target="_blank" rel="noreferrer">Code source <Code2 size={15} /></a> : <span aria-disabled="true" title="Lien à renseigner" className={`${linkClass} cursor-not-allowed opacity-35`}>Code source <Code2 size={15} /></span>}
            </div>
          </div>
          <div className="grid min-h-[430px] grid-cols-2 gap-3 sm:min-h-[560px]">
            <div className="grid gap-3">
              <img src={project.images[0]} alt={`Aperçu de ${project.name}, vue 1`} loading="lazy" className="h-full min-h-0 w-full rounded-[25px] object-cover sm:rounded-[36px]" />
              <img src={project.images[1]} alt={`Aperçu de ${project.name}, vue 2`} loading="lazy" className="h-full min-h-0 w-full rounded-[25px] object-cover sm:rounded-[36px]" />
            </div>
            <img src={project.images[2]} alt={`Aperçu principal de ${project.name}`} loading="lazy" className="h-full min-h-0 w-full rounded-[25px] object-cover sm:rounded-[36px]" />
          </div>
        </div>
      </motion.article>
    </div>
  )
}
