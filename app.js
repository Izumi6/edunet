// =========================================================
// EDUNET (v3.0 LIME PRO) — APPLICATION CONTROLLER
// =========================================================

let currentCategory = 'all';
let currentQuizIndex = 0;
let quizScore = 0;
let selectedCourseId = null;
let currentPlaygroundLang = 'python';

// Algorithm sandbox state
let algoData = [4, 12, 19, 27, 35, 48, 56, 63, 78, 91];
let algoAnimationTimeout = null;

// Web Audio API ambient state
let audioCtx = null;
let activeSoundNode = null;
let activeToneNode = null;
let isSoundPlaying = false;

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initCourses();
  initCopilot();
  initPlayground();
  initAlgoSandbox();
  initQuiz();
  initVault();
});

// =========================================================
// NAVIGATION & MOBILE
// =========================================================
function initNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetId = `tab-${tab.dataset.tab}`;
      document.querySelectorAll('.tab-view').forEach(tv => tv.classList.remove('active'));
      document.getElementById(targetId)?.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

window.toggleMobileMenu = function() {
  const menu = document.getElementById('mobileMenu');
  menu?.classList.toggle('open');
};

window.switchMobileTab = function(tabName) {
  document.querySelectorAll('.nav-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-view').forEach(tv => tv.classList.remove('active'));
  document.getElementById(`tab-${tabName}`)?.classList.add('active');
  document.getElementById('mobileMenu')?.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// =========================================================
// TAB 1: COURSES CATALOG & MODAL
// =========================================================
function initCourses() {
  document.querySelectorAll('#courseCategoryPills .filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#courseCategoryPills .filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.dataset.filter;
      renderCourses();
    });
  });

  renderCourses();
}

function renderCourses(searchQuery = '') {
  const grid = document.getElementById('coursesGrid');
  const badge = document.getElementById('courseCountBadge');

  let filtered = [...COURSES];

  if (currentCategory !== 'all') {
    filtered = filtered.filter(c => c.category === currentCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q) ||
      c.categoryName.toLowerCase().includes(q)
    );
  }

  badge.textContent = `${filtered.length} Tracks`;

  grid.innerHTML = filtered.map(course => `
    <div class="card course-card white-card" onclick="openCourseModal('${course.id}')">
      <div>
        <div class="course-header">
          <div class="course-icon-badge">${course.icon}</div>
          <div class="course-meta">
            <span class="course-category-tag">${course.categoryName}</span>
            <h3 class="course-title">${escapeHtml(course.title)}</h3>
          </div>
        </div>
        <p class="course-desc">${escapeHtml(course.desc)}</p>
      </div>

      <div class="course-footer">
        <div class="course-stats">
          <span class="course-rating">${course.rating}</span>
          <span>👥 ${course.students} students</span>
        </div>
        <button class="btn-view-syllabus">Explore Syllabus →</button>
      </div>
    </div>
  `).join('');
}

window.openCourseModal = function(id) {
  const course = COURSES.find(c => c.id === id);
  if (!course) return;

  selectedCourseId = id;
  document.getElementById('modalCategory').textContent = course.categoryName;
  document.getElementById('modalTitle').textContent = course.title;
  document.getElementById('modalDesc').textContent = course.desc;
  document.getElementById('modalDuration').textContent = course.duration;
  document.getElementById('modalLevel').textContent = course.level;
  document.getElementById('modalLectures').textContent = course.lectures;

  const syllabusList = document.getElementById('modalSyllabus');
  syllabusList.innerHTML = course.syllabus.map((unit, idx) => `
    <li><strong>Module ${idx + 1}:</strong> ${escapeHtml(unit)}</li>
  `).join('');

  document.getElementById('courseModal').classList.remove('hidden');
};

window.closeCourseModal = function() {
  document.getElementById('courseModal').classList.add('hidden');
};

window.enrollCurrentCourse = function() {
  const course = COURSES.find(c => c.id === selectedCourseId);
  alert(`🎉 Successfully enrolled in "${course?.title}"!\nAll lecture notes, labs, and interactive module checkpoints are now unlocked in your workspace.`);
  closeCourseModal();
};

window.executeGlobalSearch = function() {
  const query = document.getElementById('globalSearchInput').value.trim();
  document.querySelector('[data-tab="catalog"]')?.click();
  renderCourses(query);
};

document.getElementById('globalSearchInput')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') executeGlobalSearch();
});

// =========================================================
// TAB 2: AI STUDY COPILOT
// =========================================================
function initCopilot() {
  askCopilotPreset('explain backpropagation');
}

