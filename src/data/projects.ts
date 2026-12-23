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
  {
    id: 'wavelength-spotify-analyzer',
    frame: 'FRAME 04A',
    title: 'Wavelength — Spotify Extended Streaming History Analyzer',
    context: 'Personal Project · Full-Stack Web & AI Telemetry',
    year: '2026',
    summary:
      'Privacy-first, client-side Spotify Extended Streaming History analyzer featuring interactive telemetry views, a 9-slide Wrapped-style Highlight Reel, zero-key artwork and 30s audio previews, and structured Gemini AI insights.',
    metrics: [
      {
        value: '9-Slide',
        label: 'Interactive Highlight Reel with 1080×1920 PNG poster export',
      },
      {
        value: '0 Keys',
        label: 'Zero-key cached artwork & 30s audio preview proxies',
      },
      {
        value: '100% Local',
        label: 'Web Worker unzip/aggregation persisted in IndexedDB',
      },
    ],
    highlights: [
      'Unzips and aggregates streaming history inside a Web Worker, persists to IndexedDB, and immediately strips ip_addr, incognito_mode, and offline fields.',
      'Dual Simple / Deep modes with plain-English takeaways, Entity Telemetry Drawer (rank, streaks, skip timing, sparklines), batch exclusions with cleaned .zip export, and Demo-ready Gemini AI Studio.',
    ],
    tech: [
      'Next.js 16',
      'React 19',
      'Tailwind CSS v4',
      'motion/react',
      'Recharts',
      'jszip',
      'IndexedDB',
      '@google/genai',
      'Zod v4',
    ],
    role: 'Creator & Sole Developer',
    architecture: [
      'Client-Side Privacy Pipeline: jszip extraction and full-history aggregation execute inside a Web Worker before persisting to IndexedDB; sensitive fields (ip_addr, incognito_mode, offline) are stripped immediately, and batch exclusions recalculate analytics and export a cleaned .zip.',
      'Interactive Views & Telemetry: Overview (listening minutes, plays, streaks, monthly chart) plus 4 Explore modes — Obsessions (single-day binges, True Loyalty Score, first listen timeline, buried treasures), Habits (heatmap, 24-hour clock, weekday/weekend split, shuffle gauge, skip graveyard), Timeline (artist racing bar chart, 4-per-row Life Eras flow graph), and Deep Cuts (Longest Silence, adjustable 1–180m Sessions Explorer, Travel Eras with 10-day merged trips, Wrapped Blind Spot, and 9 collapsible analytics modules).',
      'Zero-Key Media Proxies & Caching: /api/artwork chains Spotify oEmbed, iTunes, and Deezer for album art and artist portraits, while /api/preview chains iTunes and Deezer for 30s song previews with caching.',
      'AI Studio & Highlight Reel: Structured @google/genai + Zod v4 insight cards and Deep Scan report (with keyless Demo/preview mode), Entity Telemetry Drawer for any artist or track, and a 9-slide Highlight Reel (matte charcoal, thermal iridescent gradients, film grain, Pick a Period, 30s previews, AI archetype/roast, and 1080×1920 PNG poster export).',
    ],
    details:
      'Wavelength transforms raw Spotify Extended Streaming History archives into a fast, privacy-first telemetry workbench built with Next.js 16 (Turbopack), React 19, Tailwind CSS v4, motion/react, and Recharts. All archive parsing happens locally in a Web Worker with IndexedDB persistence so sensitive metadata never leaves the browser. Users start in a streamlined Simple view with plain-English headlines and can toggle Deep mode for power controls, adjustable session gaps, batch exclusions with cleaned .zip export, an Entity Telemetry Drawer, structured Gemini AI insights (with keyless Demo mode), and a 9-slide Wrapped-style Highlight Reel complete with zero-key 30s song previews and downloadable 1080×1920 PNG posters.',
    repoUrl: 'https://github.com/iarcecas/wavelength',
  },
];
