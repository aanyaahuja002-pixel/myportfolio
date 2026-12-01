/**
 * AANYA'S WORLD — IMMERSIVE 3D CINEMATIC HOUSE PORTFOLIO
 * Three.js 3D Environment, First-Person Hands Interaction & Cinematic Camera Navigation
 */

const PORTFOLIO_CONFIG = {
  // 1. PORTRAIT IMAGE
  portraitImage: 'assets/aanya_portrait.jpg',
  portraitAlt: 'Aanya Ahuja - First-Year B.Tech CSE (AI/ML) Student at Newton School of Technology',
  portraitCaption: 'SUBJECT: AANYA AHUJA | B.TECH CSE (AI/ML)',

  // 2. PERSONAL DETAILS
  name: 'Aanya',
  fullName: 'Aanya Ahuja',
  eyebrow: 'THE PERSON BEHIND THE FILE',
  title: "Hi, I'm Aanya Ahuja.",
  leadBio: "I am a first-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology. I am developing my skills in programming, web development, problem-solving and AI-driven applications. Through independent projects, hackathons and open-source contributions, I enjoy turning ideas into practical solutions. My goal is to build a strong foundation in software engineering and AI/ML.",
  subBio: "B.Tech Computer Science and Engineering (AI/ML) · Newton School of Technology · First Year · Expected Graduation: 2030.",
  currentStatus: 'First-Year B.Tech CSE (AI/ML) · Newton School of Technology (2026–2030)',
  aboutStory: [
    "Hey, I'm Aanya Ahuja, a first-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology.",
    "I'm someone who enjoys exploring how technology works and turning ideas into something real. My journey into programming started with learning the fundamentals, and gradually grew into building projects, experimenting with new technologies, participating in hackathons and contributing to open-source communities.",
    "I enjoy working across different areas of technology, from web development and interactive experiences to exploring artificial intelligence and its practical applications. I've independently developed projects like AVENORA, collaborated on projects such as Gale Atlas for NASA Space Apps, and worked on open-source contributions through GitHub.",
    "Beyond coding, I enjoy creative work, photography, filmmaking, fitness and discovering new things. I believe in learning by building, experimenting, making mistakes and continuously improving.",
    "I'm currently focused on strengthening my programming fundamentals, exploring AI/ML and becoming a better problem solver, one project at a time."
  ],
  
  // 3. EDITABLE DOSSIER FIELDS
  dossier: {
    name: 'Aanya Ahuja',
    degree: 'B.Tech Computer Science and Engineering (AI/ML)',
    institution: 'Newton School of Technology',
    academicYear: 'First year',
    expectedGraduation: '2030',
    education: 'B.Tech CSE (AI/ML) · Newton School of Technology (First Year, Expected 2030)',
    focus: 'Programming, Web Development, Problem-Solving & AI/ML',
    location: 'India',
    email: 'aanyaahuja002@gmail.com'
  },

  // 4. SOCIAL & CONTACT LINKS
  socialLinks: {
    email: 'mailto:aanyaahuja002@gmail.com',
    github: 'https://github.com/aanyaahuja002-pixel',
    linkedin: 'https://www.linkedin.com/in/aanya-ahuja-459a62422/'
  },

  // 5. SKILLS & TECHNOLOGIES (14 evidence-backed skills, no invented proficiency levels)
  skills: [
    // Programming
    {
      name: 'Python',
      category: 'Programming',
      icon: '🐍',
      desc: 'Foundational programming, scripting, problem-solving, and AI/ML coursework.'
    },
    {
      name: 'JavaScript',
      category: 'Programming',
      icon: '⚡',
      desc: 'Interactive DOM logic, asynchronous workflows, and browser rendering in web applications.'
    },
    // Web Development
    {
      name: 'HTML',
      category: 'Web Development',
      icon: '🌐',
      desc: 'Semantic document structure, accessible landmarks, and interactive web layouts.'
    },
    {
      name: 'CSS',
      category: 'Web Development',
      icon: '🎨',
      desc: 'Responsive layouts, custom styling, transitions, and visual theming.'
    },
    {
      name: 'React',
      category: 'Web Development',
      icon: '⚛️',
      desc: 'Component-based UI architecture, state management, and interactive modals.',
      evidenceUrl: 'https://github.com/aanyaahuja002-pixel/AVENORA',
      evidenceLabel: 'AVENORA Repo'
    },
    {
      name: 'Next.js',
      category: 'Web Development',
      icon: '▲',
      desc: 'App Router architecture, structured pages, and server-side API route handlers.',
      evidenceUrl: 'https://github.com/aanyaahuja002-pixel/AVENORA',
      evidenceLabel: 'AVENORA Repo'
    },
    {
      name: 'TypeScript',
      category: 'Web Development',
      icon: '📘',
      desc: 'Typed React components, property data models, and filter state interfaces.',
      evidenceUrl: 'https://github.com/aanyaahuja002-pixel/AVENORA',
      evidenceLabel: 'AVENORA Repo'
    },
    {
      name: 'Tailwind CSS',
      category: 'Web Development',
      icon: '💨',
      desc: 'Utility-first responsive styling and design tokens for web interfaces.',
      evidenceUrl: 'https://github.com/aanyaahuja002-pixel/AVENORA',
      evidenceLabel: 'AVENORA Repo'
    },
    // 3D and Animation
    {
      name: 'Three.js',
      category: '3D and Animation',
      icon: '🧊',
      desc: 'Scene construction, lighting, procedural canvas textures, and raycast interaction.'
    },
    {
      name: 'GSAP',
      category: '3D and Animation',
      icon: '🎞️',
      desc: 'Scroll-scrubbed timelines, ScrollTrigger motion, and smooth UI transitions.',
      evidenceUrl: 'https://github.com/aanyaahuja002-pixel/AVENORA',
      evidenceLabel: 'AVENORA Repo'
    },
    // Development Tools
    {
      name: 'Git',
      category: 'Development Tools',
      icon: '🔀',
      desc: 'Branching, commit history tracking, diff verification, and pull request workflows.',
      evidenceUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/61',
      evidenceLabel: 'Bash-Oneliner PR #61'
    },
    {
      name: 'GitHub',
      category: 'Development Tools',
      icon: '🐙',
      desc: 'Repository hosting, open-source pull requests, issue documentation, and GitHub Actions.',
      evidenceUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/75',
      evidenceLabel: 'Bash-Oneliner PR #75'
    },
    {
      name: 'Bash',
      category: 'Development Tools',
      icon: '💻',
      desc: 'Command-line utilities, file and text processing, input handling, and pipeline debugging.',
      evidenceUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/76',
      evidenceLabel: 'Bash-Oneliner PR #76'
    },
    {
      name: 'Shell scripting',
      category: 'Development Tools',
      icon: '📜',
      desc: 'Reproducible verification scripts, Bats test suites, and safe sandbox automation.',
      evidenceUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/63',
      evidenceLabel: 'Bash-Oneliner PR #63'
    }
  ],

  // 6. HOBBIES & INTERESTS (Beyond the Screen)
  hobbies: [
    {
      id: 1,
      title: 'Calisthenics',
      desc: 'Focus, bodyweight strength, discipline, and constant incremental progress.',
      accent: 'caramel',
      icon: '🤸‍♀️'
    },
    {
      id: 2,
      title: 'Gym & Fitness',
      desc: 'Building consistency, physical strength, mental clarity, and healthy daily habits.',
      accent: 'sage',
      icon: '🏋️‍♀️'
    },
    {
      id: 3,
      title: 'Coding & Building',
      desc: 'Learning through deliberate practice and transforming creative concepts into working software.',
      accent: 'gold',
      icon: '💻'
    },
    {
      id: 4,
      title: 'Photography',
      desc: 'Exploring composition, natural lighting, camera work, and capturing candid moments.',
      accent: 'rose',
      icon: '📷'
    },
    {
      id: 5,
      title: 'Video Creation',
      desc: 'Exploring camera angles, dynamic editing, pacing, and engaging visual storytelling.',
      accent: 'teal',
      icon: '🎬'
    },
    {
      id: 6,
      title: 'Design & Creativity',
      desc: 'Crafting thoughtful visual aesthetics, balanced layouts, and memorable user experiences.',
      accent: 'walnut',
      icon: '🖌️'
    }
  ],

  // 7. ACHIEVEMENTS & EXPERIENCE
  achievements: [
    {
      id: 'cert-worldquant-gold',
      event: 'WorldQuant Challenge® — GOLD LEVEL',
      date: '2026',
      role: 'Participant & Alpha Creator',
      learned: 'Quantitative modeling, statistical hypothesis formulation, and backtesting workflows on the WorldQuant BRAIN platform.',
      outcome: 'Attained Gold Level standing in the WorldQuant Challenge®.'
    },
    {
      id: 'cert-worldquant-silver',
      event: 'WorldQuant Challenge® — SILVER LEVEL',
      date: '2026',
      role: 'Participant & Alpha Creator',
      learned: 'Quantitative data modeling, feature testing, and alpha evaluation on the WorldQuant BRAIN platform.',
      outcome: 'Awarded Silver Level standing in the WorldQuant Challenge®.'
    },
    {
      id: 'cert-worldquant-bronze',
      event: 'WorldQuant Challenge® — BRONZE LEVEL',
      date: '2026',
      role: 'Participant',
      learned: 'Foundational quantitative research workflows and signal formulation on the WorldQuant BRAIN platform.',
      outcome: 'Achieved Bronze Level standing in the WorldQuant Challenge®.'
    },
    {
      id: 'cert-nasa-spaceapps',
      event: 'NASA Space Apps Challenge 2026',
      date: 'November 14–15, 2026',
      role: 'Galactic Problem Solver — Research, Technical Documentation & Presentation Development',
      learned: 'Synthesizing open NASA planetary and mission datasets (Curiosity, MRO, MAVEN, InSight, Perseverance, SWIM) into structured project documentation and team presentation narratives.',
      outcome: 'Conferred Galactic Problem Solver recognition for Gale Atlas team participation.'
    },
    {
      id: 'cert-hacktoberfest',
      event: 'Hacktoberfest 2026 — Newton School of Technology & MLH',
      date: 'October 24–25, 2026',
      role: 'Participant',
      learned: 'Collaborative Git workflows, pull request conventions, and sprint-based open-source participation organized by Newton School of Technology, MLH, and DEV.',
      outcome: 'Awarded Certificate of Achievement as Hacktoberfest 2026 participant.'
    },
    {
      id: 'teamrhomb-top40',
      event: 'PRBIT — TeamRhomb',
      date: '2026',
      role: 'Team Member',
      learned: 'Collaborative hackathon ideation and presenting a team project under competition evaluation.',
      outcome: 'Team selected among the Top 40.',
      url: 'https://teamrhomb.vercel.app/'
    }
  ],

  // 8. SELECTED PROJECTS
  projects: [
    {
      id: 'proj-avenora',
      title: 'AVENORA',
      role: 'Independently developed',
      desc: 'Luxury real estate discovery platform built with Next.js App Router, React, TypeScript, Tailwind CSS v4, and GSAP ScrollTrigger. Features a scroll-scrubbed expanding image hero with interactive sanctuary hotspots and Web Audio ambient sound, multi-parametric filtering across 12 curated Indian listings (Mumbai, Pune, Bangalore, Hyderabad) with Favorites and property detail modals, viewing/advisory forms, and a /api/chat AI property consultant route.',
      tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
      icon: '🏛️',
      repoUrl: 'https://github.com/aanyaahuja002-pixel/AVENORA',
      demoUrl: 'https://avenora-three.vercel.app/'
    },
    {
      id: 'proj-gale-atlas',
      title: 'GALE ATLAS — NASA SPACE APPS 2026',
      role: 'Individual role: Research, technical documentation, and presentation development',
      desc: 'Marswalk route and safety planner around Namib Dune in Gale Crater integrating NASA Curiosity, MRO, MAVEN, InSight, Perseverance, and SWIM observations for suit reserves, weather, radiation, and marsquake evaluation. Contributed research, technical documentation, and presentation development for the team submission.',
      tags: ['Research', 'Technical Documentation', 'Presentation Development', 'NASA Space Apps 2026'],
      icon: '🛰️',
      repoUrl: 'https://github.com/YASHCHAUDHARI007/nasaapps',
      demoUrl: 'https://nasaapps-hazel.vercel.app',
      presentationUrl: 'https://canva.link/nr61hkwjvksun4n'
    },
    {
      id: 'proj-prbit-teamrhomb',
      title: 'PRBIT — TEAMRHOMB',
      role: 'Recognition: Team selected among the Top 40',
      desc: 'Interactive 3D space journey concept guiding developer astronauts toward their first open-source GitHub pull request. Team project selected among the Top 40.',
      tags: ['Top 40 Recognition', '3D Web Concept', 'Open-Source Onboarding'],
      icon: '🚀',
      repoUrl: '',
      demoUrl: 'https://teamrhomb.vercel.app/'
    },
    {
      id: 'proj-aanyas-world',
      title: "The Unknown File — Aanya's World",
      role: 'Independently developed',
      desc: 'Interactive 3D detective study portfolio transitioning from an entrance desk into a 360-degree Three.js room with dual lighting modes, custom canvas wall textures, GSAP motion, and a 3D certificate orbit.',
      tags: ['Three.js', 'WebGL', 'GSAP', 'JavaScript', 'HTML', 'CSS'],
      icon: '🔍',
      repoUrl: 'https://github.com/aanyaahuja002-pixel/portfolio',
      demoUrl: '#'
    }
  ],

  // 9. GITHUB & OPEN-SOURCE CONTRIBUTIONS CONFIG
  github: {
    username: 'aanyaahuja002-pixel',
    profileUrl: 'https://github.com/aanyaahuja002-pixel',
    saiRepo: 'S-AI-Projects/Bash-Oneliner',
    saiRepoUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner'
  },

  // 10. VERIFIED S&AI BASH-ONELINER PULL REQUESTS (R01-T001 .. R01-T010)
  saiContributions: [
    {
      taskId: 'R01-T001',
      prNumber: 61,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/61',
      title: "Correct the 'Show group of user' entry",
      summary: "Replaced invalid `group username` command in README.md with `groups username` and `id -Gn username`, adding a verification script and shell transcript.",
      rationale: "`group` is not a standard Linux user-group lookup command; `groups` and POSIX `id -Gn` accurately return primary and supplementary group memberships."
    },
    {
      taskId: 'R01-T002',
      prNumber: 62,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/62',
      title: 'Find where ldconfig -p gets its answer',
      summary: 'Documented `/etc/ld.so.cache` as the shared library cache source for `ldconfig -p` in README.md alongside technical notes and `check.sh`.',
      rationale: 'Explaining where the dynamic linker cache resides clarifies why `ldconfig` updates are needed after adding shared libraries and prevents stale cache confusion.'
    },
    {
      taskId: 'R01-T003',
      prNumber: 63,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/63',
      title: 'Use yes | rm -r safely in a sandbox',
      summary: 'Added safety documentation distinguishing `yes | rm -r`, `rm -rf`, and `yes n | rm -ri`, plus an isolated 20-file sandbox generator, `safe_rm.sh`, and Bats tests.',
      rationale: 'Piping `yes` into recursive removal suppresses interactive prompts blindly; isolating and testing prompt behavior in a disposable sandbox demonstrates non-destructive verification.'
    },
    {
      taskId: 'R01-T004',
      prNumber: 65,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/65',
      title: 'Map getent databases to /etc/nsswitch.conf',
      summary: 'Expanded `getent` documentation in README.md and `GETENT.md` with service port lookup examples and a database-to-`/etc/nsswitch.conf` verification script.',
      rationale: 'Connecting `getent` queries directly to Name Service Switch sources explains why local files, DNS, or LDAP entries resolve dynamically rather than via flat `/etc` greps.'
    },
    {
      taskId: 'R01-T005',
      prNumber: 73,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/73',
      title: "Align heading and command for 'Select lines start with string' and add test suite",
      summary: "Aligned the README.md heading example (`@S`) with its actual `awk` prefix pattern, added an equivalent `grep '^@S'` one-liner, fixtures, and a Bats test suite.",
      rationale: 'Mismatched headings and regex examples confuse readers; automated fixture tests guarantee the documented pattern matches exact line-start tokens.'
    },
    {
      taskId: 'R01-T006',
      prNumber: 74,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/74',
      title: 'Probe a web server with nc and add raw HTTP HEAD example',
      summary: 'Documented a CRLF-formatted raw `HTTP/1.1 HEAD` request piped through `nc` in README.md with `probe.sh`, captured response headers, and session transcript.',
      rationale: 'HTTP/1.1 servers require strict `\\r\\n\\r\\n` framing and a `Host` header; sending `HEAD` cleanly tests socket connectivity without fetching full response bodies.'
    },
    {
      taskId: 'R01-T007',
      prNumber: 75,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/75',
      title: 'Run a README one-liner automatically in GitHub Actions',
      summary: 'Clarified `lsblk` ROTA disk checks in README.md, added `extract.sh`, and built a GitHub Actions workflow (`.github/workflows/r01-t007.yml`) running the extracted check.',
      rationale: 'CI execution prevents documentation drift by automatically extracting and executing documented shell one-liners on clean runner environments.'
    },
    {
      taskId: 'R01-T008',
      prNumber: 76,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/76',
      title: 'Preserve byte-for-byte fidelity in read user input',
      summary: 'Replaced `read input` / `echo $input` with `IFS= read -r input` and safe printing, backed by `read_exact.sh`, `NOTES.md`, and edge-case Bats tests.',
      rationale: 'Default `read` trims `IFS` whitespace and interprets backslash escapes, while unquoted `echo` triggers globbing and option parsing; `IFS= read -r` preserves exact bytes.'
    },
    {
      taskId: 'R01-T009',
      prNumber: 83,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/83',
      title: 'Add fc range listing and pattern replacement examples',
      summary: 'Added `fc -l` range listing examples, pattern substitution notes, `set -o history` script caveat, `check.sh`, and interactive session logs.',
      rationale: 'Documenting `fc` range indexing and non-interactive history defaults avoids empty-output traps when testing shell history builtins inside scripts.'
    },
    {
      taskId: 'R01-T010',
      prNumber: 84,
      prUrl: 'https://github.com/S-AI-Projects/Bash-Oneliner/pull/84',
      title: 'Add grep equivalent for field starts with string and compare benchmarks',
      summary: "Documented `grep -E '^[[:space:]]*Linux'` alongside `awk '$1 ~ /^Linux/'` with benchmark comparisons, fixtures, and `check.sh`.",
      rationale: "Naive `grep '^Linux'` silently drops indented lines because `awk`'s `$1` strips leading whitespace; anchoring `[[:space:]]*` achieves parity across tools."
    }
  ]
};

const GITHUB_RUNTIME_STATE = {
  loaded: false,
  loading: false,
  profile: null,
  repos: null,
  events: null,
  prs: null,
  contributions: null,
  errors: {}
};

async function fetchGitHubPortfolioData(force = false) {
  if (GITHUB_RUNTIME_STATE.loading || (GITHUB_RUNTIME_STATE.loaded && !force)) {
    return GITHUB_RUNTIME_STATE;
  }

  GITHUB_RUNTIME_STATE.loading = true;
  const username = PORTFOLIO_CONFIG.github.username;

  const safeFetchJson = async (url, key) => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
      clearTimeout(timer);
      if (!res.ok) {
        GITHUB_RUNTIME_STATE.errors[key] = `HTTP ${res.status}`;
        return null;
      }
      return await res.json();
    } catch (err) {
      GITHUB_RUNTIME_STATE.errors[key] = err && err.message ? err.message : 'Network error';
      return null;
    }
  };

  const [profile, repos, events, prSearch, contributions] = await Promise.all([
    safeFetchJson(`https://api.github.com/users/${username}`, 'profile'),
    safeFetchJson(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, 'repos'),
    safeFetchJson(`https://api.github.com/users/${username}/events/public?per_page=30`, 'events'),
    safeFetchJson(`https://api.github.com/search/issues?q=author:${username}+type:pr&per_page=50`, 'prs'),
    safeFetchJson(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, 'contributions')
  ]);

  if (profile) GITHUB_RUNTIME_STATE.profile = profile;
  if (Array.isArray(repos)) GITHUB_RUNTIME_STATE.repos = repos;
  if (Array.isArray(events)) GITHUB_RUNTIME_STATE.events = events;
  if (prSearch && Array.isArray(prSearch.items)) GITHUB_RUNTIME_STATE.prs = prSearch.items;
  if (contributions && Array.isArray(contributions.contributions)) GITHUB_RUNTIME_STATE.contributions = contributions;

  GITHUB_RUNTIME_STATE.loaded = true;
  GITHUB_RUNTIME_STATE.loading = false;
  return GITHUB_RUNTIME_STATE;
}

