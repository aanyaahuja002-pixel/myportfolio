/**
 * THE UNKNOWN FILE — AANYA
 * Interactive First-Person Detective Portfolio & Personal Experience
 *
 * NOTE FOR AANYA:
 * You can customize all your personal information, portrait, skills, achievements,
 * projects, and social links in the PORTFOLIO_CONFIG object below!
 */

const PORTFOLIO_CONFIG = {
  // 1. PORTRAIT IMAGE (Change this path if you replace the portrait photo)
  portraitImage: 'assets/aanya_portrait.jpg',
  portraitAlt: 'Aanya - Computer Science Student & AI Explorer',
  portraitCaption: 'SUBJECT: AANYA | ALWAYS LEARNING',

  // 2. PERSONAL DETAILS
  name: 'Aanya',
  fullName: 'Aanya Ahuja',
  eyebrow: 'THE PERSON BEHIND THE FILE',
  title: "Hi, I'm Aanya.",
  leadBio: "I'm a curious Computer Science student who loves coding, exploring technology, building meaningful things, and continuously challenging myself.",
  subBio: "I'm interested in AI, problem-solving, and turning ideas into useful real-world solutions.",
  currentStatus: 'Learning. Building. Growing.',
  
  // 3. EDITABLE DOSSIER FIELDS
  dossier: {
    name: 'Aanya',
    education: 'Computer Science Student',
    focus: 'Programming, Development & AI',
    location: 'India',
    email: 'aanyaahuja.dev@gmail.com' // [ADD YOUR EMAIL HERE]
  },

  // 4. SOCIAL & CONTACT LINKS (Replace with your actual URLs)
  socialLinks: {
    email: 'mailto:aanyaahuja.dev@gmail.com',
    github: 'https://github.com/aanyaahuja',
    linkedin: 'https://linkedin.com/in/aanyaahuja',
    instagram: 'https://instagram.com/aanyaahuja'
  },

  // 5. SKILLS & TECHNOLOGIES
  // Status options: "Comfortable", "Practising", "Learning"
  skills: [
    {
      name: 'Python',
      category: 'core',
      status: 'Comfortable',
      icon: '🐍',
      desc: 'Data structures, scripting, algorithms, and exploring AI/ML tooling.'
    },
    {
      name: 'HTML5 & Semantic Web',
      category: 'web',
      status: 'Comfortable',
      icon: '🌐',
      desc: 'Clean, accessible, SEO-friendly modern document architectures.'
    },
    {
      name: 'Modern CSS & Layouts',
      category: 'web',
      status: 'Comfortable',
      icon: '🎨',
      desc: 'CSS Grid, Flexbox, responsive layouts, animations, and custom styling.'
    },
    {
      name: 'JavaScript (ES6+)',
      category: 'core',
      status: 'Practising',
      icon: '⚡',
      desc: 'DOM manipulation, asynchronous programming, APIs, and modern front-end logic.'
    },
    {
      name: 'Git & GitHub',
      category: 'tools',
      status: 'Practising',
      icon: '🐙',
      desc: 'Version control, branch management, collaboration, and pull requests.'
    },
    {
      name: 'AI & Machine Learning',
      category: 'ai',
      status: 'Learning',
      icon: '🧠',
      desc: 'Core ML concepts, data handling, and algorithmic model foundations.'
    },
    {
      name: 'Generative AI & LLMs',
      category: 'ai',
      status: 'Learning',
      icon: '✨',
      desc: 'LLM fundamentals, prompt engineering, agentic workflows, and API integrations.'
    },
    {
      name: 'Responsive Web Dev',
      category: 'web',
      status: 'Comfortable',
      icon: '📱',
      desc: 'Mobile-first design principles, cross-browser compatibility, and fluid UX.'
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

  // 7. ACHIEVEMENTS & EXPERIENCE (Journey So Far)
  achievements: [
    {
      event: 'Hackathon & Coding Competitions',
      date: '2025 – Present',
      role: 'Participant & Developer',
      learned: 'Collaborative problem solving under time constraints, rapid prototyping, and pitching software solutions.',
      outcome: 'Built functional prototypes and strengthened hands-on teamwork.'
    },
    {
      event: 'College Tech Club & Open Source Initiatives',
      date: '2024 – Present',
      role: 'Active Member & Contributor',
      learned: 'Peer learning, community building, code reviews, and organizing tech workshops.',
      outcome: 'Collaborated with passionate peers on web and algorithmic challenges.'
    },
    {
      event: 'Interactive Web & AI Project Sprints',
      date: '2025',
      role: 'Creator & Builder',
      learned: 'Modern UI/UX architectures, Canvas animations, and integrating LLM API endpoints.',
      outcome: 'Authored personal exploration projects and shared progress on GitHub.'
    },
    {
      event: 'Media & Creative Visual Productions',
      date: '2024 – 2025',
      role: 'Content & Visual Designer',
      learned: 'Storyboarding, cinematography, color grading, and editorial design principles.',
      outcome: 'Produced creative visual showcases combining technology with art.'
    }
  ],

  // 8. SELECTED PROJECTS (Easily add or modify your projects here)
  projects: [
    {
      title: 'The Unknown File Portfolio',
      desc: 'An immersive detective investigation room that transitions into a warm, responsive personal portfolio with interactive lighting and hand animations.',
      tags: ['JavaScript', 'CSS3 Architecture', 'Canvas API', 'Responsive UI'],
      icon: '🔍',
      repoUrl: 'https://github.com/aanyaahuja/portfolio',
      demoUrl: '#'
    },
    {
      title: 'AI Study Tracker & Companion',
      desc: 'A smart study planning and algorithmic tracker designed to help CS students monitor practice sessions, problem sets, and milestones.',
      tags: ['Python', 'AI / LLM', 'Web Dev', 'Data Tracker'],
      icon: '📚',
      repoUrl: 'https://github.com/aanyaahuja',
      demoUrl: '#'
    },
    {
      title: 'Calisthenics & Fitness Logger',
      desc: 'A minimal, distraction-free progressive overload log tracking bodyweight strength milestones and workout consistency.',
      tags: ['JavaScript', 'HTML5', 'CSS Grid', 'Local Storage'],
      icon: '⏱️',
      repoUrl: 'https://github.com/aanyaahuja',
      demoUrl: '#'
    }
  ]
};

/* ==========================================================================
   APP INITIALIZATION & CONTROLLERS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initInvestigationRoom();
  renderDynamicContent();
  initNavigation();
  initContactForm();
});

/* ==========================================================================
   1. INVESTIGATION ROOM CONTROLLER (Flashlight, Hands, Dust & Enter)
   ========================================================================== */

let roomActive = true;
let animFrameId = null;

function initInvestigationRoom() {
  const room = document.getElementById('investigation-room');
  const btnEnter = document.getElementById('btn-enter-portfolio');
  const flashOverlay = document.getElementById('room-transition-flash');
  const handLeft = document.getElementById('hand-left');
  const handRight = document.getElementById('hand-right');
  const dustCanvas = document.getElementById('dust-canvas');
  const soundToggleBtn = document.getElementById('room-sound-toggle');
  const clueHotspots = document.querySelectorAll('.clue-hotspot');

  if (!room) return;

  // Flashlight state
  let mouse = { x: window.innerWidth * 0.45, y: window.innerHeight * 0.55 };
  let currentLight = { x: mouse.x, y: mouse.y };
  let isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // --- Sound Synthesizer (Atmospheric Vinyl / Warm Room Hum) ---
  let audioCtx = null;
  let noiseNode = null;
  let isSoundOn = false;

  function toggleRoomSound() {
    if (!audioCtx) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
        
        // Generate soft warm vinyl dust hum using a buffer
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
        if (soundToggleBtn) soundToggleBtn.innerHTML = '🔊 Ambience: ON';
      } catch (e) {
        console.warn('Web Audio not allowed before interaction', e);
      }
    } else {
      if (isSoundOn) {
        audioCtx.suspend();
        isSoundOn = false;
        if (soundToggleBtn) soundToggleBtn.innerHTML = '🔈 Ambience: OFF';
      } else {
        audioCtx.resume();
        isSoundOn = true;
        if (soundToggleBtn) soundToggleBtn.innerHTML = '🔊 Ambience: ON';
      }
    }
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', toggleRoomSound);
  }

  // --- Mouse / Touch Tracking ---
  function onMouseMove(e) {
    if (!roomActive) return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }

  function onTouchMove(e) {
    if (!roomActive || !e.touches[0]) return;
    mouse.x = e.touches[0].clientX;
    mouse.y = e.touches[0].clientY;
  }

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchstart', onTouchMove, { passive: true });

  // Mobile gentle automatic wandering if untouched
  let wanderAngle = 0;
  function updateAutoWander() {
    if (isTouchDevice) {
      wanderAngle += 0.018;
      const rx = window.innerWidth * 0.5 + Math.sin(wanderAngle) * (window.innerWidth * 0.25);
      const ry = window.innerHeight * 0.55 + Math.cos(wanderAngle * 0.8) * (window.innerHeight * 0.18);
      // Soft nudge towards auto position if no recent touch
      mouse.x += (rx - mouse.x) * 0.03;
      mouse.y += (ry - mouse.y) * 0.03;
    }
  }

  // --- Dust Particles Simulation on Canvas ---
  let dustParticles = [];
  let ctx = null;

  if (dustCanvas) {
    ctx = dustCanvas.getContext('2d');
    function resizeCanvas() {
      dustCanvas.width = window.innerWidth;
      dustCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize 36 floating dust particles
    for (let i = 0; i < 36; i++) {
      dustParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3 - 0.15,
        baseAlpha: Math.random() * 0.4 + 0.2
      });
    }
  }

  // Main 60fps Loop for Flashlight & Hands
  function renderRoomLoop() {
    if (!roomActive) return;

    updateAutoWander();

    // Lerp flashlight towards target mouse coordinate (buttery smooth)
    currentLight.x += (mouse.x - currentLight.x) * 0.14;
    currentLight.y += (mouse.y - currentLight.y) * 0.14;

    // Update CSS custom properties for radial gradient flashlight aperture
    room.style.setProperty('--light-x', `${currentLight.x}px`);
    room.style.setProperty('--light-y', `${currentLight.y}px`);

    // --- Animate Left Hand holding flashlight ---
    if (handLeft) {
      // Calculate angle from bottom-left pivot to flashlight beam target
      const pivotX = window.innerWidth * 0.05;
      const pivotY = window.innerHeight * 0.95;
      const dx = currentLight.x - pivotX;
      const dy = currentLight.y - pivotY;
      let angleRad = Math.atan2(dy, dx);
      let angleDeg = (angleRad * 180) / Math.PI + 45; // Orient flashlight head towards cursor

      // Constrain angle to natural wrist ergonomics (-18deg to +24deg)
      const clampedAngle = Math.max(-18, Math.min(24, angleDeg * 0.4));
      const swayY = (currentLight.y / window.innerHeight) * 16;
      room.style.setProperty('--hand-rot', `${clampedAngle}deg`);
      room.style.setProperty('--hand-sway-y', `${swayY}px`);
    }

    // --- Animate Right Hand (subtle reach when mouse enters right side) ---
    if (handRight) {
      const rightShiftX = (currentLight.x - window.innerWidth * 0.6) * 0.04;
      const rightShiftY = (currentLight.y - window.innerHeight * 0.6) * 0.03;
      room.style.setProperty('--right-x', `${Math.max(-25, Math.min(25, rightShiftX))}px`);
      room.style.setProperty('--right-y', `${Math.max(-20, Math.min(20, rightShiftY))}px`);
    }

    // --- Draw Dust Particles illuminated by flashlight beam ---
    if (ctx && dustCanvas) {
      ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
      const beamRadius = 260;

      for (let p of dustParticles) {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around bounds
        if (p.x < 0) p.x = dustCanvas.width;
        if (p.x > dustCanvas.width) p.x = 0;
        if (p.y < 0) p.y = dustCanvas.height;
        if (p.y > dustCanvas.height) p.y = 0;

        // Distance from flashlight center
        const dist = Math.hypot(p.x - currentLight.x, p.y - currentLight.y);
        if (dist < beamRadius) {
          // Dust reflects warm golden beam when inside radius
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
    }

    animFrameId = requestAnimationFrame(renderRoomLoop);
  }

  // Start the investigation room loop
  renderRoomLoop();

  // --- Clue Hotspots Click Interaction ---
  clueHotspots.forEach(hotspot => {
    hotspot.addEventListener('click', (e) => {
      e.stopPropagation();
      clueHotspots.forEach(h => { if (h !== hotspot) h.classList.remove('active'); });
      hotspot.classList.toggle('active');
    });
  });

  // --- ENTER PORTFOLIO TRANSITION ---
  function enterPortfolio() {
    if (!roomActive) return;
    roomActive = false;

    // 1. Play warm light sweep flash
    if (flashOverlay) {
      flashOverlay.classList.add('flash-active');
    }

    // 2. Stop audio if running
    if (audioCtx) {
      try { audioCtx.close(); } catch(e){}
    }

    // 3. Stop requestAnimationFrame
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    // 4. Clean up event listeners from window
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchstart', onTouchMove);

    // 5. Hide investigation room after flash and reveal main portfolio
    setTimeout(() => {
      room.classList.add('room-hidden');
      room.style.display = 'none';

      const mainPortfolio = document.getElementById('main-portfolio');
      if (mainPortfolio) {
        mainPortfolio.scrollIntoView({ behavior: 'smooth' });
      }

      // Fade out flash overlay
      setTimeout(() => {
        if (flashOverlay) {
          flashOverlay.classList.remove('flash-active');
        }
      }, 350);
    }, 550);
  }

  if (btnEnter) {
    btnEnter.addEventListener('click', enterPortfolio);
  }

  // Re-open room button (available in navigation & footer)
  const reopenButtons = document.querySelectorAll('.js-reopen-room');
  reopenButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      room.style.display = 'block';
      room.classList.remove('room-hidden');
      roomActive = true;
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      renderRoomLoop();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ==========================================================================
   2. DYNAMIC CONTENT RENDERING (Hydrate from PORTFOLIO_CONFIG)
   ========================================================================== */

function renderDynamicContent() {
  // Update Hero Portrait
  const portraitEl = document.getElementById('hero-portrait-img');
  if (portraitEl && PORTFOLIO_CONFIG.portraitImage) {
    portraitEl.src = PORTFOLIO_CONFIG.portraitImage;
    portraitEl.alt = PORTFOLIO_CONFIG.portraitAlt;
  }

  // Render Skills
  renderSkills('all');
  initSkillsFilter();

  // Render Hobbies
  renderHobbies();

  // Render Achievements
  renderAchievements();

  // Render Projects
  renderProjects();
}

function renderSkills(filterCategory) {
  const container = document.getElementById('skills-grid-container');
  if (!container) return;

  const filtered = filterCategory === 'all'
    ? PORTFOLIO_CONFIG.skills
    : PORTFOLIO_CONFIG.skills.filter(s => s.category === filterCategory);

  container.innerHTML = filtered.map(skill => {
    let statusClass = 'status-learning';
    if (skill.status.toLowerCase() === 'comfortable') statusClass = 'status-comfortable';
    if (skill.status.toLowerCase() === 'practising') statusClass = 'status-practising';

    return `
      <div class="skill-card">
        <div>
          <div class="skill-header">
            <div class="skill-icon-wrapper">${skill.icon}</div>
            <span class="skill-status-tag ${statusClass}">${skill.status}</span>
          </div>
          <h3 class="skill-name">${skill.name}</h3>
          <p class="skill-desc">${skill.desc}</p>
        </div>
      </div>
    `;
  }).join('');
}

function initSkillsFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      renderSkills(cat);
    });
  });
}

