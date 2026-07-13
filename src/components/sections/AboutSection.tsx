import { Braces, Database, Laptop, Server } from 'lucide-react'
import { profile } from '../../data/profile'
import { AnimatedText } from '../ui/AnimatedText'
import { ContactButton } from '../ui/ContactButton'
import { FadeIn } from '../ui/FadeIn'
import { SectionTitle } from '../ui/SectionTitle'

const aboutText = "Titulaire d’un Master en MIAGE, je suis développeur informatique spécialisé dans la conception et le développement d’applications web. J’aime transformer les besoins des utilisateurs en solutions numériques fiables, simples à utiliser et évolutives. Je possède une expérience avec plusieurs technologies front-end, back-end et bases de données. Je m’intéresse également à la modélisation UML, à la conception de systèmes d’information et à l’amélioration de l’expérience utilisateur. Mon objectif est de participer à des projets numériques utiles, modernes et capables d’apporter une réelle valeur aux organisations et à leurs utilisateurs."

const decorations = [
  { Icon: Laptop, className: 'left-[4%] top-[8%] -rotate-12', color: '#D4FF5F' },
  { Icon: Braces, className: 'right-[5%] top-[9%] rotate-12', color: '#A970FF' },
  { Icon: Server, className: 'bottom-[9%] left-[8%] rotate-6', color: '#62D4FF' },
  { Icon: Database, className: 'bottom-[8%] right-[8%] -rotate-6', color: '#FF8A5B' },
]

export function AboutSection() {
  return (
    <section id="a-propos" className="relative flex min-h-screen items-center overflow-hidden px-5 py-28 sm:px-8 md:px-10">
      {decorations.map(({ Icon, className, color }, i) => <FadeIn key={i} delay={i * .08} x={i % 2 ? 50 : -50} y={0} className={`absolute hidden rounded-[28px] border border-white/10 bg-white/[.04] p-6 shadow-2xl sm:block ${className}`}><Icon size={56} color={color} strokeWidth={1.1} /></FadeIn>)}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-12 text-center md:gap-16">
        <SectionTitle>À PROPOS</SectionTitle>
        <AnimatedText text={aboutText} className="text-lg font-medium leading-relaxed text-mist sm:text-xl md:text-2xl" />
        <FadeIn delay={.1}><ContactButton href={profile.cv} label="Télécharger mon CV" /></FadeIn>
      </div>
    </section>
  )
}
