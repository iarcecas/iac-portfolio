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
    title: 'Hybrid Cloud & Local AI Agent Pipeline',
    context: 'CIS*4900 · Senior Capstone Research',
    year: '2026',
    summary:
      'Compares paid cloud AI models (gemini-3.5-flash-lite, gpt-6-luna, claude-haiku-5-5) with a smaller local model (gemma3) running on a regular laptop to cut API costs without losing accuracy.',
    metrics: [
      {
        value: '270',
        label: 'Test runs across 4 setups',
      },
      {
        value: '33.7%–53.7%',
        label: 'Lower cloud API cost using a local model first',
      },
      {
        value: '30.0% → 56.7%',
        label: 'Higher accuracy after adding an early source check',
      },
    ],
    tech: ['Python', 'LangGraph', 'Pydantic v2', 'Ollama', 'CodeCarbon'],
    role: 'Lead Researcher & Developer',
    architecture: [
      'Uses LangGraph to send simple extraction work to a local gemma3 model (via Ollama) and save paid cloud models for harder steps.',
      'Checks every AI response against Pydantic v2 rules so bad or missing data gets caught before moving on.',
      'Added an early fact-check against the original source text, boosting exact accuracy from 30.0% to 56.7%.',
      'Tracked energy use, speed, and API cost across 270 test runs using CodeCarbon.',
    ],
    details:
      'Written as an ACM-style research paper testing how well a regular laptop can work alongside paid cloud AI models (gemini-3.5-flash-lite, gpt-6-luna, claude-haiku-5-5). By letting a smaller 4-bit local gemma3 model handle first-pass extraction and using cloud models to verify and wrap up the results, the setup cut API costs by 33.7%–53.7% while measuring power usage with CodeCarbon.',
  },
  {
    id: 'united-way-volunteer-platform',
    frame: 'FRAME 02A',
    title: 'Volunteer Management Platform — United Way',
    context: 'CIS*3750 · Community Project',
    year: '2026',
    summary:
      'Web app that matches volunteers with United Way Guelph Wellington Dufferin programs, built with a 4-person student team.',
    highlights: [
      'Built and improved volunteer-matching flows that follow Canadian accessibility (AODA), privacy (PIPEDA), and email (CASL) rules.',
      'Ran live testing sessions with United Way staff and used their feedback to make the site easier to use.',
      'Worked closely in a team of 4 with 2–3 check-in meetings every week from start to finish.',
    ],
    tech: ['TypeScript', 'Next.js', 'React', 'Python', 'PostgreSQL (Neon)', 'Figma', 'UML'],
    role: 'Full-Stack Developer & Systems Analyst (4-Person Team)',
    architecture: [
      'Mapped out how users and admins move through the site with UML diagrams before writing code.',
      'Turned Figma mockups into a responsive Next.js and React front-end designed to meet AODA accessibility rules.',
      'Stored volunteer and program data in PostgreSQL (Neon) with Python backend logic to handle matching.',
      'Built sign-up, privacy, and messaging flows around PIPEDA and CASL requirements.',
    ],
    details:
      'Built for United Way Guelph Wellington Dufferin in a 4-person team for CIS*3750. We started with UML planning and Figma designs, then built volunteer-matching workflows that respect accessibility (AODA), privacy (PIPEDA), and email consent (CASL) standards. Regular demos and live usability testing with United Way staff guided our updates across 2–3 weekly meetings.',
  },
  {
    id: 'rawfilm',
    frame: 'FRAME 03A',
    title: 'RawFilm — Android RAW Camera with Film Filters',
    context: 'Personal Project · Android App',
    year: '2026',
    summary:
      'Android camera app that applies real-time film looks directly on the phone’s GPU as you shoot RAW photos, with multi-frame stacking, JPG + DNG saving, and a built-in photo editor.',
    metrics: [
      {
        value: '8 Steps',
        label: 'Live GPU color & film processing (OpenGL ES 3.2)',
      },
      {
        value: '1×–8×',
        label: 'Burst frame stacking for cleaner low-light photos',
      },
      {
        value: '6 Looks',
        label: 'Editable film presets with a strength slider',
      },
    ],
    highlights: [
      'Runs the exact same 8-step GPU filter pipeline for both the live preview and saved photo — covering raw color conversion, noise reduction, white balance, contrast, color look, sharpness, and film grain.',
      'Includes Simple (auto) and Pro (manual ISO, shutter speed, focus, live histogram, overexposure warnings) modes, multi-lens support, and editing after shooting.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'OpenGL ES 3.2', 'GLSL', 'Camera2 RAW', 'Coroutines'],
    role: 'Creator & Sole Developer',
    architecture: [
      'Camera Controls: Uses Android Camera2 RAW_SENSOR capture to find every RAW-capable lens and give you manual ISO, shutter speed, focus distance, tap-to-focus, and metering options.',
      'Real-Time GPU Pipeline: Processes frames on the GPU with OpenGL ES 3.2 shaders across 8 toggleable steps, plus multi-frame alignment and stacking (1×, 4×, 6×, 8×) to reduce noise.',
      'Editable Film Recipes: Stores 6 built-in film looks as JSON files you can tweak live, reset, copy, share, blend from 0–100%, or bypass to see the unedited image.',
      'Gallery & Editor: Saves JPG or JPG + DNG with full EXIF details, includes a swipeable photo viewer with zoom, and lets you re-open any photo to switch looks or adjust settings.',
    ],
    details:
      'RawFilm is an Android camera app built with Kotlin and Jetpack Compose that gives live RAW camera feeds a real film-style look directly on the phone’s GPU. Both the viewfinder and final saved photo go through the same OpenGL ES 3.2 shader pipeline. It includes manual Pro controls, motion-aware burst stacking (1×–8×) for cleaner shadows, 6 customizable JSON film recipes, a built-in gallery and non-destructive editor, and unit tests for color math, controls, alignment, and saving.',
    repoUrl: 'https://github.com/iarcecas/RawFilm',
  },
  {
    id: 'wavelength-spotify-analyzer',
    frame: 'FRAME 04A',
    title: 'Wavelength — Spotify Listening History Analyzer',
    context: 'Personal Project · Web App & AI',
    year: '2026',
    summary:
      'Private web app that turns your Spotify Extended Streaming History download into interactive charts, a 9-slide Wrapped-style recap, free 30-second song previews, and optional AI insights.',
    metrics: [
      {
        value: '9 Slides',
        label: 'Interactive recap you can download as a PNG poster',
      },
      {
        value: '0 API Keys',
        label: 'Free album covers & 30s song previews',
      },
      {
        value: '100% Local',
        label: 'Your Spotify files are processed inside your browser',
      },
    ],
    highlights: [
      'Unzips and processes your data locally in a background Web Worker, saves it to your browser (IndexedDB), and immediately removes private fields like IP address and incognito mode.',
      'Start in an easy Simple mode with plain-English summaries, or switch to Deep mode for advanced filters and extra charts.',
      'Click any artist or song for detailed stats, hide unwanted tracks and export a clean .zip, and try AI insights in Demo mode with no key required.',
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
      'Private Local Processing: Uses jszip inside a Web Worker to unpack and analyze your Spotify archive right in the browser, stores results in IndexedDB, strips private fields right away, and lets you remove songs/artists and download a cleaned .zip.',
      'Interactive Charts & Views: Includes Overview (listening time, streaks, top artists/songs, monthly chart) plus Obsessions (big single-day binges, loyalty score, forgotten favourites), Habits (calendar heatmap, 24-hour clock, shuffle and skip stats), Timeline (racing bar chart and listening eras), and Deep Cuts (longest breaks, sessions explorer, travel trips, and 9 extra expandable stats).',
      'Free Artwork & Song Previews: Built-in proxy routes fetch album art, artist photos, and 30-second previews from Spotify oEmbed, iTunes, and Deezer with caching — no API keys needed.',
      'AI Insights & Highlight Reel: Optional Gemini AI insights validated with Zod (also works in Demo mode without a key), a slide-over detail panel for any artist or track, and a 9-slide recap story with custom date ranges, song previews, and downloadable 1080×1920 PNG posters.',
    ],
    details:
      'Wavelength turns a raw Spotify Extended Streaming History download into a fast, private listening dashboard built with Next.js 16, React 19, Tailwind CSS v4, motion/react, and Recharts. Your files never leave your device — everything is unpacked in a Web Worker and saved locally in IndexedDB with sensitive metadata stripped out. It starts in a simple, readable view with clear takeaways and lets you switch to Deep mode whenever you want more controls, custom session gaps, batch song exclusions, artist/track popouts, AI summaries, and a shareable 9-slide highlight reel.',
    repoUrl: 'https://github.com/iarcecas/wavelength',
  },
];
