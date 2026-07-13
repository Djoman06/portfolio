import { projects } from '../../data/projects'
import { ProjectCard } from '../ui/ProjectCard'
import { SectionTitle } from '../ui/SectionTitle'

export function ProjectsSection() {
  return (
    <section id="projets" className="relative z-10 -mt-12 rounded-t-[42px] bg-ink px-4 pb-16 pt-24 sm:rounded-t-[54px] sm:px-7 md:rounded-t-[68px] md:px-10 md:pt-32">
      <div className="mx-auto max-w-[1450px]">
        <SectionTitle>MES PROJETS</SectionTitle>
        <p className="mx-auto mt-6 max-w-xl text-center text-white/45">Trois expériences de conception pensées pour résoudre des besoins concrets. Faites défiler pour explorer.</p>
        <div className="mt-16 md:mt-24">
          {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} total={projects.length} />)}
        </div>
      </div>
    </section>
  )
}
