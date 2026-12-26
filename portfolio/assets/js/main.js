// Main Cyberpunk 2077 Living Portfolio Controller for Brahmanda Wijnaya (0xMANDA)
import { I18N } from './i18n.js';
import { cyberAudio } from './audio-sfx.js';
import { CyberWorldCanvas } from './canvas-world.js';
import { NetrunnerTerminal, BreachProtocolGame } from './terminal-breach.js';

// Authentic Data for Brahmanda Wijnaya (0xManda)
const CYBERWARE_MODULES = [
  // WEB CORE
  { name: 'HTML5 / Semantic HUD', cat: 'web', tier: 'ICONIC', level: 96, desc: 'Accessible high-speed architectures & modern web specs.' },
  { name: 'CSS3 / Motion UI', cat: 'web', tier: 'ICONIC', level: 95, desc: 'GPU-composited animations, complex grids & custom design systems.' },
  { name: 'JavaScript (ESNext)', cat: 'web', tier: 'ICONIC', level: 93, desc: 'Interactive web engines, async pipelines & canvas graphics.' },
  { name: 'React', cat: 'web', tier: 'LEGENDARY', level: 90, desc: 'Component-driven SPA & dynamic reactive front-ends.' },
  { name: 'Vue.js', cat: 'web', tier: 'LEGENDARY', level: 88, desc: 'Progressive reactive interfaces with clean state composition.' },
  { name: 'Tailwind CSS', cat: 'web', tier: 'LEGENDARY', level: 92, desc: 'Rapid utility-first visual engineering & responsive layouts.' },
  { name: 'Node.js', cat: 'web', tier: 'EPIC', level: 86, desc: 'Backend runtime, REST APIs, CLI tooling & automation scripts.' },
  { name: 'Laravel', cat: 'web', tier: 'LEGENDARY', level: 88, desc: 'Full-stack PHP web applications, ORM & MVC backends.' },
  { name: 'Flask', cat: 'web', tier: 'EPIC', level: 84, desc: 'Lightweight Python web services & microservice APIs.' },

  // MOBILE APPS
  { name: 'Flutter', cat: 'mobile', tier: 'LEGENDARY', level: 89, desc: 'Cross-platform native-speed iOS & Android experiences.' },
  { name: 'Swift', cat: 'mobile', tier: 'LEGENDARY', level: 87, desc: 'Modern Apple ecosystem apps & performance-first iOS code.' },
  { name: 'SwiftUI', cat: 'mobile', tier: 'EPIC', level: 85, desc: 'Declarative Apple interfaces & smooth native transitions.' },

  // iOS DAEMONS
  { name: 'Objective-C', cat: 'ios', tier: 'ICONIC', level: 92, desc: 'Runtime introspection, method swizzling & deep iOS engineering.' },
  { name: 'Theos Toolchain', cat: 'ios', tier: 'ICONIC', level: 93, desc: 'Cross-compiling Rootful, Rootless & RootHide .deb packages.' },
  { name: 'Logos Hooking', cat: 'ios', tier: 'ICONIC', level: 91, desc: 'SpringBoard, Siri & system daemon patching via MobileSubstrate.' },
  { name: 'APT / Sileo Packaging', cat: 'ios', tier: 'LEGENDARY', level: 90, desc: 'Automated dpkg-scanpackages & native Sileo/Zebra depictions.' },

  // LANGUAGES
  { name: 'Python', cat: 'lang', tier: 'LEGENDARY', level: 90, desc: 'Automation pipelines, SVG generators, scripting & Flask APIs.' },
  { name: 'PHP', cat: 'lang', tier: 'EPIC', level: 86, desc: 'Server-side web applications & Laravel backend systems.' },
  { name: 'C / C++', cat: 'lang', tier: 'EPIC', level: 83, desc: 'Memory-aware systems programming & native performance modules.' },
  { name: 'C#', cat: 'lang', tier: 'EPIC', level: 80, desc: 'Object-oriented desktop, game & .NET software architecture.' },
  { name: 'Lua', cat: 'lang', tier: 'EPIC', level: 82, desc: 'Fast embedded scripting & game/tool customization.' },
  { name: 'Rust', cat: 'lang', tier: 'UPLOADING', level: 58, desc: 'Actively downloading — memory-safe bare-metal systems frontier.' },

  // RIGS & TOOLS
  { name: 'Arch Linux', cat: 'os', tier: 'ICONIC', level: 91, desc: 'Bleeding-edge customizable netrunner daily driver.' },
  { name: 'macOS & Hackintosh', cat: 'os', tier: 'LEGENDARY', level: 92, desc: 'Xcode, iOS SDK builds & custom Darwin hardware tuning.' },
  { name: 'Docker & Git', cat: 'os', tier: 'LEGENDARY', level: 89, desc: 'Containerized workflows, CI/CD GitHub Actions & version control.' },
  { name: 'VS Code / Xcode / Figma', cat: 'os', tier: 'LEGENDARY', level: 93, desc: 'End-to-end design-to-code engineering workstation.' },
];

