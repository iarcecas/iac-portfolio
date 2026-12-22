export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  frame: string;
  title: string;
  context: string;
  year: string;
  summary: string;
  metrics?: ProjectMetric[];
  highlights?: string[];
  tech: string[];
  role: string;
  architecture: string[];
  details: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'hybrid-llm-orchestration',
    frame: 'FRAME 01A',
    title: 'Hybrid Cloud-Local Multi-Agent LLM Orchestration on Consumer Hardware',
    context: 'CIS*4900 · Senior Capstone Research',
    year: '2026',
    summary:
      'Empirical benchmarking pipeline comparing commercial cloud LLMs (gemini-3.5-flash-lite, gpt-6-luna, claude-haiku-5-5) against local 4-bit quantized gemma3 on consumer hardware.',
    metrics: [
      {
        value: '270',
        label: 'Benchmark trials across 4 configurations',
      },
      {
        value: '33.7%–53.7%',
        label: 'Cloud API cost reduction via local 4-bit extraction',
      },
      {
        value: '30.0% → 56.7%',
        label: 'Exact extraction accuracy jump with early raw-source verification',
      },
    ],
    tech: ['Python', 'LangGraph', 'Pydantic v2', 'Ollama', 'CodeCarbon'],
    role: 'Lead Researcher & Systems Engineer',
    architecture: [
      'Multi-agent state machine built with LangGraph routing extraction tasks between local Ollama (4-bit quantized gemma3) and cloud API tiers.',
      'Strict structured-output contracts enforced via Pydantic v2 schemas to validate fields before downstream agent handoffs.',
      'Early raw-source verification stage catching extraction hallucinations prior to final synthesis, raising exact accuracy from 30.0% to 56.7%.',
      'Automated energy, emissions, latency, and token-cost instrumentation across 270 reproducible trials using CodeCarbon.',
    ],
    details:
      'Authored as an ACM-formatted empirical research paper evaluating the practical trade-offs between commercial cloud LLMs (gemini-3.5-flash-lite, gpt-6-luna, claude-haiku-5-5) and local 4-bit quantized gemma3 inference on consumer hardware. By offloading initial structured extraction locally while reserving cloud reasoning for verification and synthesis, the hybrid pipeline reduced cloud API costs by 33.7%–53.7% with continuous energy profiling via CodeCarbon.',
  },
  {
    id: 'united-way-volunteer-platform',
    frame: 'FRAME 02A',
    title: 'Volunteer Management Platform — United Way',
    context: 'CIS*3750 · Community-Engaged Engineering',
    year: '2026',
    summary:
      'Full-stack volunteer-matching platform built for United Way Guelph Wellington Dufferin in a 4-person engineering team.',
    highlights: [
      'Extended and refined planned volunteer-matching workflows aligned with AODA, PIPEDA, and CASL standards.',
      'Ran live usability testing sessions with United Way stakeholders to iterate on matching and onboarding clarity.',
      'Collaborated through 2–3 weekly team check-in meetings across discovery, modeling, and delivery.',
    ],
    tech: ['TypeScript', 'Next.js', 'React', 'Python', 'PostgreSQL (Neon)', 'Figma', 'UML'],
    role: 'Full-Stack Developer & Systems Analyst (4-Person Team)',
    architecture: [
      'System analysis and workflow specification documented with UML diagrams prior to implementation.',
      'Next.js and React front-end translating Figma prototypes into accessible, responsive interfaces aligned with AODA guidelines.',
      'Relational data model hosted on PostgreSQL (Neon) paired with Python service logic for volunteer opportunity matching.',
      'Privacy and consent flows structured around PIPEDA data handling and CASL communications requirements.',
    ],
    details:
      'Developed in partnership with United Way Guelph Wellington Dufferin as part of CIS*3750 Community-Engaged Engineering. Our 4-person team paired UML system analysis with Figma design integration to build and refine volunteer-matching workflows grounded in accessibility (AODA), privacy (PIPEDA), and anti-spam (CASL) compliance. Iterative stakeholder demos and live usability testing directly shaped final UX refinements across 2–3 weekly engineering check-ins.',
  },
];