/* ==========================================================================
   GLOBAL APP STATE
   ========================================================================== */

let inHouseMode = false;
let isFlashlightOn = true;
let activeStationKey = 'contact';
let mouseCoords = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
let smoothMouseCoords = { x: mouseCoords.x, y: mouseCoords.y };
let interactiveHitTargets = [];

// 7 Circular Interactive Stations Around Camera (0, 1.55, 0)
const STATION_CONFIGS = {
  contact: {
    stationKey: 'contact',
    hotspotId: 'contact',
    title: 'Contact — Correspondence Desk',
    icon: '✉️',
    prompt: 'Examine Correspondence Desk',
    targetLon: -90,
    targetLat: -5,
    pos: { x: 0, y: 1.05, z: -4.6 },
    themeKey: 'contact'
  },
  projects: {
    stationKey: 'projects',
    hotspotId: 'projects',
    title: 'Projects — Architecture & Builds',
    icon: '🚀',
    prompt: 'Inspect Projects Chronicle',
    targetLon: -37,
    targetLat: -5,
    pos: { x: 4.4, y: 1.05, z: -3.3 },
    themeKey: 'projects'
  },
  github: {
    stationKey: 'github',
    hotspotId: 'github',
    title: 'GitHub — Contributions & Open Source',
    icon: '⌘',
    prompt: 'Inspect GitHub Activity & PRs',
    targetLon: 0,
    targetLat: -3,
    pos: { x: 5.4, y: 1.5, z: 0 },
    themeKey: 'github'
  },
  achievements: {
    stationKey: 'achievements',
    hotspotId: 'achievements',
    title: 'Achievements — Certificates & Recognition',
    icon: '🏆',
    prompt: 'Enter 3D Certificate Orbit',
    targetLon: 34,
    targetLat: -3,
    pos: { x: 4.5, y: 1.35, z: 3.2 },
    themeKey: 'achievements'
  },
  about: {
    stationKey: 'about',
    hotspotId: 'portrait',
    title: 'About Me — Personal Introduction',
    icon: '👤',
    prompt: 'Read About Aanya',
    targetLon: 90,
    targetLat: -2,
    pos: { x: 0, y: 1.45, z: 4.4 },
    themeKey: 'about'
  },
  hobbies: {
    stationKey: 'hobbies',
    hotspotId: 'creative',
    title: 'Hobbies — Beyond the Terminal',
    icon: '📷',
    prompt: 'Explore Creative Pursuits',
    targetLon: 145,
    targetLat: -5,
    pos: { x: -4.4, y: 1.15, z: 3.2 },
    themeKey: 'creative'
  },
  skills: {
    stationKey: 'skills',
    hotspotId: 'laptop',
    title: 'Skills — Technical Stack',
    icon: '💻',
    prompt: 'Inspect Verified Technologies',
    targetLon: -143,
    targetLat: -6,
    pos: { x: -4.4, y: 1.05, z: -3.3 },
    themeKey: 'skills'
  }
};

const ROOM_TARGETS = {
  main: { camPos: { x: 0, y: 1.55, z: 0 }, lookAt: { x: 0, y: 1.5, z: 500 }, name: 'Main (About Me)' },
  study: { camPos: { x: 0, y: 1.55, z: 0 }, lookAt: { x: -500, y: 1.3, z: -350 }, name: 'Study (Skills)' },
  creative: { camPos: { x: 0, y: 1.55, z: 0 }, lookAt: { x: -500, y: 1.3, z: 350 }, name: 'Creative (Hobbies)' },
  projects: { camPos: { x: 0, y: 1.55, z: 0 }, lookAt: { x: 500, y: 1.3, z: -350 }, name: 'Projects' },
  github: { camPos: { x: 0, y: 1.55, z: 0 }, lookAt: { x: 500, y: 1.3, z: 0 }, name: 'GitHub' },
  achievements: { camPos: { x: 0, y: 1.55, z: 0 }, lookAt: { x: 500, y: 1.3, z: 350 }, name: 'Achievements' },
  contact: { camPos: { x: 0, y: 1.55, z: 0 }, lookAt: { x: 0, y: 1.3, z: -500 }, name: 'Contact' }
};

/* ==========================================================================
   OPENING SCENE & HOUSE ENTRY HANDLERS
   ========================================================================== */

/* ==========================================================================
   INITIALIZATION BOOTSTRAP
   ========================================================================== */

function bootAanyaWorld() {
  setupOpeningSceneInteractions();
  initThreeJSHouse();
  initHandsRig();
  initNavigationAndHUD();
  setupFloatingExhibitsNav();
  initMagnifyingGlassCursor();
  initInspectionModals();
  initAchievementsOrbit();
  initAtmosphericDustCanvas();
  initSoundAmbience();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootAanyaWorld);
} else {
  bootAanyaWorld();
}

function setupOpeningSceneInteractions() {
  const openingScene = document.getElementById('opening-scene');
  const btnEnter = document.getElementById('btn-enter-house');
  const btnLightOn = document.getElementById('btn-enter-light-on');
  const btnLightOff = document.getElementById('btn-enter-light-off');
  const clueHotspots = document.querySelectorAll('.clue-hotspot');

  function updateLightPosition(clientX, clientY) {
    mouseCoords.x = clientX;
    mouseCoords.y = clientY;

    const root = document.documentElement;
    root.style.setProperty('--light-x', clientX + 'px');
    root.style.setProperty('--light-y', clientY + 'px');

    const normX = (clientX / window.innerWidth - 0.5) * 2;
    const normY = (clientY / window.innerHeight - 0.5) * 2;

    const desk = document.getElementById('investigation-desk');
    if (desk) {
      const rotY = normX * 4;
      const rotX = 12 - normY * 3;
      desk.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }
  }

  window.addEventListener('mousemove', (e) => {
    updateLightPosition(e.clientX, e.clientY);
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      updateLightPosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) {
      updateLightPosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  // Clue Hotspots on Opening Desk
  clueHotspots.forEach(hotspot => {
    hotspot.addEventListener('click', (e) => {
      e.stopPropagation();
      const clue = hotspot.getAttribute('data-clue');
      openInspectionModal(clue);
    });
  });

  document.querySelectorAll('.clue-inspect-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const clue = btn.getAttribute('data-clue');
      openInspectionModal(clue);
    });
  });

  // Dual Entrance Lighting Choices: Light ON vs Light OFF
  if (btnLightOn) {
    btnLightOn.addEventListener('click', () => {
      enterHouseExperience(true);
    });
  }
  if (btnLightOff) {
    btnLightOff.addEventListener('click', () => {
      enterHouseExperience(false);
    });
  }

  if (btnEnter) {
    btnEnter.addEventListener('click', () => {
      enterHouseExperience(true);
    });
  }

  // Return to Desk button
  const returnDeskBtn = document.getElementById('btn-return-desk');
  if (returnDeskBtn) {
    returnDeskBtn.addEventListener('click', () => {
      exitHouseToDesk();
    });
  }
}

function enterHouseExperience(lightChoice) {
  if (inHouseMode) return;
  if (typeof lightChoice === 'boolean') {
    isFlashlightOn = lightChoice;
  }
  onWindowResize();
  const openingScene = document.getElementById('opening-scene');
  if (!openingScene) return;

  inHouseMode = true;
  activeStationKey = 'about';
  document.body.classList.add('in-house');

  // Highlight About in top typographic bar
  document.querySelectorAll('.typographic-nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-station') === 'about');
  });

  // Fade out opening screen
  openingScene.classList.add('scene-hidden');
  setTimeout(() => {
    if (inHouseMode) openingScene.style.display = 'none';
  }, 950);

  // Apply chosen persistent scene lighting in Three.js
  applySceneLighting(isFlashlightOn);

  // Strictly fixed eye-level camera pivot at the center of the compact room (0, 1.55, 0)
  // Face the South Identity Wall (About Me) upon entry
  const cam = camera || window.houseCamera;
  const targetLook = cameraTarget || window.cameraTarget;
  if (cam && targetLook) {
    cam.position.set(0, 1.55, 0);
    lon = 90;  // Identity Wall (About Me)
    lat = 0;   // Pure fixed-position yaw-only rotation
    phi = Math.PI / 2;
    theta = THREE.MathUtils.degToRad(lon);
    targetLook.set(
      cam.position.x + 500 * Math.sin(phi) * Math.cos(theta),
      cam.position.y,
      cam.position.z + 500 * Math.sin(phi) * Math.sin(theta)
    );
    cam.lookAt(targetLook);
  }

  // Immediate frame render on enter
  if (renderer && scene && cam) {
    renderer.render(scene, cam);
  }

  // Prefetch live GitHub contributions & PR states for the GitHub section
  fetchGitHubPortfolioData();

  // Play brief AANYA assembly sweep, then automatically reveal the full 5-paragraph About Me introduction
  playAanyaCinematicIntro();
}

function applySceneLighting(isOn) {
  const g = window.gsap || (typeof gsap !== 'undefined' ? gsap : null);
  const targetAmbient = isOn ? 0.85 : 0.50;
  const targetChandelier = isOn ? 2.8 : 1.4;
  const targetSun = isOn ? 1.0 : 0.4;

  if (g && window.ambientLight) {
    g.to(window.ambientLight, { intensity: targetAmbient, duration: 0.8, ease: 'power2.out' });
  } else if (window.ambientLight) {
    window.ambientLight.intensity = targetAmbient;
  }

  if (g && window.chandelierLight) {
    g.to(window.chandelierLight, { intensity: targetChandelier, duration: 0.8, ease: 'power2.out' });
  } else if (window.chandelierLight) {
    window.chandelierLight.intensity = targetChandelier;
  }

  if (g && window.sunLight) {
    g.to(window.sunLight, { intensity: targetSun, duration: 0.8, ease: 'power2.out' });
  } else if (window.sunLight) {
    window.sunLight.intensity = targetSun;
  }

  if (window.playerFlashlight) {
    window.playerFlashlight.visible = true;
    window.playerFlashlight.intensity = isOn ? 1.5 : 2.3;
  }

  const overlay = document.getElementById('house-flashlight-overlay');
  if (overlay) {
    overlay.style.opacity = isOn ? '0.12' : '0.35';
  }
}

window.applySceneLighting = applySceneLighting;
window.enterHouseExperience = enterHouseExperience;
window.exitHouseToDesk = exitHouseToDesk;
window.openInspectionModal = openInspectionModal;
window.closeInspectionModal = closeInspectionModal;
window.navigateToRoom = navigateToRoom;

function exitHouseToDesk() {
  const openingScene = document.getElementById('opening-scene');
  if (!openingScene) return;

  inHouseMode = false;
  document.body.classList.remove('in-house');
  openingScene.style.display = 'flex';
  openingScene.classList.remove('scene-hidden');
}

/* ==========================================================================
   2. THREE.JS 3D HOUSE ENGINE (Aanya World)
   Rich Victorian Detective Study with Dark Walnut Wainscoting, Timber Ceilings,
   Brick Fireplace, Movable Physical 3D Cards, and Mouse-Following Flashlight.
   ========================================================================== */

let scene, camera, renderer;
let cameraTarget = new THREE.Vector3(0, 1.3, -0.5);
let isUserInteracting = false;
let onMouseDownMouseX = 0, onMouseDownMouseY = 0;
let lon = 0, onMouseDownLon = 0;
let lat = 0, onMouseDownLat = 0;
let phi = 0, theta = 0;
let threeDHotspots = [];

// Movable 3D Cards & Physical Physics State
let movableCards = [];
let movableCardMeshes = [];
let hoveredCard = null;
let draggedCard = null;
let isDraggingCard = false;
let dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let planeIntersect = new THREE.Vector3();
let dragOffset = new THREE.Vector3();
let cardPointerDownPos = { x: 0, y: 0 };
let cardPrevDragPos = new THREE.Vector3();
let cardRaycaster = new THREE.Raycaster();
let mouseNDC = new THREE.Vector2();

// Dynamic 3D Flashlight & Fireplace Lights
let playerFlashlight = null;
let playerFlashlightTarget = null;
let flashlightRaycaster = new THREE.Raycaster();
let fireplaceLight = null;

function initThreeJSHouse() {
  const canvas = document.getElementById('house-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  try {
    // 1. Scene & Atmospheric Fog
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x18110b);
    scene.fog = new THREE.FogExp2(0x221810, 0.012);

    // 2. High-Fidelity WebGL Renderer
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    // 3. Perspective Camera (Human Eye Level ~1.55m)
    camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 1.55, 3.8);
    camera.lookAt(cameraTarget);

    window.houseCamera = camera;
    window.cameraTarget = cameraTarget;
    window.scene = scene;
    window.renderer = renderer;

    // 4. Lighting Setup (Moody ambient, glowing fireplace, warm lamps, dynamic flashlight)
    setupHouseLighting();

    // 5. Construct Intimate Study Architecture
    buildHouseArchitecture();

    // 6. Build Props & Interactive Movable Cards
    buildRoomProps();

    // 7. Camera Orbit & Drag Controls
    setupCameraOrbitControls(canvas);

    // 8. Define 3D Hotspot Spatial Anchors
    setup3DHotspots();

    // 9. Continuous Render Loop (Universal requestAnimationFrame Loop)
    function startRenderLoop() {
      requestAnimationFrame(startRenderLoop);
      animateHouseLoop();
    }
    requestAnimationFrame(startRenderLoop);
    renderer.render(scene, camera);

    // Window Resize Handler
    window.addEventListener('resize', onWindowResize);
  } catch (err) {
    console.warn('Three.js initialization info:', err);
    setup3DHotspots();
  }
}

/* ==========================================================================
   LIGHTING SETUP (Warm, Moody, Atmospheric Vintage Tone)
   ========================================================================== */

function setupHouseLighting() {
  // Moody warm ambient baseline
  const ambientLight = new THREE.AmbientLight(0xffecd2, 0.35);
  scene.add(ambientLight);
  window.ambientLight = ambientLight;

  // Golden sunlight streaming through arched French windows
  const sunLight = new THREE.DirectionalLight(0xfff1d6, 0.85);
  sunLight.position.set(8, 14, -8);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 40;
  sunLight.shadow.bias = -0.001;
  scene.add(sunLight);
  window.sunLight = sunLight;

  // Grand Fireplace Glowing Embers Point Light (X: 0, Z: -12.2)
  fireplaceLight = new THREE.PointLight(0xff6e1a, 1.8, 9, 1.6);
  fireplaceLight.position.set(0, 0.6, -12.2);
  fireplaceLight.castShadow = true;
  scene.add(fireplaceLight);
  window.fireplaceLight = fireplaceLight;

  // Amber point lights in lamps across rooms
  createLampLight(0, 2.7, 0, 0xf0c674, 1.1, 10);          // Main Room Chandelier
  createLampLight(-12.5, 1.1, -6.1, 0xffd27d, 1.4, 7);    // Study Banker's Lamp
  createLampLight(13.2, 1.1, -6.1, 0xffdf9e, 1.4, 7);     // Project Drafting Lamp
  createLampLight(-9.5, 1.2, 8.5, 0xf0c674, 1.2, 7);      // Creative Darkroom Lamp
  createLampLight(11.5, 2.3, 8.5, 0xfff0d0, 1.3, 8);      // Achievement Picture Light
  createLampLight(0, 1.1, -8.8, 0xffd27d, 1.3, 7);        // Correspondence Bureau Lamp

  // Dynamic 3D Player Flashlight (Co-located near camera pivot for even room illumination)
  playerFlashlight = new THREE.SpotLight(0xfff5e0, 1.8, 32, Math.PI / 5.2, 0.55, 1.4);
  playerFlashlight.position.set(0, 1.55, 0.4);
  playerFlashlight.castShadow = true;
  playerFlashlight.shadow.mapSize.width = 1024;
  playerFlashlight.shadow.mapSize.height = 1024;

  playerFlashlightTarget = new THREE.Object3D();
  playerFlashlightTarget.position.set(0, 1.3, -0.5);
  scene.add(playerFlashlightTarget);
  playerFlashlight.target = playerFlashlightTarget;

  scene.add(playerFlashlight);
  window.playerFlashlight = playerFlashlight;
  window.playerFlashlightTarget = playerFlashlightTarget;
}

function createLampLight(x, y, z, color, intensity, distance) {
  const light = new THREE.PointLight(color, intensity, distance, 1.8);
  light.position.set(x, y, z);
  light.castShadow = true;
  scene.add(light);

  const bulbGeo = new THREE.SphereGeometry(0.08, 12, 12);
  const bulbMat = new THREE.MeshBasicMaterial({ color: color });
  const bulb = new THREE.Mesh(bulbGeo, bulbMat);
  bulb.position.set(x, y, z);
  scene.add(bulb);
  return light;
}

/* ==========================================================================
   PROCEDURAL TEXTURES (Rich Vintage Materials & Documents)
   ========================================================================== */

function generateWoodFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Dark walnut base
  ctx.fillStyle = '#382518';
  ctx.fillRect(0, 0, 1024, 1024);

  // Parquet herringbone slats
  const slatW = 128;
  const slatH = 32;
  for (let y = 0; y < 1024; y += slatH) {
    for (let x = 0; x < 1024; x += slatW) {
      const shade = Math.floor(Math.random() * 24) - 12;
      const r = Math.max(0, Math.min(255, 62 + shade));
      const g = Math.max(0, Math.min(255, 41 + shade));
      const b = Math.max(0, Math.min(255, 27 + shade));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + 1, y + 1, slatW - 2, slatH - 2);

      // Fine grain lines
      ctx.fillStyle = 'rgba(15, 9, 5, 0.22)';
      ctx.fillRect(x, y, slatW, 1);
      ctx.fillRect(x + Math.floor(Math.random() * 30), y + 10, slatW / 2, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 4);
  return texture;
}

function generateVictorianWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Upper section (0 to 620): Vintage Damask Library Wallpaper
  ctx.fillStyle = '#2c1e15';
  ctx.fillRect(0, 0, 1024, 620);

  // Subtle linen texture
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(232, 213, 188, 0.04)' : 'rgba(12, 7, 4, 0.06)';
    ctx.fillRect(Math.random() * 1024, Math.random() * 620, 2, 2);
  }

  // Damask Stenciled Pattern (Fleur-de-lis & diamond floral lattice)
  ctx.strokeStyle = 'rgba(215, 185, 149, 0.16)';
  ctx.fillStyle = 'rgba(196, 154, 114, 0.14)';
  ctx.lineWidth = 1.5;

  const stepX = 128;
  const stepY = 124;
  for (let y = 30; y < 600; y += stepY) {
    for (let x = 32; x < 1024; x += stepX) {
      const ox = (y / stepY) % 2 === 0 ? 0 : stepX / 2;
      const px = (x + ox) % 1024;

      // Diamond motif
      ctx.beginPath();
      ctx.moveTo(px, y - 28);
      ctx.lineTo(px + 24, y);
      ctx.lineTo(px, y + 28);
      ctx.lineTo(px - 24, y);
      ctx.closePath();
      ctx.stroke();

      // Fleur floral center
      ctx.beginPath();
      ctx.arc(px, y, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Chair Rail Molding (620 to 650)
  const chairRailGrad = ctx.createLinearGradient(0, 620, 0, 650);
  chairRailGrad.addColorStop(0, '#5c3d2e');
  chairRailGrad.addColorStop(0.3, '#8b6347');
  chairRailGrad.addColorStop(0.7, '#382518');
  chairRailGrad.addColorStop(1, '#1e130c');
  ctx.fillStyle = chairRailGrad;
  ctx.fillRect(0, 620, 1024, 30);

  // Lower section (650 to 1024): Dark Walnut Wainscoting Paneling
  ctx.fillStyle = '#2b1b11';
  ctx.fillRect(0, 650, 1024, 374);

  // Recessed wood wainscot panels
  const panelW = 220;
  const panelGap = 36;
  for (let px = panelGap; px < 1024 - panelW; px += panelW + panelGap) {
    // Outer shadow
    ctx.fillStyle = '#180f09';
    ctx.fillRect(px, 675, panelW, 310);
    // Inner panel
    ctx.fillStyle = '#3a2417';
    ctx.fillRect(px + 10, 685, panelW - 20, 290);
    // Raised bevel border
    ctx.strokeStyle = '#6e4933';
    ctx.lineWidth = 3;
    ctx.strokeRect(px + 16, 691, panelW - 32, 278);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.repeat.set(4, 1);
  return texture;
}

function generateCeilingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Dark timber base
  ctx.fillStyle = '#22160d';
  ctx.fillRect(0, 0, 1024, 1024);

  // Coffered Ceiling 4x4 Grid
  const cofferSize = 256;
  for (let cy = 0; cy < 1024; cy += cofferSize) {
    for (let cx = 0; cx < 1024; cx += cofferSize) {
      // Outer beam shadow
      ctx.fillStyle = '#140c07';
      ctx.fillRect(cx + 8, cy + 8, cofferSize - 16, cofferSize - 16);

      // Recessed plaster panel (Warm cream / antique gold undertone)
      ctx.fillStyle = '#2d1e14';
      ctx.fillRect(cx + 28, cy + 28, cofferSize - 56, cofferSize - 56);

      // Beveled inner molding
      ctx.strokeStyle = '#4e3322';
      ctx.lineWidth = 4;
      ctx.strokeRect(cx + 36, cy + 36, cofferSize - 72, cofferSize - 72);

      // Central carved rosette emblem
      ctx.fillStyle = '#6b472e';
      ctx.beginPath();
      ctx.arc(cx + cofferSize / 2, cy + cofferSize / 2, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 3);
  return texture;
}

function generateBookshelfTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Dark walnut shelf case
  ctx.fillStyle = '#22140a';
  ctx.fillRect(0, 0, 1024, 1024);

  // 4 Shelves
  const shelfH = 256;
  const bookColors = ['#5a1818', '#1c3b2b', '#182b4a', '#6a421a', '#442b1a', '#7a2222', '#224433'];

  for (let s = 0; s < 4; s++) {
    const yTop = s * shelfH;

    // Shelf wood plank
    ctx.fillStyle = '#422817';
    ctx.fillRect(0, yTop + shelfH - 24, 1024, 24);
    ctx.fillStyle = '#180d05';
    ctx.fillRect(0, yTop + shelfH - 28, 1024, 4);

    // Books on this shelf
    let curX = 16;
    while (curX < 1000) {
      const bookW = Math.floor(Math.random() * 22) + 20;
      const bookHeight = Math.floor(Math.random() * 40) + 180;
      const bookY = yTop + shelfH - 24 - bookHeight;
      const color = bookColors[Math.floor(Math.random() * bookColors.length)];

      ctx.fillStyle = color;
      ctx.fillRect(curX, bookY, bookW, bookHeight);

      // Gold foil spine ribs & titles
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(curX + 2, bookY + 20, bookW - 4, 2);
      ctx.fillRect(curX + 2, bookY + 26, bookW - 4, 2);
      ctx.fillRect(curX + 2, bookY + bookHeight - 30, bookW - 4, 2);
      ctx.fillRect(curX + 2, bookY + bookHeight - 24, bookW - 4, 2);

      // Spine title shimmer
      ctx.fillStyle = 'rgba(240, 198, 116, 0.6)';
      ctx.fillRect(curX + 4, bookY + 45, bookW - 8, bookHeight - 90);

      // Separation shadow between books
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(curX + bookW - 1, bookY, 1, bookHeight);

      curX += bookW + 2;
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateCorkBoardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Cork background
  ctx.fillStyle = '#b58a5c';
  ctx.fillRect(0, 0, 1024, 512);

  // Cork speckles
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(92, 60, 32, 0.25)' : 'rgba(235, 205, 170, 0.2)';
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 2, 2);
  }

  // Wooden frame
  ctx.strokeStyle = '#4a2c18';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 1006, 494);

  // Red Crime Yarn Lines connecting evidence
  ctx.strokeStyle = '#d92525';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(140, 120);
  ctx.lineTo(380, 240);
  ctx.lineTo(620, 130);
  ctx.lineTo(840, 280);
  ctx.moveTo(380, 240);
  ctx.lineTo(600, 360);
  ctx.stroke();

  // Pinned Polaroids & Evidence Notes
  const pins = [
    { x: 140, y: 120, label: 'SUBJECT AANYA', color: '#f7f0e5', w: 130, h: 160 },
    { x: 380, y: 240, label: 'CORE ALGORITHM', color: '#fff9e6', w: 150, h: 110 },
    { x: 620, y: 130, label: 'EVIDENCE: CODE', color: '#f5efe0', w: 140, h: 150 },
    { x: 840, y: 280, label: 'PROJECT BLUEPRINTS', color: '#e8f0fe', w: 160, h: 120 },
    { x: 600, y: 360, label: 'KEY MILESTONES', color: '#fdf2e9', w: 140, h: 90 }
  ];

  pins.forEach(p => {
    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fillRect(p.x - p.w / 2 + 6, p.y - p.h / 2 + 6, p.w, p.h);

    // Paper card
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);
    ctx.strokeStyle = '#c49a72';
    ctx.lineWidth = 1;
    ctx.strokeRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h);

    // Pushpin head
    ctx.fillStyle = '#cc1111';
    ctx.beginPath();
    ctx.arc(p.x, p.y - p.h / 2 + 10, 6, 0, Math.PI * 2);
    ctx.fill();

    // Typewriter text
    ctx.fillStyle = '#38271d';
    ctx.font = 'bold 11px "Courier Prime", monospace';
    ctx.fillText(p.label, p.x - p.w / 2 + 12, p.y - p.h / 2 + 32);

    // Mini sketch lines
    ctx.fillStyle = '#8b6347';
    for (let l = 0; l < 4; l++) {
      ctx.fillRect(p.x - p.w / 2 + 12, p.y - p.h / 2 + 50 + l * 14, p.w - 24, 2);
    }
  });

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateFireplaceBrickTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#321c15';
  ctx.fillRect(0, 0, 512, 512);

  // Brick rows
  const brickH = 32;
  const brickW = 64;
  for (let y = 0; y < 512; y += brickH) {
    const isOdd = (y / brickH) % 2 === 1;
    const offset = isOdd ? brickW / 2 : 0;
    for (let x = -offset; x < 512; x += brickW) {
      const shade = Math.floor(Math.random() * 30) - 15;
      ctx.fillStyle = `rgb(${68 + shade},${36 + shade},${24 + shade})`;
      ctx.fillRect(x + 2, y + 2, brickW - 4, brickH - 4);

      // Soot gradient near center
      const distFromCenter = Math.hypot(x - 256, y - 256);
      if (distFromCenter < 160) {
        ctx.fillStyle = 'rgba(10, 6, 4, 0.45)';
        ctx.fillRect(x + 2, y + 2, brickW - 4, brickH - 4);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

function generatePersianRugTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Burgundy field
  ctx.fillStyle = '#59161a';
  ctx.fillRect(0, 0, 512, 512);

  // Outer Gold & Navy Borders
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 14;
  ctx.strokeRect(16, 16, 480, 480);

  ctx.strokeStyle = '#18283e';
  ctx.lineWidth = 10;
  ctx.strokeRect(32, 32, 448, 448);

  ctx.strokeStyle = '#c49a72';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, 416, 416);

  // Central Ornate Medallion
  ctx.fillStyle = '#18283e';
  ctx.beginPath();
  ctx.arc(256, 256, 85, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(256, 256, 60, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#59161a';
  ctx.beginPath();
  ctx.arc(256, 256, 32, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateBlueprintTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Cyan blueprint background
  ctx.fillStyle = '#113554';
  ctx.fillRect(0, 0, 512, 512);

  // Fine blueprint grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }

  // White schematic drawings & circuits
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 2;
  ctx.strokeRect(80, 80, 352, 220);
  ctx.beginPath();
  ctx.arc(256, 190, 60, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = '12px "Courier Prime", monospace';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('PROJECT SYSTEM ARCHITECTURE // REV 2.4', 96, 110);
  ctx.fillText('MODULE: NEURAL AGENT & THREE.JS ENGINE', 96, 340);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateCodeScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#151311';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = '#26201b';
  ctx.fillRect(0, 0, 512, 28);

  // Window title dots
  ctx.fillStyle = '#ff5f56'; ctx.beginPath(); ctx.arc(16, 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffbd2e'; ctx.beginPath(); ctx.arc(32, 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#27c93f'; ctx.beginPath(); ctx.arc(48, 14, 5, 0, Math.PI * 2); ctx.fill();

  ctx.font = '12px "Courier Prime", monospace';
  const codeLines = [
    { text: 'import torch', color: '#c586c0' },
    { text: '# Aanya Architecture Model', color: '#6a9955' },
    { text: 'class VisionTransformer(nn.Module):', color: '#4ec9b0' },
    { text: '    def __init__(self, embed_dim=768):', color: '#dcdcaa' },
    { text: '        super().__init__()', color: '#569cd6' },
    { text: '        self.attention = MultiheadAttention()', color: '#9cdcfe' },
    { text: '    def forward(self, x):', color: '#dcdcaa' },
    { text: '        return self.attention(x) + x', color: '#ce9178' },
    { text: 'print("Model Compiled: Accuracy 98.4%")', color: '#f0c674' }
  ];

  let y = 56;
  codeLines.forEach(line => {
    ctx.fillStyle = line.color;
    ctx.fillText(line.text, 24, y);
    y += 24;
  });

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateDossierTexture(label, stampText, tabColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Manila folder paper
  ctx.fillStyle = '#d9bc91';
  ctx.fillRect(0, 0, 512, 640);

  // Folder tab on right
  ctx.fillStyle = tabColor || '#c49a72';
  ctx.fillRect(360, 0, 152, 40);

  // Paper fiber texture
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(80, 50, 20, 0.05)' : 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(Math.random() * 512, Math.random() * 640, 2, 2);
  }

  // Outer border & crease
  ctx.strokeStyle = '#8b6347';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 620);
  ctx.fillRect(40, 10, 4, 620);

  // Typewriter title card
  ctx.fillStyle = '#f7f0e5';
  ctx.fillRect(70, 70, 370, 80);
  ctx.strokeStyle = '#38271d';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(70, 70, 370, 80);

  ctx.fillStyle = '#38271d';
  ctx.font = 'bold 20px "Courier Prime", monospace';
  ctx.fillText(label, 90, 115);

  // Red Rubber Stamp (Tilted)
  ctx.save();
  ctx.translate(260, 380);
  ctx.rotate(-0.25);
  ctx.strokeStyle = 'rgba(185, 30, 30, 0.85)';
  ctx.lineWidth = 5;
  ctx.strokeRect(-160, -40, 320, 80);
  ctx.fillStyle = 'rgba(185, 30, 30, 0.85)';
  ctx.font = '900 24px "Courier Prime", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(stampText || 'CONFIDENTIAL', 0, 8);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateNotebookTexture(title) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Dark leather cover
  ctx.fillStyle = '#221914';
  ctx.fillRect(0, 0, 512, 640);

  // Leather grain
  for (let i = 0; i < 3000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(60, 40, 25, 0.15)' : 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(Math.random() * 512, Math.random() * 640, 2, 2);
  }

  // Stitched border
  ctx.strokeStyle = '#c49a72';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(20, 20, 472, 600);
  ctx.setLineDash([]);

  // Gold foil stamped title
  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 22px "Courier Prime", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title || 'TECHNICAL NOTEBOOK', 256, 280);
  ctx.font = '14px "Courier Prime", monospace';
  ctx.fillText('SUBJECT: AANYA // DEV LOGS', 256, 320);

  // Ribbon bookmark
  ctx.fillStyle = '#8b2222';
  ctx.fillRect(246, 0, 20, 640);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateCertificateTexture(title) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  // Ivory parchment
  ctx.fillStyle = '#fbf7ee';
  ctx.fillRect(0, 0, 640, 480);

  // Gold ornamental filigree border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, 600, 440);

  ctx.strokeStyle = '#8b6347';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, 576, 416);

  // Title
  ctx.fillStyle = '#38271d';
  ctx.font = 'bold 26px "Playfair Display", serif';
  ctx.textAlign = 'center';
  ctx.fillText('CERTIFICATE OF ACHIEVEMENT', 320, 110);

  ctx.font = 'italic 16px "Playfair Display", serif';
  ctx.fillText('Presented for Excellence in Computer Science & AI', 320, 160);

  ctx.font = 'bold 22px "Courier Prime", monospace';
  ctx.fillText('CONFERRED UPON: AANYA', 320, 230);

  // Red wax seal emblem in corner
  ctx.fillStyle = '#a62424';
  ctx.beginPath();
  ctx.arc(520, 360, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f0c674';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 24px "Playfair Display", serif';
  ctx.fillText('★', 520, 368);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateEnvelopeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');

  // Cream linen envelope
  ctx.fillStyle = '#f5ede0';
  ctx.fillRect(0, 0, 512, 360);

  // Border & Flap seams
  ctx.strokeStyle = '#c49a72';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, 492, 340);

  ctx.beginPath();
  ctx.moveTo(10, 10);
  ctx.lineTo(256, 190);
  ctx.lineTo(502, 10);
  ctx.stroke();

  // Vintage Postage Stamp
  ctx.fillStyle = '#8b3a3a';
  ctx.fillRect(410, 30, 70, 90);
  ctx.strokeStyle = '#f0c674';
  ctx.lineWidth = 2;
  ctx.strokeRect(414, 34, 62, 82);

  // Wax seal at flap point
  ctx.fillStyle = '#8b1c1c';
  ctx.beginPath();
  ctx.arc(256, 190, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 20px "Playfair Display", serif';
  ctx.textAlign = 'center';
  ctx.fillText('A', 256, 197);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

/* ==========================================================================
   ENVIRONMENT WALL TEXTURES (Actual Physical Investigation Walls)
   ========================================================================== */

function generateIdentityWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Rich Dark Walnut Architectural Wall Panel (Card-free Editorial Layout)
  ctx.fillStyle = '#1e130c';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = '#3d2516';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 498);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 984, 472);

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 12px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('01 // ABOUT AANYA AHUJA', 56, 68);

  ctx.fillStyle = '#fff6e8';
  ctx.font = 'bold 34px "Playfair Display", serif';
  ctx.fillText('First-Year B.Tech CSE (AI/ML)', 56, 120);

  ctx.fillStyle = '#d7b995';
  ctx.font = '15px "Courier Prime", monospace';
  ctx.fillText('Newton School of Technology  ·  Expected Graduation: 2030', 56, 154);

  // Subtle horizontal rule
  ctx.strokeStyle = 'rgba(240, 198, 116, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(56, 178);
  ctx.lineTo(968, 178);
  ctx.stroke();

  // Editorial narrative excerpt directly inscribed onto the wall
  const lines = [
    "Turning ideas into practical software through independent projects,",
    "hackathons, and open-source collaboration on GitHub.",
    "",
    "Independent Build: AVENORA  ·  NASA Space Apps: Gale Atlas",
    "Open Source: Bash-Oneliner PRs  ·  Focus: Fundamentals & AI/ML"
  ];
  ctx.fillStyle = '#eadac4';
  ctx.font = '16px "Playfair Display", serif';
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, 56, 224 + idx * 32);
  });

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 12px "Courier Prime", monospace';
  ctx.fillText('CLICK WALL OR SELECT 01 ABOUT TO READ FULL INTRODUCTION', 56, 444);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateSkillsResearchWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Architectural Slate Blackboard with Hairline Typographic Columns
  ctx.fillStyle = '#141d24';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = 'rgba(78, 116, 150, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
  }
  for (let y = 0; y < 512; y += 28) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
  }

  ctx.strokeStyle = '#3d271a';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 498);

  ctx.fillStyle = '#79a6d2';
  ctx.font = 'bold 13px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('02 // VERIFIED TECHNICAL STACK & TOOLING', 56, 60);

  const columns = [
    { title: 'PROGRAMMING', items: ['Python', 'JavaScript'], x: 56, color: '#f0c674' },
    { title: 'WEB DEVELOPMENT', items: ['HTML & CSS', 'React & Next.js', 'TypeScript', 'Tailwind CSS'], x: 295, color: '#88c0d0' },
    { title: '3D & ANIMATION', items: ['Three.js', 'GSAP ScrollTrigger'], x: 545, color: '#a3be8c' },
    { title: 'DEVELOPMENT TOOLS', items: ['Git & GitHub', 'Bash', 'Shell scripting'], x: 775, color: '#ebcb8b' }
  ];

  columns.forEach(col => {
    ctx.strokeStyle = 'rgba(136, 192, 208, 0.35)';
    ctx.beginPath();
    ctx.moveTo(col.x, 96);
    ctx.lineTo(col.x + 195, 96);
    ctx.stroke();

    ctx.fillStyle = col.color;
    ctx.font = 'bold 12px "Courier Prime", monospace';
    ctx.fillText(col.title, col.x, 120);

    ctx.fillStyle = '#e5e9f0';
    ctx.font = '15px "Playfair Display", serif';
    col.items.forEach((item, idx) => {
      ctx.fillText(item, col.x, 160 + idx * 36);
    });
  });

  // Footer reference line
  ctx.strokeStyle = 'rgba(136, 192, 208, 0.25)';
  ctx.beginPath();
  ctx.moveTo(56, 360);
  ctx.lineTo(968, 360);
  ctx.stroke();

  ctx.fillStyle = '#88c0d0';
  ctx.font = '12px "Courier Prime", monospace';
  ctx.fillText('EVIDENCE: github.com/aanyaahuja002-pixel/AVENORA  ·  S-AI-Projects/Bash-Oneliner PRs #61–#84', 56, 405);
  ctx.fillStyle = '#d8dee9';
  ctx.font = '11px "Courier Prime", monospace';
  ctx.fillText('CLICK DESK OR WALL TO INSPECT FULL STACK & REPOSITORY REFERENCES', 56, 444);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateProjectsWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Deep Espresso & Gold Architectural Chronicle Wall (No Cards)
  ctx.fillStyle = '#22140c';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = '#3d2516';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 498);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 984, 472);

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 13px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('03 // PROJECTS & TEAM SUBMISSIONS', 56, 62);

  const items = [
    { num: '01', name: 'AVENORA', role: 'Independently developed · Next.js, React, TypeScript, Tailwind, GSAP' },
    { num: '02', name: 'GALE ATLAS — NASA SPACE APPS 2026', role: 'Role: Research, Technical Documentation & Presentation Development' },
    { num: '03', name: 'PRBIT — TEAMRHOMB', role: 'Team selected among Top 40 · teamrhomb.vercel.app' },
    { num: '04', name: "THE UNKNOWN FILE — AANYA'S WORLD", role: 'Three.js, WebGL, GSAP · 360° Interactive Study Portfolio' }
  ];

  items.forEach((item, idx) => {
    const y = 114 + idx * 82;
    ctx.strokeStyle = 'rgba(240, 198, 116, 0.2)';
    ctx.beginPath(); ctx.moveTo(56, y - 24); ctx.lineTo(968, y - 24); ctx.stroke();

    ctx.fillStyle = '#f0c674';
    ctx.font = 'bold 14px "Courier Prime", monospace';
    ctx.fillText(item.num, 56, y + 4);

    ctx.fillStyle = '#fff6e8';
    ctx.font = 'bold 21px "Playfair Display", serif';
    ctx.fillText(item.name, 108, y + 6);

    ctx.fillStyle = '#cfb79c';
    ctx.font = '12px "Courier Prime", monospace';
    ctx.fillText(item.role, 108, y + 30);
  });

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 11.5px "Courier Prime", monospace';
  ctx.fillText('CLICK WALL OR SELECT 03 PROJECTS FOR ARCHITECTURE & LIVE LINKS', 56, 460);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateGitHubWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Deep Pine/Espresso Archival Backdrop
  ctx.fillStyle = '#131814';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = '#3d2516';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 498);
  ctx.strokeStyle = '#c49a72';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 984, 472);

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 13px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('04 // GITHUB CONTRIBUTIONS & OPEN SOURCE', 56, 62);

  ctx.fillStyle = '#fff6e8';
  ctx.font = 'bold 28px "Playfair Display", serif';
  ctx.fillText('github.com/aanyaahuja002-pixel', 56, 108);

  // Subtle decorative heatmap motif across wall center
  const cols = 38;
  const rows = 7;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const active = (c > 22 && ((c * 7 + r * 3) % 5 === 0 || (c === 34 && r < 4)));
      ctx.fillStyle = active ? '#c99843' : 'rgba(255, 240, 214, 0.08)';
      ctx.fillRect(56 + c * 24, 146 + r * 20, 16, 14);
    }
  }

  ctx.fillStyle = '#d7c3aa';
  ctx.font = '13px "Courier Prime", monospace';
  ctx.fillText('S-AI-Projects/Bash-Oneliner: 10 Open Pull Requests (R01-T001 .. R01-T010)', 56, 336);
  ctx.fillText('Live Heatmap, Public Repositories, Recent Activity & PR Statuses Fetched Dynamically', 56, 366);

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 12px "Courier Prime", monospace';
  ctx.fillText('CLICK WALL OR SELECT 04 GITHUB FOR LIVE HEATMAP & PULL REQUEST LOG', 56, 444);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateHobbiesWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Dark mahogany studio wall (Card-free Editorial Layout)
  ctx.fillStyle = '#22140c';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = '#3d2516';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 498);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 984, 472);

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 13px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('05 // HOBBIES & CREATIVE PURSUITS', 56, 62);

  const hobbies = [
    { name: 'Calisthenics & Strength', note: 'Bodyweight skill progression, consistency & mental clarity' },
    { name: 'Gym & Fitness', note: 'Structured strength training and disciplined daily habits' },
    { name: 'Photography & Filmmaking', note: 'Natural lighting, optical framing, camera angles & editing' },
    { name: 'Creative Design & Coding', note: 'Learning by building, experimenting & refining craft' }
  ];

  hobbies.forEach((h, idx) => {
    const y = 116 + idx * 80;
    ctx.strokeStyle = 'rgba(240, 198, 116, 0.2)';
    ctx.beginPath(); ctx.moveTo(56, y - 24); ctx.lineTo(968, y - 24); ctx.stroke();

    ctx.fillStyle = '#fff6e8';
    ctx.font = 'bold 21px "Playfair Display", serif';
    ctx.fillText(h.name, 56, y + 6);

    ctx.fillStyle = '#cfb79c';
    ctx.font = '13px "Courier Prime", monospace';
    ctx.fillText(h.note, 56, y + 30);
  });

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 11.5px "Courier Prime", monospace';
  ctx.fillText('CLICK WALL OR SELECT 05 HOBBIES TO READ MORE', 56, 460);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateMilestonesWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Rich Walnut Editorial Wall Panel
  ctx.fillStyle = '#24140a';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = '#3d2516';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 498);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 984, 472);

  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 13px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('06 // ACHIEVEMENTS, CERTIFICATES & RECOGNITION', 56, 62);

  const milestones = [
    { tag: '2026', title: 'WorldQuant Challenge® — Gold, Silver & Bronze Levels', detail: 'Verified certificates on the WorldQuant BRAIN platform' },
    { tag: 'NOV 2026', title: 'NASA Space Apps Challenge — Galactic Problem Solver', detail: 'Gale Atlas team: research, technical docs & presentation' },
    { tag: '2026', title: 'PRBIT — TeamRhomb Top 40 Recognition', detail: 'Team selected among the Top 40 · teamrhomb.vercel.app' },
    { tag: 'OCT 2026', title: 'Hacktoberfest 2026 — Participant', detail: 'Newton School of Technology & Major League Hacking (MLH)' }
  ];

  milestones.forEach((m, idx) => {
    const y = 114 + idx * 82;
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.22)';
    ctx.beginPath(); ctx.moveTo(56, y - 24); ctx.lineTo(968, y - 24); ctx.stroke();

    ctx.fillStyle = '#d4af37';
    ctx.font = 'bold 12px "Courier Prime", monospace';
    ctx.fillText(m.tag, 56, y + 6);

    ctx.fillStyle = '#fff8ec';
    ctx.font = 'bold 20px "Playfair Display", serif';
    ctx.fillText(m.title, 152, y + 6);

    ctx.fillStyle = '#cfb79c';
    ctx.font = '12.5px "Courier Prime", monospace';
    ctx.fillText(m.detail, 152, y + 30);
  });

  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 11.5px "Courier Prime", monospace';
  ctx.fillText('CLICK WALL TO ENTER 3D CERTIFICATE ORBIT (5 VERIFIED CERTIFICATES)', 56, 460);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function generateContactWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Deep Espresso Correspondence Wall
  ctx.fillStyle = '#1d110a';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = '#3d2516';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 498);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 984, 472);

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 13px "Courier Prime", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('07 // CONTACT & CORRESPONDENCE', 56, 62);

  ctx.fillStyle = '#fff6e8';
  ctx.font = 'bold 30px "Playfair Display", serif';
  ctx.fillText('Aanya Ahuja', 56, 114);

  ctx.fillStyle = '#cfb79c';
  ctx.font = '14px "Courier Prime", monospace';
  ctx.fillText('First-Year B.Tech CSE (AI/ML) · Newton School of Technology', 56, 146);

  const channels = [
    { label: 'DIRECT EMAIL', val: 'aanyaahuja002@gmail.com' },
    { label: 'GITHUB PROFILE', val: 'https://github.com/aanyaahuja002-pixel' },
    { label: 'LINKEDIN PROFILE', val: 'https://www.linkedin.com/in/aanya-ahuja-459a62422/' }
  ];

  channels.forEach((ch, idx) => {
    const cy = 204 + idx * 74;
    ctx.strokeStyle = 'rgba(240, 198, 116, 0.25)';
    ctx.beginPath(); ctx.moveTo(56, cy - 20); ctx.lineTo(968, cy - 20); ctx.stroke();

    ctx.fillStyle = '#f0c674';
    ctx.font = 'bold 11px "Courier Prime", monospace';
    ctx.fillText(ch.label, 56, cy + 4);

    ctx.fillStyle = '#fff8ec';
    ctx.font = 'bold 18px "Courier Prime", monospace';
    ctx.fillText(ch.val, 260, cy + 6);
  });

  ctx.fillStyle = '#f0c674';
  ctx.font = 'bold 11.5px "Courier Prime", monospace';
  ctx.fillText('CLICK DESK OR SELECT 07 CONTACT TO OPEN TRANSMISSION FORM', 56, 460);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function createWallPanel(x, y, z, w, h, rotY, texture, stationKey) {
  const group = new THREE.Group();

  if (texture) {
    texture.needsUpdate = true;
  }

  const geo = new THREE.PlaneGeometry(w, h);
  const mat = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.65,
    metalness: 0.15,
    side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.z = 0.05;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // Outer Walnut Molding Frame
  const frameGeo = new THREE.BoxGeometry(w + 0.24, h + 0.24, 0.08);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x3d2516, roughness: 0.45 });
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.position.z = 0;
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  group.position.set(x, y, z);
  group.rotation.y = rotY;
  scene.add(group);

  // Create Camera-Facing Hit Target for inspection
  createStationHitTarget(stationKey, stationKey, stationKey, new THREE.Vector3(x, y, z), 1.2);

  return group;
}