const GIGS_DATA = [
  {
    id: 'smartsiri',
    cat: 'ios',
    code: 'GIG // 01',
    version: 'v1.6.0t ACTIVE',
    title: 'SmartSiri — AI Neural Upgrade for Siri',
    subtitle: 'Gemini & OpenAI-compatible AI engine injected directly into iOS Siri.',
    image: '../screenshots/banner_SmartSiri.jpg',
    icon: '../icons/SmartSiri.png',
    tags: ['Objective-C', 'Theos', 'Logos', 'Gemini API', 'iOS 14+'],
    arch: ['Rootful (arm)', 'Rootless (arm64)', 'RootHide (arm64e)'],
    summary:
      'Rewires iOS Siri at the system level to answer directly from Google Gemini or any OpenAI-compatible provider using your own API key, model, and custom persona.',
    highlights: [
      'Dual-provider support: Gemini API or any OpenAI-compatible endpoint & custom base URL.',
      'Fast Mode delivers concise responses and races backup requests when latency spikes.',
      'Conversation memory for multi-turn follow-ups + custom assistant name & system instructions.',
      'Prefix trigger mode (intercept all Siri prompts or only phrases with a custom keyword).',
      'Packaged across Rootful, Rootless, and RootHide jailbreak architectures via 0xManda APT Repo.',
    ],
    gallery: [
      { src: '../screenshots/Preview_SmartSiri1.webp', caption: 'Circle to Search — OCR, Text Selection & Translation' },
      { src: '../screenshots/Preview_SmartSiri2.webp', caption: 'JARVIS Core — Ask AI, Web Research & Chat History' },
      { src: '../screenshots/Preview_SmartSiri3.webp', caption: 'Voice AI & Image Generation — Device Controls' },
    ],
    links: [
      { label: 'LIVE DEPICTION', href: '../depictions/smartsiri.html', primary: true },
      { label: 'REPORT ISSUE / FEEDBACK', href: 'https://github.com/0xmanda/0xmanda.github.io/issues', primary: false },
    ],
  },
  {
    id: 'fontchanger',
    cat: 'ios',
    code: 'GIG // 02',
    version: 'v1.0.0 STABLE',
    title: 'FontChanger — System-Wide iOS Font Engine',
    subtitle: 'Dynamic system typography override for jailbroken iOS devices.',
    image: './assets/img/fontchanger-cyber.svg',
    icon: '../icons/FontChanger.png',
    tags: ['Objective-C', 'Theos', 'MobileSubstrate', 'PreferenceLoader'],
    arch: ['Rootful (arm)', 'Rootless (arm64)', 'RootHide (arm64e)'],
    summary:
      'Open-source iOS jailbreak tweak enabling instant system-wide custom font replacement across UIKit & SpringBoard with full Rootful, Rootless, and RootHide builds.',
    highlights: [
      'Clean Objective-C + Logos runtime hooks with PreferenceLoader settings integration.',
      'Supports iOS 14.0+ across arm, arm64, and arm64e architectures.',
      'Published open-source on GitHub and distributed directly through the 0xManda Sileo/Zebra APT repo.',
    ],
    gallery: [],
    links: [
      { label: 'GITHUB SOURCE', href: 'https://github.com/0xmanda/FontChanger-Tweak-IOS', primary: true },
      { label: 'ADD TO SILEO', href: 'sileo://source/https://0xmanda.github.io', primary: false },
    ],
  },
  {
    id: 'apt-repo',
    cat: 'infra',
    code: 'GIG // 03',
    version: 'LIVE PROD',
    title: '0xManda Sileo / Zebra APT Repository',
    subtitle: 'Self-hosted Debian/APT tweak distribution hub on GitHub Pages.',
    image: './assets/img/apt-hub-cyber.svg',
    icon: '../CydiaIcon.png',
    tags: ['Shell / dpkg', 'Sileo Depictions', 'GitHub Pages', 'APT'],
    arch: ['iphoneos-arm', 'iphoneos-arm64', 'iphoneos-arm64e'],
    summary:
      'Custom APT package repository serving signed metadata (`Release`, `Packages.gz`, `Packages.bz2`), native JSON Sileo depictions, and HTML fallback views directly from 0xmanda.github.io.',
    highlights: [
      'Automated shell indexing (`update.sh`) rebuilding Packages, gzip, and bzip2 manifests with depiction links.',
      'Native Sileo JSON depiction + responsive HTML depiction + GitHub Issue feedback templates.',
      'Coexists seamlessly alongside this interactive Cyberpunk portfolio at the same root domain.',
    ],
    gallery: [],
    links: [
      { label: 'GITHUB REPO', href: 'https://github.com/0xmanda/0xmanda.github.io', primary: true },
      { label: 'VIEW RELEASE MANIFEST', href: '../Release', primary: false },
    ],
  },
  {
    id: 'telemetry-engine',
    cat: 'infra',
    code: 'GIG // 04',
    version: 'AUTOMATED CI',
    title: '0xManda Dynamic Profile & Telemetry Pipeline',
    subtitle: 'Python + GitHub Actions engine rendering live SVG banners & stats.',
    image: './assets/img/project-cybercore.jpg',
    icon: '../CydiaIcon.png',
    tags: ['Python', 'GitHub Actions', 'SVG Graphics', 'CI/CD'],
    arch: ['Automated Workflow', 'Zero-Touch Sync'],
    summary:
      'Custom Python pipeline triggered via GitHub Actions that dynamically renders bespoke SVG headers, real-time repository metrics, and auto-updating project tables on the 0xManda GitHub profile.',
    highlights: [
      'Generates crisp vector SVG headers and live telemetry stat cards purely in Python.',
      'Automatically synchronizes latest GitHub projects and stars into Markdown markers.',
      'Zero external SaaS dependencies — fully owned code running on scheduled GitHub Actions.',
    ],
    gallery: [],
    links: [
      { label: 'EXPLORE PIPELINE', href: 'https://github.com/0xmanda/0xmanda', primary: true },
      { label: 'GITHUB PROFILE', href: 'https://github.com/0xmanda', primary: false },
    ],
  },
];

