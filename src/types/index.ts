export type SkillLevel = 'Bonne maîtrise' | 'Pratique régulière' | 'Connaissances' | 'En apprentissage'

export interface SkillGroup {
  category: string
  accent: string
  skills: { name: string; level: SkillLevel }[]
}

export interface Project {
  number: string
  name: string
  category: string
  description: string
  features: string[]
  technologies: string[]
  images: string[]
  liveUrl?: string
  sourceUrl?: string
}

export interface SocialLink {
  label: string
  url?: string
}
