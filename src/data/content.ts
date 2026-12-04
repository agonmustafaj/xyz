/**
 * Site content for Blerta Ferati's portfolio.
 * Only confirmed facts - no placeholder markers on the live site.
 */

export type ProjectImage = {
  src: string
  alt: string
}

export const site = {
  name: 'Blerta Ferati',
  initials: 'BF',
  eyebrow: 'BSC COMPUTER SCIENCE',
  manifesto: ['Exploring technology.', 'Building ideas.', 'Creating digital experiences.'],
  status: 'Exploring the digital world',
  year: new Date().getFullYear(),
  url: 'https://blertaferati.netlify.app',
  /** Hero: AI nerve-fiber portrait (Agon homepage style, brand pinks) */
  portraitAi: {
    src: '/images/blerta-portrait-nerve.webp',
    srcSet:
      '/images/blerta-portrait-nerve-640.webp 640w, /images/blerta-portrait-nerve-840.webp 840w, /images/blerta-portrait-nerve.webp 1024w',
    sizes: '(min-width: 1024px) 420px, min(380px, 88vw)',
    alt: 'AI neural portrait of Blerta Ferati',
  },
  /** About: source photograph in Agon-style identity card */
  portraitPhoto: {
    src: '/images/blerta-portrait-about.webp',
    alt: 'Portrait photograph of Blerta Ferati',
  },
} as const

export const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Certifications', href: '/#certifications' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Contact', href: '/#contact' },
] as const

export type ExperienceKind =
  | 'hackathon'
  | 'certification'
  | 'education'
  | 'learning'
  | 'milestone'

export type Experience = {
  slug: string
  kind: ExperienceKind
  eyebrow: string
  title: string
  date: string
  summary: string
  body: string[]
  tech?: string[]
  quote?: string
  images?: ProjectImage[]
}

/** Shared EDTH gallery: stage presentation first (user-annotated primary). */
const edthImages: ProjectImage[] = [
  {
    src: '/images/edth-04-team-present-web.webp',
    alt: 'Team presenting on stage at the European Defense Tech Hackathon',
  },
  {
    src: '/images/edth-02-uavwatch-present-web.webp',
    alt: 'UAVWatch pitch at EDTH with Ministry of Defence audience',
  },
  {
    src: '/images/edth-01-team-table-web.webp',
    alt: 'Blerta with her EDTH team at the work table',
  },
  {
    src: '/images/edth-03-hall-overview-web.webp',
    alt: 'EDTH atrium overview with event banners',
  },
]

const junctionxImages: ProjectImage[] = [
  {
    src: '/images/junctionx-rooftop.webp',
    alt: 'Blerta at Digi Camp rooftop gathering in Prizren',
  },
  {
    src: '/images/junctionx-certificate.webp',
    alt: 'Certificate of Participation in the JunctionX Regional Hackathon',
  },
]

const krenImages: ProjectImage[] = [
  {
    src: '/images/kren-ceremony.webp',
    alt: 'Blerta receiving the KREN Data Analytics and AI certificate',
  },
  {
    src: '/images/kren-certificate.webp',
    alt: 'Close-up of the KREN, World Bank, and Coursera certificate of attendance',
  },
]

