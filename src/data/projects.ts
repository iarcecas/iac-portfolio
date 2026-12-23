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
  {
    id: 'rawfilm',
    frame: 'FRAME 03A',
    title: 'RawFilm — Real-Time Android RAW Film-Simulation Camera',
    context: 'Personal Project · Android & GPU Graphics',
    year: '2026',
    summary:
      'Android Camera2 RAW photography app running a real-time 8-pass OpenGL ES 3.2 GLSL film-simulation pipeline on live RAW_SENSOR frames, with motion-rejecting burst stacking, JPG + DNG capture, and a non-destructive shader editor.',
    metrics: [
      {
        value: '8-Pass',
        label: 'Real-time OpenGL ES 3.2 GLSL shader pipeline on GPU',
      },
      {
        value: '1×–8×',
        label: 'Motion-rejecting RAW burst stacking with JPG + DNG export',
      },
      {
        value: '6 Recipes',
        label: 'Editable JSON film looks with 0–100% live intensity blending',
      },
    ],
    highlights: [
      'Shared multi-pass GLSL pipeline for live viewfinder and still capture: Bayer demosaic, bilateral denoise, WB/EV shift, dynamic range lift, tone curve, chroma roll-off, clarity, and film grain.',
      'Full Simple & Pro camera controls with multi-lens RAW discovery, manual ISO/shutter/diopter focus, live luminance histogram, highlight zebras, and non-destructive GLSL re-editing.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'OpenGL ES 3.2', 'GLSL', 'Camera2 RAW', 'Coroutines'],
    role: 'Creator & Sole Developer',
    architecture: [
      'camera/: Camera2 RAW_SENSOR controller, multi-lens RawCameraProbe, manual ISO/shutter/focus-distance controls, Multi-Zone/Center-Weighted/Spot metering, live histogram, and camera-to-sRGB color science.',
      'pipeline/: OpenGL ES 3.2 renderer using ping-pong FBOs across 8 toggleable GLSL fragment passes (pass1_linearize_demosaic through pass6_grain_output_srgb) plus RawBurstAligner and pass_burst_merge for 4×/6×/8× stacking.',
      'recipes/: kotlinx.serialization JSON repository powering 6 built-in looks (Classic Chrome Warm, Classic Cuban Negative, Kodachrome 64, Kodak Portra 400 v2, Pacific Blues, Reggie’s Portra) with live editing, sharing, and bypass.',
      'storage/ & ui/: Background capture worker exporting JPG or JPG + DNG via MediaStoreSaver with AndroidX ExifInterface metadata, paired with Jetpack Compose Material 3 ShotReviewScreen, PhotoEditorScreen, and SettingsScreen.',
    ],
    details:
      'RawFilm processes live Android Camera2 RAW_SENSOR frames directly on the GPU using OpenGL ES 3.2 and GLSL ES 3.2 shaders—giving both the live viewfinder and final captures identical film-emulation rendering. Built with Kotlin 2.5, Jetpack Compose, Coroutines, and StateFlow, it pairs motion-rejecting multi-frame burst alignment (1×–8×) with full manual camera controls, a swipeable gallery reviewer, non-destructive re-editing, and unit tests covering color science, manual exposure math, burst alignment, and recipe serialization.',
    repoUrl: 'https://github.com/iarcecas/RawFilm',
  },
];