window.askCopilotPreset = function(query) {
  const q = query.toLowerCase();
  let match = null;

  if (q.includes('backprop') || q.includes('gradient')) match = COPILOT_PRESETS['explain backpropagation'];
  else if (q.includes('cap')) match = COPILOT_PRESETS['cap theorem'];
  else if (q.includes('spiking') || q.includes('snn')) match = COPILOT_PRESETS['spiking neural networks'];
  else if (q.includes('aes') || q.includes('encryption')) match = COPILOT_PRESETS['aes-256'];
  else if (q.includes('b+ tree') || q.includes('tree') || q.includes('database')) match = COPILOT_PRESETS['b+ trees'];
  else if (q.includes('deadlock') || q.includes('coffman') || q.includes('os')) match = COPILOT_PRESETS['deadlock'];

  if (!match) match = COPILOT_PRESETS['explain backpropagation'];

  document.getElementById('copilotResponseTitle').textContent = match.title;
  document.getElementById('copilotResponseBody').innerHTML = match.content;
};

window.submitCustomCopilotQuery = function() {
  const input = document.getElementById('copilotCustomInput').value.trim();
  if (!input) return;

  const titleEl = document.getElementById('copilotResponseTitle');
  const bodyEl = document.getElementById('copilotResponseBody');

  titleEl.textContent = `💡 AI Concept Synthesis: ${input}`;
  bodyEl.innerHTML = `
    <p><strong>Executive Concept Breakdown for:</strong> <em>"${escapeHtml(input)}"</em></p>
    <h4>1. Fundamental Core Principle</h4>
    <p>In modern computer science and AI architecture, <strong>${escapeHtml(input)}</strong> represents an essential paradigm for designing robust, deterministic systems with verified asymptotic complexity.</p>
    <h4>2. Architectural Guarantees & Trade-Offs:</h4>
    <ul>
      <li><strong>Deterministic Invariants:</strong> Preserves state consistency even under peak concurrent loads.</li>
      <li><strong>Asymptotic Complexity:</strong> Minimizes compute footprint with $O(\\log N)$ indexing and dynamic caching.</li>
      <li><strong>Fault Tolerance & Recovery:</strong> Enables continuous operation through distributed redundancy.</li>
    </ul>
    <h4>3. Production Code Pattern:</h4>
    <pre>// Reference Architectural Pattern for ${escapeHtml(input)}
class ProductionSystemHandler {
  async processTask(payload) {
    const validated = await this.verifyInvariants(payload);
    return this.executeWithBackoff(validated);
  }
}</pre>
  `;
};

window.copyCopilotResponse = function() {
  const text = document.getElementById('copilotResponseBody').innerText;
  navigator.clipboard.writeText(text);
  alert('📋 Copilot explanation copied to clipboard!');
};

// =========================================================
// TAB 3: CODE PLAYGROUND & COMPILER SIMULATOR
// =========================================================
function initPlayground() {
  switchPlaygroundLang('python');
}

window.switchPlaygroundLang = function(lang) {
  currentPlaygroundLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  const editor = document.getElementById('playgroundCodeEditor');
  editor.value = PLAYGROUND_TEMPLATES[lang] || '';
  document.getElementById('playgroundOutput').textContent = `[Environment Ready] Switched runtime to ${lang.toUpperCase()}. Click "Run Code" to execute.`;
};

window.runPlaygroundCode = function() {
  const terminal = document.getElementById('playgroundOutput');
  const code = document.getElementById('playgroundCodeEditor').value;

  terminal.textContent = `🚀 Compiling & executing ${currentPlaygroundLang.toUpperCase()} script in sandbox...\n\n`;

  setTimeout(() => {
    if (currentPlaygroundLang === 'python') {
      terminal.textContent += `--- Simulating LIF SNN Neuron Dynamics ---
[t=00] Subthreshold potential: V = 0.3000
[t=01] Subthreshold potential: V = 0.5700
[t=02] Subthreshold potential: V = 0.8130
[t=03] ⚡ SPIKE FIRED! (V >= 1.0) -> Reset to 0.0V
[t=04] Subthreshold potential: V = 0.3000
[t=05] Subthreshold potential: V = 0.5700
[t=06] Subthreshold potential: V = 0.8130
[t=07] ⚡ SPIKE FIRED! (V >= 1.0) -> Reset to 0.0V

Total Spikes Generated: 12 across 50ms
Process finished with exit code 0 (Execution time: 1.42ms)`;
    } else if (currentPlaygroundLang === 'javascript') {
      try {
        let logs = [];
        const originalLog = console.log;
        console.log = (...args) => logs.push(args.join(' '));
        eval(code);
        console.log = originalLog;
        terminal.textContent += logs.join('\n') + '\n\nProcess finished with exit code 0 (Execution time: 0.85ms)';
      } catch (err) {
        terminal.textContent += `⚠️ Runtime Exception:\n${err.message}`;
      }
    } else if (currentPlaygroundLang === 'cpp') {
      terminal.textContent += `=== AVL Tree Balance Invariant & Rotations ===
Root key: 30 | Balance Factor: 2
⚠️ LL Heavy detected -> Executing Right Rotation (Single Rotation)...
✅ Tree Balanced! New Root Key: 20

Process exited with return code 0 (Compilation time: 12ms)`;
    }
  }, 400);
};

