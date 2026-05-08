const DIFF_LEVELS = [
  { id: 'beginner', label: 'Beginner', stars: 1, desc: 'Start with the basics',      icon: '🔬', iconBg: 'linear-gradient(135deg, #d4fc79, #96e6a1)', starColor: '#16a34a' },
  { id: 'easy',     label: 'Easy',     stars: 2, desc: 'Build your knowledge',       icon: '⚛️',  iconBg: 'linear-gradient(135deg, #84fab0, #8fd3f4)', starColor: '#0ea5e9' },
  { id: 'medium',   label: 'Medium',   stars: 3, desc: 'Apply and connect concepts', icon: '🧪', iconBg: 'linear-gradient(135deg, #ffecd2, #fcb69f)', starColor: '#f97316' },
  { id: 'hard',     label: 'Hard',     stars: 4, desc: 'Solve complex problems',     icon: '🧬', iconBg: 'linear-gradient(135deg, #a8edea, #fed6e3)', starColor: '#ec4899' }
];

function getDifficultyKey() {
  const d = new Date();
  return `scipulse_difficulty_${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function selectDifficultyAndGo(url) {
  const saved = localStorage.getItem(getDifficultyKey());
  if (saved) {
    window.location.href = url;
  } else {
    showDifficultyModal(diff => {
      localStorage.setItem(getDifficultyKey(), diff);
      window.location.href = url;
    });
  }
  return false;
}

function renderDifficultyBadge(el, difficulty) {
  const level = DIFF_LEVELS.find(l => l.id === difficulty);
  if (!level) return;
  el.textContent = level.label + ' · ' + '★'.repeat(level.stars) + '☆'.repeat(4 - level.stars);
  el.classList.add('diff-' + difficulty);
}

function getDailyPuzzle(allPuzzles, difficulty) {
  const pool = allPuzzles.filter(p => p.difficulty === difficulty);
  if (!pool.length) return allPuzzles[0];
  const epoch = new Date(2024, 0, 1);
  const days  = Math.floor((new Date() - epoch) / 86400000);
  return pool[((days % pool.length) + pool.length) % pool.length];
}

function getPuzzleDateKey(subject, difficulty) {
  const d = new Date();
  return `scipulse_${subject}_${difficulty}_${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function showDifficultyModal(onSelect) {
  const overlay = document.createElement('div');
  overlay.id = 'diff-modal-overlay';

  const optionsHtml = DIFF_LEVELS.map(l => `
    <button class="diff-option" data-diff="${l.id}" type="button">
      <div class="diff-icon-circle" style="background:${l.iconBg};">${l.icon}</div>
      <div class="diff-option-text">
        <span class="diff-option-label">${l.label}</span>
        <span class="diff-option-desc">${l.desc}</span>
        <span class="diff-stars" style="color:${l.starColor};">${'★'.repeat(l.stars)}${'☆'.repeat(4 - l.stars)}</span>
      </div>
    </button>
  `).join('');

  overlay.innerHTML = `
    <div class="diff-modal-card">
      <button class="diff-modal-close" type="button" aria-label="Close">&#10005;</button>
      <div class="diff-modal-header">
        <p class="diff-modal-title">Choose Your Difficulty</p>
        <p class="diff-modal-sub">Pick a challenge level and start exploring new possibilities</p>
      </div>
      <div class="diff-options">${optionsHtml}</div>
    </div>
  `;

  overlay.querySelector('.diff-modal-close').addEventListener('click', () => {
    overlay.classList.add('diff-modal-out');
    setTimeout(() => overlay.remove(), 220);
  });

  overlay.querySelectorAll('.diff-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const diff = btn.dataset.diff;
      overlay.classList.add('diff-modal-out');
      setTimeout(() => { overlay.remove(); onSelect(diff); }, 220);
    });
  });

  document.body.appendChild(overlay);
}
