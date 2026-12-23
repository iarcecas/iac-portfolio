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
  tagline: 'CS student building AI tools, web apps, and Android apps',
  heroIntro:
    'I build practical software that solves real problems — from AI tools that cut API costs, to full-stack web apps, to a real-time camera app. Outside of coding, I shoot 35mm film.',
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
    'I’m a Computer Science student specializing in AI at the University of Guelph (Dean’s Honour List). I enjoy turning tricky technical ideas into clean, easy-to-use software.',
    'Recently, I’ve worked on pairing local and cloud AI models on a normal laptop, building a volunteer platform for United Way, creating an Android RAW camera app, and making a private Spotify history analyzer. Outside of school and code, I shoot 35mm film.',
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
      detail: 'Software engineering & full-stack development',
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