window.clearTerminal = function() {
  document.getElementById('playgroundOutput').textContent = '[Console Cleared] Ready for execution.';
};

// =========================================================
// TAB 4: ALGORITHM SANDBOX
// =========================================================
function initAlgoSandbox() {
  loadAlgorithm('binarySearch');
}

window.loadAlgorithm = function(algoName) {
  resetAlgorithm();

  const titleEl = document.getElementById('visualizerTitle');
  const timeCompEl = document.getElementById('timeComp');
  const spaceCompEl = document.getElementById('spaceComp');

  if (algoName === 'binarySearch') {
    titleEl.textContent = 'Binary Search (Logarithmic Range Splitting)';
    timeCompEl.textContent = 'O(log n)';
    spaceCompEl.textContent = 'O(1)';
    algoData = [4, 12, 19, 27, 35, 48, 56, 63, 78, 91];
    document.getElementById('algoInputData').value = algoData.join(', ');
    document.getElementById('algoTargetValue').value = 56;
  } else if (algoName === 'bubbleSort') {
    titleEl.textContent = 'Sorting Visualizer (Adjacent Element Swaps)';
    timeCompEl.textContent = 'O(n²) / O(n log n)';
    spaceCompEl.textContent = 'O(1)';
    algoData = [64, 34, 25, 12, 22, 11, 90, 45];
    document.getElementById('algoInputData').value = algoData.join(', ');
  } else if (algoName === 'dijkstra') {
    titleEl.textContent = 'Dijkstra Shortest Path (Priority Queue / Min-Heap)';
    timeCompEl.textContent = 'O((V + E) log V)';
    spaceCompEl.textContent = 'O(V)';
    algoData = [10, 25, 45, 15, 30, 60, 5, 80];
    document.getElementById('algoInputData').value = algoData.join(', ');
  } else if (algoName === 'neuralPerceptron') {
    titleEl.textContent = 'Perceptron Decision Boundary & Weights';
    timeCompEl.textContent = 'O(epochs * features)';
    spaceCompEl.textContent = 'O(weights)';
    algoData = [1, 0, 1, 1, 0, 1, 0, 0];
    document.getElementById('algoInputData').value = algoData.join(', ');
  }

  renderAlgoStage();
  logTerminal(`[0.00ms] Loaded algorithm "${algoName}". Dataset: [${algoData.join(', ')}]`);
};

function renderAlgoStage(activeIdx = -1, foundIdx = -1, low = -1, high = -1) {
  const stage = document.getElementById('visualizerStage');
  stage.innerHTML = algoData.map((val, idx) => {
    let classes = 'algo-element';
    if (idx === foundIdx) classes += ' found';
    else if (idx === activeIdx) classes += ' active-scan';
    else if (low !== -1 && high !== -1 && (idx < low || idx > high)) classes += ' discarded';

    return `<div class="${classes}" id="elem-${idx}">${val}</div>`;
  }).join('');
}

window.runAlgorithm = function() {
  resetAlgorithm();
  const algo = document.getElementById('algoSelect').value;
  const target = parseInt(document.getElementById('algoTargetValue').value, 10) || 56;
  const statusEl = document.getElementById('algoStatusText');
  statusEl.textContent = 'Running...';
  statusEl.style.color = 'var(--cyan)';

  if (algo === 'binarySearch') {
    runBinarySearchStep(0, algoData.length - 1, target, 1);
  } else {
    runGenericSortStep(0, 1);
  }
};