/* ==========================================================================
   ARCHITECTURE BUILDER (32m x 26m x 3.4m Intimate Victorian Study)
   ========================================================================== */

function buildHouseArchitecture() {
  // 1. Hardwood Herringbone Floor (32m x 26m)
  const floorGeo = new THREE.PlaneGeometry(32, 26);
  const floorMat = new THREE.MeshStandardMaterial({
    map: generateWoodFloorTexture(),
    roughness: 0.45,
    metalness: 0.1
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // 2. Coffered Timber Ceiling (Height: 3.4m)
  const ceilGeo = new THREE.PlaneGeometry(32, 26);
  const ceilMat = new THREE.MeshStandardMaterial({
    map: generateCeilingTexture(),
    roughness: 0.7
  });
  const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
  ceiling.position.y = 3.4;
  ceiling.rotation.x = Math.PI / 2;
  scene.add(ceiling);

  // 3. Exposed Dark Walnut Timber Beams running across ceiling
  const beamMat = new THREE.MeshStandardMaterial({ color: 0x24160c, roughness: 0.6 });
  [-9, -4.5, 0, 4.5, 9].forEach(bz => {
    const beamGeo = new THREE.BoxGeometry(32, 0.28, 0.35);
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(0, 3.26, bz);
    scene.add(beam);
  });
  [-8, 0, 8].forEach(bx => {
    const beamGeo = new THREE.BoxGeometry(0.35, 0.28, 26);
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(bx, 3.26, 0);
    scene.add(beam);
  });

  // 4. Perimeter Walls (Wainscoting + Damask Wallpaper)
  const wallMat = new THREE.MeshStandardMaterial({
    map: generateVictorianWallTexture(),
    roughness: 0.7
  });

  createWall(0, 1.7, -13, 32, 3.4, 0.4, wallMat);  // North Back Wall
  createWall(0, 1.7, 13, 32, 3.4, 0.4, wallMat);   // South Front Wall
  createWall(-16, 1.7, 0, 0.4, 3.4, 26, wallMat);  // West Left Wall
  createWall(16, 1.7, 0, 0.4, 3.4, 26, wallMat);   // East Right Wall

  // 5. Interior Pilaster Dividing Archways (Separating Study & Project Wings without blocking movement)
  // Left Pilasters at X = -6 (Leaves 7-meter wide open center archway)
  createWall(-6, 1.7, -9.5, 0.35, 3.4, 7, wallMat);
  createWall(-6, 1.7, 9.5, 0.35, 3.4, 7, wallMat);
  createWall(-6, 3.1, 0, 0.35, 0.6, 12, beamMat); // Arch header beam

  // Right Pilasters at X = +6 (Leaves 7-meter wide open center archway)
  createWall(6, 1.7, -9.5, 0.35, 3.4, 7, wallMat);
  createWall(6, 1.7, 9.5, 0.35, 3.4, 7, wallMat);
  createWall(6, 3.1, 0, 0.35, 0.6, 12, beamMat); // Arch header beam

  // 6. Grand Brick Fireplace at Center Back Wall (X: 0, Z: -12.6)
  createFireplace(0, 0, -12.6);

  // 7. Arched French Windows with Velvet Curtains flanking fireplace
  createWindowWithCurtains(-4.8, 1.9, -12.8);
  createWindowWithCurtains(4.8, 1.9, -12.8);
}

function createWall(x, y, z, w, h, d, mat) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

function createFireplace(x, y, z) {
  // Fireplace Brick Surround (3.4m wide, 2.5m tall, 0.8m deep)
  const brickMat = new THREE.MeshStandardMaterial({
    map: generateFireplaceBrickTexture(),
    roughness: 0.85
  });
  const bodyGeo = new THREE.BoxGeometry(3.4, 2.4, 0.8);
  const body = new THREE.Mesh(bodyGeo, brickMat);
  body.position.set(x, y + 1.2, z);
  body.castShadow = true;
  body.receiveShadow = true;
  scene.add(body);

  // Firebox Hearth Recess (Dark cavity inside)
  const recessGeo = new THREE.BoxGeometry(1.8, 1.3, 0.6);
  const recessMat = new THREE.MeshBasicMaterial({ color: 0x080503 });
  const recess = new THREE.Mesh(recessGeo, recessMat);
  recess.position.set(x, y + 0.65, z + 0.15);
  scene.add(recess);

  // Glowing Fire Embers & Coal Bed
  const embersGeo = new THREE.BoxGeometry(1.4, 0.18, 0.4);
  const embersMat = new THREE.MeshBasicMaterial({ color: 0xff4500 });
  const embers = new THREE.Mesh(embersGeo, embersMat);
  embers.position.set(x, y + 0.12, z + 0.2);
  scene.add(embers);

  // Carved Dark Oak Mantel Shelf
  const mantelMat = new THREE.MeshStandardMaterial({ color: 0x382214, roughness: 0.4 });
  const mantelGeo = new THREE.BoxGeometry(3.8, 0.14, 0.95);
  const mantel = new THREE.Mesh(mantelGeo, mantelMat);
  mantel.position.set(x, y + 2.45, z + 0.05);
  mantel.castShadow = true;
  scene.add(mantel);

  // Brass Mantle Clock
  const clockGeo = new THREE.BoxGeometry(0.35, 0.45, 0.2);
  const clockMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.2 });
  const clock = new THREE.Mesh(clockGeo, clockMat);
  clock.position.set(x, y + 2.75, z + 0.05);
  scene.add(clock);
}

function createWindowWithCurtains(x, y, z) {
  // Arched Window Frame
  const frameGeo = new THREE.BoxGeometry(2.4, 2.6, 0.15);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x382214, roughness: 0.4 });
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.position.set(x, y, z);
  scene.add(frame);

  // Glass Pane with soft warm backlight
  const glassGeo = new THREE.PlaneGeometry(2.1, 2.3);
  const glassMat = new THREE.MeshBasicMaterial({ color: 0xfff6dd, transparent: true, opacity: 0.45 });
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.set(x, y, z + 0.08);
  scene.add(glass);

  // Velvet Curtains on Left and Right
  const curtainMat = new THREE.MeshStandardMaterial({ color: 0x4a1215, roughness: 0.9 });
  const curtainLeftGeo = new THREE.BoxGeometry(0.5, 2.8, 0.2);
  const curtainLeft = new THREE.Mesh(curtainLeftGeo, curtainMat);
  curtainLeft.position.set(x - 1.25, y, z + 0.12);
  scene.add(curtainLeft);

  const curtainRightGeo = new THREE.BoxGeometry(0.5, 2.8, 0.2);
  const curtainRight = new THREE.Mesh(curtainRightGeo, curtainMat);
  curtainRight.position.set(x + 1.25, y, z + 0.12);
  scene.add(curtainRight);

  // Brass curtain rod
  const rodGeo = new THREE.CylinderGeometry(0.025, 0.025, 3.1);
  const rodMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8 });
  const rod = new THREE.Mesh(rodGeo, rodMat);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(x, y + 1.45, z + 0.15);
  scene.add(rod);
}

/* ==========================================================================
   MOVABLE 3D PHYSICAL CARDS & ROOM PROPS
   ========================================================================== */

function createMovableCard(config) {
  // config: { id, label, icon, pos, rot, size, texture, tableBounds }
  const geo = new THREE.BoxGeometry(config.size.w, config.size.h, config.size.d);
  const mat = new THREE.MeshStandardMaterial({
    map: config.texture,
    roughness: 0.4,
    metalness: 0.05
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(config.pos);
  mesh.rotation.set(config.rot.x, config.rot.y, config.rot.z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  mesh.userData = {
    isMovableCard: true,
    id: config.id,
    label: config.label,
    icon: config.icon,
    initialPos: config.pos.clone(),
    initialRot: config.rot.clone(),
    tableBounds: config.tableBounds,
    isHovered: false,
    isDragging: false
  };

  scene.add(mesh);
  movableCards.push(mesh);
  movableCardMeshes.push(mesh);
  return mesh;
}

function createStationHitTarget(stationKey, hotspotId, themeKey, pos, radius = 0.85) {
  const geo = new THREE.SphereGeometry(radius, 12, 12);
  const mat = new THREE.MeshBasicMaterial({ visible: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(pos.x, pos.y, pos.z);
  mesh.userData = {
    stationKey: stationKey,
    hotspotId: hotspotId,
    themeKey: themeKey
  };
  scene.add(mesh);
  interactiveHitTargets.push(mesh);
  return mesh;
}

function buildRoomProps() {
  movableCards = [];
  movableCardMeshes = [];
  interactiveHitTargets = [];

  // ========================================================================
  // 1. STATION: CONTACT (Correspondence Bureau) — North (lon: -90°)
  // ========================================================================
  createTable(0, 0.76, -4.8, 2.8, 0.08, 1.4, 0x422919);
  createBankersLamp(0.8, 0.81, -4.9);
  createQuillInkwell(-0.7, 0.81, -4.6);

  // Physical 3D Wall Panel: Contact & Correspondence
  createWallPanel(0, 2.2, -6.8, 5.2, 2.6, 0, generateContactWallTexture(), 'contact');
  createStationHitTarget('contact', 'contact', 'contact', new THREE.Vector3(0, 1.1, -4.6), 1.0);

  // ========================================================================
  // 2. STATION: PROJECTS (Drafting Lab) — North-East (lon: -37°)
  // ========================================================================
  createDraftingWorkstation(4.4, 0.78, -3.4);
  createDraftingLamp(4.8, 0.85, -3.8);

  // Physical 3D Wall Panel: Projects & Team Submissions
  createWallPanel(6.2, 1.9, -4.6, 5.0, 2.6, -Math.PI / 4, generateProjectsWallTexture(), 'projects');
  createStationHitTarget('projects', 'projects', 'projects', new THREE.Vector3(4.4, 1.05, -3.3), 1.0);

  // ========================================================================
  // 3. STATION: GITHUB (Open-Source & Activity Wall) — East (lon: 0°)
  // ========================================================================
  createLampLight(5.8, 2.6, 0, 0xf0c674, 1.15, 8);
  createWallPanel(6.6, 1.85, 0, 4.8, 2.6, -Math.PI / 2, generateGitHubWallTexture(), 'github');
  createStationHitTarget('github', 'github', 'github', new THREE.Vector3(5.4, 1.5, 0), 1.15);

  // ========================================================================
  // 4. STATION: ACHIEVEMENTS (Honors Wall & Plinth) — South-East (lon: 34°)
  // ========================================================================
  createDisplayPlinth(4.5, 0.65, 3.2);

  // Physical 3D Wall Panel: Achievements & Certificates
  createWallPanel(6.2, 1.8, 4.4, 5.0, 2.6, -3 * Math.PI / 4, generateMilestonesWallTexture(), 'achievements');
  createStationHitTarget('achievements', 'achievements', 'achievements', new THREE.Vector3(4.5, 1.35, 3.2), 1.0);

  // ========================================================================
  // 5. STATION: ABOUT ME (Chesterfield Salon & Portrait) — South (lon: 90°)
  // ========================================================================
  const rugGeo = new THREE.PlaneGeometry(4.4, 3.4);
  const rugMat = new THREE.MeshStandardMaterial({ map: generatePersianRugTexture(), roughness: 0.85 });
  const rug = new THREE.Mesh(rugGeo, rugMat);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.015, 4.4);
  rug.receiveShadow = true;
  scene.add(rug);

  createTable(0, 0.45, 4.2, 2.4, 0.08, 1.2, 0x5c3d2e);
  createChesterfieldArmchair(-1.8, 0.5, 4.2, Math.PI / 2);
  createChesterfieldArmchair(1.8, 0.5, 4.2, -Math.PI / 2);
  createPortraitEasel(0, 1.5, 5.2, Math.PI); // Facing North towards viewer
  createMagnifyingGlass(0.45, 0.47, 4.1);

  // Physical 3D Wall Panel: About Aanya
  createWallPanel(0, 1.8, 5.8, 5.0, 2.6, Math.PI, generateIdentityWallTexture(), 'about');
  createStationHitTarget('about', 'portrait', 'about', new THREE.Vector3(0, 1.5, 4.8), 1.0);

  // ========================================================================
  // 6. STATION: HOBBIES (Camera & Calisthenics Corner) — South-West (lon: 145°)
  // ========================================================================
  createTable(-4.4, 0.74, 3.2, 2.6, 0.08, 1.4, 0x4a3222);
  createCameraTripod(-5.6, 1.4, 2.5);
  createCalisthenicsStation(-6.5, 2.3, 4.8);

  // Physical 3D Wall Panel: Hobbies & Creative Pursuits
  createWallPanel(-6.2, 1.8, 4.4, 5.0, 2.6, 3 * Math.PI / 4, generateHobbiesWallTexture(), 'hobbies');
  createStationHitTarget('hobbies', 'creative', 'creative', new THREE.Vector3(-4.4, 1.15, 3.2), 1.0);

  // ========================================================================
  // 7. STATION: SKILLS (Coding Laptop & Bookshelf) — North-West (lon: -143°)
  // ========================================================================
  createTable(-4.4, 0.76, -3.4, 3.0, 0.08, 1.5, 0x3d271a);
  createBankersLamp(-5.2, 0.81, -3.8);
  createLaptop(-4.4, 0.82, -3.4, 0.65); // Angled facing center
  createBookshelfWall(-6.8, 1.7, -4.8, 5.0, 3.4);

  // Physical 3D Wall Panel: Verified Technical Stack
  createWallPanel(-6.2, 1.8, -4.6, 5.0, 2.6, Math.PI / 4, generateSkillsResearchWallTexture(), 'skills');
  createStationHitTarget('skills', 'laptop', 'skills', new THREE.Vector3(-4.4, 1.05, -3.3), 1.0);
}

/* ==========================================================================
   FURNITURE & PROP CONSTRUCTORS
   ========================================================================== */

function createMagnifyingGlass(x, y, z) {
  const glassGroup = new THREE.Group();
  
  // Brass Rim
  const rimGeo = new THREE.TorusGeometry(0.12, 0.015, 12, 24);
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.28, metalness: 0.85 });
  const rim = new THREE.Mesh(rimGeo, brassMat);
  rim.rotation.x = Math.PI / 2;
  glassGroup.add(rim);

  // Glass lens
  const lensGeo = new THREE.CylinderGeometry(0.118, 0.118, 0.008, 24);
  const lensMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.45 });
  const lens = new THREE.Mesh(lensGeo, lensMat);
  glassGroup.add(lens);

  // Wooden Handle
  const handleGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.24, 12);
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x3d2314, roughness: 0.4 });
  const handle = new THREE.Mesh(handleGeo, handleMat);
  handle.rotation.z = Math.PI / 2;
  handle.position.set(0.24, 0, 0);
  glassGroup.add(handle);

  glassGroup.position.set(x, y, z);
  scene.add(glassGroup);
}

