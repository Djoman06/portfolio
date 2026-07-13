import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    category: 'Front-end', accent: '#D4FF5F',
    skills: [
      { name: 'HTML', level: 'Bonne maîtrise' }, { name: 'CSS', level: 'Bonne maîtrise' },
      { name: 'JavaScript', level: 'Pratique régulière' }, { name: 'TypeScript', level: 'Pratique régulière' },
      { name: 'React', level: 'Pratique régulière' }, { name: 'Next.js', level: 'Connaissances' },
      { name: 'Tailwind CSS', level: 'Pratique régulière' },
    ],
  },
  {
    category: 'Back-end', accent: '#A970FF',
    skills: [
      { name: 'PHP', level: 'Bonne maîtrise' }, { name: 'Laravel', level: 'Pratique régulière' },
      { name: 'Node.js', level: 'Connaissances' }, { name: 'Express', level: 'Connaissances' },
      { name: 'API REST', level: 'Pratique régulière' },
    ],
  },
  {
    category: 'Bases de données', accent: '#62D4FF',
    skills: [
      { name: 'MySQL', level: 'Bonne maîtrise' }, { name: 'PostgreSQL', level: 'Pratique régulière' },
      { name: 'MongoDB', level: 'Connaissances' }, { name: 'Prisma ORM', level: 'En apprentissage' },
    ],
  },
  {
    category: 'Outils & conception', accent: '#FF8A5B',
    skills: [
      { name: 'Git', level: 'Pratique régulière' }, { name: 'GitHub', level: 'Pratique régulière' },
      { name: 'Docker', level: 'Connaissances' }, { name: 'UML', level: 'Bonne maîtrise' },
      { name: 'MERISE', level: 'Bonne maîtrise' }, { name: 'Figma', level: 'Connaissances' },
      { name: 'Modelio', level: 'Pratique régulière' }, { name: 'Astah UML', level: 'Pratique régulière' },
    ],
  },
]

export const marqueeTechnologies = [
  'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'PHP',
  'Laravel', 'Node.js', 'MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'GitHub', 'Docker', 'Prisma',
]