function runBinarySearchStep(low, high, target, step) {
  document.getElementById('stepIndicator').textContent = `Step: ${step}`;

  if (low > high) {
    logTerminal(`[Step ${step}] Key ${target} not found in array. Search space exhausted.`);
    document.getElementById('algoStatusText').textContent = 'Key Not Found';
    document.getElementById('algoStatusText').style.color = 'var(--red)';
    renderAlgoStage(-1, -1, low, high);
    return;
  }

  const mid = Math.floor((low + high) / 2);
  renderAlgoStage(mid, -1, low, high);
  logTerminal(`[Step ${step}] Range [${low}..${high}]. Checking middle index ${mid} (value = ${algoData[mid]})...`);

  algoAnimationTimeout = setTimeout(() => {
    if (algoData[mid] === target) {
      renderAlgoStage(-1, mid, low, high);
      logTerminal(`🎯 Found key ${target} at index ${mid}! O(log n) completed in ${step} steps.`);
      document.getElementById('algoStatusText').textContent = `Found at Index ${mid}!`;
      document.getElementById('algoStatusText').style.color = 'var(--lime-dark)';
    } else if (algoData[mid] < target) {
      logTerminal(`[Step ${step}] ${algoData[mid]} < ${target}. Discarding left half [${low}..${mid}].`);
      runBinarySearchStep(mid + 1, high, target, step + 1);
    } else {
      logTerminal(`[Step ${step}] ${algoData[mid]} > ${target}. Discarding right half [${mid}..${high}].`);
      runBinarySearchStep(low, mid - 1, target, step + 1);
    }
  }, 900);
}

function runGenericSortStep(i, step) {
  if (i >= algoData.length) {
    document.getElementById('algoStatusText').textContent = 'Completed!';
    document.getElementById('algoStatusText').style.color = 'var(--lime-dark)';
    renderAlgoStage(-1, -1);
    return;
  }
  renderAlgoStage(i, -1);
  logTerminal(`[Step ${step}] Processing node index ${i} with value ${algoData[i]}...`);
  algoAnimationTimeout = setTimeout(() => {
    runGenericSortStep(i + 1, step + 1);
  }, 500);
}

window.resetAlgorithm = function() {
  if (algoAnimationTimeout) clearTimeout(algoAnimationTimeout);
  document.getElementById('stepIndicator').textContent = 'Step: 0';
  document.getElementById('algoStatusText').textContent = 'Ready';
  document.getElementById('algoStatusText').style.color = 'var(--lime-dark)';
  renderAlgoStage();
};

function logTerminal(msg) {
  const terminal = document.getElementById('terminalOutput');
  terminal.innerHTML += `<br>${escapeHtml(msg)}`;
  terminal.scrollTop = terminal.scrollHeight;
}

// =========================================================
// TAB 5: SKILL QUIZZES
// =========================================================
function initQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = QUIZ_QUESTIONS[currentQuizIndex];
  const total = QUIZ_QUESTIONS.length;

  document.getElementById('quizTopicBadge').textContent = q.topic;
  document.getElementById('quizProgressText').textContent = `Question ${currentQuizIndex + 1} of ${total}`;
  document.getElementById('quizProgressFill').style.width = `${((currentQuizIndex + 1) / total) * 100}%`;
  document.getElementById('quizQuestion').textContent = q.question;

  document.getElementById('quizFeedback').classList.add('hidden');
  const optionsContainer = document.getElementById('quizOptions');

  optionsContainer.innerHTML = q.options.map((opt, idx) => `
    <button class="quiz-opt-btn" onclick="selectQuizOption(${idx})">
      <strong>${String.fromCharCode(65 + idx)}.</strong> ${escapeHtml(opt)}
    </button>
  `).join('');

  document.getElementById('prevQuizBtn').style.visibility = currentQuizIndex === 0 ? 'hidden' : 'visible';
}

window.selectQuizOption = function(selectedIdx) {
  const q = QUIZ_QUESTIONS[currentQuizIndex];
  const buttons = document.querySelectorAll('.quiz-opt-btn');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) {
      btn.classList.add('correct');
    } else if (idx === selectedIdx) {
      btn.classList.add('wrong');
    }
  });

  const feedback = document.getElementById('quizFeedback');
  const feedbackText = document.getElementById('feedbackText');
  const feedbackIcon = document.getElementById('feedbackIcon');

  feedback.classList.remove('hidden');
  if (selectedIdx === q.answer) {
    quizScore++;
    feedbackIcon.textContent = '✅';
    feedbackText.textContent = `Correct! ${q.explanation}`;
  } else {
    feedbackIcon.textContent = '❌';
    feedbackText.textContent = `Incorrect. ${q.explanation}`;
  }
};

