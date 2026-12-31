import type { Project } from './types'

// Fallback data. Rendered when Firestore has no projects yet, and used
// as the seed list you can load into Firestore from the admin panel
// (or by hand) the first time you set the site up.
export const seedProjects: Project[] = [
  {
    id: 'provenance',
    order: 1,
    name: 'Provenance',
    description:
      'Designed the frontend and built the database and backend for an 11 stage, stage gated project lifecycle with finance, a client portal and an audit trail',
    role: 'Lead developer', 
    status: 'Live',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSql', 'RBAC', 'Row level security'],
    repoUrl: 'https://github.com/Musa-Ntuli012/Provenance',
  },
  {
    id: 'nexuspay',
    order: 2,
    name: 'NexusPay',
    description:
      'A secure international payment platform, and my final year project. Led a four person team to build a system trustworthy enough to move real money, wrapped in TLS 1.3 and AES 256 GCM encryption, holding 99.9% uptime.',
    role: 'Team lead',
    status: 'Live',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker'],
    repoUrl: 'https://github.com/JNSY-3D',
  },
  {
    id: 'pulsecare',
    order: 3,
    name: 'PulseCare',
    description:
      'A premium Flutter healthcare app designed for pacemaker patients. PulseCare helps users track their vital signs, manage medications, schedule appointments, and access emergency features.',
    role: 'Developer',
    status: 'Live',
    tags: ['Flutter', 'Firebase', 'Material Design 3', 'MVVM'],
    repoUrl: 'https://github.com/Musa-Ntuli012/PulseCare',
  },
  {
    id: 'lm-legal',
    order: 4,
    name: 'LM Legal',
    description:
      'MVP for a legal learning pilot, with six stage matters, human marking, four roles, multi factor authentication and a hash chained audit log.',
    role: 'Developer',
    status: 'Live',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker'],
    repoUrl: 'https://github.com/Musa-Ntuli012/lm-legal-mvp',
  },
  {
    id: 'statement-analyser',
    order: 5,
    name: 'Statement Analyser',
    description:
      'imports CSV and PDF bank statements locally and turns them into spending insights, with a categoriser that learns from corrections.',
    role: 'Developer',
    status: 'In progress',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'scikit-learn'],
  },
]