/** Dedicated pages for hackathons, certifications, and journey milestones. */
export const experiences: Experience[] = [
  {
    slug: 'european-defense-tech-hackathon',
    kind: 'hackathon',
    eyebrow: 'Hackathon · Top 15 of 37',
    title: 'European Defense Tech Hackathon',
    date: '20–22 November 2026',
    summary:
      'EDTH, the first hackathon of its kind in the Balkans, hosted at the Ministry of Defence of Kosovo.',
    body: [
      'It was a pleasure to be part of EDTH - European Defense Tech Hackathon, the first hackathon of its kind in the Balkans, hosted at the Ministry of Defence of Kosovo!',
      '20, 21 and 22 November were three exciting and meaningful days for me and my team, filled with challenges, teamwork, new ideas and valuable experiences.',
      'Out of 37 participating teams, we proudly made it to the Top 15 finalist teams!',
      "I'm truly grateful for this opportunity and proud of what we achieved together. It was a great experience to collaborate, learn, exchange ideas and meet so many talented people.",
      'A big thank you to European Defense Tech, Innovation Centre Kosovo, XY CYBER, the Ministry of Defence of Kosovo, all the mentors, organisers and everyone who made this event possible.',
      'An experience to remember!',
    ],
    tech: ['UAVWatch', 'Team collaboration', 'Defense tech'],
    images: edthImages,
  },
  {
    slug: 'junctionx-regional-hackathon',
    kind: 'hackathon',
    eyebrow: 'Hackathon · Certificate of Participation',
    title: 'JunctionX Regional Hackathon',
    date: '21–23 May 2026',
    summary:
      'Participated in the JunctionX Regional Hackathon during Digi Camp & Digital Skills Festival at ITP Innovation & Training Park Prizren.',
    body: [
      'Participated in the JunctionX Regional Hackathon during Digi Camp & Digital Skills Festival (21–23 May 2026) at ITP Innovation & Training Park Prizren.',
      'The program was co-organized with national partners and co-funded by the EU and BMZ, implemented by GIZ and UNICEF Kosovo.',
      'A certificate of participation marks the three days of Digi Camp collaboration, learning, and building alongside peers at ITP Prizren.',
    ],
    tech: ['Digi Camp', 'ITP Prizren', 'Crossscience'],
    images: junctionxImages,
  },
  {
    slug: 'kren-data-analytics-ai',
    kind: 'certification',
    eyebrow: 'Certification · 110 participants',
    title: 'Data Analytics & Artificial Intelligence',
    date: '30 June 2026',
    summary:
      'Certificate of Attendance for Data Analytics and Artificial Intelligence training with Digital Development Partnership, The World Bank, KREN, and Coursera.',
    body: [
      'Certificate of Attendance for the Data Analytics and Artificial Intelligence training program with Digital Development Partnership, The World Bank, KREN (Kosovo Research and Education Network), and Coursera.',
      'One of 110 certified participants. Thankful for the knowledge, experience, and opportunities this program provided.',
    ],
    tech: ['Data Analytics', 'Artificial Intelligence', 'Coursera', 'KREN'],
    quote:
      'Happy to have successfully completed the Data Analytics and Artificial Intelligence training program and to be one of the 110 certified participants. Thankful for the knowledge, experience, and opportunities this program provided.',
    images: krenImages,
  },
  {
    slug: 'bsc-computer-science',
    kind: 'education',
    eyebrow: 'Education',
    title: 'BSc Computer Science',
    date: 'Graduated',
    summary:
      'BSc Computer Science graduate with a foundation in software, systems, and problem-solving.',
    body: [
      'Graduated with a BSc in Computer Science, building a foundation in software, systems, and problem-solving.',
      'The degree anchors how I approach technology: careful craft, clear thinking, and turning ideas into digital experiences.',
    ],
    tech: ['Computer Science', 'Software fundamentals', 'Problem-solving'],
  },
  {
    slug: 'continuous-learning',
    kind: 'learning',
    eyebrow: 'Learning',
    title: 'Continuous learning',
    date: 'Now',
    summary:
      'Exploring modern technology, data, and AI, refining craft through courses, hackathons, and collaborative builds.',
    body: [
      'Exploring modern technology, data, and AI, refining craft through courses, hackathons, and collaborative builds.',
      'I care about learning in the open: trying new tools, sharing progress, and building with people who value intentional work.',
    ],
    tech: ['Data & AI', 'Hackathons', 'Collaborative builds'],
  },
]

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug)
}

export function experiencePath(slug: string): string {
  return `/experience/${slug}`
}