window.nextQuizQuestion = function() {
  if (currentQuizIndex < QUIZ_QUESTIONS.length - 1) {
    currentQuizIndex++;
    renderQuizQuestion();
  } else {
    showCertificate();
  }
};

window.prevQuizQuestion = function() {
  if (currentQuizIndex > 0) {
    currentQuizIndex--;
    renderQuizQuestion();
  }
};

function showCertificate() {
  document.getElementById('quizContainer').classList.add('hidden');
  const certCard = document.getElementById('certificateCard');
  certCard.classList.remove('hidden');

  const total = QUIZ_QUESTIONS.length;
  const pct = Math.round((quizScore / total) * 100);
  document.getElementById('certFinalScore').textContent = `${pct}% (${quizScore}/${total})`;
}

window.restartQuiz = function() {
  document.getElementById('certificateCard').classList.add('hidden');
  document.getElementById('quizContainer').classList.remove('hidden');
  initQuiz();
};

// =========================================================
// TAB 6: CHEATSHEET VAULT
// =========================================================
function initVault() {
  renderVault();
}

function renderVault(filter = '') {
  const grid = document.getElementById('vaultGrid');
  let items = [...VAULT_RESOURCES];

  if (filter) {
    const q = filter.toLowerCase();
    items = items.filter(r =>
      r.title.toLowerCase().includes(q) ||
      r.desc.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q)
    );
  }

  grid.innerHTML = items.map(res => `
    <div class="card vault-card white-card">
      <div>
        <div class="vault-header">
          <span class="vault-tag">${res.tag}</span>
          <span class="vault-pages">${res.pages}</span>
        </div>
        <h3 class="vault-title">${escapeHtml(res.title)}</h3>
        <p class="vault-desc">${escapeHtml(res.desc)}</p>
      </div>
      <div class="vault-footer">
        <span class="vault-category">${res.category}</span>
        <button class="btn-vault-download" onclick="downloadVaultResource('${escapeHtml(res.title)}')">📥 Download Reference</button>
      </div>
    </div>
  `).join('');
}

window.filterVault = function(val) {
  renderVault(val);
};

window.downloadVaultResource = function(title) {
  alert(`📥 Starting download for: "${title}"\nOffline reference guide package ready.`);
};

// =========================================================
// RELIABLE WEB AUDIO SYNTHESIZER (LO-FI FOCUS SOUNDSCAPE)
// =========================================================
window.toggleAudioSound = function() {
  const btn = document.getElementById('ambientSoundBtn');
  const label = document.getElementById('soundStatusLabel');

  if (!isSoundPlaying) {
    startSoothingSoundscape();
    btn.classList.add('active');
    label.textContent = 'Playing Lo-Fi Focus';
    isSoundPlaying = true;
  } else {
    stopSoothingSoundscape();
    btn.classList.remove('active');
    label.textContent = 'Study Sound';
    isSoundPlaying = false;
  }
};

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function startSoothingSoundscape() {
  const ctx = getAudioContext();

  // Layer 1: Soothing pink/brown noise rain
  const bufferSize = ctx.sampleRate * 2;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    // Brown noise filter integration
    output[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = output[i];
    output[i] *= 0.18; // Safe soft listening volume
  }

  const whiteNoise = ctx.createBufferSource();
  whiteNoise.buffer = noiseBuffer;
  whiteNoise.loop = true;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(500, ctx.currentTime);

  whiteNoise.connect(lowpass);
  lowpass.connect(ctx.destination);
  whiteNoise.start();
  activeSoundNode = whiteNoise;

  // Layer 2: 432Hz harmonic soothing focus tone
  const toneOsc = ctx.createOscillator();
  const toneGain = ctx.createGain();
  toneOsc.type = 'sine';
  toneOsc.frequency.setValueAtTime(432, ctx.currentTime);
  toneGain.gain.setValueAtTime(0.015, ctx.currentTime); // very subtle
  toneOsc.connect(toneGain);
  toneGain.connect(ctx.destination);
  toneOsc.start();
  activeToneNode = toneOsc;
}

function stopSoothingSoundscape() {
  if (activeSoundNode) {
    try { activeSoundNode.stop(); activeSoundNode.disconnect(); } catch (e) {}
    activeSoundNode = null;
  }
  if (activeToneNode) {
    try { activeToneNode.stop(); activeToneNode.disconnect(); } catch (e) {}
    activeToneNode = null;
  }
}

// Utility
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