function createTable(x, y, z, w, h, d, color) {
  const topGeo = new THREE.BoxGeometry(w, h, d);
  const topMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.4 });
  const top = new THREE.Mesh(topGeo, topMat);
  top.position.set(x, y, z);
  top.castShadow = true;
  top.receiveShadow = true;
  scene.add(top);

  const legGeo = new THREE.CylinderGeometry(0.04, 0.04, y);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x24160c, roughness: 0.5 });
  const offsets = [
    { dx: w / 2 - 0.12, dz: d / 2 - 0.12 },
    { dx: -w / 2 + 0.12, dz: d / 2 - 0.12 },
    { dx: w / 2 - 0.12, dz: -d / 2 + 0.12 },
    { dx: -w / 2 + 0.12, dz: -d / 2 + 0.12 }
  ];
  offsets.forEach(o => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(x + o.dx, y / 2, z + o.dz);
    leg.castShadow = true;
    scene.add(leg);
  });
}

function createChesterfieldArmchair(x, y, z, rotY) {
  const seatGeo = new THREE.BoxGeometry(1.2, 0.45, 1.1);
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x3d2114, roughness: 0.6 });
  const seat = new THREE.Mesh(seatGeo, leatherMat);
  seat.position.set(x, y, z);
  seat.rotation.y = rotY;
  seat.castShadow = true;
  scene.add(seat);

  const backGeo = new THREE.BoxGeometry(1.2, 0.6, 0.25);
  const back = new THREE.Mesh(backGeo, leatherMat);
  back.position.set(x, y + 0.4, z - 0.42);
  back.rotation.y = rotY;
  scene.add(back);
}

function createPortraitEasel(x, y, z, rotY = 0) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  const frameGeo = new THREE.BoxGeometry(1.5, 2.0, 0.06);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.7 });
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.castShadow = true;
  group.add(frame);

  const textureLoader = new THREE.TextureLoader();
  textureLoader.load(PORTFOLIO_CONFIG.portraitImage, (texture) => {
    const portraitGeo = new THREE.PlaneGeometry(1.38, 1.88);
    const portraitMat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.95,
      metalness: 0.0,
      color: 0xc8bca8
    });
    const portrait = new THREE.Mesh(portraitGeo, portraitMat);
    portrait.position.set(0, 0, 0.04);
    group.add(portrait);
  });

  const easelLegGeo = new THREE.CylinderGeometry(0.025, 0.025, 2.4);
  const easelMat = new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.6 });
  const legL = new THREE.Mesh(easelLegGeo, easelMat);
  legL.position.set(-0.55, -0.4, -0.1);
  legL.rotation.z = 0.2;
  group.add(legL);

  const legR = new THREE.Mesh(easelLegGeo, easelMat);
  legR.position.set(0.55, -0.4, -0.1);
  legR.rotation.z = -0.2;
  group.add(legR);

  scene.add(group);
  return group;
}

function createLaptop(x, y, z, rotY = 0) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  const baseGeo = new THREE.BoxGeometry(0.65, 0.02, 0.45);
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1f1f1f, metalness: 0.8, roughness: 0.2 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  group.add(base);

  const screenGeo = new THREE.BoxGeometry(0.65, 0.42, 0.02);
  const screenMat = new THREE.MeshStandardMaterial({ map: generateCodeScreenTexture(), emissive: 0x111111 });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set(0, 0.22, -0.21);
  screen.rotation.x = 0.25;
  group.add(screen);

  scene.add(group);
  return group;
}

function createBankersLamp(x, y, z) {
  const baseGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.03);
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.3 });
  const base = new THREE.Mesh(baseGeo, brassMat);
  base.position.set(x, y, z);
  scene.add(base);

  const neckGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.35);
  const neck = new THREE.Mesh(neckGeo, brassMat);
  neck.position.set(x, y + 0.18, z);
  scene.add(neck);

  const shadeGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.26, 16, 1, false, 0, Math.PI);
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0x185a2b, roughness: 0.2, transparent: true, opacity: 0.88 });
  const shade = new THREE.Mesh(shadeGeo, shadeMat);
  shade.rotation.z = Math.PI / 2;
  shade.position.set(x, y + 0.35, z);
  scene.add(shade);
}

function createDraftingLamp(x, y, z) {
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.3 });
  const armGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.5);
  const arm = new THREE.Mesh(armGeo, brassMat);
  arm.position.set(x, y + 0.25, z);
  arm.rotation.z = 0.3;
  scene.add(arm);

  const shadeGeo = new THREE.ConeGeometry(0.12, 0.18, 16);
  const shade = new THREE.Mesh(shadeGeo, brassMat);
  shade.rotation.x = Math.PI * 0.7;
  shade.position.set(x - 0.15, y + 0.45, z + 0.1);
  scene.add(shade);
}

function createBookshelfWall(x, y, z, w, h) {
  const shelfGeo = new THREE.BoxGeometry(0.5, h, w);
  const shelfMat = new THREE.MeshStandardMaterial({
    map: generateBookshelfTexture(),
    roughness: 0.6
  });
  const shelf = new THREE.Mesh(shelfGeo, shelfMat);
  shelf.position.set(x, y, z);
  shelf.receiveShadow = true;
  scene.add(shelf);
}

function createLibraryLadder(x, y, z) {
  const ladderGeo = new THREE.BoxGeometry(0.15, 3.1, 0.65);
  const ladderMat = new THREE.MeshStandardMaterial({ color: 0x3d2417, roughness: 0.5 });
  const ladder = new THREE.Mesh(ladderGeo, ladderMat);
  ladder.position.set(x, y, z);
  ladder.rotation.z = 0.15;
  scene.add(ladder);
}

function createDraftingWorkstation(x, y, z) {
  const boardGeo = new THREE.BoxGeometry(3.6, 0.08, 1.8);
  const boardMat = new THREE.MeshStandardMaterial({ map: generateBlueprintTexture(), roughness: 0.5 });
  const board = new THREE.Mesh(boardGeo, boardMat);
  board.position.set(x, y, z);
  board.rotation.x = 0.14;
  board.receiveShadow = true;
  scene.add(board);

  const legGeo = new THREE.CylinderGeometry(0.05, 0.05, y);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x2b190f, roughness: 0.5 });
  [-1.6, 1.6].forEach(dx => {
    [-0.7, 0.7].forEach(dz => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(x + dx, y / 2, z + dz);
      scene.add(leg);
    });
  });
}

function createCorkCrimeBoard(x, y, z, w, h) {
  const boardGeo = new THREE.BoxGeometry(w, h, 0.08);
  const boardMat = new THREE.MeshStandardMaterial({ map: generateCorkBoardTexture(), roughness: 0.9 });
  const board = new THREE.Mesh(boardGeo, boardMat);
  board.position.set(x, y, z);
  board.receiveShadow = true;
  scene.add(board);
}

function createCameraTripod(x, y, z) {
  const camGeo = new THREE.BoxGeometry(0.3, 0.25, 0.35);
  const camMat = new THREE.MeshStandardMaterial({ color: 0x1f1f1f, metalness: 0.7 });
  const cam = new THREE.Mesh(camGeo, camMat);
  cam.position.set(x, y + 0.1, z);
  scene.add(cam);

  const lensGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.15);
  const lensMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8 });
  const lens = new THREE.Mesh(lensGeo, lensMat);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(x, y + 0.1, z + 0.22);
  scene.add(lens);

  const legGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.4);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.5 });
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3;
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(x + Math.sin(angle) * 0.35, y - 0.55, z + Math.cos(angle) * 0.35);
    leg.rotation.z = Math.sin(angle) * 0.28;
    leg.rotation.x = -Math.cos(angle) * 0.28;
    scene.add(leg);
  }
}

function createHangingTwinePolaroids(x, y, z) {
  const twineGeo = new THREE.CylinderGeometry(0.005, 0.005, 2.8);
  const twineMat = new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.9 });
  const twine = new THREE.Mesh(twineGeo, twineMat);
  twine.rotation.z = Math.PI / 2;
  twine.position.set(x, y + 0.35, z);
  scene.add(twine);

  const photoGeo = new THREE.PlaneGeometry(0.32, 0.38);
  const photoColors = [0xe8e4dc, 0xdfd8cc, 0xf0ece1];
  for (let i = -2; i <= 2; i++) {
    const mat = new THREE.MeshStandardMaterial({ color: photoColors[(i + 2) % 3], roughness: 0.6 });
    const photo = new THREE.Mesh(photoGeo, mat);
    photo.position.set(x + i * 0.55, y + 0.15, z + (Math.random() - 0.5) * 0.04);
    photo.rotation.z = (Math.random() - 0.5) * 0.22;
    scene.add(photo);
  }
}

function createCalisthenicsStation(x, y, z) {
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.85, roughness: 0.3 });
  const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.5);
  const postL = new THREE.Mesh(postGeo, ironMat);
  postL.position.set(x - 0.8, y, z);
  scene.add(postL);

  const postR = new THREE.Mesh(postGeo, ironMat);
  postR.position.set(x + 0.8, y, z);
  scene.add(postR);

  const barGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.8);
  const bar = new THREE.Mesh(barGeo, ironMat);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(x, y + 1.15, z);
  scene.add(bar);
}

function createAchievementWall(x, y, z) {
  const frameColors = [0xd4af37, 0x8a6d3b, 0xc5a059];
  const offsets = [
    { dx: -0.9, dy: 0.45, w: 0.8, h: 0.65 },
    { dx: 0, dy: 0.55, w: 1.0, h: 0.8 },
    { dx: 0.9, dy: 0.45, w: 0.8, h: 0.65 },
    { dx: -0.5, dy: -0.4, w: 0.75, h: 0.55 },
    { dx: 0.5, dy: -0.4, w: 0.75, h: 0.55 }
  ];

  offsets.forEach((o, idx) => {
    const geo = new THREE.BoxGeometry(o.w, o.h, 0.04);
    const mat = new THREE.MeshStandardMaterial({ color: frameColors[idx % 3], metalness: 0.7, roughness: 0.3 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x + o.dx, y + o.dy, z);
    scene.add(mesh);
  });
}

function createDisplayPlinth(x, y, z) {
  const plinthGeo = new THREE.BoxGeometry(1.2, y, 1.2);
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x3d271a, roughness: 0.5 });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.set(x, y / 2, z);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  scene.add(plinth);

  const velvetGeo = new THREE.BoxGeometry(1.0, 0.04, 1.0);
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x59161a, roughness: 0.8 });
  const velvet = new THREE.Mesh(velvetGeo, velvetMat);
  velvet.position.set(x, y + 0.02, z);
  scene.add(velvet);
}

function createQuillInkwell(x, y, z) {
  const glassGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.08, 12);
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.1 });
  const inkwell = new THREE.Mesh(glassGeo, glassMat);
  inkwell.position.set(x, y + 0.04, z);
  scene.add(inkwell);

  const featherGeo = new THREE.CylinderGeometry(0.004, 0.015, 0.35);
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.4 });
  const feather = new THREE.Mesh(featherGeo, brassMat);
  feather.rotation.z = Math.PI / 5;
  feather.position.set(x + 0.08, y + 0.18, z);
  scene.add(feather);
}

/* ==========================================================================
   CAMERA ORBIT, 360° CIRCULAR CONTROLS & ALL-ANGLE HIT DETECTION
   ========================================================================== */

function syncLonLatFromLookAt() {
  if (!camera || !cameraTarget) return;
  const dx = cameraTarget.x - camera.position.x;
  const dy = cameraTarget.y - camera.position.y;
  const dz = cameraTarget.z - camera.position.z;
  const r = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
  const phiVal = Math.acos(Math.max(-1, Math.min(1, dy / r)));
  lat = 90 - THREE.MathUtils.radToDeg(phiVal);
  lat = Math.max(-28, Math.min(28, lat));
  const thetaVal = Math.atan2(dz, dx);
  lon = THREE.MathUtils.radToDeg(thetaVal);
}

function checkHitTargetsRaycast(clientX, clientY) {
  if (!camera) return false;
  const ndcX = (clientX / window.innerWidth) * 2 - 1;
  const ndcY = -(clientY / window.innerHeight) * 2 + 1;
  cardRaycaster.setFromCamera({ x: ndcX, y: ndcY }, camera);

  // Check interactive environmental wall & station hit targets from any angle
  if (interactiveHitTargets.length > 0) {
    const hits = cardRaycaster.intersectObjects(interactiveHitTargets, false);
    if (hits.length > 0) {
      const data = hits[0].object.userData;
      if (data && (data.themeKey || data.hotspotId)) {
        if (data.stationKey) {
          activeStationKey = data.stationKey;
          document.querySelectorAll('.typographic-nav-item').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-station') === data.stationKey);
          });
        }
        openInspectionModal(data.themeKey || data.hotspotId);
        return true;
      }
    }
  }

  return false;
}

function setupCameraOrbitControls(canvas) {
  let pointerDownPos = { x: 0, y: 0 };
  let pointerDownTime = 0;

  // STRICTLY PREVENT CAMERA TRANSLATION & ZOOMING
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
  });

  canvas.addEventListener('mousedown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    pointerDownTime = Date.now();

    syncLonLatFromLookAt();
    isUserInteracting = true;
    onMouseDownMouseX = e.clientX;
    onMouseDownMouseY = e.clientY;
    onMouseDownLon = lon;
    lat = 0; // Fixed-position yaw-only panoramic rotation
    canvas.classList.add('is-grabbing');
  });

  window.addEventListener('mousemove', (e) => {
    if (isUserInteracting) {
      // Smooth, comfortable yaw sensitivity
      lon = (onMouseDownMouseX - e.clientX) * 0.20 + onMouseDownLon;
      lat = 0; // Yaw-only panoramic rotation: gaze strictly level at eye height
    }
  });

  window.addEventListener('mouseup', (e) => {
    const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    const duration = Date.now() - pointerDownTime;

    // Reliable Canvas Click Trigger (Not Drag)
    if (moveDist < 6 && duration < 350 && !document.body.classList.contains('modal-open')) {
      checkHitTargetsRaycast(e.clientX, e.clientY);
    }

    isUserInteracting = false;
    canvas.classList.remove('is-grabbing');
  });

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      pointerDownPos = { x: touch.clientX, y: touch.clientY };
      pointerDownTime = Date.now();

      syncLonLatFromLookAt();
      isUserInteracting = true;
      onMouseDownMouseX = touch.clientX;
      onMouseDownMouseY = touch.clientY;
      onMouseDownLon = lon;
      lat = 0; // Pure yaw-only
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1 && isUserInteracting) {
      const touch = e.touches[0];
      lon = (onMouseDownMouseX - touch.clientX) * 0.26 + onMouseDownLon;
      lat = 0; // Pure yaw-only panoramic rotation
    }
  }, { passive: true });

  canvas.addEventListener('touchend', (e) => {
    if (e.changedTouches.length === 1) {
      const touch = e.changedTouches[0];
      const moveDist = Math.hypot(touch.clientX - pointerDownPos.x, touch.clientY - pointerDownPos.y);
      const duration = Date.now() - pointerDownTime;

      if (moveDist < 8 && duration < 380 && !document.body.classList.contains('modal-open')) {
        checkHitTargetsRaycast(touch.clientX, touch.clientY);
      }
    }
    isUserInteracting = false;
  });
}

/* ==========================================================================
   3D HOTSPOT SPATIAL SYSTEM (Camera-Facing Billboards & Behind Culling)
   ========================================================================== */

function setup3DHotspots() {
  const container = document.getElementById('hotspots-container');
  if (!container) return;

  threeDHotspots = [
    { id: 'contact', pos: new THREE.Vector3(0, 1.05, -4.6), icon: '✉️', label: 'Contact', station: 'contact', themeKey: 'contact' },
    { id: 'projects', pos: new THREE.Vector3(4.4, 1.1, -3.3), icon: '🚀', label: 'Projects', station: 'projects', themeKey: 'projects' },
    { id: 'github', pos: new THREE.Vector3(5.4, 1.5, 0), icon: '⌘', label: 'GitHub Contributions', station: 'github', themeKey: 'github' },
    { id: 'achievements', pos: new THREE.Vector3(4.5, 1.35, 3.2), icon: '🏆', label: 'Achievements', station: 'achievements', themeKey: 'achievements' },
    { id: 'portrait', pos: new THREE.Vector3(0, 1.5, 4.8), icon: '👤', label: 'About Me', station: 'about', themeKey: 'about' },
    { id: 'creative', pos: new THREE.Vector3(-4.4, 1.15, 3.2), icon: '📷', label: 'Hobbies', station: 'hobbies', themeKey: 'creative' },
    { id: 'laptop', pos: new THREE.Vector3(-4.4, 1.05, -3.3), icon: '💻', label: 'Skills', station: 'skills', themeKey: 'skills' }
  ];

  container.innerHTML = threeDHotspots.map(h => `
    <div class="house-hotspot" id="hotspot-${h.id}" data-id="${h.id}" data-station="${h.station}">
      <div class="hotspot-beacon">${h.icon}</div>
      <span class="hotspot-label">${h.label}</span>
    </div>
  `).join('');

  threeDHotspots.forEach(h => {
    const el = document.getElementById(`hotspot-${h.id}`);
    if (el) {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        focusAndInspectHotspot(h);
      });
    }
  });
}

function update3DHotspotsScreenPosition() {
  if (!camera) return;

  const camDir = new THREE.Vector3();
  camera.getWorldDirection(camDir);

  threeDHotspots.forEach(h => {
    const el = document.getElementById(`hotspot-${h.id}`);
    if (!el) return;

    // Behind-camera culling to prevent back projection artifact
    const toPoint = h.pos.clone().sub(camera.position).normalize();
    const dot = camDir.dot(toPoint);

    if (dot < 0.12) {
      el.style.display = 'none';
      return;
    }

    const dist = camera.position.distanceTo(h.pos);
    const v = h.pos.clone().project(camera);

    if (v.z > 1.0 || dist > 14.5) {
      el.style.display = 'none';
      return;
    }

    const x = (v.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-v.y * 0.5 + 0.5) * window.innerHeight;

    el.style.display = 'flex';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    const alpha = Math.max(0.4, Math.min(1.0, 1.25 - (dist / 14)));
    el.style.opacity = `${alpha}`;
  });
}

/* ==========================================================================
   CAMERA ROTATION, STATION HIGHLIGHTING & RESET VIEW
   ========================================================================== */

