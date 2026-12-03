/**
 * Editable site content for Blerta Ferati's portfolio.
 * Real facts only where confirmed; remaining placeholders stay marked.
 */

export const site = {
  name: 'Blerta Ferati',
  initials: 'BF',
  eyebrow: 'BSC COMPUTER SCIENCE',
  manifesto: ['Exploring technology.', 'Building ideas.', 'Creating digital experiences.'],
  status: 'Exploring the digital world',
  year: new Date().getFullYear(),
  portrait: {
    src: '/images/blerta-portrait-nerve.jpg',
    alt: 'Stylized pink nerve-fiber portrait of Blerta Ferati',
  },
} as const

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
] as const

export const about = {
  eyebrow: 'About',
  heading: 'Curious mind. Careful craft.',
  paragraphs: [
    'I am a Computer Science graduate interested in technology, software, and the quiet discipline of turning ideas into digital experiences.',
    'I care about problem-solving, clarity, and building things that feel intentional — whether that means exploring new tools, refining an interface, or understanding how systems fit together.',
    'Recently I’ve been learning in the open: hackathons, analytics and AI training, and collaborative builds that stretch how I think.',
  ],
  asideLabel: 'Focus',
  asideItems: [
    'Software & digital products',
    'Problem-solving',
    'Data, AI & defense-tech exploration',
    'Hackathons & collaborative builds',
  ],
} as const

export type ProjectImage = {
  src: string
  alt: string
}

export type Project = {
  id: string
  number: string
  title: string
  description: string
  /** Optional multi-paragraph body (EDTH verbatim copy) */
  body?: string[]
  tech: string[]
  github: string | null
  live: string | null
  tone: 'blush' | 'rose' | 'mist'
  placeholder: boolean
  images?: ProjectImage[]
  eyebrow?: string
}

/**
 * Selected Projects / hackathons.
 * More hackathon entries may replace remaining placeholders when photos/details arrive.
 */
export const projects: Project[] = [
  {
    id: 'edth',
    number: '01',
    eyebrow: 'Hackathon · Top 15 of 37',
    title: 'European Defense Tech Hackathon',
    description:
      'EDTH — the first hackathon of its kind in the Balkans, hosted at the Ministry of Defence of Kosovo.',
    body: [
      'It was a pleasure to be part of EDTH - European Defense Tech Hackathon, the first hackathon of its kind in the Balkans, hosted at the Ministry of Defence of Kosovo!',
      '20, 21 and 22 November were three exciting and meaningful days for me and my team, filled with challenges, teamwork, new ideas and valuable experiences.',
      'Out of 37 participating teams, we proudly made it to the Top 15 finalist teams!',
      "I'm truly grateful for this opportunity and proud of what we achieved together. It was a great experience to collaborate, learn, exchange ideas and meet so many talented people.",
      'A big thank you to European Defense Tech, Innovation Centre Kosovo, XY CYBER, the Ministry of Defence of Kosovo, all the mentors, organisers and everyone who made this event possible.',
      'An experience to remember!',
    ],
    tech: ['UAVWatch', 'Team collaboration', 'Defense tech'],
    github: null,
    live: null,
    tone: 'blush',
    placeholder: false,
    images: [
      {
        src: '/images/edth-02-uavwatch-present-web.jpg',
        alt: 'UAVWatch pitch at EDTH with Ministry of Defence audience',
      },
      {
        src: '/images/edth-01-team-table-web.jpg',
        alt: 'Blerta with her EDTH team at the work table',
      },
      {
        src: '/images/edth-04-team-present-web.jpg',
        alt: 'Team presenting during the European Defense Tech Hackathon',
      },
      {
        src: '/images/edth-03-hall-overview-web.jpg',
        alt: 'EDTH atrium overview with event banners',
      },
    ],
  },
  {
    id: 'junctionx',
    number: '02',
    eyebrow: 'Hackathon · Certificate of Participation',
    title: 'JunctionX Regional Hackathon',
    description:
      'Participated in the JunctionX Regional Hackathon during Digi Camp & Digital Skills Festival (21–23 May 2026) at ITP Innovation & Training Park Prizren — co-organized with national partners and co-funded by the EU and BMZ, implemented by GIZ and UNICEF Kosovo.',
    tech: ['Digi Camp', 'ITP Prizren', 'Crossscience'],
    github: null,
    live: null,
    tone: 'rose',
    placeholder: false,
    images: [
      {
        src: '/images/junctionx-rooftop.jpg',
        alt: 'Blerta at Digi Camp / ReactionX rooftop gathering in Prizren',
      },
      {
        src: '/images/junctionx-certificate.jpg',
        alt: 'Certificate of Participation in the JunctionX Regional Hackathon',
      },
    ],
  },
  {
    id: 'project-03',
    number: '03',
    title: '[More hackathons coming]',
    description:
      'Additional hackathon case studies will land here when details and photos are ready. Leave this slot as a placeholder for now.',
    tech: ['Coming soon'],
    github: null,
    live: null,
    tone: 'mist',
    placeholder: true,
  },
]

