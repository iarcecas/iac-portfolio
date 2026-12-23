export interface EducationEntry {
  frame: string;
  institution: string;
  credential: string;
  detail: string;
  period: string;
}

export interface TechCategory {
  label: string;
  items: string[];
}

export const profile = {
  name: 'Ignacio Arce Castro',
  monogram: 'IAC',
  microLabel: 'TORONTO, ON · B.COMP CS (AI) · CLASS OF 2027',
  tagline: 'CS Student building AI tools & full-stack apps',
  heroIntro:
    'I build hybrid AI orchestration systems, empirical evaluation pipelines, and accessible full-stack web applications grounded in measurable engineering trade-offs. Outside of software, I shoot 35mm film.',
  location: 'Toronto, ON',
  email: 'iarcecastro@gmail.com',
  links: {
    github: 'https://github.com/iarcecas',
    linkedin: 'https://www.linkedin.com/in/ignacio-arce-castro/',
    instagram: 'https://www.instagram.com/shots_by_nacho/',
  },
  gearColophon: 'Lumix GX85 · Canon AL-1 (35mm · Kodak Gold 200)',
  instagramHandle: '@shots_by_nacho',
  aboutParagraphs: [
    'I am an Honours Computer Science student specializing in Artificial Intelligence at the University of Guelph (Dean’s Honour List), building software that bridges empirical AI research with reliable, accessible full-stack engineering.',
    'My recent work spans hybrid cloud-local multi-agent LLM orchestration on consumer hardware and compliance-aligned community platforms built in close collaboration with real stakeholders. Away from the keyboard, I enjoy shooting 35mm analog photography.',
  ],
  education: [
    {
      frame: 'EDU 01',
      institution: 'University of Guelph',
      credential: 'Bachelor of Computing (Honours), Computer Science',
      detail: "AI Specialization · Dean's Honour List",
      period: 'Expected April 2027',
    },
    {
      frame: 'EDU 02',
      institution: 'Centennial College',
      credential: 'Advanced Diploma with Honours, Software Engineering Technology',
      detail: 'Foundational full-stack & systems engineering',
      period: '2022–2025',
    },
  ] satisfies EducationEntry[],
  technicalIndex: [
    {
      label: 'Languages',
      items: ['Python', 'Kotlin', 'TypeScript', 'JavaScript', 'Java', 'C#', 'C', 'GLSL', 'SQL'],
    },
    {
      label: 'Frameworks & Data',
      items: [
        'Next.js',
        'React',
        'Recharts',
        'Zod v4',
        'IndexedDB',
        'Jetpack Compose',
        'OpenGL ES 3.2',
        'ASP.NET Core (.NET 8)',
        'Node.js',
        'PostgreSQL (Neon)',
        'MongoDB',
        'Drizzle ORM',
      ],
    },
    {
      label: 'AI & Infrastructure',
      items: [
        'LangGraph',
        'Pydantic v2',
        'Ollama',
        'CodeCarbon',
        'Docker',
        'AWS',
        'Azure',
        'Git',
      ],
    },
  ] satisfies TechCategory[],
};