function rotateCameraToStation(stationKey, onDone) {
  const station = STATION_CONFIGS[stationKey];
  if (!station) return;

  activeStationKey = stationKey;
  const g = window.gsap || (typeof gsap !== 'undefined' ? gsap : null);

  let currentLon = lon;
  let targetLon = station.targetLon;
  let diff = ((targetLon - currentLon + 180) % 360 + 360) % 360 - 180;
  let finalLon = currentLon + diff;

  document.querySelectorAll('.typographic-nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-station') === stationKey);
  });

  if (g && camera) {
    isUserInteracting = false;
    const animObj = { lon: currentLon };
    g.killTweensOf(animObj);

    g.to(animObj, {
      lon: finalLon,
      duration: 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        lon = animObj.lon;
        lat = 0; // Pure yaw-only panoramic rotation
        phi = Math.PI / 2;
        theta = THREE.MathUtils.degToRad(lon);
        cameraTarget.x = camera.position.x + 500 * Math.sin(phi) * Math.cos(theta);
        cameraTarget.y = camera.position.y;
        cameraTarget.z = camera.position.z + 500 * Math.sin(phi) * Math.sin(theta);
        camera.lookAt(cameraTarget);
      },
      onComplete: () => {
        highlightStationBeacon(station.hotspotId);
        if (typeof onDone === 'function') onDone(station);
      }
    });
  } else {
    lon = finalLon;
    lat = 0;
    highlightStationBeacon(station.hotspotId);
    if (typeof onDone === 'function') onDone(station);
  }
}
window.rotateCameraToStation = rotateCameraToStation;

function resetCameraView() {
  const g = window.gsap || (typeof gsap !== 'undefined' ? gsap : null);
  const targetLon = 90; // South Identity Wall view

  let currentLon = lon;
  let diff = ((targetLon - currentLon + 180) % 360 + 360) % 360 - 180;
  let finalLon = currentLon + diff;

  if (g && camera) {
    isUserInteracting = false;
    const animObj = { lon: currentLon };
    g.killTweensOf(animObj);

    g.to(animObj, {
      lon: finalLon,
      duration: 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        lon = animObj.lon;
        lat = 0;
        phi = Math.PI / 2;
        theta = THREE.MathUtils.degToRad(lon);
        cameraTarget.x = camera.position.x + 500 * Math.sin(phi) * Math.cos(theta);
        cameraTarget.y = camera.position.y;
        cameraTarget.z = camera.position.z + 500 * Math.sin(phi) * Math.sin(theta);
        camera.lookAt(cameraTarget);
      }
    });
  } else {
    lon = 90;
    lat = 0;
  }

  document.querySelectorAll('.house-hotspot').forEach(el => el.classList.remove('beacon-pulse-highlight'));
}
window.resetCameraView = resetCameraView;

function navigateToRoom(roomKey) {
  const keyMap = { main: 'about', study: 'skills', creative: 'hobbies', projects: 'projects', github: 'github', achievements: 'achievements', contact: 'contact' };
  const targetStation = keyMap[roomKey] || roomKey;
  rotateCameraToStation(targetStation, (station) => {
    openInspectionModal(station.themeKey || station.hotspotId);
  });
}
window.navigateToRoom = navigateToRoom;

function focusAndInspectHotspot(hotspot) {
  const targetKey = hotspot.station || hotspot.id;
  if (STATION_CONFIGS[targetKey]) {
    rotateCameraToStation(targetKey, () => {
      openInspectionModal(hotspot.themeKey || hotspot.id);
    });
  } else {
    openInspectionModal(hotspot.themeKey || hotspot.id);
  }
}

function showStationIndicator() {
  // Rectangular floating indicator removed under card-free editorial design
}

function highlightStationBeacon(hotspotId) {
  document.querySelectorAll('.house-hotspot').forEach(el => {
    el.classList.remove('beacon-pulse-highlight');
  });

  const targetEl = document.getElementById(`hotspot-${hotspotId}`);
  if (targetEl) {
    targetEl.classList.add('beacon-pulse-highlight');
    setTimeout(() => {
      targetEl.classList.remove('beacon-pulse-highlight');
    }, 4500);
  }
}

/* ==========================================================================
   RENDER ANIMATION LOOP (With Real-Time Mouse-Following Flashlight & Physics)
   ========================================================================== */

function animateHouseLoop() {
  if (camera && renderer && scene) {
    try {
      if (renderer.domElement.width !== window.innerWidth * renderer.getPixelRatio() || renderer.domElement.height !== window.innerHeight * renderer.getPixelRatio()) {
        onWindowResize();
      }

      // Center-Anchored 360° Circular Camera Pivot (0, 1.55, 0)
      camera.position.set(0, 1.55, 0);

      lat = 0; // Pure fixed-position yaw-only panoramic rotation
      phi = Math.PI / 2;
      theta = THREE.MathUtils.degToRad(lon);

      // Subtle mouse parallax for rich organic depth
      const normMouseX = (mouseCoords.x / (window.innerWidth || 1) - 0.5) * 2;
      const normMouseY = (mouseCoords.y / (window.innerHeight || 1) - 0.5) * 2;
      const parallaxOffsetY = -normMouseY * 16;
      const parallaxOffsetX = normMouseX * 16;

      cameraTarget.x = camera.position.x + 500 * Math.sin(phi) * Math.cos(theta) + parallaxOffsetX;
      cameraTarget.y = camera.position.y + parallaxOffsetY;
      cameraTarget.z = camera.position.z + 500 * Math.sin(phi) * Math.sin(theta);

      camera.lookAt(cameraTarget);

      // Dynamic 3D Flashlight Spotlight Follows Actual Cursor Position
      if (playerFlashlight && playerFlashlightTarget) {
        playerFlashlight.visible = true;
        playerFlashlight.position.copy(camera.position);

        const ndcX = (mouseCoords.x / window.innerWidth) * 2 - 1;
        const ndcY = -(mouseCoords.y / window.innerHeight) * 2 + 1;
        flashlightRaycaster.setFromCamera({ x: ndcX, y: ndcY }, camera);

        const aimTarget = flashlightRaycaster.ray.origin.clone().add(
          flashlightRaycaster.ray.direction.clone().multiplyScalar(12)
        );
        playerFlashlightTarget.position.lerp(aimTarget, 0.22);
      }

      // Fireplace glowing embers subtle flicker
      if (fireplaceLight) {
        fireplaceLight.intensity = 1.6 + Math.sin(Date.now() * 0.012) * 0.25 + (Math.random() - 0.5) * 0.1;
      }

      // Update 3D Hotspot Screen Coordinates
      update3DHotspotsScreenPosition();

      renderer.render(scene, camera);
      window._framesRendered = (window._framesRendered || 0) + 1;
    } catch (loopErr) {
      if (!window._loopError) {
        window._loopError = loopErr.stack || loopErr.message;
        console.error("Render loop error:", loopErr);
      }
    }
  }
}

function onWindowResize() {
  if (camera && renderer) {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
}

/* ==========================================================================
   3. PERSISTENT INVESTIGATOR HANDS & CURSOR
   ========================================================================== */

function initHandsRig() {
  const root = document.documentElement;
  const handLeft = document.getElementById('hand-left-flashlight');
  const handRight = document.getElementById('hand-right-examiner');

  function renderHandsMotion() {
    smoothMouseCoords.x += (mouseCoords.x - smoothMouseCoords.x) * 0.14;
    smoothMouseCoords.y += (mouseCoords.y - smoothMouseCoords.y) * 0.14;

    // Animate Left Hand holding Flashlight
    if (handLeft) {
      const pivotX = window.innerWidth * 0.05;
      const pivotY = window.innerHeight * 0.95;
      const dx = smoothMouseCoords.x - pivotX;
      const dy = smoothMouseCoords.y - pivotY;
      const angleRad = Math.atan2(dy, dx);
      const angleDeg = (angleRad * 180) / Math.PI + 45;

      const clampedAngle = Math.max(-18, Math.min(24, angleDeg * 0.38));
      const swayY = (smoothMouseCoords.y / window.innerHeight) * 14;

      root.style.setProperty('--hand-rot', `${clampedAngle}deg`);
      root.style.setProperty('--hand-sway-y', `${swayY}px`);
    }

    // Animate Right Hand
    if (handRight) {
      const shiftX = (smoothMouseCoords.x - window.innerWidth * 0.65) * 0.035;
      const shiftY = (smoothMouseCoords.y - window.innerHeight * 0.6) * 0.025;

      root.style.setProperty('--right-hand-x', `${Math.max(-25, Math.min(25, shiftX))}px`);
      root.style.setProperty('--right-hand-y', `${Math.max(-20, Math.min(20, shiftY))}px`);
    }

    requestAnimationFrame(renderHandsMotion);
  }

  renderHandsMotion();
}

/* ==========================================================================
   4. NAVIGATION & EDITORIAL SECTION CONTROLLERS
   ========================================================================== */

function initNavigationAndHUD() {
  // Legacy navbar removed; 7 typographic station links handled by setupFloatingExhibitsNav()
}

function playAtmosphericClickSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    // Graceful fallback for environments with blocked audio autoplay
  }
}

/* ==========================================================================
   5. OBJECT INSPECTION MODALS (With Realistic Hands Physically Holding Object)
   ========================================================================== */

function initInspectionModals() {
  const overlay = document.getElementById('inspection-overlay');
  const closeBtn = document.getElementById('btn-close-inspection');
  const returnBtn = document.getElementById('btn-return-dossier');

  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', () => {
      closeInspectionModal();
    });
  }

  if (returnBtn && overlay) {
    returnBtn.addEventListener('click', () => {
      closeInspectionModal();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeInspectionModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('active')) {
        closeInspectionModal();
      }
    });
  }
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIsoDateShort(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch (e) {
    return String(iso).slice(0, 10);
  }
}

