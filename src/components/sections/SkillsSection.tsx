import { motion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import { FadeIn } from '../ui/FadeIn'
import { SectionTitle } from '../ui/SectionTitle'

export function SkillsSection() {
  return (
    <section id="competences" className="px-5 py-24 sm:px-8 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1450px]">
        <SectionTitle>COMPÉTENCES</SectionTitle>
        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <FadeIn key={group.category} delay={groupIndex * .08} y={35}>
              <article className="skill-card group h-full overflow-hidden rounded-[32px] border border-white/10 bg-[#121212] p-6 sm:p-8">
                <div className="mb-9 flex items-center justify-between"><h3 className="text-2xl font-semibold uppercase text-white sm:text-3xl">{group.category}</h3><span className="font-mono text-xs text-white/25">0{groupIndex + 1}</span></div>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map(skill => <motion.div whileHover={{ y: -3 }} key={skill.name} className="rounded-2xl border border-white/10 bg-white/[.035] px-4 py-3" style={{ borderTopColor: `${group.accent}88` }}><p className="font-medium text-mist">{skill.name}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-white/35">{skill.level}</p></motion.div>)}
                </div>
                <div className="mt-8 h-1 w-14 rounded-full transition-all duration-500 group-hover:w-28" style={{ background: group.accent }} />
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