function renderHobbies() {
  const container = document.getElementById('hobbies-grid-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_CONFIG.hobbies.map(hobby => `
    <div class="hobby-card hobby-${hobby.accent}">
      <div>
        <div class="hobby-top">
          <div class="hobby-icon-box">${hobby.icon}</div>
          <span class="hobby-number">0${hobby.id}</span>
        </div>
        <h3 class="hobby-title">${hobby.title}</h3>
        <p class="hobby-desc">${hobby.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderAchievements() {
  const container = document.getElementById('achievements-timeline-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_CONFIG.achievements.map(item => `
    <div class="timeline-item">
      <div class="timeline-marker"></div>
      <div class="timeline-card">
        <div class="timeline-card-header">
          <div>
            <h3 class="timeline-role-title">${item.event}</h3>
            <span class="timeline-event-name">${item.role}</span>
          </div>
          <span class="timeline-date-badge">${item.date}</span>
        </div>
        <div class="timeline-fields-grid">
          <div class="timeline-field">
            <strong>Key Learning / Contribution</strong>
            <p>${item.learned}</p>
          </div>
          <div class="timeline-field">
            <strong>Outcome / Result</strong>
            <p>${item.outcome}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById('projects-grid-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_CONFIG.projects.map(p => `
    <div class="project-card">
      <div class="project-media-banner">
        <div class="project-media-pattern"></div>
        <div class="project-icon-badge">${p.icon}</div>
      </div>
      <div class="project-body">
        <h3 class="project-name">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags-row">
          ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
        <div class="project-links-row">
          <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn primary">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub Code
          </a>
          ${p.demoUrl && p.demoUrl !== '#' ? `
            <a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              Live Demo
            </a>
          ` : `
            <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono);">
              [Local / In Progress]
            </span>
          `}
        </div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   3. NAVIGATION & SCROLLSPY
   ========================================================================== */

function initNavigation() {
  const nav = document.querySelector('.site-nav');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  // Sticky shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }

    // ScrollSpy active link indicator
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    links.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === `#${currentId}`) {
        l.classList.add('active');
      }
    });
  }, { passive: true });

  // Mobile Drawer Toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const isOpen = mobileDrawer.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
      });
    });
  }

  // Smooth Back to Top
  const btnTop = document.getElementById('btn-back-to-top');
  if (btnTop) {
    btnTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   4. CONTACT FORM & ACCESSIBLE VALIDATION
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const statusBox = document.getElementById('form-status-box');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(input, errorId, msg) {
    input.classList.add('is-invalid');
    const errEl = document.getElementById(errorId);
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('show');
    }
  }

  function clearError(input, errorId) {
    input.classList.remove('is-invalid');
    const errEl = document.getElementById(errorId);
    if (errEl) {
      errEl.classList.remove('show');
    }
  }

  nameInput.addEventListener('input', () => clearError(nameInput, 'err-name'));
  emailInput.addEventListener('input', () => clearError(emailInput, 'err-email'));
  messageInput.addEventListener('input', () => clearError(messageInput, 'err-message'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    // 1. Validate Name
    if (!nameVal || nameVal.length < 2) {
      showError(nameInput, 'err-name', 'Please provide your name (at least 2 characters).');
      isValid = false;
    } else {
      clearError(nameInput, 'err-name');
    }

    // 2. Validate Email
    if (!emailVal || !emailRegex.test(emailVal)) {
      showError(emailInput, 'err-email', 'Please provide a valid email address (e.g. name@domain.com).');
      isValid = false;
    } else {
      clearError(emailInput, 'err-email');
    }

    // 3. Validate Message
    if (!messageVal || messageVal.length < 10) {
      showError(messageInput, 'err-message', 'Please write a message with at least 10 characters.');
      isValid = false;
    } else {
      clearError(messageInput, 'err-message');
    }

    if (!isValid) return;

    // Genuine Fallback Handling (No fake submission claims)
    // As instructed: Since no backend server is connected, explain required configuration
    // and launch the user's mail client with prefilled parameters via mailto.
    const targetEmail = PORTFOLIO_CONFIG.dossier.email || 'aanyaahuja.dev@gmail.com';
    const mailtoSubject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
    const mailtoBody = encodeURIComponent(`Hi Aanya,\n\nName: ${nameVal}\nEmail: ${emailVal}\n\nMessage:\n${messageVal}`);
    const mailtoUrl = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

    if (statusBox) {
      statusBox.innerHTML = `
        <strong>Direct Transmission Prepared:</strong><br>
        Because this frontend portfolio does not have an external server backend attached, clicking below will open your default email client to send your message directly to <strong>${targetEmail}</strong>.
        <div style="margin-top: 10px;">
          <a href="${mailtoUrl}" class="btn-primary" style="display:inline-block; padding: 8px 16px; font-size: 13px;">
            Open Email Client & Send ✉️
          </a>
        </div>
      `;
      statusBox.classList.add('show-info');
    }

    // Attempt direct mailto launch
    window.location.href = mailtoUrl;
  });
}