function buildGitHubSectionHtml(state) {
  const username = PORTFOLIO_CONFIG.github.username;
  const profileUrl = PORTFOLIO_CONFIG.github.profileUrl;

  const contribObj = state.contributions;
  const contribTotal = contribObj && contribObj.total && typeof contribObj.total.lastYear === 'number'
    ? contribObj.total.lastYear
    : null;
  const contribDays = contribObj && Array.isArray(contribObj.contributions)
    ? contribObj.contributions
    : null;

  const profile = state.profile;
  const repos = Array.isArray(state.repos) ? state.repos : null;
  const events = Array.isArray(state.events) ? state.events : null;
  const livePrs = Array.isArray(state.prs) ? state.prs : null;

  // Match live PRs with verified S&AI Bash-Oneliner PR metadata
  const saiTasks = PORTFOLIO_CONFIG.saiContributions.map(task => {
    const matched = livePrs
      ? livePrs.find(pr => pr.html_url === task.prUrl || pr.number === task.prNumber)
      : null;
    const isMerged = Boolean(matched && matched.pull_request && matched.pull_request.merged_at);
    const prState = matched ? (isMerged ? 'merged' : matched.state) : 'submitted (open PR)';
    return { ...task, isMerged, prState, liveMatched: Boolean(matched) };
  });

  const openPrCount = livePrs
    ? livePrs.filter(pr => pr.state === 'open' && !(pr.pull_request && pr.pull_request.merged_at)).length
    : null;
  const mergedPrCount = livePrs
    ? livePrs.filter(pr => Boolean(pr.pull_request && pr.pull_request.merged_at)).length
    : null;

  // Additional live PRs outside S&AI list
  const saiUrls = new Set(PORTFOLIO_CONFIG.saiContributions.map(c => c.prUrl));
  const extraPrs = livePrs ? livePrs.filter(pr => !saiUrls.has(pr.html_url)) : [];

  const loadingBanner = !state.loaded
    ? `<p style="font-family:var(--font-mono); font-size:12px; color:var(--warm-gold); margin-bottom:18px;">Fetching live GitHub profile, heatmap, repositories, and PR status...</p>`
    : '';

  const statsStrip = `
    <div class="github-summary-strip">
      <div class="github-stat-metric">
        <span class="github-stat-value">${contribTotal !== null ? contribTotal : (state.loaded ? 'Unavailable' : '…')}</span>
        <span class="github-stat-label">Contributions (Last Year)</span>
      </div>
      <div class="github-stat-metric">
        <span class="github-stat-value">${profile && typeof profile.public_repos === 'number' ? profile.public_repos : (repos ? repos.length : (state.loaded ? 'Unavailable' : '…'))}</span>
        <span class="github-stat-label">Public Repositories</span>
      </div>
      <div class="github-stat-metric">
        <span class="github-stat-value">${openPrCount !== null ? openPrCount : (state.loaded ? 'Unavailable' : '…')}</span>
        <span class="github-stat-label">Open Pull Requests</span>
      </div>
      <div class="github-stat-metric">
        <span class="github-stat-value">${mergedPrCount !== null ? mergedPrCount : (state.loaded ? 'Unavailable' : '…')}</span>
        <span class="github-stat-label">Merged Pull Requests</span>
      </div>
    </div>
  `;

  const heatmapHtml = contribDays
    ? `
      <div class="github-sub-heading">Contribution Activity Heatmap (${escapeHtml(contribTotal)} in the last year)</div>
      <div class="github-heatmap-scroll">
        <div class="github-heatmap-grid" role="img" aria-label="GitHub contribution activity heatmap for ${escapeHtml(username)}">
          ${contribDays.map(day => `<span class="heatmap-cell" data-level="${Number(day.level) || 0}" title="${escapeHtml(day.date)}: ${Number(day.count) || 0} contribution(s)"></span>`).join('')}
        </div>
      </div>
      <div class="github-heatmap-legend">
        <span>Data source: github.com/users/${escapeHtml(username)}/contributions</span>
        <span class="heatmap-scale">
          Less
          <span class="heatmap-cell" data-level="0"></span>
          <span class="heatmap-cell" data-level="1"></span>
          <span class="heatmap-cell" data-level="2"></span>
          <span class="heatmap-cell" data-level="3"></span>
          <span class="heatmap-cell" data-level="4"></span>
          More
        </span>
      </div>
    `
    : `<div class="github-sub-heading">Contribution Activity Heatmap</div><p class="chronicle-prose">${state.loaded ? 'Live contribution calendar unavailable right now — view activity directly on GitHub.' : 'Loading verified contribution calendar...'}</p>`;

  const reposHtml = repos
    ? `
      <div>
        <div class="github-sub-heading">Public Repositories (${repos.length})</div>
        ${repos.slice(0, 10).map(r => `
          <div class="github-line-row">
            <div class="github-repo-title">
              <a href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">${escapeHtml(r.name)} ↗</a>
              <span class="github-repo-meta">${escapeHtml(r.language || 'Markdown / Text')}${r.fork ? ' · Fork' : ''} · Updated ${formatIsoDateShort(r.updated_at)}</span>
            </div>
            ${r.description ? `<p class="skill-line-desc">${escapeHtml(r.description)}</p>` : ''}
          </div>
        `).join('')}
      </div>
    `
    : `<div><div class="github-sub-heading">Public Repositories</div><p class="chronicle-prose">${state.loaded ? 'Live repository list unavailable right now.' : 'Loading public repositories...'}</p></div>`;

  const eventsHtml = events
    ? `
      <div>
        <div class="github-sub-heading">Recent Repository Activity</div>
        ${events.slice(0, 8).map(ev => {
          const cleanType = escapeHtml((ev.type || 'Activity').replace(/Event$/, ''));
          const repoName = escapeHtml(ev.repo && ev.repo.name ? ev.repo.name : '');
          const branchRef = ev.payload && ev.payload.ref ? ` (${escapeHtml(ev.payload.ref.replace('refs/heads/', ''))})` : '';
          return `
            <div class="github-line-row">
              <div class="github-repo-title">
                <span class="skill-line-name" style="font-size:15px;">${cleanType}: ${repoName}${branchRef}</span>
                <span class="github-repo-meta">${formatIsoDateShort(ev.created_at)}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `
    : `<div><div class="github-sub-heading">Recent Repository Activity</div><p class="chronicle-prose">${state.loaded ? 'Recent public events unavailable right now.' : 'Loading recent activity...'}</p></div>`;

  const prRowsHtml = `
    <div class="github-sub-heading" style="margin-top:32px;">S&amp;AI Open-Source Contributions — S-AI-Projects/Bash-Oneliner (10 PRs)</div>
    <div class="editorial-chronicle-list">
      ${saiTasks.map((t, i) => {
        const badgeClass = t.isMerged ? 'pr-state-merged' : 'pr-state-open';
        const statusText = t.isMerged ? 'MERGED' : 'OPEN (Submitted · Not Merged)';
        return `
          <div class="editorial-chronicle-row" style="padding:18px 0;">
            <div class="chronicle-index">${escapeHtml(t.taskId)}</div>
            <div>
              <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:10px;">
                <h3 class="chronicle-title" style="font-size:19px;">PR #${t.prNumber}: ${escapeHtml(t.title)}</h3>
                <span class="pr-state-tag ${badgeClass}">${escapeHtml(statusText)}</span>
              </div>
              <p class="chronicle-prose" style="margin-top:6px;">${escapeHtml(t.summary)}</p>
              <p class="skill-line-desc" style="margin-bottom:10px;"><strong style="color:#E2BE79;">Technical rationale:</strong> ${escapeHtml(t.rationale)}</p>
              <a href="${escapeHtml(t.prUrl)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">View PR #${t.prNumber} on GitHub ↗</a>
            </div>
          </div>
        `;
      }).join('')}
      ${extraPrs.map(pr => {
        const isMerged = Boolean(pr.pull_request && pr.pull_request.merged_at);
        const repoSlug = pr.repository_url ? pr.repository_url.split('/').slice(-2).join('/') : '';
        return `
          <div class="editorial-chronicle-row" style="padding:18px 0;">
            <div class="chronicle-index">PR #${pr.number}</div>
            <div>
              <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:10px;">
                <h3 class="chronicle-title" style="font-size:19px;">${escapeHtml(repoSlug)} — ${escapeHtml(pr.title)}</h3>
                <span class="pr-state-tag ${isMerged ? 'pr-state-merged' : 'pr-state-open'}">${isMerged ? 'MERGED' : escapeHtml(String(pr.state).toUpperCase() + ' (Not Merged)')}</span>
              </div>
              <div style="margin-top:8px;">
                <a href="${escapeHtml(pr.html_url)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">View PR #${pr.number} ↗</a>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  return `
    <div class="inspect-header">
      <span class="inspect-eyebrow">04 // GITHUB CONTRIBUTIONS & OPEN SOURCE</span>
      <h2 class="inspect-title">Open-Source Activity & Repositories</h2>
      <p class="inspect-lead">Live public account activity, contribution heatmap, repositories, and pull requests for <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">@${escapeHtml(username)} ↗</a></p>
    </div>
    ${loadingBanner}
    ${statsStrip}
    ${heatmapHtml}
    <div class="github-two-col" style="margin-top:26px;">
      ${reposHtml}
      ${eventsHtml}
    </div>
    ${prRowsHtml}
  `;
}

function animateEditorialEntrance(container) {
  const g = window.gsap || (typeof gsap !== 'undefined' ? gsap : null);
  if (!g || !container) return;

  const targets = container.querySelectorAll('.inspect-header, .about-portrait-figure, .about-story-prose p, .skill-group-block, .editorial-chronicle-row, .hobby-editorial-item, .github-summary-strip, .contact-channel-item');
  if (targets.length) {
    g.killTweensOf(targets);
    g.fromTo(
      targets,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.36, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }
}

function openInspectionModal(hotspotId) {
  // Normalize aliases
  if (hotspotId === 'portrait' || hotspotId === 'dossier') hotspotId = 'about';
  else if (hotspotId === 'laptop') hotspotId = 'skills';
  else if (hotspotId === 'creative' || hotspotId === 'fitness') hotspotId = 'hobbies';

  // Dedicated 3D Circular Orbit Experience for Achievements
  if (hotspotId === 'achievements') {
    openAchievementsOrbit();
    return;
  }

  const overlay = document.getElementById('inspection-overlay');
  const body = document.getElementById('inspection-card-body');
  if (!overlay || !body) return;

  let contentHtml = '';

  switch (hotspotId) {
    case 'about':
    case 'clue-dossier':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">01 // ABOUT ME</span>
          <h2 class="inspect-title">${escapeHtml(PORTFOLIO_CONFIG.fullName)}</h2>
          <p class="inspect-lead">${escapeHtml(PORTFOLIO_CONFIG.dossier.education)}</p>
        </div>
        <div class="about-editorial-grid">
          <div class="about-editorial-copy">
            <div class="about-story-prose">
              ${PORTFOLIO_CONFIG.aboutStory.map(para => `<p>${escapeHtml(para)}</p>`).join('')}
            </div>
            <div class="about-editorial-actions">
              <button type="button" class="editorial-text-link" id="btn-about-explore-room">Explore 360° Study Room →</button>
              <button type="button" class="editorial-text-link" id="btn-about-to-projects">View Projects →</button>
              <button type="button" class="editorial-text-link" id="btn-about-to-github">GitHub Activity →</button>
            </div>
          </div>
          <figure class="about-portrait-figure">
            <img src="${PORTFOLIO_CONFIG.portraitImage}" alt="${escapeHtml(PORTFOLIO_CONFIG.portraitAlt)}">
            <figcaption class="about-portrait-caption">
              ${escapeHtml(PORTFOLIO_CONFIG.dossier.degree)}<br>
              ${escapeHtml(PORTFOLIO_CONFIG.dossier.institution)} · Class of ${escapeHtml(PORTFOLIO_CONFIG.dossier.expectedGraduation)}
            </figcaption>
          </figure>
        </div>
      `;
      break;

    case 'clue-photo':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">VISUAL NOTES // FIELD OBSERVATIONS</span>
          <h2 class="inspect-title">Photography & Creative Lens</h2>
          <p class="inspect-lead">Visual discipline beyond code.</p>
        </div>
        <div class="about-editorial-grid">
          <div class="about-editorial-copy">
            <div class="about-story-prose">
              <p>Beyond coding, I enjoy creative work, photography, filmmaking, fitness and discovering new things. Working with natural lighting, composition, and pacing carries directly into how I think about interactive interfaces and storytelling on the web.</p>
            </div>
          </div>
          <figure class="about-portrait-figure">
            <img src="${PORTFOLIO_CONFIG.portraitImage}" alt="Aanya Ahuja">
          </figure>
        </div>
      `;
      break;

    case 'clue-journal':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">STUDY NOTES // ENGINEERING LOG</span>
          <h2 class="inspect-title">Building & Learning</h2>
          <p class="inspect-lead">Strengthening fundamentals one project at a time.</p>
        </div>
        <div class="about-story-prose">
          <p>I am developing my skills across Python, JavaScript, React, Next.js, TypeScript, Tailwind CSS, Three.js, GSAP, Git, GitHub, and Bash / shell scripting through independent builds, hackathons, and open-source pull requests.</p>
          <p>Step inside the study room to explore each station around the circle.</p>
        </div>
      `;
      break;

    case 'clue-fuel':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">DAILY PRACTICE // ROUTINE</span>
          <h2 class="inspect-title">Consistency & Curiosity</h2>
          <p class="inspect-lead">Physical training and deliberate learning.</p>
        </div>
        <div class="about-story-prose">
          <p>Between coursework at Newton School of Technology, building software projects, calisthenics and gym training, and creative work, I believe in learning by building, experimenting, making mistakes and continuously improving.</p>
        </div>
      `;
      break;

    case 'skills': {
      const skillCategories = ['Programming', 'Web Development', '3D and Animation', 'Development Tools'];
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">02 // SKILLS & TECHNOLOGIES</span>
          <h2 class="inspect-title">Verified Engineering Stack</h2>
          <p class="inspect-lead">Technologies applied across independent builds, web architecture, 3D graphics, and open-source workflows.</p>
        </div>
        <div class="skills-editorial-columns">
          ${skillCategories.map(cat => {
            const catSkills = PORTFOLIO_CONFIG.skills.filter(s => s.category === cat);
            if (!catSkills.length) return '';
            return `
              <div class="skill-group-block">
                <div class="skill-group-heading">${escapeHtml(cat)}</div>
                ${catSkills.map(s => `
                  <div class="skill-line-item">
                    <div class="skill-line-top">
                      <span class="skill-line-name">${escapeHtml(s.name)}</span>
                      ${s.evidenceUrl ? `<a href="${escapeHtml(s.evidenceUrl)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link" style="font-size:10.5px;">${escapeHtml(s.evidenceLabel || 'Evidence')} ↗</a>` : ''}
                    </div>
                    <p class="skill-line-desc">${escapeHtml(s.desc)}</p>
                  </div>
                `).join('')}
              </div>
            `;
          }).join('')}
        </div>
      `;
      break;
    }

    case 'projects':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">03 // PROJECTS & TEAM SUBMISSIONS</span>
          <h2 class="inspect-title">Selected Work</h2>
          <p class="inspect-lead">Independent builds, collaborative hackathon entries, and this interactive study environment.</p>
        </div>
        <div class="editorial-chronicle-list">
          ${PORTFOLIO_CONFIG.projects.map((p, idx) => `
            <div class="editorial-chronicle-row">
              <div class="chronicle-index">0${idx + 1}</div>
              <div>
                <h3 class="chronicle-title">${escapeHtml(p.title)}</h3>
                ${p.role ? `<div class="chronicle-meta">${escapeHtml(p.role)}</div>` : ''}
                <p class="chronicle-prose">${escapeHtml(p.desc)}</p>
                <div class="chronicle-tech-line">${p.tags.map(t => escapeHtml(t)).join('  ·  ')}</div>
                <div class="chronicle-links-row">
                  ${p.repoUrl ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">GitHub Repository ↗</a>` : ''}
                  ${p.demoUrl && p.demoUrl !== '#' ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">Live Application ↗</a>` : ''}
                  ${p.presentationUrl ? `<a href="${escapeHtml(p.presentationUrl)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">Presentation Deck ↗</a>` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      break;

    case 'github':
      contentHtml = buildGitHubSectionHtml(GITHUB_RUNTIME_STATE);
      break;

    case 'hobbies':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">05 // HOBBIES & INTERESTS</span>
          <h2 class="inspect-title">Beyond the Screen</h2>
          <p class="inspect-lead">Creative storytelling, optical photography, filmmaking, and consistent physical training.</p>
        </div>
        <div class="hobbies-editorial-grid">
          ${PORTFOLIO_CONFIG.hobbies.map(h => `
            <div class="hobby-editorial-item">
              <h3 class="hobby-editorial-title">${escapeHtml(h.title)}</h3>
              <p class="hobby-editorial-desc">${escapeHtml(h.desc)}</p>
            </div>
          `).join('')}
        </div>
      `;
      break;

    case 'achievements-chronicle':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">06 // MILESTONES CHRONICLE</span>
          <h2 class="inspect-title">Achievements & Recognition</h2>
          <p class="inspect-lead">Verified certifications, hackathon honors, and TeamRhomb Top 40 selection.</p>
        </div>
        <div class="editorial-chronicle-list">
          ${PORTFOLIO_CONFIG.achievements.map((a, idx) => `
            <div class="editorial-chronicle-row">
              <div class="chronicle-index">0${idx + 1}</div>
              <div>
                <h3 class="chronicle-title">${escapeHtml(a.event)}</h3>
                <div class="chronicle-meta">${escapeHtml(a.date)}  ·  ${escapeHtml(a.role)}</div>
                <p class="chronicle-prose">${escapeHtml(a.learned)}</p>
                <p class="skill-line-desc" style="margin-bottom:10px;"><strong style="color:#E2BE79;">Outcome:</strong> ${escapeHtml(a.outcome)}</p>
                ${a.url ? `<a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">Visit Site ↗</a>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:24px;">
          <button type="button" class="editorial-text-link" id="btn-open-cert-orbit-from-chronicle">Open 3D Certificate Orbit →</button>
        </div>
      `;
      break;

    case 'contact':
      contentHtml = `
        <div class="inspect-header">
          <span class="inspect-eyebrow">07 // CONTACT & CORRESPONDENCE</span>
          <h2 class="inspect-title">Get in Touch</h2>
          <p class="inspect-lead">Direct contact channels and correspondence dispatch to ${escapeHtml(PORTFOLIO_CONFIG.fullName)}.</p>
        </div>
        <div class="contact-editorial-grid">
          <div>
            <div class="contact-channel-item">
              <span class="contact-channel-label">Email</span>
              <a href="${escapeHtml(PORTFOLIO_CONFIG.socialLinks.email)}" class="editorial-text-link">${escapeHtml(PORTFOLIO_CONFIG.dossier.email)} ↗</a>
            </div>
            <div class="contact-channel-item">
              <span class="contact-channel-label">GitHub</span>
              <a href="${escapeHtml(PORTFOLIO_CONFIG.socialLinks.github)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">${escapeHtml(PORTFOLIO_CONFIG.socialLinks.github)} ↗</a>
            </div>
            <div class="contact-channel-item">
              <span class="contact-channel-label">LinkedIn</span>
              <a href="${escapeHtml(PORTFOLIO_CONFIG.socialLinks.linkedin)}" target="_blank" rel="noopener noreferrer" class="editorial-text-link">linkedin.com/in/aanya-ahuja-459a62422 ↗</a>
            </div>
            <div class="contact-channel-item">
              <span class="contact-channel-label">Education</span>
              <span class="skill-line-desc">${escapeHtml(PORTFOLIO_CONFIG.dossier.education)}</span>
            </div>
          </div>
          <div class="contact-form-wrap">
            <div id="form-status-box" class="form-status-box" role="alert"></div>
            <form id="inspect-contact-form" novalidate>
              <div class="form-group">
                <label for="contact-name" class="form-label">Your Name</label>
                <input type="text" id="contact-name" class="form-input" placeholder="Your name" required>
              </div>
              <div class="form-group">
                <label for="contact-email" class="form-label">Your Email</label>
                <input type="email" id="contact-email" class="form-input" placeholder="you@example.com" required>
              </div>
              <div class="form-group">
                <label for="contact-message" class="form-label">Message</label>
                <textarea id="contact-message" class="form-textarea" placeholder="Write a note..." required></textarea>
              </div>
              <button type="submit" class="editorial-text-link" style="font-size:13px; padding:8px 0;">
                Prepare Email Dispatch →
              </button>
            </form>
          </div>
        </div>
      `;
      break;
  }

  body.innerHTML = contentHtml;
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  const scrollRegion = document.getElementById('dossier-document-sheet');
  if (scrollRegion) scrollRegion.scrollTop = 0;

  const handsRig = document.getElementById('persistent-hands-rig');
  if (handsRig) handsRig.style.opacity = '0';

  animateEditorialEntrance(body);

  if (hotspotId === 'about' || hotspotId === 'clue-dossier') {
    const btnExplore = document.getElementById('btn-about-explore-room');
    const btnProj = document.getElementById('btn-about-to-projects');
    const btnGh = document.getElementById('btn-about-to-github');
    if (btnExplore) btnExplore.addEventListener('click', () => closeInspectionModal());
    if (btnProj) btnProj.addEventListener('click', () => {
      closeInspectionModal();
      rotateCameraToStation('projects', () => openInspectionModal('projects'));
    });
    if (btnGh) btnGh.addEventListener('click', () => {
      closeInspectionModal();
      rotateCameraToStation('github', () => openInspectionModal('github'));
    });
  }

  if (hotspotId === 'github' && !GITHUB_RUNTIME_STATE.loaded) {
    fetchGitHubPortfolioData().then((updatedState) => {
      if (overlay.classList.contains('active') && activeStationKey === 'github') {
        body.innerHTML = buildGitHubSectionHtml(updatedState);
      }
    });
  }

  if (hotspotId === 'achievements-chronicle') {
    const orbitBtn = document.getElementById('btn-open-cert-orbit-from-chronicle');
    if (orbitBtn) {
      orbitBtn.addEventListener('click', () => {
        closeInspectionModal();
        openAchievementsOrbit();
      });
    }
  }

  if (hotspotId === 'contact') {
    bindModalContactForm();
  }
}

function closeInspectionModal() {
  const overlay = document.getElementById('inspection-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('modal-open');

  const handsRig = document.getElementById('persistent-hands-rig');
  if (handsRig) handsRig.style.opacity = '1';
}

function bindModalContactForm() {
  const form = document.getElementById('inspect-contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const statusBox = document.getElementById('form-status-box');

    if (!name || name.length < 2 || !email || !message) {
      alert('Please fill out all fields before sending transmission.');
      return;
    }

    const targetEmail = PORTFOLIO_CONFIG.dossier.email || 'aanyaahuja002@gmail.com';
    const mailtoSubject = encodeURIComponent(`Transmission from ${name} via Aanya's World`);
    const mailtoBody = encodeURIComponent(`Hi Aanya,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

    if (statusBox) {
      statusBox.innerHTML = `
        <strong>Transmission Prepared:</strong><br>
        Direct transmission generated for <strong>${targetEmail}</strong>.
        <div style="margin-top: 8px;">
          <a href="${mailtoUrl}" class="inspect-btn" style="display:inline-block; font-size: 11px;">
            Open Mail Client & Send ✉️
          </a>
        </div>
      `;
      statusBox.classList.add('show-info');
    }

    window.location.href = mailtoUrl;
  });
}

/* ==========================================================================
   6. FLOATING DUST MOTES CANVAS
   ========================================================================== */

function initAtmosphericDustCanvas() {
  const dustCanvas = document.getElementById('dust-canvas');
  if (!dustCanvas) return;

  const ctx = dustCanvas.getContext('2d');
  function resizeCanvas() {
    dustCanvas.width = window.innerWidth;
    dustCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const dustParticles = [];
  for (let i = 0; i < 35; i++) {
    dustParticles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.3 - 0.15,
      baseAlpha: Math.random() * 0.35 + 0.2
    });
  }

  function renderDustLoop() {
    ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
    const beamRadius = 260;

    for (let p of dustParticles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = dustCanvas.width;
      if (p.x > dustCanvas.width) p.x = 0;
      if (p.y < 0) p.y = dustCanvas.height;
      if (p.y > dustCanvas.height) p.y = 0;

      const dist = Math.hypot(p.x - smoothMouseCoords.x, p.y - smoothMouseCoords.y);
      if (dist < beamRadius) {
        const beamIntensity = 1 - dist / beamRadius;
        const alpha = p.baseAlpha + beamIntensity * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 198, 116, ${alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(240, 198, 116, 0.6)';
        ctx.fill();
      }
    }

    requestAnimationFrame(renderDustLoop);
  }

  renderDustLoop();
}

/* ==========================================================================
   7. WEB AUDIO AMBIENCE SYNTHESIZER
   ========================================================================== */

function initSoundAmbience() {
  const soundBtn = document.getElementById('sound-toggle-btn');
  if (!soundBtn) return;

  let audioCtx = null;
  let noiseNode = null;
  let isSoundOn = false;

  soundBtn.addEventListener('click', () => {
    if (!audioCtx) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();

        const bufferSize = audioCtx.sampleRate * 2;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = (Math.random() * 2 - 1) * 0.015;
        }

        noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, audioCtx.currentTime);

        const gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);

        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        noiseNode.start();
        isSoundOn = true;
        soundBtn.innerHTML = '🔊 ON';
      } catch (e) {
        console.warn('Web Audio waiting for gesture', e);
      }
    } else {
      if (isSoundOn) {
        audioCtx.suspend();
        isSoundOn = false;
        soundBtn.innerHTML = '🔈 OFF';
      } else {
        audioCtx.resume();
        isSoundOn = true;
        soundBtn.innerHTML = '🔊 ON';
      }
    }
  });
}


/* ==========================================================================
   FLOATING EXHIBITS NAVIGATION (Suspended Tags with Natural Physics)
   ========================================================================== */

function setupFloatingExhibitsNav() {
  const navItems = document.querySelectorAll('.typographic-nav-item');

  navItems.forEach(item => {
    const stationKey = item.getAttribute('data-station');

    item.addEventListener('mouseenter', () => {
      playAtmosphericHoverSound();
      const cursor = document.getElementById('magnifying-glass-cursor');
      if (cursor) cursor.classList.add('is-inspecting');
    });

    item.addEventListener('mouseleave', () => {
      const cursor = document.getElementById('magnifying-glass-cursor');
      if (cursor) cursor.classList.remove('is-inspecting');
    });

    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      playAtmosphericClickSound();

      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      // Close open views cleanly before rotating to target station
      closeInspectionModal();
      if (orbitState && orbitState.isStageActive) {
        closeAchievementsOrbit();
      }

      if (stationKey && STATION_CONFIGS[stationKey]) {
        const targetTheme = STATION_CONFIGS[stationKey].themeKey || stationKey;
        rotateCameraToStation(stationKey, () => {
          openInspectionModal(targetTheme);
        });
      }
    });
  });
}

function playAtmosphericHoverSound() {
  // Subtle hover feedback
}

/* ==========================================================================
   CUSTOM MAGNIFYING GLASS CURSOR RIG
   ========================================================================== */

function initMagnifyingGlassCursor() {
  const cursor = document.getElementById('magnifying-glass-cursor');
  if (!cursor) return;

  const root = document.documentElement;
  const interactiveSelector = [
    'a',
    'button',
    '[role="button"]',
    'input',
    'textarea',
    'select',
    'label',
    '.typographic-nav-item',
    '.clue-hotspot',
    '.orbit-cert-card',
    '.orbit-dot',
    '.orbit-arrow-btn',
    '.heatmap-cell',
    '[data-station]'
  ].join(', ');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let rafId = null;

  function isDesktopPointerViewport() {
    if (window.innerWidth <= 820) return false;
    if (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches) return false;
    return true;
  }

  function disableCustomCursorForTouch() {
    root.classList.remove('has-custom-cursor');
    cursor.classList.remove('is-visible', 'is-inspecting', 'is-clicking');
  }

  function syncCursorTransform() {
    rafId = null;
    if (!isDesktopPointerViewport()) {
      disableCustomCursorForTouch();
      return;
    }
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  }

  function revealAndTrack(clientX, clientY) {
    if (!isDesktopPointerViewport()) return;
    mouseX = clientX;
    mouseY = clientY;
    root.classList.add('has-custom-cursor');
    cursor.classList.add('is-visible');
    // Immediate compositor update when idle, coalesced at display refresh rate during rapid drags
    if (!rafId) {
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      rafId = requestAnimationFrame(syncCursorTransform);
    }
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') {
      disableCustomCursorForTouch();
      return;
    }
    revealAndTrack(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    revealAndTrack(e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('mouseenter', (e) => {
    if (!isDesktopPointerViewport()) return;
    if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
      revealAndTrack(e.clientX, e.clientY);
    } else {
      root.classList.add('has-custom-cursor');
      cursor.classList.add('is-visible');
    }
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible', 'is-inspecting', 'is-clicking');
  });

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    if (isDesktopPointerViewport()) cursor.classList.add('is-clicking');
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    cursor.classList.remove('is-clicking');
  }, { passive: true });

  window.addEventListener('blur', () => {
    cursor.classList.remove('is-clicking', 'is-inspecting');
  });

  // Delegated hover detection works across static & dynamically injected overlays/heatmaps/modals
  document.addEventListener('mouseover', (e) => {
    if (!isDesktopPointerViewport()) return;
    const hit = e.target && typeof e.target.closest === 'function' ? e.target.closest(interactiveSelector) : null;
    cursor.classList.toggle('is-inspecting', Boolean(hit));
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!isDesktopPointerViewport()) {
      disableCustomCursorForTouch();
    }
  }, { passive: true });
}

/* ==========================================================================
   CINEMATIC AANYA NAME ASSEMBLY -> AUTOMATIC ABOUT ME REVEAL
   ========================================================================== */

function playAanyaCinematicIntro() {
  const intro = document.getElementById('aanya-cinematic-intro');
  if (!intro) {
    openInspectionModal('about');
    return;
  }

  const tiles = intro.querySelectorAll('.scatter-letter-tile');
  const sweep = document.getElementById('intro-golden-light-sweep');
  const tagline = document.getElementById('intro-tagline-text');
  const g = window.gsap || (typeof gsap !== 'undefined' ? gsap : null);

  intro.style.display = 'flex';
  intro.style.opacity = '1';

  if (g && tiles.length) {
    const scatters = [
      { x: -50, y: -35, rot: -18 },
      { x: -25, y: 30, rot: 14 },
      { x: 10, y: -45, rot: -12 },
      { x: 35, y: 25, rot: 16 },
      { x: 60, y: -20, rot: -10 }
    ];

    tiles.forEach((tile, idx) => {
      const s = scatters[idx % scatters.length];
      g.set(tile, {
        opacity: 0,
        x: s.x,
        y: s.y,
        rotation: s.rot,
        scale: 0.7
      });
    });

    if (tagline) g.set(tagline, { opacity: 0, y: 15 });
    if (sweep) g.set(sweep, { left: '-120%' });

    g.to(tiles, {
      opacity: 1,
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.45,
      ease: 'back.out(1.8)',
      stagger: 0.08,
      delay: 0.25,
      onComplete: () => {
        if (sweep) {
          g.fromTo(sweep, { left: '-120%' }, { left: '220%', duration: 0.75, ease: 'power2.inOut' });
        }
        if (tagline) {
          g.to(tagline, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', delay: 0.1 });
        }
        setTimeout(() => {
          g.to(intro, {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.inOut',
            onComplete: () => {
              intro.style.display = 'none';
              if (inHouseMode) openInspectionModal('about');
            }
          });
        }, 900);
      }
    });
  } else {
    setTimeout(() => {
      intro.style.display = 'none';
      if (inHouseMode) openInspectionModal('about');
    }, 900);
  }
}


/* ==========================================================================
   3D ACHIEVEMENTS & CERTIFICATIONS CIRCULAR ORBIT EXPERIENCE
   Authentic 3D circular orbit with genuine depth, perspective, lighting,
   drag & touch swipe, amber hover glow, and premium glassmorphism modal.
   ========================================================================== */

const CERTIFICATES_DATA = [
  {
    id: 'cert-worldquant-gold',
    title: 'Certificate of Accomplishment — GOLD LEVEL',
    org: 'WorldQuant BRAIN · WorldQuant Challenge®',
    date: '2026',
    image: 'assets/cert_worldquant_gold.png',
    badge: 'QUANTITATIVE FINANCE // GOLD TIER',
    signatory: 'Nitish Maini, Chief Strategy Officer of WorldQuant',
    desc: 'Awarded for quantitative financial modeling, statistical algorithm design, and achieving Gold Level distinction in the WorldQuant Challenge®.',
    skills: ['Quantitative Modeling', 'Alpha Synthesis', 'Financial Engineering', 'Statistical Analysis'],
    tag: 'GOLD LEVEL'
  },
  {
    id: 'cert-worldquant-silver',
    title: 'Certificate of Accomplishment — SILVER LEVEL',
    org: 'WorldQuant BRAIN · WorldQuant Challenge®',
    date: '2026',
    image: 'assets/cert_worldquant_silver.png',
    badge: 'QUANTITATIVE FINANCE // SILVER TIER',
    signatory: 'Nitish Maini, Chief Strategy Officer of WorldQuant',
    desc: 'Conferred in recognition of attaining Silver Level standing in quantitative research, mathematical modeling, and predictive alpha creation on the WorldQuant BRAIN platform.',
    skills: ['Statistical Modeling', 'Predictive Alphas', 'Data Analysis', 'Mathematical Computing'],
    tag: 'SILVER LEVEL'
  },
  {
    id: 'cert-worldquant-bronze',
    title: 'Certificate of Accomplishment — BRONZE LEVEL',
    org: 'WorldQuant BRAIN · WorldQuant Challenge®',
    date: '2026',
    image: 'assets/cert_worldquant_bronze.png',
    badge: 'QUANTITATIVE FINANCE // BRONZE TIER',
    signatory: 'Nitish Maini, Chief Strategy Officer of WorldQuant',
    desc: 'Conferred in recognition of reaching Bronze Level standing in quantitative modeling and signal formulation on the WorldQuant BRAIN platform.',
    skills: ['Quantitative Research', 'Signal Formulation', 'Data Analysis', 'WorldQuant BRAIN'],
    tag: 'BRONZE LEVEL'
  },
  {
    id: 'cert-nasa-spaceapps',
    title: 'Galactic Problem Solver',
    org: 'NASA Space Apps Challenge 2026',
    date: 'November 14–15, 2026',
    image: 'assets/cert_nasa_space_apps.png',
    badge: 'GLOBAL AEROSPACE HACKATHON // NASA',
    signatory: 'Marc Kuchner, NASA Citizen Science Officer, Space Apps Program Scientist',
    desc: 'Conferred for participation and collaborative problem-solving on Gale Atlas using open NASA mission data, contributing research, technical documentation, and presentation development.',
    skills: ['Research', 'Technical Documentation', 'Presentation Development', 'NASA Open Data'],
    tag: 'NASA SPACE APPS'
  },
  {
    id: 'cert-hacktoberfest',
    title: 'Certificate of Achievement — Participant',
    org: 'Hacktoberfest 2026 · Newton School of Technology & MLH',
    date: 'October 24–25, 2026',
    image: 'assets/cert_hacktoberfest_2026.png',
    badge: 'OCTOBER 2026 // OPEN SOURCE SPRINT',
    signatory: 'Mr. Himalay Reddy (Campus Head) & Mr. Gaurav Gehlot (Director Academics)',
    desc: 'Recognized for active participation organized by Newton School of Technology, ADYPU in collaboration with Major League Hacking (MLH) and DEV.',
    skills: ['Open Source Collaboration', 'Git Workflow', 'Pull Requests', 'Team Collaboration'],
    tag: 'HACKTOBERFEST'
  }
];

let orbitState = {
  angle: 0,
  targetAngle: 0,
  baseVelocity: 0.0032,
  velocity: 0.0032,
  isHovered: false,
  isDragging: false,
  dragStartX: 0,
  dragLastX: 0,
  dragVelocity: 0,
  activeIndex: 0,
  modalIndex: 0,
  isModalOpen: false,
  isStageActive: false,
  cards: [],
  dots: [],
  rafId: null,
  reducedMotion: false
};

function initAchievementsOrbit() {
  const stage = document.getElementById('achievements-orbit-stage');
  const axis = document.getElementById('orbit-carousel-axis');
  const dotsContainer = document.getElementById('orbit-nav-dots');
  const btnPrev = document.getElementById('btn-orbit-prev');
  const btnNext = document.getElementById('btn-orbit-next');
  const btnCloseStage = document.getElementById('btn-close-achievements-orbit');
  const btnCloseModal = document.getElementById('btn-close-cert-modal');
  const modalBackdrop = document.getElementById('modal-backdrop-blur');
  const btnModalPrev = document.getElementById('btn-modal-prev');
  const btnModalNext = document.getElementById('btn-modal-next');
  const scene = document.getElementById('orbit-3d-scene');

  if (!stage || !axis) return;

  orbitState.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (orbitState.reducedMotion) {
    orbitState.baseVelocity = 0;
    orbitState.velocity = 0;
  }

  // Clear existing cards & dots
  axis.innerHTML = '';
  if (dotsContainer) dotsContainer.innerHTML = '';
  orbitState.cards = [];
  orbitState.dots = [];

  // Sync dynamic certificate total counter
  const counterTotalInit = document.getElementById('orbit-counter-total');
  if (counterTotalInit) {
    counterTotalInit.textContent = String(CERTIFICATES_DATA.length).padStart(2, '0');
  }

  // Build 3D Cards
  CERTIFICATES_DATA.forEach((cert, i) => {
    const card = document.createElement('div');
    card.className = 'orbit-cert-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Certificate ${i + 1}: ${cert.title}`);
    card.dataset.index = i;

    card.innerHTML = `
      <div class="cert-card-media">
        <img src="${cert.image}" alt="${cert.title}" loading="lazy">
        <div class="cert-card-glint"></div>
        <div class="cert-card-tag">${cert.tag}</div>
        <div class="cert-card-inspect-hint">✦ Inspect [Click]</div>
      </div>
    `;

    // Hover interactions
    card.addEventListener('mouseenter', () => {
      orbitState.isHovered = true;
      card.classList.add('is-hovered');
      const cursor = document.getElementById('magnifying-glass-cursor');
      if (cursor) cursor.classList.add('is-inspecting');
    });

    card.addEventListener('mouseleave', () => {
      orbitState.isHovered = false;
      card.classList.remove('is-hovered');
      const cursor = document.getElementById('magnifying-glass-cursor');
      if (cursor) cursor.classList.remove('is-inspecting');
    });

    // Click: Open premium glassmorphism modal
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      openCertificateModal(i);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCertificateModal(i);
      }
    });

    axis.appendChild(card);
    orbitState.cards.push(card);

    // Build Nav Dots
    if (dotsContainer) {
      const dot = document.createElement('button');
      dot.className = `orbit-dot ${i === 0 ? 'active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Navigate to Certificate ${i + 1}`);
      dot.addEventListener('click', () => {
        rotateOrbitToIndex(i);
      });
      dotsContainer.appendChild(dot);
      orbitState.dots.push(dot);
    }
  });

  // Drag / Swipe interactions on orbit scene
  if (scene) {
    const onDragStart = (clientX) => {
      orbitState.isDragging = true;
      orbitState.dragStartX = clientX;
      orbitState.dragLastX = clientX;
      orbitState.dragVelocity = 0;
    };

    const onDragMove = (clientX) => {
      if (!orbitState.isDragging) return;
      const deltaX = clientX - orbitState.dragLastX;
      orbitState.dragLastX = clientX;
      orbitState.angle -= deltaX * 0.0055;
      orbitState.dragVelocity = -deltaX * 0.0055;
    };

    const onDragEnd = () => {
      if (!orbitState.isDragging) return;
      orbitState.isDragging = false;
    };

    scene.addEventListener('mousedown', (e) => {
      if (e.target.closest('.orbit-cert-card')) return;
      onDragStart(e.clientX);
    });
    window.addEventListener('mousemove', (e) => {
      if (orbitState.isDragging) onDragMove(e.clientX);
    });
    window.addEventListener('mouseup', onDragEnd);

    scene.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) onDragStart(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (orbitState.isDragging && e.touches.length > 0) onDragMove(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', onDragEnd);
  }

  // Prev / Next Arrows
  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      const target = (orbitState.activeIndex - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length;
      rotateOrbitToIndex(target);
    });
  }
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      const target = (orbitState.activeIndex + 1) % CERTIFICATES_DATA.length;
      rotateOrbitToIndex(target);
    });
  }

  // Return to Study Room
  if (btnCloseStage) {
    btnCloseStage.addEventListener('click', closeAchievementsOrbit);
  }

  // Open Milestones Chronicle (TeamRhomb Top 40 & full narrative)
  const btnChronicle = document.getElementById('btn-open-achievements-chronicle');
  if (btnChronicle) {
    btnChronicle.addEventListener('click', () => {
      closeAchievementsOrbit();
      openInspectionModal('achievements-chronicle');
    });
  }

  // Modal Close & Backdrop
  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', closeCertificateModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeCertificateModal);
  }

  // In-modal Prev / Next
  if (btnModalPrev) {
    btnModalPrev.addEventListener('click', () => {
      const target = (orbitState.modalIndex - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length;
      updateModalContent(target);
    });
  }
  if (btnModalNext) {
    btnModalNext.addEventListener('click', () => {
      const target = (orbitState.modalIndex + 1) % CERTIFICATES_DATA.length;
      updateModalContent(target);
    });
  }

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (orbitState.isModalOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCertificateModal();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const target = (orbitState.modalIndex - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length;
        updateModalContent(target);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const target = (orbitState.modalIndex + 1) % CERTIFICATES_DATA.length;
        updateModalContent(target);
      }
    } else if (orbitState.isStageActive) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeAchievementsOrbit();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const target = (orbitState.activeIndex - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length;
        rotateOrbitToIndex(target);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const target = (orbitState.activeIndex + 1) % CERTIFICATES_DATA.length;
        rotateOrbitToIndex(target);
      }
    }
  });

  // Start Animation Loop
  startOrbitLoop();
}

