(() => {
  'use strict';

  const PROJECT_DETAILS = {
    ascii: {
      tag: 'Web · Creative Coding · Open Source',
      title: 'Living ASCII Studio',
      summary: 'A browser-native app that transforms photos and live videos into interactive, animated ASCII art wallpapers at 60 FPS — 100% client-side with zero external dependencies.',
      highlights: [
        'Supports custom photos (JPG, PNG, WebP, GIF, SVG) and live video playback (MP4, WebM, MOV) with speed, loop, and seek controls.',
        'Interactive physics: cursor parts and swirls characters, clicks emit ripple waves, plus instant reveal animation.',
        '5 color themes (Silver, Original 4096-color RGB, Matrix, Cyber, Amber) and 4 ASCII character styles.',
        'One-click PNG snapshot export and Export Data JS builder for saving a permanent default portrait.',
        '100% private — all processing stays local using HTML5 Canvas & Typed Arrays.'
      ],
      stack: ['HTML5 Canvas', 'Vanilla JS', 'CSS3', 'Typed Arrays', 'Python CLI', 'MIT License'],
      links: [
        { label: 'Open Live Demo ↗', href: 'https://vaibhavgupta2008.github.io/living-ascii-studio/', primary: true },
        { label: 'View GitHub Repo ↗', href: 'https://github.com/vaibhavgupta2008/living-ascii-studio', primary: false }
      ]
    },
    saferoute: {
      tag: 'AI · Smart India Hackathon 2026',
      title: 'SafeRoute AI',
      summary: 'Intelligent & risk-aware route planning submission for Smart India Hackathon (SIH) 2026 (Idea ID: 140875, submitted 17 Sep 2026).',
      highlights: [
        'Served as Team Leader of Team CORETECH, coordinating ideation, concept structure, and portal submission.',
        'Focuses on evaluating route safety & risk awareness rather than optimizing strictly for shortest distance.',
        'Dedicated showcase repo & architecture breakdown planned as next milestone.'
      ],
      stack: ['AI Concept', 'Route Planning', 'Team Leadership', 'SIH 2026'],
      links: [
        { label: 'View LinkedIn Profile ↗', href: 'https://www.linkedin.com/in/vaibhavgupta2008/', primary: true }
      ]
    },
    pos: {
      tag: 'Python · Desktop Application',
      title: 'Restaurant Management & POS Billing',
      summary: 'Lightweight desktop Point-of-Sale and billing system built with Python’s standard library and Tkinter — runs out of the box with zero pip dependencies.',
      highlights: [
        'Real-time menu search filtering across categorized tabs (Starters, Main Course, Snacks & Drinks).',
        'Interactive Treeview cart supporting live quantity updates, removals, and custom customer order notes.',
        'Supports percentage (%) and fixed-amount (₹) discounts with automatic 5% GST calculation.',
        'Generates clean, timestamped .txt receipts saved automatically in a local bills/ directory.',
        'MIT licensed and styled with a custom dark ttk interface.'
      ],
      stack: ['Python', 'Tkinter', 'ttk', 'Standard Library', 'MIT License'],
      links: [
        { label: 'View GitHub Repo ↗', href: 'https://github.com/vaibhavgupta2008/restaurant-pos-billing', primary: true }
      ]
    }
  };

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Toast
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  };

  // Snappy Preloader (0.65s)
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  let boot = 0;
  const finishBoot = () => {
    preloader?.classList.add('done');
    document.body.classList.add('loaded');
    setTimeout(() => preloader?.remove(), 700);
  };
  if (preloader && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const bootTimer = setInterval(() => {
      boot = Math.min(100, boot + 22);
      if (preloaderFill) preloaderFill.style.width = `${boot}%`;
      if (boot >= 100) {
        clearInterval(bootTimer);
        setTimeout(finishBoot, 80);
      }
    }, 55);
  } else {
    finishBoot();
  }

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    mobileMenuBtn?.classList.remove('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  }));

  // Ultra-lightweight rAF-throttled Scroll Progress & Active Nav
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = [...document.querySelectorAll('main section[id]')];
  const navItems = [...document.querySelectorAll('.nav-link')];
  let scrollTick = false;

  const updateScroll = () => {
    scrollTick = false;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxY > 0 ? Math.min(1, Math.max(0, window.scrollY / maxY)) : 0;
    if (scrollProgress) scrollProgress.style.transform = `scaleX(${ratio})`;

    const scrollPos = window.scrollY + 150;
    let current = '';
    for (const s of sections) if (s.offsetTop <= scrollPos) current = s.id;
    navItems.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  // Optional live GitHub API sync (updates counts silently when online; offline falls back to embedded snapshot)
  fetch('https://api.github.com/users/vaibhavgupta2008')
    .then((r) => (r.ok ? r.json() : null))
    .then((u) => {
      if (!u) return;
      const rc = document.getElementById('ghReposCount');
      const fc = document.getElementById('ghFollowersCount');
      const fgc = document.getElementById('ghFollowingCount');
      const bp = document.getElementById('ghBoxReposPill');
      if (rc && typeof u.public_repos === 'number') rc.textContent = String(u.public_repos);
      if (bp && typeof u.public_repos === 'number') bp.textContent = `${u.public_repos} public`;
      if (fc && typeof u.followers === 'number') fc.textContent = String(u.followers);
      if (fgc && typeof u.following === 'number') fgc.textContent = String(u.following);
    })
    .catch(() => {});

  // Typing Role Cycler
  const roleTyper = document.getElementById('roleTyper');
  const roles = ['Software & AI Enthusiast', 'Creative Web Builder', 'SIH 2026 Team Leader', 'Open-Source Developer'];
  let rIdx = 0, cIdx = roles[0].length, del = true;
  const tickRole = () => {
    if (!roleTyper) return;
    const word = roles[rIdx];
    if (!del) {
      cIdx++;
      roleTyper.textContent = word.slice(0, cIdx);
      if (cIdx === word.length) { del = true; setTimeout(tickRole, 2000); return; }
      setTimeout(tickRole, 55);
    } else {
      cIdx--;
      roleTyper.textContent = word.slice(0, Math.max(0, cIdx));
      if (cIdx === 0) { del = false; rIdx = (rIdx + 1) % roles.length; setTimeout(tickRole, 280); return; }
      setTimeout(tickRole, 30);
    }
  };
  setTimeout(tickRole, 2200);

  // On-demand Text Scramble on Hover (zero idle CPU cost!)
  const SCRAMBLE = '01<>{}[]/*+-=#';
  document.querySelectorAll('.scramble, .scramble-sm').forEach((el) => {
    const finalText = el.dataset.text || el.textContent;
    let raf;
    el.addEventListener('pointerenter', () => {
      cancelAnimationFrame(raf);
      let f = 0;
      const step = () => {
        let out = '';
        for (let i = 0; i < finalText.length; i++) {
          const ch = finalText[i];
          out += (' &.,-'.includes(ch) || i < f / 1.8) ? ch : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
        }
        el.textContent = out;
        f++;
        if (f / 1.8 < finalText.length) raf = requestAnimationFrame(step);
        else el.textContent = finalText;
      };
      raf = requestAnimationFrame(step);
    });
  });

  // Ultra-Fast 3D Icosahedron Wireframe Canvas (permanently ON, ONLY 12 vertices, 30 edges — 0.1ms/frame!)
  const canvas = document.getElementById('heroFx');
  let heroVisible = true;

  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let cw = 0, ch = 0, rafId = 0;
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawV = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const verts = rawV.map(([x, y, z]) => {
      const m = Math.hypot(x, y, z);
      return [x / m, y / m, z / m];
    });
    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        if (Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]) < 1.15) {
          edges.push([i, j]);
        }
      }
    }

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      cw = canvas.width = Math.round(r.width);
      ch = canvas.height = Math.round(r.height);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let angle = 0;
    const draw = () => {
      if (!heroVisible) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, cw, ch);
      angle += 0.0065;
      const cx = cw > 900 ? cw * 0.56 : cw * 0.5;
      const cy = ch * 0.5;
      const size = Math.min(cw, ch) * 0.34;
      const cosA = Math.cos(angle), sinA = Math.sin(angle);
      const cosB = Math.cos(angle * 0.65), sinB = Math.sin(angle * 0.65);

      const proj = verts.map(([x, y, z]) => {
        const x1 = x * cosA - z * sinA;
        const z1 = x * sinA + z * cosA;
        const y2 = y * cosB - z1 * sinB;
        const z2 = y * sinB + z1 * cosB;
        const p = 3.1 / (3.1 - z2);
        return [cx + x1 * size * p, cy + y2 * size * p, z2];
      });

      ctx.strokeStyle = 'rgba(37, 99, 235, 0.22)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (const [a, b] of edges) {
        ctx.moveTo(proj[a][0], proj[a][1]);
        ctx.lineTo(proj[b][0], proj[b][1]);
      }
      ctx.stroke();

      ctx.fillStyle = 'rgba(37, 99, 235, 0.48)';
      for (const [px, py, pz] of proj) {
        ctx.beginPath();
        ctx.arc(px, py, 2.2 + ((pz + 1) * 1.1), 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    const startLoop = () => { if (heroVisible && !rafId) rafId = requestAnimationFrame(draw); };
    startLoop();

    // Pause canvas automatically when hero scrolls offscreen (zero wasted CPU!)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting;
        startLoop();
      }).observe(canvas.parentElement);
    }
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Project Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        card.classList.toggle('hidden', !(filter === 'all' || card.dataset.category === filter));
      });
    });
  });

  // Project Details Modal
  const modal = document.getElementById('projectModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');
  const modalLinks = document.getElementById('modalLinks');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const openModal = (key) => {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = '';
    data.highlights.forEach((h) => { const li = document.createElement('li'); li.textContent = h; modalHighlights.appendChild(li); });
    modalStack.innerHTML = '';
    data.stack.forEach((s) => { const span = document.createElement('span'); span.textContent = s; modalStack.appendChild(span); });
    modalLinks.innerHTML = '';
    data.links.forEach((l) => {
      const a = document.createElement('a');
      a.href = l.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.className = `btn ${l.primary ? 'btn-primary' : 'btn-glass'}`;
      a.textContent = l.label;
      modalLinks.appendChild(a);
    });
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  };
  const closeModal = () => { if (modal) { modal.hidden = true; document.body.style.overflow = ''; } };
  document.querySelectorAll('[data-open-modal]').forEach((b) => b.addEventListener('click', () => openModal(b.dataset.openModal)));
  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  // Copy Email
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyLabel = document.getElementById('copyEmailLabel');
  const copyEmail = async () => {
    const email = copyBtn?.dataset.email || 'vgupta5489@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      if (copyLabel) copyLabel.textContent = 'Copied!';
      showToast('Email copied to clipboard');
      setTimeout(() => { if (copyLabel) copyLabel.textContent = 'Copy Email'; }, 1800);
    } catch { showToast(email); }
  };
  copyBtn?.addEventListener('click', copyEmail);

  // Command Palette (Ctrl+K — no theme options)
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdOpenBtn = document.getElementById('cmdOpenBtn');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const COMMANDS = [
    { label: 'Jump to About', hint: 'section', run: () => location.hash = '#about' },
    { label: 'Jump to Projects', hint: 'section', run: () => location.hash = '#projects' },
    { label: 'Jump to Skills', hint: 'section', run: () => location.hash = '#skills' },
    { label: 'Jump to Credentials', hint: 'section', run: () => location.hash = '#credentials' },
    { label: 'Jump to Contact', hint: 'section', run: () => location.hash = '#contact' },
    { label: 'Open Project: Living ASCII Studio', hint: 'modal', run: () => openModal('ascii') },
    { label: 'Open Project: SafeRoute AI', hint: 'modal', run: () => openModal('saferoute') },
    { label: 'Open Project: Restaurant POS', hint: 'modal', run: () => openModal('pos') },
    { label: 'Copy Email (vgupta5489@gmail.com)', hint: 'action', run: copyEmail },
    { label: 'Visit GitHub Profile', hint: 'external', run: () => window.open('https://github.com/vaibhavgupta2008', '_blank', 'noopener') },
    { label: 'Visit LinkedIn Profile', hint: 'external', run: () => window.open('https://www.linkedin.com/in/vaibhavgupta2008/', '_blank', 'noopener') }
  ];
  let cmdIndex = 0, filteredCmds = [...COMMANDS];
  const renderCmds = () => {
    const q = (cmdInput?.value || '').trim().toLowerCase();
    filteredCmds = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.includes(q));
    cmdIndex = Math.min(cmdIndex, Math.max(0, filteredCmds.length - 1));
    cmdList.innerHTML = '';
    if (!filteredCmds.length) { const li = document.createElement('li'); li.className = 'cmd-item'; li.textContent = 'No matches'; cmdList.appendChild(li); return; }
    filteredCmds.forEach((cmd, i) => {
      const li = document.createElement('li');
      li.className = `cmd-item${i === cmdIndex ? ' selected' : ''}`;
      li.innerHTML = `<span>${cmd.label}</span><span class="cmd-hint">${cmd.hint}</span>`;
      li.addEventListener('click', () => { closeCmd(); cmd.run(); });
      cmdList.appendChild(li);
    });
  };
  const openCmd = () => { if (!cmdPalette) return; cmdPalette.hidden = false; document.body.style.overflow = 'hidden'; cmdInput.value = ''; cmdIndex = 0; renderCmds(); setTimeout(() => cmdInput.focus(), 20); };
  const closeCmd = () => { if (cmdPalette) { cmdPalette.hidden = true; document.body.style.overflow = ''; } };
  cmdOpenBtn?.addEventListener('click', openCmd);
  cmdPalette?.addEventListener('click', (e) => { if (e.target === cmdPalette) closeCmd(); });
  cmdInput?.addEventListener('input', () => { cmdIndex = 0; renderCmds(); });
  cmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); cmdIndex = (cmdIndex + 1) % Math.max(1, filteredCmds.length); renderCmds(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cmdIndex = (cmdIndex - 1 + Math.max(1, filteredCmds.length)) % Math.max(1, filteredCmds.length); renderCmds(); }
    else if (e.key === 'Enter' && filteredCmds[cmdIndex]) { e.preventDefault(); const c = filteredCmds[cmdIndex]; closeCmd(); c.run(); }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmdPalette?.hidden ? openCmd() : closeCmd(); }
    else if (e.key === 'Escape') { if (cmdPalette && !cmdPalette.hidden) closeCmd(); if (modal && !modal.hidden) closeModal(); }
  });
})();
