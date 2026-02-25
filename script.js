/* =============================================
   DNA STRUCTURE WEBSITE — SCRIPT.JS
   All animations, interactions, and UI logic
   ============================================= */

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initDarkMode();
  initHeroDNA();
  initRevealAnimations();
  initExpandCards();
  initBasePairingInteraction();
  initTabs();
  initReplicationCanvas();
  initCounterAnimations();
  initQuiz();
  initMoleculeCanvas();
  setYear();
});

// ===== SCROLL PROGRESS BAR =====
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width = (scrollTop / scrollHeight * 100) + '%';
  }, { passive: true });
}

// ===== NAVBAR SCROLL + HAMBURGER =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ===== DARK MODE TOGGLE =====
function initDarkMode() {
  const btn = document.getElementById('darkModeToggle');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;

  // Load saved preference
  const saved = localStorage.getItem('dnaTheme') || 'dark';
  html.setAttribute('data-theme', saved);
  updateIcon(saved);

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('dnaTheme', next);
    updateIcon(next);
  });

  function updateIcon(theme) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// ===== HERO DNA CANVAS ANIMATION =====
function initHeroDNA() {
  const canvas = document.getElementById('dnaCanvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // DNA helix parameters
  const helices = [];
  for (let i = 0; i < 3; i++) {
    helices.push({
      x: 0.2 + i * 0.3,
      speed: 0.3 + i * 0.1,
      phase: i * Math.PI * 0.7
    });
  }

  let t = 0;

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    helices.forEach(helix => {
      const cx = w * helix.x;
      const amplitude = Math.min(w * 0.06, 60);
      const wavelength = 180;
      const numRungs = Math.floor(h / 24);

      // Draw two strands
      const strand1Points = [];
      const strand2Points = [];

      for (let i = 0; i <= numRungs * 4; i++) {
        const y = (i / (numRungs * 4)) * h;
        const angle = (y / wavelength) * Math.PI * 2 + t * helix.speed + helix.phase;
        strand1Points.push({ x: cx + Math.cos(angle) * amplitude, y });
        strand2Points.push({ x: cx - Math.cos(angle) * amplitude, y });
      }

      // Strand 1
      ctx.beginPath();
      ctx.moveTo(strand1Points[0].x, strand1Points[0].y);
      for (let i = 1; i < strand1Points.length; i++) {
        ctx.lineTo(strand1Points[i].x, strand1Points[i].y);
      }
      ctx.strokeStyle = 'rgba(0, 212, 180, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Strand 2
      ctx.beginPath();
      ctx.moveTo(strand2Points[0].x, strand2Points[0].y);
      for (let i = 1; i < strand2Points.length; i++) {
        ctx.lineTo(strand2Points[i].x, strand2Points[i].y);
      }
      ctx.strokeStyle = 'rgba(58, 143, 255, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Rungs (base pairs)
      const baseColors = ['rgba(245,158,11,', 'rgba(59,130,246,', 'rgba(16,185,129,', 'rgba(236,72,153,'];
      for (let i = 0; i <= numRungs; i++) {
        const y = (i / numRungs) * h;
        const angle = (y / wavelength) * Math.PI * 2 + t * helix.speed + helix.phase;
        const x1 = cx + Math.cos(angle) * amplitude;
        const x2 = cx - Math.cos(angle) * amplitude;
        const depth = (Math.cos(angle) + 1) / 2; // 0-1 based on depth
        const alpha = 0.1 + depth * 0.35;
        const col = baseColors[i % 4];

        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = col + alpha + ')';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Node dots
        if (depth > 0.4) {
          ctx.beginPath();
          ctx.arc(x1, y, 3 * depth, 0, Math.PI * 2);
          ctx.fillStyle = col + (alpha * 1.5) + ')';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x2, y, 3 * depth, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    t += 0.008;
    requestAnimationFrame(draw);
  }

  draw();
}

// ===== SCROLL REVEAL ANIMATIONS =====
function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for multiple items in view
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== EXPAND CARDS =====
function initExpandCards() {
  document.querySelectorAll('.expand-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.info-card');
      const extra = card.querySelector('.extra-content');
      const isOpen = extra.classList.contains('open');

      // Close all
      document.querySelectorAll('.extra-content.open').forEach(e => e.classList.remove('open'));
      document.querySelectorAll('.expand-btn.open').forEach(b => b.classList.remove('open'));

      if (!isOpen) {
        extra.classList.add('open');
        btn.classList.add('open');
        btn.innerHTML = 'Show less <i class="fas fa-chevron-down"></i>';
      } else {
        btn.innerHTML = 'Read more <i class="fas fa-chevron-down"></i>';
      }
    });
  });
}