function startOrbitLoop() {
  if (orbitState.rafId) cancelAnimationFrame(orbitState.rafId);

  let lastTime = performance.now();

  function loop(now) {
    orbitState.rafId = requestAnimationFrame(loop);

    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    if (!orbitState.isStageActive && !orbitState.isModalOpen) return;

    // Handle Drag Momentum & Auto-Rotation
    if (orbitState.isDragging) {
      // Handled in drag handler
    } else if (Math.abs(orbitState.dragVelocity) > 0.0001) {
      orbitState.angle += orbitState.dragVelocity;
      orbitState.dragVelocity *= 0.92;
    } else if (!orbitState.isHovered && !orbitState.isModalOpen && !orbitState.reducedMotion) {
      orbitState.angle += orbitState.baseVelocity;
    }

    renderOrbitPositions(now * 0.001);
  }

  orbitState.rafId = requestAnimationFrame(loop);
}

function renderOrbitPositions(timeSec) {
  const N = CERTIFICATES_DATA.length;
  const isMobile = window.innerWidth < 900;
  const radius = isMobile ? 220 : 340;

  let maxZ = -Infinity;
  let closestIndex = 0;

  orbitState.cards.forEach((card, i) => {
    // Current angle for certificate i
    const phi = orbitState.angle + (i * (2 * Math.PI / N));

    // 3D coordinates on circular orbit around invisible Y axis
    const X = radius * Math.sin(phi);
    const Z = radius * Math.cos(phi); // +Z is closest to camera

    // Sinusoidal floating wave
    const floatY = Math.sin(timeSec * 1.5 + i * 1.6) * (isMobile ? 5 : 8);

    // Depth factor normalized 0 (farthest) to 1 (front)
    const k = (Z + radius) / (2 * radius);

    // Scale: front is larger (1.10), back is smaller (0.80)
    const baseScale = isMobile ? (0.75 + 0.25 * k) : (0.80 + 0.30 * k);

    // Opacity: front is 1.0, back is 0.52
    const opacity = (0.52 + 0.48 * k);

    // Gentle inward angle facing camera (never inverted or mirrored)
    const rotY = -(X / radius) * 22;

    // Z-Index for strict layering
    const zIndex = Math.round(k * 100) + 10;

    // Depth blur for realistic cinematic depth of field
    const blurPx = Math.max(0, (1 - k) * 2.2).toFixed(1);

    // Hover pop forward
    const isHovered = card.classList.contains('is-hovered');
    const finalZ = isHovered ? (Z + 45) : Z;
    const finalScale = isHovered ? (baseScale * 1.08) : baseScale;

    card.style.transform = `translate3d(${X.toFixed(1)}px, ${floatY.toFixed(1)}px, ${finalZ.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${finalScale.toFixed(3)})`;
    card.style.opacity = isHovered ? 1 : opacity.toFixed(3);
    card.style.zIndex = isHovered ? 999 : zIndex;
    card.style.filter = isHovered ? 'blur(0px)' : `blur(${blurPx}px)`;

    if (Z > maxZ) {
      maxZ = Z;
      closestIndex = i;
    }
  });

  // Update closest front active certificate
  if (closestIndex !== orbitState.activeIndex) {
    orbitState.activeIndex = closestIndex;
    updateActiveOrbitUI(closestIndex);
  }
}

function updateActiveOrbitUI(idx) {
  const cert = CERTIFICATES_DATA[idx];
  if (!cert) return;

  // Update Live Counter
  const counterCurr = document.getElementById('orbit-counter-curr');
  const counterTotal = document.getElementById('orbit-counter-total');
  if (counterCurr) counterCurr.textContent = String(idx + 1).padStart(2, '0');
  if (counterTotal) counterTotal.textContent = String(CERTIFICATES_DATA.length).padStart(2, '0');

  // Update Active Caption
  const capTag = document.getElementById('orbit-caption-tag');
  const capTitle = document.getElementById('orbit-caption-title');
  const capOrg = document.getElementById('orbit-caption-org');

  if (capTag) capTag.textContent = cert.badge;
  if (capTitle) capTitle.textContent = cert.title;
  if (capOrg) capOrg.textContent = cert.org;

  // Update Dots
  orbitState.dots.forEach((dot, i) => {
    if (i === idx) dot.classList.add('active');
    else dot.classList.remove('active');
  });

  // Mark front card
  orbitState.cards.forEach((card, i) => {
    if (i === idx) card.classList.add('is-front');
    else card.classList.remove('is-front');
  });
}

function rotateOrbitToIndex(targetIdx) {
  const N = CERTIFICATES_DATA.length;
  const g = window.gsap || (typeof gsap !== 'undefined' ? gsap : null);

  // Compute desired angle where targetIdx faces front (phi = 0 => angle + targetIdx * 2PI/N = 2PI * k)
  const currentNorm = ((orbitState.angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const targetNorm = (((-targetIdx * (2 * Math.PI / N)) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

  let diff = targetNorm - currentNorm;
  if (diff > Math.PI) diff -= 2 * Math.PI;
  if (diff < -Math.PI) diff += 2 * Math.PI;

  const finalAngle = orbitState.angle + diff;

  if (g) {
    const obj = { val: orbitState.angle };
    g.killTweensOf(obj);
    g.to(obj, {
      val: finalAngle,
      duration: 0.85,
      ease: 'power2.out',
      onUpdate: () => {
        orbitState.angle = obj.val;
      }
    });
  } else {
    orbitState.angle = finalAngle;
  }
}

function openAchievementsOrbit() {
  const stage = document.getElementById('achievements-orbit-stage');
  if (!stage) return;

  orbitState.isStageActive = true;
  stage.classList.add('active');
  stage.setAttribute('aria-hidden', 'false');

  // Lower/fade hands rig so orbit is 100% clean and unobstructed
  const handsRig = document.getElementById('persistent-hands-rig');
  if (handsRig) {
    handsRig.style.opacity = '0';
    handsRig.style.pointerEvents = 'none';
  }

  // Update active UI
  updateActiveOrbitUI(orbitState.activeIndex);

  // Sound feedback
  playAtmosphericClickSound();
}

function closeAchievementsOrbit() {
  const stage = document.getElementById('achievements-orbit-stage');
  if (!stage) return;

  orbitState.isStageActive = false;
  stage.classList.remove('active');
  stage.setAttribute('aria-hidden', 'true');

  if (orbitState.isModalOpen) {
    closeCertificateModal();
  }

  // Restore hands rig
  const handsRig = document.getElementById('persistent-hands-rig');
  if (handsRig) {
    handsRig.style.opacity = '1';
    handsRig.style.pointerEvents = '';
  }
}

function openCertificateModal(idx) {
  const stage = document.getElementById('achievements-orbit-stage');
  if (stage) {
    stage.classList.add('active');
    stage.setAttribute('aria-hidden', 'false');
    orbitState.isStageActive = true;
  }

  const handsRig = document.getElementById('persistent-hands-rig');
  if (handsRig) {
    handsRig.style.opacity = '0';
    handsRig.style.pointerEvents = 'none';
  }

  const modal = document.getElementById('certificate-glass-modal');
  if (!modal) return;

  orbitState.isModalOpen = true;
  orbitState.modalIndex = idx;

  updateModalContent(idx);

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  playAtmosphericClickSound();
}

function updateModalContent(idx) {
  orbitState.modalIndex = idx;
  const cert = CERTIFICATES_DATA[idx];
  if (!cert) return;

  const imgEl = document.getElementById('modal-cert-image');
  const badgeEl = document.getElementById('modal-cert-badge');
  const dateEl = document.getElementById('modal-cert-date');
  const titleEl = document.getElementById('modal-cert-title');
  const orgEl = document.getElementById('modal-cert-org');
  const descEl = document.getElementById('modal-cert-desc');
  const skillsEl = document.getElementById('modal-cert-skills');
  const signEl = document.getElementById('modal-cert-signatory');
  const counterEl = document.getElementById('modal-nav-counter');

  if (imgEl) {
    imgEl.src = cert.image;
    imgEl.alt = cert.title;
  }
  if (badgeEl) badgeEl.textContent = cert.badge;
  if (dateEl) dateEl.textContent = cert.date;
  if (titleEl) titleEl.textContent = cert.title;
  if (orgEl) orgEl.textContent = cert.org;
  if (descEl) descEl.textContent = cert.desc;
  if (signEl) signEl.textContent = cert.signatory;
  if (counterEl) {
    counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(CERTIFICATES_DATA.length).padStart(2, '0')}`;
  }

  if (skillsEl && cert.skills) {
    skillsEl.innerHTML = cert.skills.map(s => `<span class="cert-skill-tag">${s}</span>`).join('');
  }

  // Realign orbit to face this certificate so it's in front upon return
  rotateOrbitToIndex(idx);
}

function closeCertificateModal() {
  const modal = document.getElementById('certificate-glass-modal');
  if (!modal) return;

  orbitState.isModalOpen = false;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');

  // Resume smooth orbit rotation seamlessly from exact orientation
  orbitState.velocity = orbitState.baseVelocity;
}

window.openAchievementsOrbit = openAchievementsOrbit;
window.closeAchievementsOrbit = closeAchievementsOrbit;
window.openCertificateModal = openCertificateModal;
window.closeCertificateModal = closeCertificateModal;