export const about = {
  eyebrow: 'About',
  heading: 'Curious mind. Careful craft.',
  paragraphs: [
    'I am a Computer Science graduate interested in technology, software, and the quiet discipline of turning ideas into digital experiences.',
    'I care about problem-solving, clarity, and building things that feel intentional, whether that means exploring new tools, refining an interface, or understanding how systems fit together.',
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

export type Project = {
  id: string
  slug: string
  number: string
  title: string
  description: string
  tech: string[]
  tone: 'blush' | 'rose' | 'mist'
  images?: ProjectImage[]
  eyebrow?: string
}

export const projects: Project[] = [
  {
    id: 'edth',
    slug: 'european-defense-tech-hackathon',
    number: '01',
    eyebrow: 'Hackathon · Top 15 of 37',
    title: 'European Defense Tech Hackathon',
    description:
      'EDTH, the first hackathon of its kind in the Balkans, hosted at the Ministry of Defence of Kosovo. Top 15 of 37 teams.',
    tech: ['UAVWatch', 'Team collaboration', 'Defense tech'],
    tone: 'blush',
    images: edthImages,
  },
  {
    id: 'junctionx',
    slug: 'junctionx-regional-hackathon',
    number: '02',
    eyebrow: 'Hackathon · Certificate of Participation',
    title: 'JunctionX Regional Hackathon',
    description:
      'Participated in the JunctionX Regional Hackathon during Digi Camp & Digital Skills Festival (21–23 May 2026) at ITP Innovation & Training Park Prizren.',
    tech: ['Digi Camp', 'ITP Prizren', 'Crossscience'],
    tone: 'rose',
    images: junctionxImages,
  },
  {
    id: 'kren',
    slug: 'kren-data-analytics-ai',
    number: '03',
    eyebrow: 'Certification · 110 participants',
    title: 'Data Analytics & Artificial Intelligence',
    description:
      'Certificate of Attendance for Data Analytics and Artificial Intelligence training with Digital Development Partnership, The World Bank, KREN, and Coursera. One of 110 certified participants.',
    tech: ['Data Analytics', 'Artificial Intelligence', 'Coursera', 'KREN'],
    tone: 'mist',
    images: krenImages,
  },
]

export type CourseraCert = {
  id: string
  title: string
  issuer: string
  completed: string
  verifyUrl: string
  image: string
}

/** Titles and issuers fetched from Coursera verify pages. */
export const courseraCerts: CourseraCert[] = [
  {
    id: 'LANGDLBFTDUU',
    title: 'Introduction to Software Engineering',
    issuer: 'IBM · Coursera',
    completed: '7 July 2026',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/LANGDLBFTDUU',
    image: '/images/certs/LANGDLBFTDUU.webp',
  },
  {
    id: 'HSKDTAV3SEHF',
    title: 'Harnessing the Power of Data with Power BI',
    issuer: 'Microsoft · Coursera',
    completed: '2 May 2026',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/HSKDTAV3SEHF',
    image: '/images/certs/HSKDTAV3SEHF.webp',
  },
  {
    id: '2DKAX6TXCVNQ',
    title: 'Microsoft PL-300 Exam Preparation and Practice',
    issuer: 'Microsoft · Coursera',
    completed: '12 May 2026',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/2DKAX6TXCVNQ',
    image: '/images/certs/2DKAX6TXCVNQ.webp',
  },
  {
    id: 'RIGWWX210VEB',
    title: 'Preparing Data for Analysis with Microsoft Excel',
    issuer: 'Microsoft · Coursera',
    completed: '1 May 2026',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/RIGWWX210VEB',
    image: '/images/certs/RIGWWX210VEB.webp',
  },
  {
    id: 'NFU4GNEKIPY7',
    title: 'Data Modeling in Power BI',
    issuer: 'Microsoft · Coursera',
    completed: '13 May 2026',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/NFU4GNEKIPY7',
    image: '/images/certs/NFU4GNEKIPY7.webp',
  },
]

export const certificationsPage = {
  eyebrow: 'Learning',
  heading: 'Certifications & continuous learning',
  intro:
    'Course certificates from Coursera covering software engineering, Power BI, Excel, and data modeling. These record what I have studied, not professional work experience.',
} as const

export type TechCategory = {
  id: string
  label: string
  skills: string[]
}

/** Skills tied to confirmed study and programs - no invented stack. */
export const techStack: TechCategory[] = [
  {
    id: 'foundations',
    label: 'Foundations',
    skills: ['Computer Science', 'Problem-solving', 'Software fundamentals'],
  },
  {
    id: 'data-ai',
    label: 'Data & AI',
    skills: ['Data Analytics', 'Artificial Intelligence', 'Coursera / KREN training'],
  },
  {
    id: 'practice',
    label: 'Practice',
    skills: ['Hackathons', 'Team collaboration', 'Presentation & pitching'],
  },
]

export type JourneyItem = {
  id: string
  slug: string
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
    slug: 'european-defense-tech-hackathon',
    year: 'Nov 2026',
    title: 'European Defense Tech Hackathon',
    detail:
      'Top 15 of 37 teams at EDTH, the first hackathon of its kind in the Balkans, hosted at the Ministry of Defence of Kosovo.',
    kind: 'hackathon',
  },
  {
    id: 'j-kren',
    slug: 'kren-data-analytics-ai',
    year: '30.06.2026',
    title: 'Data Analytics & Artificial Intelligence',
    detail:
      'Certificate of Attendance for Data Analytics and Artificial Intelligence training with Digital Development Partnership, The World Bank, KREN (Kosovo Research and Education Network), and Coursera. One of 110 certified participants.',
    kind: 'certification',
  },
  {
    id: 'j-junctionx',
    slug: 'junctionx-regional-hackathon',
    year: '21–23 May 2026',
    title: 'JunctionX Regional Hackathon',
    detail:
      'Certificate of Participation, Digi Camp & Digital Skills Festival at ITP Innovation & Training Park Prizren.',
    kind: 'hackathon',
  },
  {
    id: 'j-cs',
    slug: 'bsc-computer-science',
    year: 'Graduated',
    title: 'BSc Computer Science',
    detail:
      'BSc Computer Science graduate with a foundation in software, systems, and problem-solving.',
    kind: 'education',
  },
  {
    id: 'j-learn',
    slug: 'continuous-learning',
    year: 'Now',
    title: 'Continuous learning',
    detail:
      'Exploring modern technology, data, and AI, refining craft through courses, hackathons, and collaborative builds.',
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
      body: 'Curious about how thoughtful software can feel: interfaces, systems, and the spaces between ideas and finished work.',
    },
    {
      id: 'learning',
      label: 'Learning',
      body: 'Drawn to courses, hackathons, and collaborative builds that turn new tools into lasting understanding.',
    },
    {
      id: 'inspires',
      label: 'Inspires',
      body: 'Clear design, careful engineering, and people who build with intention.',
    },
    {
      id: 'interests',
      label: 'Interests',
      body: 'Technology, teamwork, and creating digital experiences that feel purposeful.',
    },
  ],
} as const

export const contact = {
  eyebrow: 'Contact',
  heading: "Let's build something meaningful.",
  body: 'Open to conversations about technology, collaboration, and thoughtful digital work.',
  email: 'contact.blertaferati@gmail.com',
  linkedin: 'https://www.linkedin.com/in/blerta-ferati',
  cta: 'Say hello',
} as const