const RIG_HOTSPOTS = [
  {
    id: 'hs-1',
    x: 24,
    y: 44,
    code: 'NODE.01',
    title: 'THEOS + LOGOS HOOK ENGINE',
    desc: 'Cross-compiling Objective-C tweaks for iOS 14+ across Rootful, Rootless & RootHide targets.',
  },
  {
    id: 'hs-2',
    x: 52,
    y: 35,
    code: 'NODE.02',
    title: 'FULL-STACK WEB & MOBILE CORE',
    desc: 'React, Vue, Tailwind, Laravel, Flask, Flutter & SwiftUI running in high-velocity dev pipelines.',
  },
  {
    id: 'hs-3',
    x: 76,
    y: 56,
    code: 'NODE.03',
    title: 'MULTI-OS NETRUNNER RIG',
    desc: 'Arch Linux, macOS / Hackintosh & Windows 11 armed with Docker, Xcode, VS Code & Rust cargo.',
  },
];

const SCRAMBLE_ROLES = [
  'WEB & APP DEVELOPER',
  'iOS TWEAK ENGINEER // THEOS & LOGOS',
  'NIGHT CITY FULL-STACK NETRUNNER',
  'RUST SYSTEMS EXPLORER',
];

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>0x';

class CyberPortfolioApp {
  constructor() {
    this.lang = localStorage.getItem('0xmanda_lang') || 'en';
    this.theme = localStorage.getItem('0xmanda_theme') || 'yellow';
    this.overdrive = false;
    this.activeCyberCat = 'all';
    this.activeGigCat = 'all';
    this.roleIdx = 0;

    this.init();
  }

  init() {
    this.applyTheme(this.theme, false);
    this.applyLang(this.lang);

    this.setupCanvasWorld();
    this.setupBootSequence();
    this.setupNavigation();
    this.setupRoleScrambler();
    this.setupParallaxAndTilt();
    this.setupCustomReticle();
    this.setupHotspots();
    this.renderCyberware();
    this.setupCyberwareFilters();
    this.renderGigs();
    this.setupGigFilters();
    this.setupModal();
    this.setupTerminalAndBreach();
    this.setupRepoActions();
    this.setupHolocallForm();
    this.setupTelemetryClock();
    this.setupScrollReveal();
    this.setupControls();
    this.setupCodeCopy();
  }

