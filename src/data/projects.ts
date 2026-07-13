import type { Project } from '../types'

export const projects: Project[] = [
  {
    number: '01', name: 'Plateforme de gestion des anciens étudiants', category: 'Projet académique',
    description: "Plateforme facilitant la communication, le suivi et la collaboration entre les anciens étudiants et leur établissement.",
    features: ['Authentification', 'Gestion des profils', 'Publications et commentaires', "Offres d’emploi", 'Événements', 'Messagerie', 'Utilisateurs et rôles', 'Validation des contenus'],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS'],
    images: ['/projects/alumni-1.svg', '/projects/alumni-2.svg', '/projects/alumni-3.svg'],
  },
  {
    number: '02', name: 'Gestion des appels à projets et suivi-évaluation', category: 'Application métier',
    description: "Système d’information pour gérer les appels à projets, les candidatures, les évaluations, le suivi, les résultats et la collaboration entre acteurs.",
    features: ['Appels à projets', 'Soumission des projets', 'Évaluation des candidatures', 'Suivi des activités', 'Indicateurs', 'Résultats de recherche', 'Tableaux de bord', 'Utilisateurs et rôles'],
    technologies: [],
    images: ['/projects/calls-1.svg', '/projects/calls-2.svg', '/projects/calls-3.svg'],
  },
  {
    number: '03', name: 'SCOUTYOP', category: 'Projet personnel',
    description: "Concept de plateforme numérique consacrée au scoutisme à Yopougon, à la culture scoute, à la formation et au partage d’informations.",
    features: ['Culture scoute', 'Colonie', 'Meute', 'Troupe', 'Génération', 'Route', 'Quiz biblique', 'Culture générale', 'Actualités'],
    technologies: [],
    images: ['/projects/scout-1.svg', '/projects/scout-2.svg', '/projects/scout-3.svg'],
  },
]
