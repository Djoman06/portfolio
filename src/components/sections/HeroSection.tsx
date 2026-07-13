import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { profile } from '../../data/profile'
import { ContactButton } from '../ui/ContactButton'
import { FadeIn } from '../ui/FadeIn'
import { Magnet } from '../ui/Magnet'

export function HeroSection() {
  return (
    <section id="accueil" className="relative flex min-h-[760px] flex-col overflow-hidden px-5 pb-7 pt-28 sm:px-8 md:min-h-screen md:px-10 md:pb-10">
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-60" />
      <div aria-hidden="true" className="hero-glow absolute left-1/2 top-1/2 size-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full" />

      <FadeIn delay={0.1} y={40} className="relative z-10 overflow-hidden pt-4">
        <p className="mb-2 text-center text-xs font-medium uppercase tracking-[.3em] text-white/45 md:text-sm">Portfolio · Développement numérique</p>
        <h1 className="hero-heading whitespace-nowrap text-center text-[10.7vw] font-black uppercase leading-[.86] tracking-[-.045em]">Hi, I’m Clément</h1>
      </FadeIn>

      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-[1450px] flex-1 flex-col items-center justify-center md:mt-0">
        <FadeIn delay={0.55} y={30} className="relative z-10 w-[260px] sm:w-[320px] md:w-[390px] lg:w-[430px]">
          <Magnet>
            <div className="portrait-frame relative aspect-[4/5] overflow-hidden rounded-t-[150px] rounded-b-[40px] border border-white/20 bg-[#181818] p-2 shadow-2xl">
              <img src={profile.portrait} alt="Emplacement pour le portrait professionnel de Djoman Clément" className="h-full w-full rounded-t-[140px] rounded-b-[32px] object-cover" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-full border border-white/15 bg-black/50 px-4 py-2 text-[10px] uppercase tracking-[.22em] text-white/65 backdrop-blur-md">
                <span>Abidjan · CI</span><span className="size-2 rounded-full bg-acid shadow-[0_0_12px_#D4FF5F]" />
              </div>
            </div>
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-[1450px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <FadeIn delay={0.35} y={20} className="max-w-md">
          <p className="text-base font-light leading-snug text-mist sm:text-lg md:text-xl">Développeur web et logiciel passionné par la création de solutions numériques modernes, intuitives et performantes.</p>
        </FadeIn>
        <FadeIn delay={0.45} y={20} className="flex flex-wrap gap-3">
          <ContactButton href="#projets" label="Voir mes projets" variant="outline" />
          <ContactButton />
        </FadeIn>
      </div>
      <motion.a href="#technologies" aria-label="Défiler vers les technologies" animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[.25em] text-white/40 lg:flex">
        Défiler <ArrowDown size={16} />
      </motion.a>
    </section>
  )
}