// ===== BASE PAIRING INTERACTION =====
function initBasePairingInteraction() {
  const leftBlocks = document.querySelectorAll('.strand-left .nt-block');
  const rightBlocks = document.querySelectorAll('.strand-right .nt-block');
  const bondLines = document.querySelectorAll('.bond-line');

  function activate(index) {
    deactivate();
    if (index >= 0) {
      leftBlocks[index]?.classList.add('active');
      rightBlocks[index]?.classList.add('active');
      bondLines[index]?.classList.add('active');
    }
  }

  function deactivate() {
    [...leftBlocks, ...rightBlocks].forEach(b => b.classList.remove('active'));
    bondLines.forEach(b => b.classList.remove('active'));
  }

  [...leftBlocks, ...rightBlocks].forEach((block, i) => {
    const index = i % leftBlocks.length;
    block.addEventListener('mouseenter', () => activate(index));
    block.addEventListener('mouseleave', deactivate);
  });
}

// ===== TABS =====
function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      buttons.forEach(b => b.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + tab)?.classList.add('active');
    });
  });
}

// ===== SIMPLE MOLECULE CANVAS (What is DNA section) =====
function initMoleculeCanvas() {
  const canvas = document.getElementById('moleculeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  let t = 0;
  const cols = ['#f59e0b', '#3b82f6', '#10b981', '#ec4899'];
  const labels = ['A', 'T', 'G', 'C'];

  function draw() {
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const amp = 60;
    const waveLen = 200;
    const steps = 120;

    // Draw two helical strands
    const s1 = [], s2 = [];
    for (let i = 0; i <= steps; i++) {
      const y = (i / steps) * h;
      const angle = (y / waveLen) * Math.PI * 2 + t;
      s1.push({ x: cx + Math.cos(angle) * amp, y });
      s2.push({ x: cx - Math.cos(angle) * amp, y });
    }

    const grad1 = ctx.createLinearGradient(0, 0, 0, h);
    grad1.addColorStop(0, 'rgba(0,212,180,0.6)');
    grad1.addColorStop(1, 'rgba(0,212,180,0.1)');

    const grad2 = ctx.createLinearGradient(0, 0, 0, h);
    grad2.addColorStop(0, 'rgba(58,143,255,0.6)');
    grad2.addColorStop(1, 'rgba(58,143,255,0.1)');

    [s1, s2].forEach((strand, si) => {
      ctx.beginPath();
      ctx.moveTo(strand[0].x, strand[0].y);
      strand.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = si === 0 ? grad1 : grad2;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.stroke();
    });

    // Rungs every ~30px
    const rungCount = 10;
    for (let i = 0; i < rungCount; i++) {
      const frac = (i + 0.5) / rungCount;
      const y = frac * h;
      const angle = (y / waveLen) * Math.PI * 2 + t;
      const x1 = cx + Math.cos(angle) * amp;
      const x2 = cx - Math.cos(angle) * amp;
      const depth = (Math.sin(angle) + 1) / 2;
      const col = cols[i % 4];

      // Rung line
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.strokeStyle = col.replace(')', '').replace('rgb', 'rgba') + `, ${0.15 + depth * 0.5})`;
      // Simpler approach:
      ctx.globalAlpha = 0.15 + depth * 0.5;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Label circles
      if (depth > 0.3) {
        [x1, x2].forEach((x, si) => {
          ctx.beginPath();
          ctx.arc(x, y, 9 * depth, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.2 + depth * 0.3;
          ctx.fill();
          ctx.globalAlpha = 1;

          if (depth > 0.55) {
            ctx.fillStyle = col;
            ctx.font = `bold ${Math.floor(8 + depth * 4)}px Syne, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(si === 0 ? labels[i % 4] : ['T','A','C','G'][i % 4], x, y);
          }
        });
      }
    }

    t += 0.012;
    requestAnimationFrame(draw);
  }

  draw();
}

// ===== REPLICATION CANVAS =====
function initReplicationCanvas() {
  const canvas = document.getElementById('replicationCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = Math.min(canvas.offsetWidth, 700);
    canvas.height = 180;
  }
  resize();
  window.addEventListener('resize', resize);

  let t = 0;

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const midY = h / 2;
    const speed = t * 0.4;
    // Fork position oscillates
    const forkX = cx + Math.sin(speed * 0.3) * (w * 0.25);

    const baseColors = ['#f59e0b', '#3b82f6', '#10b981', '#ec4899'];

    // Left of fork: double helix (intact)
    const leftSegments = 8;
    for (let i = 0; i < leftSegments; i++) {
      const x = 30 + (i / leftSegments) * (forkX - 30);
      const wave = Math.sin(i * 0.7 + speed) * 28;
      const y1 = midY - wave;
      const y2 = midY + wave;
      const col = baseColors[i % 4];

      // Rung
      ctx.beginPath();
      ctx.moveTo(x, y1);
      ctx.lineTo(x, y2);
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Backbone dots
      [y1, y2].forEach(y => {
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      });
    }

    // Left backbone strands
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = 30 + (i / 40) * (forkX - 30);
      const y = midY - Math.sin(i * 0.7 * (leftSegments / 40) + speed) * 28;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(0,212,180,0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = 30 + (i / 40) * (forkX - 30);
      const y = midY + Math.sin(i * 0.7 * (leftSegments / 40) + speed) * 28;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(58,143,255,0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Fork lines diverging right
    const spread = 55;
    const rightEnd = w - 30;

    // Top strand continues
    ctx.beginPath();
    ctx.moveTo(forkX, midY);
    ctx.bezierCurveTo(
      forkX + (rightEnd - forkX) * 0.3, midY - spread * 0.5,
      forkX + (rightEnd - forkX) * 0.7, midY - spread,
      rightEnd, midY - spread
    );
    ctx.strokeStyle = 'rgba(0,212,180,0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Bottom strand continues
    ctx.beginPath();
    ctx.moveTo(forkX, midY);
    ctx.bezierCurveTo(
      forkX + (rightEnd - forkX) * 0.3, midY + spread * 0.5,
      forkX + (rightEnd - forkX) * 0.7, midY + spread,
      rightEnd, midY + spread
    );
    ctx.strokeStyle = 'rgba(58,143,255,0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // New strand synthesis (dashed)
    const dashOffset = t * 2;
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = -dashOffset;

    // New leading strand
    ctx.beginPath();
    ctx.moveTo(forkX, midY);
    ctx.bezierCurveTo(
      forkX + (rightEnd - forkX) * 0.3, midY - spread * 0.5,
      forkX + (rightEnd - forkX) * 0.7, midY - spread,
      rightEnd, midY - spread
    );
    ctx.strokeStyle = 'rgba(16,185,129,0.7)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;

    // Labels
    ctx.font = '600 11px Syne, sans-serif';
    ctx.fillStyle = 'rgba(0,212,180,0.8)';
    ctx.fillText('Template', 30, midY - 36);
    ctx.fillStyle = 'rgba(58,143,255,0.8)';
    ctx.fillText('Template', 30, midY + 46);
    ctx.fillStyle = 'rgba(16,185,129,0.8)';
    ctx.fillText('New strand', rightEnd - 68, midY - spread - 12);

    // Fork label
    ctx.fillStyle = 'rgba(200,200,200,0.6)';
    ctx.font = '600 10px Syne, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Replication Fork', forkX, midY + 65);
    ctx.textAlign = 'left';

    // Helicase dot at fork
    ctx.beginPath();
    ctx.arc(forkX, midY, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#f59e0b';
    ctx.globalAlpha = 0.9;
    ctx.fill();
    ctx.globalAlpha = 1;

    t += 0.4;
    requestAnimationFrame(draw);
  }

  draw();
}

// ===== COUNTER ANIMATIONS =====
function initCounterAnimations() {
  const counters = document.querySelectorAll('.fact-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = target / 40;
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current);
          if (current >= target) clearInterval(interval);
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ===== QUIZ =====
const quizData = [
  {
    q: "What is the complementary base pair of Adenine (A) in DNA?",
    opts: ["Guanine", "Cytosine", "Thymine", "Uracil"],
    correct: 2
  },
  {
    q: "How many hydrogen bonds connect a Guanine-Cytosine base pair?",
    opts: ["1", "2", "3", "4"],
    correct: 2
  },
  {
    q: "What is the shape of the DNA molecule?",
    opts: ["Single helix", "Triple helix", "Double helix", "Z-form only"],
    correct: 2
  },
  {
    q: "Which sugar is found in DNA?",
    opts: ["Ribose", "Glucose", "Fructose", "Deoxyribose"],
    correct: 3
  },
  {
    q: "Who proposed the double helix model of DNA in 1953?",
    opts: ["Mendel & Darwin", "Watson & Crick", "Franklin & Wilkins", "Chargaff & Avery"],
    correct: 1
  },
  {
    q: "What enzyme unwinds the DNA double helix during replication?",
    opts: ["Primase", "Ligase", "Helicase", "Topoisomerase II"],
    correct: 2
  },
  {
    q: "What is the direction of DNA synthesis by DNA Polymerase?",
    opts: ["3'→5'", "5'→3'", "Both directions equally", "Random direction"],
    correct: 1
  },
  {
    q: "What percentage of DNA do any two humans share?",
    opts: ["~75%", "~90%", "~95%", "~99.9%"],
    correct: 3
  }
];

function initQuiz() {
  const container = document.getElementById('quizContainer');
  renderQuiz(container);
}

function renderQuiz(container) {
  container.innerHTML = '';
  
  const form = document.createElement('div');
  form.className = 'quiz-form';

  quizData.forEach((item, qi) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'quiz-question';
    qDiv.innerHTML = `
      <div class="quiz-q-text">
        <span class="q-num">${qi + 1}</span>
        <span>${item.q}</span>
      </div>
      <div class="quiz-options">
        ${item.opts.map((opt, oi) => `
          <label class="quiz-opt" data-qi="${qi}" data-oi="${oi}">
            <input type="radio" name="q${qi}" value="${oi}" />
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
    `;
    form.appendChild(qDiv);
  });

  const submitBtn = document.createElement('button');
  submitBtn.className = 'quiz-submit';
  submitBtn.textContent = 'Submit Answers';
  submitBtn.addEventListener('click', () => gradeQuiz(container));

  form.appendChild(submitBtn);
  container.appendChild(form);

  // Click-to-select behavior
  container.querySelectorAll('.quiz-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const qi = opt.dataset.qi;
      container.querySelectorAll(`[data-qi="${qi}"]`).forEach(o => o.style.background = '');
      opt.style.borderColor = 'var(--accent-blue)';
      const radio = opt.querySelector('input');
      radio.checked = true;
    });
  });
}

function gradeQuiz(container) {
  let score = 0;
  let answered = 0;

  quizData.forEach((item, qi) => {
    const selected = container.querySelector(`input[name="q${qi}"]:checked`);
    const opts = container.querySelectorAll(`[data-qi="${qi}"]`);

    if (selected) {
      answered++;
      const val = parseInt(selected.value);
      if (val === item.correct) {
        score++;
        opts[val].classList.add('correct');
      } else {
        opts[val].classList.add('wrong');
        opts[item.correct].classList.add('correct');
      }
    } else {
      // Mark correct for unanswered
      opts[item.correct].classList.add('correct');
    }

    opts.forEach(o => o.style.cursor = 'default');
    opts.forEach(o => o.style.pointerEvents = 'none');
  });

  container.querySelector('.quiz-submit')?.remove();

  const resultDiv = document.createElement('div');
  resultDiv.className = 'quiz-result reveal';
  const pct = Math.round((score / quizData.length) * 100);
  let msg = pct >= 80 ? '🎉 Excellent! You have a strong grasp of DNA structure!' :
            pct >= 60 ? '👍 Good work! Review the sections you missed.' :
            '📚 Keep studying — revisit the sections above!';

  resultDiv.innerHTML = `
    <div class="score-big">${score}/${quizData.length}</div>
    <p>${pct}% correct — ${msg}</p>
    <button class="quiz-retry" onclick="document.getElementById('quizContainer').innerHTML=''; initQuiz()">
      <i class="fas fa-redo"></i> Retry Quiz
    </button>
  `;
  container.appendChild(resultDiv);

  setTimeout(() => resultDiv.classList.add('visible'), 50);
}

// ===== SET CURRENT YEAR =====
function setYear() {
  const el = document.getElementById('yearSpan');
  if (el) el.textContent = new Date().getFullYear();
}