export type TechCategory = {
  id: string
  label: string
  skills: string[]
}

export const techStack: TechCategory[] = [
  {
    id: 'languages',
    label: 'Programming languages',
    skills: ['JavaScript', 'TypeScript', 'Python', '[YOUR_LANGUAGE]'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['React', 'HTML', 'CSS', 'Tailwind CSS', '[YOUR_FRONTEND]'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['Node.js', '[YOUR_BACKEND]'],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['SQL', '[YOUR_DATABASE]'],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', '[YOUR_TOOL]'],
  },
]

export type JourneyItem = {
  id: string
  year: string
  title: string
  detail: string
  kind: 'education' | 'milestone' | 'certification' | 'learning' | 'hackathon'
  quote?: string
  images?: ProjectImage[]
}

export const journey: JourneyItem[] = [
  {
    id: 'j-edth',
    year: 'Nov 2026',
    title: 'European Defense Tech Hackathon',
    detail:
      'Top 15 of 37 teams at EDTH — the first hackathon of its kind in the Balkans, hosted at the Ministry of Defence of Kosovo.',
    kind: 'hackathon',
  },
  {
    id: 'j-kren',
    year: '30.06.2026',
    title: 'Data Analytics & Artificial Intelligence',
    detail:
      'Certificate of Attendance — Data Analytics and Artificial Intelligence training with Digital Development Partnership, The World Bank, KREN (Kosovo Research and Education Network), and Coursera. One of 110 certified participants.',
    kind: 'certification',
    quote:
      'Happy to have successfully completed the Data Analytics and Artificial Intelligence training program and to be one of the 110 certified participants. Thankful for the knowledge, experience, and opportunities this program provided.',
    images: [
      {
        src: '/images/kren-ceremony.jpg',
        alt: 'Blerta receiving the KREN Data Analytics & AI certificate',
      },
      {
        src: '/images/kren-certificate.jpg',
        alt: 'Close-up of the KREN / World Bank / Coursera certificate',
      },
    ],
  },
  {
    id: 'j-junctionx',
    year: '21–23 May 2026',
    title: 'JunctionX Regional Hackathon',
    detail:
      'Certificate of Participation — Digi Camp & Digital Skills Festival at ITP Innovation & Training Park Prizren.',
    kind: 'hackathon',
  },
  {
    id: 'j-cs',
    year: 'YYYY', // YOUR_GRAD_YEAR
    title: 'BSc Computer Science',
    detail:
      'Undergraduate studies in Computer Science. [YOUR_UNIVERSITY / YOUR_THESIS_OR_FOCUS]',
    kind: 'education',
  },
  {
    id: 'j-learn',
    year: 'Now',
    title: 'Continuous learning',
    detail:
      'Exploring modern web technologies, data, and AI — refining craft through courses, hackathons, and collaborative builds.',
    kind: 'learning',
  },
]

export const personality = {
  eyebrow: 'Personality',
  heading: 'Beyond the terminal',
  blocks: [
    {
      id: 'exploring',
      label: 'Exploring',
      body: 'Curious about how thoughtful software can feel — interfaces, systems, and the spaces between. [YOUR_EXPLORING]',
    },
    {
      id: 'learning',
      label: 'Learning',
      body: 'Always picking up new tools and patterns; preferring depth over noise. [YOUR_LEARNING]',
    },
    {
      id: 'inspires',
      label: 'Inspires',
      body: 'Clear design, careful engineering, and people who build with intention. [YOUR_INSPIRES]',
    },
    {
      id: 'interests',
      label: 'Interests',
      body: 'Placeholder interests outside of code — replace with real ones. [YOUR_INTERESTS]',
    },
  ],
} as const

export const contact = {
  eyebrow: 'Contact',
  heading: "Let's build something meaningful.",
  body: 'Open to conversations about technology, collaboration, and thoughtful digital work.',
  email: 'contact.blertaferati@gmail.com',
  linkedin: '#', // YOUR_LINKEDIN_URL
  github: '#', // YOUR_GITHUB_URL
  cta: 'Say hello',
} as const
