/* ==========================================================================
   Ranjit Kumar K J — portfolio
   Vanilla JS, no dependencies. Sections:
     1. data        4. terminal         7. skills x-ref
     2. utils       5. command palette  8. metrics / reveal / nav
     3. theme       6. pipeline + tabs  9. boot
   ========================================================================== */
(() => {
  'use strict';

  /* ─────────────────────────── 1. data ─────────────────────────── */
  const PROFILE = {
    name: 'Ranjit Kumar K J',
    email: 'ranjitkumarrr14@gmail.com',
    github: 'https://github.com/Ranjit1407',
    linkedin: 'https://www.linkedin.com/in/ranjit-kumar-33799125b',
    resume: 'Ranjit_Kumar_KJ_Resume.pdf',
  };

  const WORK = {
    primesoft: { label: 'Primesoft · scraping platform', href: '#xp-primesoft' },
    '3edge': { label: '3Edge · RAG pipeline', href: '#xp-3edge' },
    specforge: { label: 'specforge/', href: '#projects', repo: 'specforge' },
    churn: { label: 'churn-prediction/', href: '#projects', repo: 'churn' },
    saas: { label: 'inventory-billing-saas/', href: '#projects', repo: 'saas' },
    cohort: { label: 'cohort-ltv-analysis/', href: '#projects', repo: 'cohort' },
  };

  // skill -> where it's used. Empty array = listed skill without a showcased project.
  // `note` covers skills evidenced by coursework/certifications instead.
  const SKILLS = [
    { group: 'languages', items: [
      ['Python', ['primesoft', '3edge', 'specforge', 'churn', 'cohort']], ['Java', [], 'Advanced Java (FITA)'],
      ['C++', [], 'IIT Bombay certification — 80%'], ['C', [], 'IIT Bombay certification — 85%'],
      ['SQL', ['3edge', 'saas', 'cohort']], ['JavaScript', ['primesoft', 'churn', 'saas']],
      ['HTML', ['primesoft', 'churn', 'saas']], ['CSS', ['primesoft', 'churn', 'saas']],
    ]},
    { group: 'backend_web', items: [
      ['FastAPI', ['primesoft', 'specforge', 'churn']], ['Django', ['saas']], ['Django REST Framework', ['saas']],
      ['React.js', ['primesoft', 'churn', 'saas']], ['Vite', ['primesoft']],
      ['REST APIs', ['primesoft', 'specforge', 'churn', 'saas']], ['Pydantic', ['specforge']], ['SQLAlchemy', []],
      ['Celery', ['primesoft']], ['Redis', ['primesoft']], ['Server-Sent Events', ['primesoft']],
    ]},
    { group: 'ai_ml', items: [
      ['Machine Learning', ['3edge', 'churn']], ['Generative AI', ['primesoft', '3edge', 'specforge']],
      ['LLMs', ['primesoft', '3edge', 'specforge']], ['RAG', ['primesoft', '3edge', 'specforge']],
      ['Multi-Agent Systems', ['specforge']], ['LLM Agents', ['specforge']],
      ['Prompt Engineering', ['primesoft', '3edge', 'specforge']], ['NLP', []], ['spaCy', []],
      ['scikit-learn', ['3edge', 'churn']], ['XGBoost', ['churn']], ['SHAP', ['churn']], ['Predictive Modeling', ['churn']],
      ['Vector Embeddings', ['3edge', 'specforge']], ['Semantic Search', ['3edge', 'specforge']],
      ['BM25 Hybrid Search', ['3edge', 'specforge']], ['Ollama', ['primesoft', '3edge', 'specforge']],
      ['OpenAI API', ['primesoft', 'specforge']],
    ]},
    { group: 'data_databases', items: [
      ['pandas', ['churn', 'cohort']], ['NumPy', ['churn']], ['PostgreSQL', ['3edge', 'saas', 'cohort']],
      ['pgvector', ['3edge']], ['MySQL', []], ['SQLite', []], ['ETL Pipelines', ['3edge', 'cohort']],
      ['Query Optimization', ['saas', 'cohort']], ['Window Functions', ['cohort']], ['Power BI', ['cohort']],
      ['Excel', []], ['Data Visualization', ['churn', 'cohort']],
    ]},
    { group: 'cloud_devops', items: [
      ['AWS EC2', ['saas']], ['AWS RDS', ['saas']], ['AWS S3', ['saas']], ['Git', ['primesoft', '3edge', 'saas']],
      ['GitHub', ['saas']], ['GitHub Actions', ['saas']], ['CI/CD', ['saas']], ['Linux', []],
    ]},
    { group: 'testing_automation', items: [
      ['pytest', ['primesoft']], ['Unit Testing', ['primesoft']], ['Playwright', ['primesoft']],
      ['BeautifulSoup', ['primesoft']], ['Web Scraping', ['primesoft']], ['UiPath (RPA)', []],
    ]},
    { group: 'cs_core', items: [
      ['Data Structures & Algorithms', []], ['OOP', []], ['Multithreading', []],
      ['Computer Networks', [], 'Cisco Networking Basics'],
    ]},
  ];

  // Primesoft — compliance-first scraping pipeline
  const SCRAPE_STAGES = [
    { id: 'comply', t: 'comply', s: 'robots.txt · ToS',
      d: 'Nothing is fetched until the compliance layer says yes: robots.txt directives and terms-of-service checks decide whether a page may be collected at all.',
      tags: ['robots.txt', 'terms of service'], log: 'robots.txt: parse & honour · tos: check' },
    { id: 'guard', t: 'guard', s: 'SSRF · rate limit',
      d: 'SSRF protection rejects requests aimed at internal or private addresses, and a rate limiter backs off on HTTP 429 so a target is never hammered.',
      tags: ['SSRF protection', 'HTTP 429', 'rate limiting'], log: 'ssrf: block private ranges · ratelimit: backoff on 429' },
    { id: 'fetch', t: 'fetch', s: 'Playwright · BS4',
      d: 'Pages are rendered and parsed with Playwright and BeautifulSoup, with Celery and Redis running the job in the background while Server-Sent Events stream live progress to the dashboard.',
      tags: ['Playwright', 'BeautifulSoup', 'Celery', 'Redis', 'SSE'], log: 'playwright: render · bs4: parse dom · sse: stream progress' },
    { id: 'chunk', t: 'chunk', s: 'RAG chunking',
      d: 'Long pages are chunked and retrieved rather than truncated, so the model sees the passages that matter instead of the first few kilobytes.',
      tags: ['RAG', 'chunking', 'retrieval'], log: 'rag: chunk long page → retrieve top-k' },
    { id: 'extract', t: 'extract', s: 'LLM → schema',
      d: 'An LLM turns the page into structured records against a schema, with multi-provider fallback across Ollama, OpenAI, Gemini and OpenRouter when a provider is slow or unavailable.',
      tags: ['Ollama', 'OpenAI', 'Gemini', 'OpenRouter'], log: 'llm: page → structured records (fallback chain armed)' },
    { id: 'ground', t: 'ground', s: 'fact verification',
      d: 'A grounding step checks every extracted fact back against its source. Anything the page does not actually say is dropped — this is what keeps hallucinations out of the dataset.',
      tags: ['grounding', 'source verification'], log: 'grounding: verify each fact vs source · drop unsupported' },
    { id: 'redact', t: 'redact', s: 'Presidio PII',
      d: 'Microsoft Presidio redacts personally identifiable information before anything is written out, closing the governance loop the run opened with.',
      tags: ['Microsoft Presidio', 'PII redaction'], log: 'presidio: detect & redact pii' },
  ];

  // 3Edge — RAG question-generation pipeline
  const RAG_STAGES = [
    { id: 'ingest', t: 'ingest', s: 'Docling · OCR',
      d: 'Uploaded documents from education and corporate clients are parsed with Docling; Tesseract OCR handles scanned pages so image-only content is not lost.',
      tags: ['Docling', 'Tesseract OCR'], log: 'docling: parse layout & text · tesseract: OCR scanned pages' },
    { id: 'embed', t: 'embed', s: 'embeddings → pgvector',
      d: 'Content is embedded and stored in PostgreSQL with the pgvector extension — one database for both relational data and vectors.',
      tags: ['embeddings', 'PostgreSQL', 'pgvector'], log: 'encode chunks → pgvector' },
    { id: 'retrieve', t: 'retrieve', s: 'hybrid + RRF',
      d: 'Hybrid semantic search: dense retrieval over pgvector and sparse BM25 keyword retrieval, merged with Reciprocal Rank Fusion so neither signal dominates.',
      tags: ['pgvector', 'BM25', 'Reciprocal Rank Fusion'], log: 'dense(pgvector) ∪ sparse(bm25) → rrf' },
    { id: 'coverage', t: 'coverage', s: 'KMeans',
      d: 'Coverage-aware retrieval: KMeans clustering (scikit-learn) spreads selection across the document so questions cover the material, not just the top-ranked passages.',
      tags: ['scikit-learn', 'KMeans'], log: 'kmeans: cluster → sample across clusters' },
    { id: 'generate', t: 'generate', s: 'Qwen3-VL-8B',
      d: 'A locally hosted LLM — Qwen3-VL-8B served through Ollama — generates structured questions from the retrieved context. No document leaves the machine.',
      tags: ['Ollama', 'Qwen3-VL-8B', 'structured output'], log: 'ollama/qwen3-vl-8b: structured generation' },
    { id: 'validate', t: 'validate', s: '5-stage gate',
      d: 'A five-stage validation layer checks every question before it moves on, covering grounding in the source, Bloom-taxonomy level classification, duplicate detection and JSON schema checks.',
      tags: ['grounding', 'Bloom level', 'dedupe', 'JSON schema'], log: 'grounding ✓  bloom-level ✓  dedupe ✓  schema ✓' },
    { id: 'review', t: 'review', s: 'human-in-loop',
      d: 'Only questions that pass validation reach a human reviewer, who has the final say before anything enters the question bank.',
      tags: ['human review'], log: 'queued for human review' },
  ];

  const ROLES = ['RAG pipelines', 'multi-agent LLM systems', 'ML models', 'REST APIs', 'full-stack apps', 'SQL analytics'];

  /* ─────────────────────────── 2. utils ─────────────────────────── */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
  };

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 1800);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast('✓ copied ' + text);
      return true;
    } catch (e) {
      toast(text);
      return false;
    }
  }

  function goTo(hash, repo) {
    if (repo) selectRepo(repo);
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', hash);
  }

  /* ─────────────────────────── 3. theme ─────────────────────────── */
  const root = document.documentElement;
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    store.set('theme', t);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === 'light' ? '#f6f7f9' : '#0a0c0f';
  }
  const themeMeta = $('meta[name="theme-color"]');
  if (themeMeta && root.getAttribute('data-theme') === 'light') themeMeta.content = '#f6f7f9';
  const toggleTheme = () => setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  $('#themeBtn').addEventListener('click', toggleTheme);

  /* ─────────────────────────── 4. terminal ─────────────────────────── */
  const tOut = $('#termOut');
  const tBody = $('#termBody');
  const tInput = $('#termInput');
  const tHist = [];
  let tHistIdx = -1;

  const line = (html = '', cls = '') => `<div class="line ${cls}">${html}</div>`;
  const cmdLink = (c) => `<button type="button" class="cmd-link" data-cmd="${esc(c)}">${esc(c)}</button>`;
  const pad = (s, n) => s + ' '.repeat(Math.max(1, n - s.length));

  function print(html) {
    tOut.insertAdjacentHTML('beforeend', html);
    tBody.scrollTop = tBody.scrollHeight;
  }

  const FILES = {
    'about.txt': 'about', 'experience.md': 'experience', 'projects/': 'projects', 'skills.json': 'skills',
    'education.json': 'education', 'certs.log': 'certs', 'contact.sh': 'contact', 'resume.pdf': 'resume',
  };

  const COMMANDS = {
    help: {
      d: 'list available commands',
      run: () => [
        line('available commands:', 'dim'),
        ...Object.entries(COMMANDS).filter(([, v]) => !v.hidden)
          .map(([k, v]) => line(`  ${cmdLink(k)}${' '.repeat(Math.max(1, 13 - k.length))}<span class="dim">${esc(v.d)}</span>`)),
        line(''),
        line('tip: <span class="blue">tab</span> autocompletes, <span class="blue">↑/↓</span> walks history.', 'dim'),
      ],
    },
    whoami: {
      d: 'who is this guy',
      run: () => [
        line(`<span class="ok">${PROFILE.name}</span>`),
        line('B.Tech CSE (AI & Robotics) · VIT Chennai · 2026'),
        line('Software Developer Intern @ Primesoft — AI web-scraping platform'),
        line('ex-3Edge — RAG pipeline for exam-question generation', 'dim'),
        line('open to: software engineering · AI/ML · data', 'dim'),
      ],
    },
    about: {
      d: 'short summary',
      run: () => [
        line('Software / AI-ML engineer with internship experience building full-stack and AI'),
        line('applications in Python — RAG pipelines, multi-agent LLM systems and ML models,'),
        line('shipped through FastAPI, Django and React.js on PostgreSQL and AWS.'),
        line(''),
        line('skilled in: REST APIs · RAG · LLM agents · ML (scikit-learn, XGBoost, SHAP) ·', 'dim'),
        line('            SQL analytics on PostgreSQL · pytest · AWS deployment', 'dim'),
      ],
    },
    experience: {
      d: 'work history',
      run: () => [
        line('<span class="ok">Software Developer Intern</span> @ Primesoft, Chennai'),
        line('  project: AI-powered, compliance-first web scraping platform', 'dim'),
        line('  ▸ FastAPI backend + React/Vite dashboard + CLI; LLMs turn pages into data'),
        line('  ▸ compliance gate first: robots.txt, ToS, rate limits (429), SSRF, PII redaction'),
        line('  ▸ grounding step verifies every extracted fact against its source'),
        line('  ▸ SSE live progress · Celery/Redis workers · 60+ pytest tests'),
        line(''),
        line('<span class="ok">Software Developer Intern</span> @ 3Edge, Chennai'),
        line('  project: AI-Assisted Question Bank Management (RAG)', 'dim'),
        line('  ▸ RAG pipeline that auto-generates exam questions from uploaded docs'),
        line('  ▸ Docling + Tesseract ingestion · pgvector + BM25 hybrid search (RRF)'),
        line('  ▸ KMeans coverage-aware retrieval · Qwen3-VL-8B via Ollama'),
        line('  ▸ five-stage validation before human review'),
        line(`  → ${cmdLink('pipeline')} or ${cmdLink('pipeline rag')} to watch one run`, 'dim'),
      ],
    },
    pipeline: {
      d: 'run a pipeline demo · pipeline [scrape|rag]',
      run: (args) => {
        const key = (args[0] || '').toLowerCase() === 'rag' ? 'rag' : 'scrape';
        runPipeline(key);
        const what = key === 'rag' ? '3Edge RAG pipeline' : 'Primesoft scraping pipeline';
        return [line(`▶ streaming the ${what} in the experience section…`, 'ok')];
      },
    },
    projects: {
      d: 'list projects · projects <n>',
      run: (args) => {
        const list = [
          ['specforge', 'SpecForge — AI Requirements Document Generator', '10 LLM agents · 21-section FRD'],
          ['churn', 'Customer Churn Prediction', '0.77 ROC-AUC · $1.9M at risk'],
          ['saas', 'Multi-Tenant Inventory & Billing SaaS', '~40% faster API'],
          ['cohort', 'Cohort Retention & LTV Analysis', '2.3× referral retention'],
        ];
        const n = parseInt(args[0], 10);
        if (n >= 1 && n <= list.length) {
          const key = list[n - 1][0];
          goTo('#projects', key);
          return [line(`opening ${WORK[key].label} …`, 'ok')];
        }
        return [
          ...list.map(([k, name, stat], i) => line(`  <span class="warn">[${i + 1}]</span> ${name}\n      <span class="dim">${stat}</span>`)),
          line(''),
          line(`open one: ${cmdLink('projects 1')}  ${cmdLink('projects 2')}  ${cmdLink('projects 3')}  ${cmdLink('projects 4')}`, 'dim'),
        ];
      },
    },
    skills: {
      d: 'tech stack · skills <group>',
      run: (args) => {
        const g = (args[0] || '').toLowerCase();
        const groups = g ? SKILLS.filter((x) => x.group.includes(g)) : SKILLS;
        if (!groups.length) return [line(`no group "${esc(g)}". groups: ${SKILLS.map((x) => x.group).join(', ')}`, 'err')];
        return groups.map((x) => line(`<span class="blue">${pad(x.group, 20)}</span>${x.items.map((i) => esc(i[0])).join(', ')}`));
      },
    },
    education: {
      d: 'degree & school',
      run: () => [
        line('{', 'dim'),
        line('  <span class="purple">"degree"</span>: <span class="blue">"B.Tech, Computer Science (AI & Robotics)"</span>,'),
        line('  <span class="purple">"school"</span>: <span class="blue">"Vellore Institute of Technology, Chennai"</span>,'),
        line('  <span class="purple">"period"</span>: <span class="blue">"Aug 2022 – May 2026"</span>,'),
        line('  <span class="purple">"cgpa"</span>: <span class="warn">8.38</span>'),
        line('}', 'dim'),
      ],
    },
    certs: {
      d: 'certifications & achievements',
      run: () => [
        'Microsoft Azure AI Fundamentals (AI-900)', 'AWS Cloud Practitioner (Udemy)', 'Cisco Networking Basics',
        'Advanced Java (FITA)', 'Data Science (FIIT)', 'IIT Bombay — Python 85%, C 85%, C++ 80%',
        'JEE Main — 97th percentile', 'Member, CODEYGEN Coding Club, VIT Chennai',
      ].map((c) => line(`  <span class="ok">✓</span> ${esc(c)}`)),
    },
    contact: {
      d: 'how to reach me',
      run: () => [
        line(`email     <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>`),
        line(`linkedin  <a href="${PROFILE.linkedin}" target="_blank" rel="noopener">linkedin.com/in/ranjit-kumar-33799125b</a>`),
        line(`github    <a href="${PROFILE.github}" target="_blank" rel="noopener">github.com/Ranjit1407</a>`),
        line(`→ ${cmdLink('copy email')}`, 'dim'),
      ],
    },
    copy: {
      d: 'copy email to clipboard', hidden: true,
      run: () => { copy(PROFILE.email); return [line('✓ email copied to clipboard', 'ok')]; },
    },
    resume: {
      d: 'open resume.pdf',
      run: () => { window.open(PROFILE.resume, '_blank', 'noopener'); return [line('opening resume.pdf …', 'ok')]; },
    },
    github: { d: 'open GitHub', run: () => { window.open(PROFILE.github, '_blank', 'noopener'); return [line('opening github.com/Ranjit1407 …', 'ok')]; } },
    linkedin: { d: 'open LinkedIn', run: () => { window.open(PROFILE.linkedin, '_blank', 'noopener'); return [line('opening LinkedIn …', 'ok')]; } },
    theme: {
      d: 'theme [light|dark]',
      run: (args) => {
        const t = args[0];
        if (t === 'light' || t === 'dark') setTheme(t); else toggleTheme();
        return [line(`theme → ${root.getAttribute('data-theme')}`, 'ok')];
      },
    },
    ls: {
      d: 'list files',
      run: () => [line(Object.keys(FILES).map((f) => f.endsWith('/') ? `<span class="blue">${f}</span>` : f).join('   '))],
    },
    cat: {
      d: 'cat <file>', hidden: true,
      run: (args) => {
        const f = args[0];
        if (!f) return [line('usage: cat <file>   (try ls)', 'warn')];
        const c = FILES[f] || FILES[f + '/'];
        return c ? COMMANDS[c].run([]) : [line(`cat: ${esc(f)}: No such file or directory`, 'err')];
      },
    },
    history: { d: 'command history', hidden: true, run: () => tHist.map((h, i) => line(`  ${String(i + 1).padStart(3)}  ${esc(h)}`)) },
    date: { d: 'current time (IST)', hidden: true, run: () => [line(new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST')] },
    pwd: { d: '', hidden: true, run: () => [line('/home/guest/ranjit')] },
    echo: { d: '', hidden: true, run: (args) => [line(esc(args.join(' ')))] },
    clear: { d: 'clear the screen', run: () => { tOut.innerHTML = ''; return []; } },
    sudo: {
      d: '', hidden: true,
      run: (args) => {
        if (args.join(' ').toLowerCase().startsWith('hire')) {
          return [
            line('[sudo] password for recruiter: ********', 'dim'),
            line('✓ permission granted. excellent decision.', 'ok'),
            line(`next step → <a href="mailto:${PROFILE.email}?subject=Let's%20talk">${PROFILE.email}</a>`),
          ];
        }
        return [line('guest is not in the sudoers file. This incident will be reported. 🙂', 'err')];
      },
    },
    rm: { d: '', hidden: true, run: () => [line('rm: nice try. this portfolio is read-only.', 'err')] },
    exit: { d: '', hidden: true, run: () => [line(`there is no exit. there is only ${cmdLink('contact')}.`, 'warn')] },
    vim: { d: '', hidden: true, run: () => [line('you are now trapped in vim. (kidding — type :q to leave. or don\'t.)', 'warn')] },
    ':q': { d: '', hidden: true, run: () => [line('see? not so bad.', 'ok')] },
  };
  COMMANDS.hire = { d: '', hidden: true, run: () => COMMANDS.sudo.run(['hire']) };

  function exec(raw, { echo = true } = {}) {
    const input = raw.trim();
    if (echo) print(line(`<span class="ok">guest@ranjit</span>:<span class="blue">~</span>$ ${esc(input)}`));
    if (!input) return;
    tHist.push(input);
    tHistIdx = tHist.length;
    const [name, ...args] = input.split(/\s+/);
    const cmd = COMMANDS[name.toLowerCase()];
    const out = cmd
      ? cmd.run(args)
      : [line(`command not found: ${esc(name)} — type ${cmdLink('help')}`, 'err')];
    if (out && out.length) print(out.join(''));
  }

  $('#termForm').addEventListener('submit', (e) => {
    e.preventDefault();
    exec(tInput.value);
    tInput.value = '';
  });

  tInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && tHist.length) {
      e.preventDefault();
      tHistIdx = Math.max(0, tHistIdx - 1);
      tInput.value = tHist[tHistIdx] || '';
    } else if (e.key === 'ArrowDown' && tHist.length) {
      e.preventDefault();
      tHistIdx = Math.min(tHist.length, tHistIdx + 1);
      tInput.value = tHist[tHistIdx] || '';
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const v = tInput.value.trim().toLowerCase();
      if (!v) return;
      const [head, ...rest] = v.split(/\s+/);
      if (head === 'cat' && rest.length <= 1) {
        const m = Object.keys(FILES).filter((f) => f.startsWith(rest[0] || ''));
        if (m.length === 1) tInput.value = 'cat ' + m[0];
        else if (m.length) print(line(m.join('   '), 'dim'));
        return;
      }
      const m = Object.keys(COMMANDS).filter((c) => !COMMANDS[c].hidden && c.startsWith(v));
      if (m.length === 1) tInput.value = m[0] + ' ';
      else if (m.length > 1) print(line(m.join('   '), 'dim'));
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      tOut.innerHTML = '';
    }
  });

  // click anywhere in the terminal focuses input (unless selecting text / clicking a link)
  tBody.addEventListener('click', (e) => {
    const btn = e.target.closest('.cmd-link');
    if (btn) { exec(btn.dataset.cmd); tInput.focus({ preventScroll: true }); return; }
    if (e.target.closest('a')) return;
    if (!window.getSelection().toString()) tInput.focus({ preventScroll: true });
  });
  $$('.chip-cmd').forEach((b) => b.addEventListener('click', () => { exec(b.dataset.cmd); tInput.focus({ preventScroll: true }); }));

  async function bootTerminal() {
    const boot = [
      ['[    0.000] booting portfolio kernel…', 'dim'],
      ['[    0.042] mounting /projects … ok', 'dim'],
      ['[    0.087] loading models: xgboost, shap, qwen3-vl-8b … ok', 'dim'],
      ['[    0.103] agents online: 10/10 · compliance layer armed … ok', 'dim'],
      ['[    0.121] starting api on :8000 … ok', 'dim'],
    ];
    for (const [t, c] of boot) { print(line(t, c)); await sleep(140); }
    print(line(''));
    print(line(`welcome. i'm <span class="ok">${PROFILE.name}</span> — this terminal actually works.`));
    print(line(`type ${cmdLink('help')} to see commands, or try ${cmdLink('whoami')}.`));
    print(line(''));
  }

  /* ─────────────────────────── 5. command palette ─────────────────────────── */
  const palette = $('#palette');
  const pInput = $('#paletteInput');
  const pList = $('#paletteList');
  let pIdx = 0;
  let pItems = [];

  const ACTIONS = [
    { g: 'navigate', i: '01', t: 'About', h: '#about', run: () => goTo('#about') },
    { g: 'navigate', i: '02', t: 'Experience — Primesoft & 3Edge', h: '#experience', run: () => goTo('#experience') },
    { g: 'navigate', i: '03', t: 'Projects', h: '#projects', run: () => goTo('#projects') },
    { g: 'navigate', i: '04', t: 'Skills & certifications', h: '#skills', run: () => goTo('#skills') },
    { g: 'navigate', i: '05', t: 'Contact', h: '#contact', run: () => goTo('#contact') },
    { g: 'projects', i: '▸', t: 'SpecForge — AI Requirements Document Generator', h: 'LLM agents', run: () => goTo('#projects', 'specforge') },
    { g: 'projects', i: '▸', t: 'Customer Churn Prediction', h: 'ML', run: () => goTo('#projects', 'churn') },
    { g: 'projects', i: '▸', t: 'Multi-Tenant Inventory & Billing SaaS', h: 'Django', run: () => goTo('#projects', 'saas') },
    { g: 'projects', i: '▸', t: 'Cohort Retention & LTV Analysis', h: 'SQL', run: () => goTo('#projects', 'cohort') },
    { g: 'actions', i: '▶', t: 'Run the Primesoft scraping pipeline demo', h: '', run: () => runPipeline('scrape') },
    { g: 'actions', i: '▶', t: 'Run the 3Edge RAG pipeline demo', h: '', run: () => runPipeline('rag') },
    { g: 'actions', i: '>_', t: 'Focus terminal', h: '/', run: () => focusTerminal() },
    { g: 'actions', i: '@', t: 'Copy email address', h: '', run: () => copy(PROFILE.email) },
    { g: 'actions', i: '◐', t: 'Toggle light / dark theme', h: '', run: toggleTheme },
    { g: 'links', i: '↓', t: 'Open resume.pdf', h: '', run: () => window.open(PROFILE.resume, '_blank', 'noopener') },
    { g: 'links', i: '↗', t: 'GitHub — Ranjit1407', h: '', run: () => window.open(PROFILE.github, '_blank', 'noopener') },
    { g: 'links', i: '↗', t: 'LinkedIn', h: '', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') },
  ];

  function renderPalette() {
    const q = pInput.value.trim().toLowerCase();
    pItems = ACTIONS.filter((a) => !q || (a.t + ' ' + a.g).toLowerCase().includes(q));
    pIdx = Math.min(pIdx, Math.max(0, pItems.length - 1));
    if (!pItems.length) { pList.innerHTML = `<li class="palette__empty">no match for "${esc(q)}"</li>`; return; }
    let html = '';
    let last = '';
    pItems.forEach((a, i) => {
      if (a.g !== last) { html += `<li class="palette__group" role="presentation">${a.g}</li>`; last = a.g; }
      html += `<li class="palette__item" role="option" id="pi-${i}" data-i="${i}" aria-selected="${i === pIdx}">
        <span class="pi-icon">${esc(a.i)}</span><span>${esc(a.t)}</span><span class="pi-hint">${esc(a.h)}</span></li>`;
    });
    pList.innerHTML = html;
    const sel = $(`#pi-${pIdx}`);
    if (sel) sel.scrollIntoView({ block: 'nearest' });
  }

  function openPalette() {
    if (palette.open) return;
    pInput.value = '';
    pIdx = 0;
    renderPalette();
    palette.showModal();
    pInput.focus();
  }
  function closePalette() { if (palette.open) palette.close(); }
  function runPaletteItem(i) {
    const a = pItems[i];
    if (!a) return;
    closePalette();
    a.run();
  }

  $('#paletteBtn').addEventListener('click', openPalette);
  pInput.addEventListener('input', () => { pIdx = 0; renderPalette(); });
  pInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); pIdx = (pIdx + 1) % Math.max(1, pItems.length); renderPalette(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); pIdx = (pIdx - 1 + pItems.length) % Math.max(1, pItems.length); renderPalette(); }
    else if (e.key === 'Enter') { e.preventDefault(); runPaletteItem(pIdx); }
  });
  pList.addEventListener('click', (e) => { const li = e.target.closest('.palette__item'); if (li) runPaletteItem(+li.dataset.i); });
  pList.addEventListener('mousemove', (e) => {
    const li = e.target.closest('.palette__item');
    if (li && +li.dataset.i !== pIdx) { pIdx = +li.dataset.i; $$('.palette__item', pList).forEach((x) => x.setAttribute('aria-selected', String(+x.dataset.i === pIdx))); }
  });
  palette.addEventListener('click', (e) => { if (e.target === palette) closePalette(); }); // backdrop

  function focusTerminal() {
    $('#terminal').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    tInput.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.open ? closePalette() : openPalette();
      return;
    }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if (e.key === '/' && !typing && !palette.open) { e.preventDefault(); focusTerminal(); }
  });

  /* ─────────────────────────── 6. pipeline + repo tabs ─────────────────────────── */
  const PIPES = {};

  function makePipeline(key, rootSel, stages) {
    const root = $(rootSel);
    if (!root) return null;
    const flow = $('[data-flow]', root);
    const detail = $('[data-detail]', root);
    const log = $('[data-log]', root);
    const runBtn = $('[data-run-pipe]', root);
    const source = root.dataset.source || 'input';
    const doneMsg = root.dataset.done || '✓ done';
    const width = stages.reduce((n, st) => Math.max(n, st.t.length), 0) + 1;
    let running = false;

    flow.innerHTML = stages.map((st, i) => `
      <li><button type="button" class="stage" data-i="${i}" aria-pressed="false">
        <span class="stage__n">${String(i + 1).padStart(2, '0')}</span>
        <span class="stage__t">${esc(st.t)}</span>
        <span class="stage__s">${esc(st.s)}</span>
      </button></li>`).join('');
    const btns = $$('.stage', flow);

    function showStage(i) {
      const st = stages[i];
      btns.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      detail.innerHTML = `<h4>${String(i + 1).padStart(2, '0')} · ${esc(st.t)}</h4><p>${esc(st.d)}</p>
        <ul class="tags">${st.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
    }
    btns.forEach((b) => b.addEventListener('click', () => { if (!running) showStage(+b.dataset.i); }));
    showStage(0);

    async function run() {
      if (running) return;
      running = true;
      runBtn.disabled = true;
      btns.forEach((b) => b.classList.remove('is-done', 'is-running'));
      const t0 = performance.now();
      const stamp = () => `<span class="ts">[${((performance.now() - t0) / 1000).toFixed(2).padStart(5, ' ')}s]</span>`;
      log.innerHTML = `<span class="muted">$ pipeline run --source ${esc(source)}</span>\n`;
      for (let i = 0; i < stages.length; i++) {
        const b = btns[i];
        b.classList.add('is-running');
        showStage(i);
        log.insertAdjacentHTML('beforeend', `${stamp()} <span class="tag">${esc(stages[i].t.padEnd(width))}</span> ${esc(stages[i].log)}\n`);
        log.scrollTop = log.scrollHeight;
        await sleep(900);
        b.classList.remove('is-running');
        b.classList.add('is-done');
      }
      log.insertAdjacentHTML('beforeend', `${stamp()} <span class="ok">${esc(doneMsg)}</span>\n`);
      log.scrollTop = log.scrollHeight;
      running = false;
      runBtn.disabled = false;
      runBtn.innerHTML = '<span aria-hidden="true">↻</span> run again';
    }
    runBtn.addEventListener('click', run);
    PIPES[key] = { run, root };
    return PIPES[key];
  }

  makePipeline('scrape', '#pipeScrape', SCRAPE_STAGES);
  makePipeline('rag', '#pipeRag', RAG_STAGES);

  // Scroll a pipeline into view, then stream it.
  function runPipeline(key) {
    const pipe = PIPES[key] || PIPES.scrape;
    if (!pipe) return;
    pipe.root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => pipe.run(), reduceMotion ? 0 : 450);
  }

  // repo tabs (WAI-ARIA tabs pattern)
  const tabs = $$('.repo-tab');
  function selectRepo(key, focus = false) {
    tabs.forEach((t) => {
      const on = t.dataset.repo === key;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectRepo(t.dataset.repo));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      selectRepo(tabs[(i + d + tabs.length) % tabs.length].dataset.repo, true);
    });
  });

  /* ─────────────────────────── 7. skills x-ref ─────────────────────────── */
  const groupsEl = $('#skillGroups');
  const xref = $('#xref');
  const filter = $('#skillFilter');
  const count = $('#skillCount');
  const totalSkills = SKILLS.reduce((n, g) => n + g.items.length, 0);

  groupsEl.innerHTML = SKILLS.map((g) => `
    <div class="sgroup">
      <h4>"<b>${g.group}</b>": [</h4>
      <div class="chips">${g.items.map(([name, uses, note]) =>
        `<button type="button" class="chip${uses.length || note ? ' has-use' : ''}" aria-pressed="false"
           data-skill="${esc(name)}" data-uses="${uses.join(',')}" data-note="${esc(note || '')}">${esc(name)}</button>`).join('')}
      </div>
    </div>`).join('');
  const chips = $$('.chip', groupsEl);

  function showXref(chip) {
    const already = chip.getAttribute('aria-pressed') === 'true';
    chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
    if (already) { xref.innerHTML = '<span class="mono small muted">// click any skill to see where it was used</span>'; return; }
    chip.setAttribute('aria-pressed', 'true');
    const uses = chip.dataset.uses ? chip.dataset.uses.split(',') : [];
    const note = chip.dataset.note;
    let html = `<span class="xref__title">${esc(chip.dataset.skill)}</span>`;
    if (uses.length) {
      html += `<span class="muted small">used in ${uses.length} ${uses.length === 1 ? 'place' : 'places'}</span><ul>` +
        uses.map((u) => `<li><a href="${WORK[u].href}" data-repo="${WORK[u].repo || ''}">${esc(WORK[u].label)} →</a></li>`).join('') + '</ul>';
    } else if (note) {
      html += `<span class="muted small">evidenced by: ${esc(note)}</span>`;
    } else {
      html += '<span class="muted small">part of my toolkit — not featured in a showcased project here.</span>';
    }
    xref.innerHTML = html;
  }
  chips.forEach((c) => c.addEventListener('click', () => showXref(c)));
  xref.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    goTo(a.getAttribute('href'), a.dataset.repo || undefined);
  });

  function applyFilter() {
    const q = filter.value.trim().toLowerCase();
    let shown = 0;
    $$('.sgroup', groupsEl).forEach((g) => {
      let any = false;
      $$('.chip', g).forEach((c) => {
        const hit = !q || c.dataset.skill.toLowerCase().includes(q);
        c.hidden = !hit;
        if (hit) { any = true; shown++; }
      });
      g.classList.toggle('is-empty', !any);
    });
    count.textContent = `${shown}/${totalSkills} matched`;
  }
  filter.addEventListener('input', applyFilter);
  applyFilter();

  /* ─────────────────────────── 8. metrics / reveal / nav / misc ─────────────────────────── */
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const dec = +(el.dataset.dec || 0);
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    if (reduceMotion) return;
    const dur = 1100;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + (target * eased).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const mObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { countUp(en.target); mObs.unobserve(en.target); } });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach((el) => mObs.observe(el));

    const revealEls = $$('.section__head, .about, .xp, .repos, .skills, .certs, .contact');
    revealEls.forEach((el) => el.classList.add('reveal'));
    const rObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); rObs.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => rObs.observe(el));

    const navLinks = $$('[data-nav]');
    const sObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => sObs.observe(s));
  }

  // typed role line
  (async function typeRoles() {
    const el = $('#typed');
    if (reduceMotion) return;
    let i = 0;
    await sleep(2200);
    for (;;) {
      const cur = ROLES[i % ROLES.length];
      for (let k = cur.length; k >= 0; k--) { el.textContent = cur.slice(0, k); await sleep(28); }
      i++;
      const next = ROLES[i % ROLES.length];
      for (let k = 1; k <= next.length; k++) { el.textContent = next.slice(0, k); await sleep(55); }
      await sleep(2200);
    }
  })();

  // IST clock
  const clock = $('#clock');
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  const tickClock = () => { clock.textContent = fmt.format(new Date()); };
  tickClock();
  setInterval(tickClock, 15000);

  $('#copyEmail').addEventListener('click', () => copy(PROFILE.email));

  /* ─────────────────────────── 9. boot ─────────────────────────── */
  bootTerminal();
  window.addEventListener('load', () => {
    $('#renderMs').textContent = Math.round(performance.now());
  });

  // hello, fellow engineer
  console.log('%c>_ ranjit', 'font: 700 16px monospace; color: #3ddc84');
  console.log(`Poking around? Good sign. → ${PROFILE.email}`);
  console.log('Try the terminal above: help · pipeline · projects · sudo hire ranjit');
})();
