import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const links = [
  ['À propos', '#a-propos'], ['Compétences', '#competences'], ['Services', '#services'], ['Projets', '#projets'], ['Contact', '#contact'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-all ${scrolled ? 'md:px-8' : 'md:px-10 md:pt-7'}`}>
      <nav aria-label="Navigation principale" className={`mx-auto flex max-w-[1500px] items-center justify-between rounded-full border px-5 py-3 backdrop-blur-xl transition-colors ${scrolled ? 'border-white/15 bg-ink/80' : 'border-transparent bg-transparent'}`}>
        <a href="#accueil" className="relative z-10 text-sm font-bold uppercase tracking-[.18em] text-mist">DC<span className="text-acid">.</span></a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
        </div>
        <button className="relative z-10 grid size-11 place-items-center rounded-full border border-white/15 text-mist md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>
          {open ? <X /> : <Menu />}
        </button>
        <AnimatePresence>
          {open && <motion.div id="mobile-menu" initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} className="absolute left-4 right-4 top-[72px] flex flex-col rounded-[28px] border border-white/15 bg-[#151515] p-4 shadow-2xl md:hidden">
            {links.map(([label, href], i) => <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-white/10 px-4 py-4 text-lg uppercase tracking-wider text-mist last:border-0"><span className="mr-4 text-xs text-white/35">0{i + 1}</span>{label}</a>)}
          </motion.div>}
        </AnimatePresence>
      </nav>
    </header>
  )
}
