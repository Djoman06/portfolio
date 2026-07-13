import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { HeroSection } from './components/sections/HeroSection'
import { MarqueeSection } from './components/sections/MarqueeSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { SkillsSection } from './components/sections/SkillsSection'

export default function App() {
  return <div className="min-h-screen overflow-x-clip bg-ink"><Navbar /><main><HeroSection /><MarqueeSection /><AboutSection /><SkillsSection /><ServicesSection /><ProjectsSection /><ContactSection /></main><Footer /></div>
}