  setupCanvasWorld() {
    const canvas = document.getElementById('cyber-canvas');
    const fpsEl = document.getElementById('hud-fps');
    this.world = new CyberWorldCanvas(canvas, (fps) => {
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
    });
    this.world.setAccentTheme(this.theme);
    this.world.start();
  }

  setupBootSequence() {
    const overlay = document.getElementById('boot-overlay');
    const bar = document.getElementById('boot-bar-fill');
    const log = document.getElementById('boot-log');
    const skipBtn = document.getElementById('boot-skip-btn');
    if (!overlay) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyBooted = sessionStorage.getItem('0xmanda_booted') === '1';

    const finishBoot = () => {
      overlay.classList.add('is-hidden');
      sessionStorage.setItem('0xmanda_booted', '1');
      document.body.classList.remove('is-booting');
    };

    if (reduced || alreadyBooted) {
      finishBoot();
      return;
    }

    this.runBootAnimation(overlay, bar, log, finishBoot);

    skipBtn?.addEventListener('click', () => {
      cyberAudio.click();
      finishBoot();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.classList.contains('is-hidden')) {
        finishBoot();
      }
    });

    document.getElementById('replay-boot-btn')?.addEventListener('click', () => {
      cyberAudio.boot();
      sessionStorage.removeItem('0xmanda_booted');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.runBootAnimation(overlay, bar, log, finishBoot);
    });
  }

  runBootAnimation(overlay, bar, log, onDone) {
    overlay.classList.remove('is-hidden');
    document.body.classList.add('is-booting');
    if (bar) bar.style.width = '0%';
    if (log) log.innerHTML = '';

    const dict = I18N[this.lang] || I18N.en;
    const steps = [
      { pct: 26, text: `> ${dict.boot_init}... [OK]` },
      { pct: 55, text: `> ${dict.boot_link}... [SYNC 99.8%]` },
      { pct: 84, text: `> ${dict.boot_verify}... [VERIFIED]` },
      { pct: 100, text: `> ${dict.boot_ready}` },
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        if (overlay.classList.contains('is-hidden')) return;
        if (bar) bar.style.width = `${step.pct}%`;
        if (log) {
          const line = document.createElement('div');
          line.className = idx === steps.length - 1 ? 'boot-line is-final' : 'boot-line';
          line.textContent = step.text;
          log.appendChild(line);
        }
        if (idx === steps.length - 1) {
          setTimeout(onDone, 360);
        }
      }, idx * 340 + 120);
    });
  }

  setupNavigation() {
    const burger = document.getElementById('nav-burger');
    const navMenu = document.getElementById('hud-nav');
    const navLinks = document.querySelectorAll('.hud-nav-link');

    burger?.addEventListener('click', () => {
      cyberAudio.click();
      const open = navMenu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => cyberAudio.hover());
      link.addEventListener('click', () => {
        cyberAudio.click();
        navMenu?.classList.remove('is-open');
        burger?.setAttribute('aria-expanded', 'false');
        const targetId = link.getAttribute('href');
        if (targetId?.startsWith('#')) {
          document.querySelectorAll(`${targetId} .reveal`).forEach((el) => el.classList.add('is-revealed'));
        }
      });
    });

    // Also ensure Hero/in-page CTA anchors reveal target section immediately
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId.length > 1) {
          document.querySelectorAll(`${targetId} .reveal`).forEach((el) => el.classList.add('is-revealed'));
        }
      });
    });

    // Active section highlight on scroll
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((l) => {
              l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
  }

  setupRoleScrambler() {
    const el = document.getElementById('hero-role-scramble');
    if (!el) return;

    const scrambleTo = (target) => {
      let frame = 0;
      const total = Math.max(18, target.length);
      clearInterval(this.scrambleTimer);
      this.scrambleTimer = setInterval(() => {
        let out = '';
        for (let i = 0; i < target.length; i++) {
          if (target[i] === ' ') {
            out += ' ';
          } else if (i < (frame / total) * target.length) {
            out += target[i];
          } else {
            out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }
        el.textContent = out;
        frame++;
        if (frame > total) {
          el.textContent = target;
          clearInterval(this.scrambleTimer);
        }
      }, 28);
    };

    scrambleTo(SCRAMBLE_ROLES[0]);
    setInterval(() => {
      this.roleIdx = (this.roleIdx + 1) % SCRAMBLE_ROLES.length;
      scrambleTo(SCRAMBLE_ROLES[this.roleIdx]);
    }, 3800);
  }

  setupParallaxAndTilt() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heroBg = document.getElementById('hero-bg-layer');
    window.addEventListener(
      'pointermove',
      (e) => {
        if (!heroBg) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 18;
        const ny = (e.clientY / window.innerHeight - 0.5) * 12;
        heroBg.style.transform = `scale(1.06) translate3d(${-nx}px, ${-ny}px, 0)`;
      },
      { passive: true }
    );

    // 3D holographic card tilt
    const attachTilt = (card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 11;
        const ry = (px - 0.5) * 12;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    };

    document.querySelectorAll('.holo-tilt').forEach(attachTilt);
    this.attachTilt = attachTilt;
  }

  setupCustomReticle() {
    const reticle = document.getElementById('kiroshi-reticle');
    if (!reticle || !window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rx = -100;
    let ry = -100;
    let tx = -100;
    let ty = -100;
    let visible = false;

    window.addEventListener(
      'pointermove',
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!visible) {
          visible = true;
          reticle.classList.add('is-visible');
        }
        const interactive = e.target.closest('a, button, input, textarea, .gig-card, .cyber-chip, .rig-hotspot');
        reticle.classList.toggle('is-locked', Boolean(interactive));
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      reticle.classList.remove('is-visible');
      visible = false;
    });

    const tick = () => {
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      reticle.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  setupHotspots() {
    const container = document.getElementById('rig-hotspots');
    const readout = document.getElementById('rig-readout');
    if (!container || !readout) return;

    const showReadout = (hs) => {
      readout.innerHTML = `
        <span class="readout-code">${hs.code} // INSPECTED</span>
        <h4>${hs.title}</h4>
        <p>${hs.desc}</p>
      `;
    };

    RIG_HOTSPOTS.forEach((hs, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `rig-hotspot ${idx === 0 ? 'is-active' : ''}`;
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.setAttribute('aria-label', hs.title);
      btn.innerHTML = `<span class="hotspot-ping"></span><span class="hotspot-dot">${idx + 1}</span>`;

      const activate = () => {
        cyberAudio.hover();
        container.querySelectorAll('.rig-hotspot').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        showReadout(hs);
      };

      btn.addEventListener('mouseenter', activate);
      btn.addEventListener('click', () => {
        cyberAudio.click();
        activate();
      });
      container.appendChild(btn);
    });

    showReadout(RIG_HOTSPOTS[0]);
  }

  renderCyberware() {
    const grid = document.getElementById('cyberware-grid');
    if (!grid) return;

    const list =
      this.activeCyberCat === 'all'
        ? CYBERWARE_MODULES
        : CYBERWARE_MODULES.filter((m) => m.cat === this.activeCyberCat);

    grid.innerHTML = list
      .map(
        (m, idx) => `
      <article class="cyber-chip tier-${m.tier.toLowerCase()}" style="--stagger:${idx * 28}ms">
        <div class="chip-top">
          <span class="chip-tier">${m.tier}</span>
          <span class="chip-lvl">LVL ${m.level}</span>
        </div>
        <h3 class="chip-name">${m.name}</h3>
        <p class="chip-desc">${m.desc}</p>
        <div class="chip-meter" aria-hidden="true">
          <div class="chip-meter-fill" style="width:${m.level}%"></div>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.cyber-chip').forEach((el) => {
      el.addEventListener('mouseenter', () => cyberAudio.hover());
    });
  }

  setupCyberwareFilters() {
    const btns = document.querySelectorAll('[data-cyber-filter]');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cyberAudio.click();
        btns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        this.activeCyberCat = btn.dataset.cyberFilter;
        this.renderCyberware();
      });
    });
  }

  renderGigs() {
    const grid = document.getElementById('gigs-grid');
    if (!grid) return;
    const dict = I18N[this.lang] || I18N.en;

    const list =
      this.activeGigCat === 'all'
        ? GIGS_DATA
        : GIGS_DATA.filter((g) => g.cat === this.activeGigCat);

    grid.innerHTML = list
      .map(
        (g) => `
      <article class="gig-card holo-tilt" data-gig-id="${g.id}">
        <div class="gig-media">
          <img src="${g.image}" alt="${g.title}" loading="lazy" />
          <div class="gig-media-scan"></div>
          <div class="gig-badges">
            <span class="gig-code">${g.code}</span>
            <span class="gig-ver">${g.version}</span>
          </div>
          <img class="gig-icon" src="${g.icon}" alt="${g.title} icon" />
        </div>
        <div class="gig-body">
          <h3 class="gig-title">${g.title}</h3>
          <p class="gig-sub">${g.subtitle}</p>
          <div class="gig-tags">
            ${g.tags.map((t) => `<span class="cyber-tag">${t}</span>`).join('')}
          </div>
          <div class="gig-actions">
            <button type="button" class="cyber-btn cyber-btn-sm cyber-btn-primary js-inspect-gig" data-gig-id="${g.id}">
              <span>${dict.gig_inspect}</span>
            </button>
            ${
              g.links[0]
                ? `<a class="cyber-btn cyber-btn-sm cyber-btn-ghost" href="${g.links[0].href}" ${
                    g.links[0].href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''
                  }><span>${g.links[0].label}</span></a>`
                : ''
            }
          </div>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.gig-card').forEach((card) => {
      if (this.attachTilt) this.attachTilt(card);
      card.addEventListener('mouseenter', () => cyberAudio.hover());
    });

    grid.querySelectorAll('.js-inspect-gig').forEach((btn) => {
      btn.addEventListener('click', () => {
        cyberAudio.click();
        this.openGigModal(btn.dataset.gigId);
      });
    });
  }

  setupGigFilters() {
    const btns = document.querySelectorAll('[data-gig-filter]');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cyberAudio.click();
        btns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        this.activeGigCat = btn.dataset.gigFilter;
        this.renderGigs();
      });
    });
  }

  setupModal() {
    this.modal = document.getElementById('gig-modal');
    this.modalContent = document.getElementById('gig-modal-content');
    const closeBtn = document.getElementById('gig-modal-close');

    const close = () => {
      this.modal?.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    closeBtn?.addEventListener('click', () => {
      cyberAudio.click();
      close();
    });

    this.modal?.addEventListener('click', (e) => {
      if (e.target === this.modal) close();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal?.classList.contains('is-open')) close();
    });
  }

  openGigModal(id) {
    const gig = GIGS_DATA.find((g) => g.id === id);
    if (!gig || !this.modal || !this.modalContent) return;

    this.modalContent.innerHTML = `
      <div class="modal-head">
        <img class="modal-icon" src="${gig.icon}" alt="${gig.title}" />
        <div>
          <span class="modal-code">${gig.code} // ${gig.version}</span>
          <h3>${gig.title}</h3>
        </div>
      </div>
      <div class="modal-hero-img">
        <img src="${gig.image}" alt="${gig.title}" />
      </div>
      <p class="modal-summary">${gig.summary}</p>
      <div class="modal-arch-row">
        ${gig.arch.map((a) => `<span class="arch-pill">${a}</span>`).join('')}
      </div>
      <h4 class="modal-subhead">// SYSTEM HIGHLIGHTS</h4>
      <ul class="modal-list">
        ${gig.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
      ${
        gig.gallery.length
          ? `<h4 class="modal-subhead">// LIVE CAPTURE PREVIEWS</h4>
             <div class="modal-gallery">
               ${gig.gallery
                 .map(
                   (shot) => `
                 <figure class="modal-shot">
                   <img src="${shot.src}" alt="${shot.caption}" loading="lazy" />
                   <figcaption>${shot.caption}</figcaption>
                 </figure>`
                 )
                 .join('')}
             </div>`
          : ''
      }
      <div class="modal-links">
        ${gig.links
          .map(
            (l) => `
          <a class="cyber-btn ${l.primary ? 'cyber-btn-primary' : 'cyber-btn-cyan'}" href="${l.href}" ${
              l.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''
            }><span>${l.label}</span></a>`
          )
          .join('')}
      </div>
    `;

    this.modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  setupTerminalAndBreach() {
    const termOut = document.getElementById('terminal-output');
    const termIn = document.getElementById('terminal-input');
    const tabBtns = document.querySelectorAll('[data-console-tab]');
    const panels = document.querySelectorAll('[data-console-panel]');

    const switchTab = (tabName) => {
      tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.consoleTab === tabName));
      panels.forEach((p) => p.classList.toggle('is-active', p.dataset.consolePanel === tabName));
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cyberAudio.click();
        switchTab(btn.dataset.consoleTab);
      });
    });

    this.terminal = new NetrunnerTerminal(termOut, termIn, {
      onMatrix: () => {
        this.world?.triggerMatrixBurst(9000);
        this.showToast('MATRIX DATA STREAM INJECTED [9s]');
      },
      onOverdrive: () => this.toggleOverdrive(),
      onTheme: (t) => this.applyTheme(t, true),
      onOpenBreach: () => switchTab('breach'),
      onToast: (m) => this.showToast(m),
    });

    document.querySelectorAll('[data-quick-cmd]').forEach((chip) => {
      chip.addEventListener('click', () => {
        switchTab('terminal');
        this.terminal.runCommand(chip.dataset.quickCmd);
      });
    });

    this.breach = new BreachProtocolGame(
      {
        matrix: document.getElementById('breach-matrix'),
        target: document.getElementById('breach-target'),
        buffer: document.getElementById('breach-buffer'),
        status: document.getElementById('breach-status'),
      },
      {
        onWin: (count) => {
          this.setOverdrive(true);
          this.showToast(`BREACH #${count} CRACKED // OVERDRIVE UNLOCKED!`);
        },
        onLog: (html) => this.terminal.appendLine(html),
      }
    );

    document.getElementById('breach-reset-btn')?.addEventListener('click', () => {
      cyberAudio.click();
      this.breach.reset();
    });
  }

  setupRepoActions() {
    document.getElementById('copy-repo-btn')?.addEventListener('click', () => {
      cyberAudio.click();
      this.copyText('https://0xmanda.github.io', 'APT REPO URL COPIED: https://0xmanda.github.io');
    });
  }

  setupHolocallForm() {
    const form = document.getElementById('holocall-form');
    const copyPayloadBtn = document.getElementById('copy-payload-btn');
    const copyEmailBtn = document.getElementById('copy-email-btn');

    copyEmailBtn?.addEventListener('click', () => {
      cyberAudio.click();
      this.copyText('brahmandawijnaya@gmail.com', 'EMAIL COPIED: brahmandawijnaya@gmail.com');
    });

    const buildPayload = () => {
      const name = document.getElementById('hc-name')?.value.trim() || 'Night City Visitor';
      const subject = document.getElementById('hc-subject')?.value.trim() || 'Collaboration / Gig Inquiry';
      const msg = document.getElementById('hc-message')?.value.trim() || '';
      return { name, subject, msg };
    };

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      cyberAudio.click();
      const { name, subject, msg } = buildPayload();
      const body = `From: ${name}\nVia: 0xmanda.github.io Cyberpunk Portfolio\n\n${msg}`;
      const mailto = `mailto:brahmandawijnaya@gmail.com?subject=${encodeURIComponent(
        `[0xMANDA GIG] ${subject}`
      )}&body=${encodeURIComponent(body)}`;
      this.showToast('OPENING ENCRYPTED MAIL CLIENT...');
      window.location.href = mailto;
    });

    copyPayloadBtn?.addEventListener('click', () => {
      cyberAudio.click();
      const { name, subject, msg } = buildPayload();
      const full = `To: brahmandawijnaya@gmail.com\nFrom: ${name}\nSubject: ${subject}\n\n${msg}`;
      this.copyText(full, 'TRANSMISSION PAYLOAD COPIED TO CLIPBOARD');
    });
  }

  setupCodeCopy() {
    document.getElementById('copy-shard-btn')?.addEventListener('click', () => {
      cyberAudio.click();
      const code = document.getElementById('logos-code-block')?.textContent || '';
      this.copyText(code.trim(), 'LOGOS HOOK SHARD COPIED');
    });
  }

  setupTelemetryClock() {
    const clockEl = document.getElementById('hud-clock');
    if (!clockEl) return;
    const update = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      clockEl.textContent = `${hh}:${mm}:${ss} NC`;
    };
    update();
    setInterval(update, 1000);
  }

  setupScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-revealed'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '90px 0px 90px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  setupControls() {
    // Language switch
    const langBtn = document.getElementById('hud-lang-btn');
    langBtn?.addEventListener('click', () => {
      cyberAudio.click();
      const next = this.lang === 'en' ? 'id' : 'en';
      this.applyLang(next);
      this.showToast(next === 'id' ? 'BAHASA HUD: INDONESIA' : 'HUD LANGUAGE: ENGLISH');
    });

    // Audio SFX switch
    const sfxBtn = document.getElementById('hud-sfx-btn');
    sfxBtn?.addEventListener('click', () => {
      const on = cyberAudio.toggle();
      sfxBtn.classList.toggle('is-active', on);
      sfxBtn.setAttribute('aria-pressed', String(on));
      const label = sfxBtn.querySelector('.sfx-label');
      if (label) label.textContent = on ? 'SFX ON' : 'SFX OFF';
      this.showToast(on ? 'CYBERDECK AUDIO SYNTH: ONLINE' : 'CYBERDECK AUDIO SYNTH: MUTED');
    });

    // Accent Theme cycle (Cyber Yellow -> Netrunner Cyan -> Arasaka Crimson)
    const themeBtns = [document.getElementById('hud-theme-btn'), document.getElementById('mobile-theme-btn')].filter(Boolean);
    const order = ['yellow', 'cyan', 'crimson'];
    themeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cyberAudio.glitch();
        const next = order[(order.indexOf(this.theme) + 1) % order.length];
        this.applyTheme(next, true);
      });
    });

    // Overdrive toggle
    const overBtns = [document.getElementById('hud-overdrive-btn'), document.getElementById('mobile-overdrive-btn')].filter(Boolean);
    overBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cyberAudio.glitch();
        this.toggleOverdrive();
      });
    });

    // Live Wallpaper Clean-View toggle
    const wpBtn = document.getElementById('hud-wallpaper-btn');
    const wpExitBtn = document.getElementById('wallpaper-exit-btn');
    const setWallpaperView = (on) => {
      document.body.classList.toggle('is-wallpaper-view', on);
      wpBtn?.classList.toggle('is-active', on);
      if (on) this.showToast('LIVE WALLPAPER VIEW // PRESS [ESC] TO RETURN');
    };
    wpBtn?.addEventListener('click', () => {
      cyberAudio.click();
      setWallpaperView(!document.body.classList.contains('is-wallpaper-view'));
    });
    wpExitBtn?.addEventListener('click', () => {
      cyberAudio.click();
      setWallpaperView(false);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('is-wallpaper-view')) {
        setWallpaperView(false);
      }
    });

    // Hover sound for all buttons/links
    document.querySelectorAll('.cyber-btn, .hud-pill-btn').forEach((b) => {
      b.addEventListener('mouseenter', () => cyberAudio.hover());
    });
  }

  applyLang(lang) {
    this.lang = lang;
    localStorage.setItem('0xmanda_lang', lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang] || I18N.en;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.dataset.i18nPh;
      if (dict[key]) el.placeholder = dict[key];
    });

    const langBtn = document.getElementById('hud-lang-btn');
    if (langBtn) langBtn.textContent = lang === 'en' ? 'EN / ID' : 'ID / EN';

    this.renderGigs();
  }

  applyTheme(theme, notify = true) {
    this.theme = theme;
    localStorage.setItem('0xmanda_theme', theme);
    document.documentElement.dataset.accent = theme;
    this.world?.setAccentTheme(theme);

    const labels = { yellow: 'OPTICS: 2077', cyan: 'OPTICS: NET', crimson: 'OPTICS: RED' };
    ['hud-theme-btn', 'mobile-theme-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.textContent = labels[theme] || 'OPTICS: 2077';
    });
    if (notify) {
      this.showToast(`KIROSHI OPTICS SPECTRUM: ${theme.toUpperCase()}`);
    }
  }

  setOverdrive(active) {
    this.overdrive = active;
    document.body.classList.toggle('is-overdrive', active);
    this.world?.setOverdrive(active);
    ['hud-overdrive-btn', 'mobile-overdrive-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.classList.toggle('is-active', active);
        btn.textContent = active ? 'OVERDRIVE: MAX' : 'OVERDRIVE';
      }
    });
    return active;
  }

  toggleOverdrive() {
    const next = !this.overdrive;
    this.setOverdrive(next);
    this.showToast(next ? 'OVERDRIVE ENGAGED // 207.7% CLOCK' : 'OVERDRIVE DISENGAGED // NOMINAL');
    return next;
  }

  copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => this.showToast(successMsg))
        .catch(() => this.fallbackCopy(text, successMsg));
    } else {
      this.fallbackCopy(text, successMsg);
    }
  }

  fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      this.showToast(successMsg);
    } catch {
      this.showToast('COPY FAILED — PLEASE COPY MANUALLY');
    }
    ta.remove();
  }

  showToast(message) {
    const toast = document.getElementById('cyber-toast');
    if (!toast) return;
    toast.textContent = `// ${message}`;
    toast.classList.add('is-shown');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 3000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CyberPortfolioApp();
});
