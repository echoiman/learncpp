(function () {
  'use strict';

  const STORAGE_KEY = 'cpt.solved.v1';
  const DATA = window.CP_DATA;

  const filterState = {
    search: '',
    olympiad: 'Все',
    topic: 'Все',
    difficulty: 'Все',
    hideSolved: false
  };

  const termFilterState = {
    search: '',
    category: 'Все'
  };

  const archiveFilterState = {
    search: '',
    category: 'Все'
  };

  const noteFilterState = {
    search: '',
    topic: 'Все'
  };

  const appEl = document.getElementById('app');
  const mainNav = document.getElementById('mainNav');
  const burgerBtn = document.getElementById('burgerBtn');

  /* ========================================================================
     Storage helpers
     ======================================================================== */
  function loadSolvedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveSolvedSet(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {
      // Ignore storage quota or private mode errors
    }
  }

  let solvedSet = loadSolvedSet();

  function isSolved(id) {
    return solvedSet.has(id);
  }

  function toggleSolved(id, checked) {
    if (checked) {
      solvedSet.add(id);
    } else {
      solvedSet.delete(id);
    }
    saveSolvedSet(solvedSet);
  }

  /* ========================================================================
     DOM & Utility helpers
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function difficultyBadgeClass(diff) {
    if (diff === 'Easy') return 'badge badge-easy';
    if (diff === 'Medium') return 'badge badge-medium';
    return 'badge badge-hard';
  }

  function copyText(text, btn) {
    const setCopiedState = () => {
      if (!btn) return;
      const prev = btn.textContent;
      btn.textContent = '[ COPIED ]';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = prev;
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(setCopiedState).catch(() => {
        fallbackCopy(text);
        setCopiedState();
      });
    } else {
      fallbackCopy(text);
      setCopiedState();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_) {
      // Ignore fallback failure
    }
    document.body.removeChild(ta);
  }

  function createCodeBlock(codeStr, lang = 'cpp') {
    const wrapper = document.createElement('div');
    wrapper.className = 'code-wrapper';

    const bar = document.createElement('div');
    bar.className = 'code-wrapper-bar';

    const label = document.createElement('span');
    label.textContent = lang === 'bash' ? 'SHELL' : 'C++20';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-sm';
    copyBtn.textContent = '[ COPY ]';
    copyBtn.addEventListener('click', () => copyText(codeStr, copyBtn));

    bar.appendChild(label);
    bar.appendChild(copyBtn);

    const pre = document.createElement('pre');
    const code = document.createElement('code');
    code.className = lang === 'bash' ? 'language-plaintext' : 'language-cpp';
    code.textContent = codeStr;
    pre.appendChild(code);

    wrapper.appendChild(bar);
    wrapper.appendChild(pre);
    return wrapper;
  }

  /* ========================================================================
     Syntax Highlighting & KaTeX Enhancement
     ======================================================================== */
  function enhance(root) {
    if (!root) return;

    if (window.hljs) {
      root.querySelectorAll('pre > code').forEach((codeEl) => {
        if (codeEl.dataset.highlighted === 'yes') return;
        if (codeEl.classList.contains('language-cpp')) {
          window.hljs.highlightElement(codeEl);
        }
        codeEl.dataset.highlighted = 'yes';
      });
    }

    if (window.renderMathInElement && !root.dataset.katexDone) {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
      root.dataset.katexDone = 'yes';
    }
  }

  window.addEventListener('load', () => {
    enhance(appEl);
  });

  /* ========================================================================
     Navigation & Burger Menu
     ======================================================================== */
  function setActiveNav(routeKey) {
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.route === routeKey);
    });
  }

  function closeMobileMenu() {
    if (!mainNav || !burgerBtn) return;
    mainNav.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
      const opened = mainNav.classList.toggle('open');
      burgerBtn.setAttribute('aria-expanded', String(opened));
    });

    mainNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        closeMobileMenu();
      }
    });
  }

  /* ========================================================================
     Views
     ======================================================================== */
  function renderHome() {
    document.title = 'CP//TERMINAL — Бесплатная школа олимпиадного программирования';
    setActiveNav('home');

    const totalProblems = DATA.problems.length;
    const solvedCount = DATA.problems.filter((p) => isSolved(p.id)).length;
    const totalNotes = DATA.notes.length;
    const totalTerms = DATA.terms.length;
    const totalArchives = DATA.archives.length;
    const totalTemplates = DATA.templates.length;

    appEl.innerHTML = `
      <section class="hero-terminal">
        <div class="terminal-bar">
          <span>root@cp-terminal:~/manifesto</span>
          <span>C++20 / IOI / ICPC / ВсОШ</span>
        </div>
        <div class="terminal-body">
          <div class="terminal-cmd"><span class="prompt">$</span>cat manifesto.txt</div>
          <h1 class="hero-title">Спортивное программирование без воды и пейволлов.</h1>
          <p class="hero-lead">
            Открытая база задач, структурированных конспектов и боевых шаблонов на C++20 для подготовки
            к Codeforces, ВсОШ, ICPC и IOI. Всё работает локально в браузере, прогресс хранится на вашем устройстве.
          </p>

          <div class="manifesto-grid">
            <div class="manifesto-item">
              <div class="manifesto-item-title">01 / Бесплатно</div>
              <p class="manifesto-item-desc">Никаких подписок, закрытых курсов и регистрации. Все материалы открыты сразу.</p>
            </div>
            <div class="manifesto-item">
              <div class="manifesto-item-title">02 / C++20</div>
              <p class="manifesto-item-desc">Чистый современный C++ с акцентом на асимптотику $O(\\cdot)$ и отсутствие лишнего кода.</p>
            </div>
            <div class="manifesto-item">
              <div class="manifesto-item-title">03 / Разборы</div>
              <p class="manifesto-item-desc">Сначала подсказка, потом математическая идея и только затем эталонное решение.</p>
            </div>
            <div class="manifesto-item">
              <div class="manifesto-item-title">04 / Статика</div>
              <p class="manifesto-item-desc">Чистый HTML/CSS/JS — легко форкнуть, дополнить своими задачами и развернуть.</p>
            </div>
          </div>

          <div class="search-row">
            <a href="#/problems" class="btn btn-primary">Открыть архив задач (${totalProblems}) →</a>
            <a href="#/notes" class="btn">Конспекты (${totalNotes})</a>
            <a href="#/terms" class="btn">Термины (${totalTerms})</a>
            <a href="#/archives" class="btn">Архивы (${totalArchives})</a>
            <a href="#/templates" class="btn">Шаблоны C++ (${totalTemplates})</a>
          </div>
        </div>
      </section>

      <section class="stats-strip" aria-label="Статистика платформы">
        <div class="stat-cell">
          <div class="stat-value">${totalProblems}</div>
          <div class="stat-label">Задач с разборами</div>
        </div>
        <div class="stat-cell">
          <div class="stat-value">${solvedCount}/${totalProblems}</div>
          <div class="stat-label">Решено вами</div>
        </div>
        <div class="stat-cell">
          <div class="stat-value">${totalTerms}</div>
          <div class="stat-label">Терминов в словаре</div>
        </div>
        <div class="stat-cell">
          <div class="stat-value">${totalArchives}</div>
          <div class="stat-label">Проверенных архивов</div>
        </div>
      </section>

      <section class="nav-cards-grid" aria-label="Разделы сайта">
        <a href="#/problems" class="nav-card">
          <div>
            <div class="nav-card-cmd">./problems --archive</div>
            <h3>Архив задач (${totalProblems})</h3>
            <p>Задачи IOI, ICPC, ВсОШ и Codeforces с фильтрами, подсказками, разборами, кодом C++20 и трекером прогресса.</p>
          </div>
          <span class="nav-card-cta">Перейти к задачам →</span>
        </a>
        <a href="#/notes" class="nav-card">
          <div>
            <div class="nav-card-cmd">./notes --theory</div>
            <h3>Конспекты и записи (${totalNotes})</h3>
            <p>Подробные разборы ключевых алгоритмов с инвариантами, оценками сложности и списком типичных ошибок.</p>
          </div>
          <span class="nav-card-cta">Открыть теорию →</span>
        </a>
        <a href="#/terms" class="nav-card">
          <div>
            <div class="nav-card-cmd">./terms --glossary</div>
            <h3>Глоссарий терминов (${totalTerms})</h3>
            <p>Словарь олимпиадника: от вердиктов (AC, WA, TLE, ILE) до центроидов, LCA, СНМ и амортизированного анализа.</p>
          </div>
          <span class="nav-card-cta">Открыть словарь →</span>
        </a>
        <a href="#/archives" class="nav-card">
          <div>
            <div class="nav-card-cmd">./archives --verified</div>
            <h3>Внешние архивы (${totalArchives})</h3>
            <p>Проверенный каталог онлайн-судей, официальных архивов IOI/ICPC/ВсОШ и лучших бесплатных учебников.</p>
          </div>
          <span class="nav-card-cta">Смотреть источники →</span>
        </a>
        <a href="#/templates" class="nav-card">
          <div>
            <div class="nav-card-cmd">./templates --cpp20</div>
            <h3>Шпаргалки и шаблоны (${totalTemplates})</h3>
            <p>Стартовый код, дебаг-макрос, Mint, DSU, Фенвик, Sparse Table и скрипт стресс-тестирования в один клик.</p>
          </div>
          <span class="nav-card-cta">Скопировать код →</span>
        </a>
      </section>

      <section>
        <div class="section-head">
          <div>
            <span class="section-kicker">ROADMAP // ТРАЕКТОРИЯ ОБУЧЕНИЯ</span>
            <h2>С чего начать: от базы до уровня IOI / ICPC</h2>
          </div>
        </div>

        <div class="roadmap-list">
          ${DATA.roadmap.map((stage) => `
            <article class="roadmap-stage">
              <div class="roadmap-top">
                <h3><span class="roadmap-level">LVL ${escapeHtml(stage.level)}</span>${escapeHtml(stage.title)}</h3>
                <span class="roadmap-target">${escapeHtml(stage.target)}</span>
              </div>
              <p>${stage.goal}</p>
              <div class="roadmap-topics">
                ${stage.topics.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderProblems() {
    document.title = 'Архив задач — CP//TERMINAL';
    setActiveNav('problems');

    const olympiadOptions = ['Все', ...DATA.olympiads];
    const topicOptions = ['Все', ...DATA.topics];
    const diffOptions = ['Все', ...DATA.difficulties];

    appEl.innerHTML = `
      <div class="section-head">
        <div>
          <span class="section-kicker">ARCHIVE // СБОРНИК ЗАДАЧ</span>
          <h1>Архив олимпиадных задач</h1>
        </div>
      </div>

      <div class="progress-box" id="progressBox"></div>

      <section class="filters-panel" aria-label="Фильтры задач">
        <div class="search-row">
          <label class="search-input-wrap" aria-label="Поиск по названию или тегам">
            <span class="search-prefix">grep&gt;</span>
            <input
              type="search"
              id="problemSearchInput"
              class="search-input"
              placeholder="Поиск по названию, тегу или олимпиаде..."
              value="${escapeHtml(filterState.search)}"
              autocomplete="off"
            >
          </label>
          <button type="button" id="resetFiltersBtn" class="btn">Сбросить</button>
        </div>

        <div class="filter-group" data-filter-group="olympiad">
          <span class="filter-label">Олимпиада:</span>
          ${olympiadOptions.map((opt) => `
            <button type="button" class="chip ${filterState.olympiad === opt ? 'active' : ''}" data-value="${escapeHtml(opt)}">${escapeHtml(opt)}</button>
          `).join('')}
        </div>

        <div class="filter-group" data-filter-group="topic">
          <span class="filter-label">Тема:</span>
          ${topicOptions.map((opt) => `
            <button type="button" class="chip ${filterState.topic === opt ? 'active' : ''}" data-value="${escapeHtml(opt)}">${escapeHtml(opt)}</button>
          `).join('')}
        </div>

        <div class="filter-group" data-filter-group="difficulty">
          <span class="filter-label">Сложность:</span>
          ${diffOptions.map((opt) => `
            <button type="button" class="chip ${filterState.difficulty === opt ? 'active' : ''}" data-value="${escapeHtml(opt)}">${escapeHtml(opt)}</button>
          `).join('')}
        </div>

        <div class="filters-footer">
          <label class="checkbox-label">
            <input type="checkbox" id="hideSolvedToggle" class="custom-checkbox" ${filterState.hideSolved ? 'checked' : ''}>
            <span>Скрыть решённые</span>
          </label>
          <span class="mono" id="resultsCount"></span>
        </div>
      </section>

      <section id="problemsListContainer" class="problems-list" aria-live="polite"></section>
    `;

    const searchInput = document.getElementById('problemSearchInput');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const hideSolvedToggle = document.getElementById('hideSolvedToggle');

    function updateProgressBox() {
      const box = document.getElementById('progressBox');
      if (!box) return;
      const total = DATA.problems.length;
      const solved = DATA.problems.filter((p) => isSolved(p.id)).length;
      const pct = total ? Math.round((solved / total) * 100) : 0;
      box.innerHTML = `
        <div class="progress-header">
          <span>ПРОГРЕСС РЕШЕНИЙ: ${solved} / ${total}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
      `;
    }

    function updateProblemsList() {
      const container = document.getElementById('problemsListContainer');
      const countEl = document.getElementById('resultsCount');
      if (!container || !countEl) return;

      const query = filterState.search.trim().toLowerCase();
      const filtered = DATA.problems.filter((p) => {
        if (filterState.olympiad !== 'Все' && p.olympiad !== filterState.olympiad) return false;
        if (filterState.topic !== 'Все' && p.topic !== filterState.topic) return false;
        if (filterState.difficulty !== 'Все' && p.difficulty !== filterState.difficulty) return false;
        if (filterState.hideSolved && isSolved(p.id)) return false;

        if (query) {
          const haystack = [
            p.title,
            p.origin,
            p.olympiad,
            p.topic,
            ...p.tags
          ].join(' ').toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      });

      countEl.textContent = `Найдено: ${filtered.length} из ${DATA.problems.length}`;

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <p>Задачи по заданным фильтрам не найдены.</p>
            <button type="button" class="btn" id="emptyResetBtn">Сбросить фильтры</button>
          </div>
        `;
        const emptyReset = document.getElementById('emptyResetBtn');
        if (emptyReset) {
          emptyReset.addEventListener('click', resetAllFilters);
        }
        return;
      }

      container.innerHTML = filtered.map((p) => {
        const solved = isSolved(p.id);
        return `
          <article class="problem-row ${solved ? 'is-solved' : ''}">
            <label class="checkbox-label" title="Отметить как решённую">
              <input
                type="checkbox"
                class="custom-checkbox js-problem-check"
                data-id="${escapeHtml(p.id)}"
                aria-label="Решено: ${escapeHtml(p.title)}"
                ${solved ? 'checked' : ''}
              >
            </label>

            <div class="problem-row-main">
              <div class="problem-row-title-line">
                <a href="#/problem/${encodeURIComponent(p.id)}" class="problem-link">${escapeHtml(p.title)}</a>
                <span class="problem-origin">${escapeHtml(p.origin)}</span>
              </div>
              <div class="problem-row-tags">
                ${p.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
              </div>
            </div>

            <div class="problem-row-meta">
              <span class="meta-pill">${escapeHtml(p.olympiad)}</span>
              <span class="meta-pill">${escapeHtml(p.topic)}</span>
              <span class="${difficultyBadgeClass(p.difficulty)}">${escapeHtml(p.difficulty)}</span>
            </div>
          </article>
        `;
      }).join('');

      container.querySelectorAll('.js-problem-check').forEach((cb) => {
        cb.addEventListener('change', (e) => {
          const id = e.target.dataset.id;
          toggleSolved(id, e.target.checked);
          updateProgressBox();
          if (filterState.hideSolved) {
            updateProblemsList();
          } else {
            const row = e.target.closest('.problem-row');
            if (row) row.classList.toggle('is-solved', e.target.checked);
          }
        });
      });
    }

    function resetAllFilters() {
      filterState.search = '';
      filterState.olympiad = 'Все';
      filterState.topic = 'Все';
      filterState.difficulty = 'Все';
      filterState.hideSolved = false;
      renderProblems();
    }

    searchInput.addEventListener('input', (e) => {
      filterState.search = e.target.value;
      updateProblemsList();
    });

    hideSolvedToggle.addEventListener('change', (e) => {
      filterState.hideSolved = e.target.checked;
      updateProblemsList();
    });

    resetBtn.addEventListener('click', resetAllFilters);

    appEl.querySelectorAll('.filter-group').forEach((group) => {
      const key = group.dataset.filterGroup;
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.chip');
        if (!btn) return;
        filterState[key] = btn.dataset.value;
        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        updateProblemsList();
      });
    });

    updateProgressBox();
    updateProblemsList();
  }

  function renderProblemDetail(id) {
    const problem = DATA.problems.find((p) => p.id === id);
    if (!problem) {
      renderNotFound(`Задача «${id}» не найдена.`);
      return;
    }

    document.title = `${problem.title} — CP//TERMINAL`;
    setActiveNav('problems');

    const solved = isSolved(problem.id);
    const relatedNotes = DATA.notes.filter((n) => n.related.includes(problem.id));

    appEl.innerHTML = `
      <div class="breadcrumb-bar">
        <a href="#/problems" class="btn">← Назад к архиву</a>
        ${problem.url ? `<a href="${escapeHtml(problem.url)}" target="_blank" rel="noopener noreferrer" class="btn">Оригинал задачи ↗</a>` : ''}
      </div>

      <article class="problem-header-card">
        <span class="section-kicker">${escapeHtml(problem.origin)}</span>
        <h1>${escapeHtml(problem.title)}</h1>

        <div class="problem-meta-row">
          <span class="${difficultyBadgeClass(problem.difficulty)}">${escapeHtml(problem.difficulty)}</span>
          <span class="meta-pill">${escapeHtml(problem.olympiad)}</span>
          <span class="meta-pill">${escapeHtml(problem.topic)}</span>
          <span class="meta-pill">TL: ${escapeHtml(problem.timeLimit)}</span>
          <span class="meta-pill">ML: ${escapeHtml(problem.memoryLimit)}</span>
        </div>

        <div class="problem-row-tags">
          ${problem.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
        </div>

        <div class="problem-actions-row">
          <label class="checkbox-label">
            <input type="checkbox" id="detailSolvedCheckbox" class="custom-checkbox" ${solved ? 'checked' : ''}>
            <span id="detailSolvedText">${solved ? 'СТАТУС: РЕШЕНО' : 'ОТМЕТИТЬ КАК РЕШЁННУЮ'}</span>
          </label>
        </div>
      </article>

      <section class="content-block">
        <h2>Условие</h2>
        <div>${problem.statement}</div>
      </section>

      <section class="content-block">
        <h2>Входные данные</h2>
        <div>${problem.input}</div>
      </section>

      <section class="content-block">
        <h2>Выходные данные</h2>
        <div>${problem.output}</div>
      </section>

      <section class="content-block">
        <h2>Примеры</h2>
        <div class="examples-list" id="examplesList"></div>
      </section>

      <details class="spoiler-block">
        <summary>Подсказка (спойлер)</summary>
        <div class="spoiler-body">${problem.hint}</div>
      </details>

      <details class="spoiler-block">
        <summary>Подробный разбор идеи</summary>
        <div class="spoiler-body">
          <div class="complexity-line">Асимптотика: $${problem.complexity}$</div>
          <div>${problem.solution}</div>
        </div>
      </details>

      <details class="spoiler-block" id="solutionCodeSpoiler">
        <summary>Эталонное решение C++20</summary>
        <div class="spoiler-body" id="solutionCodeContainer"></div>
      </details>

      ${relatedNotes.length ? `
        <section class="content-block">
          <h2>Связанная теория</h2>
          <ul>
            ${relatedNotes.map((n) => `
              <li><a href="#/note/${encodeURIComponent(n.id)}">${escapeHtml(n.title)}</a> — ${escapeHtml(n.topic)}</li>
            `).join('')}
          </ul>
        </section>
      ` : ''}
    `;

    const detailCheck = document.getElementById('detailSolvedCheckbox');
    const detailText = document.getElementById('detailSolvedText');
    detailCheck.addEventListener('change', (e) => {
      toggleSolved(problem.id, e.target.checked);
      detailText.textContent = e.target.checked ? 'СТАТУС: РЕШЕНО' : 'ОТМЕТИТЬ КАК РЕШЁННУЮ';
    });

    const examplesList = document.getElementById('examplesList');
    problem.examples.forEach((ex, idx) => {
      const pair = document.createElement('div');
      pair.className = 'example-pair';

      const inBox = createExampleBox(`Вход #${idx + 1}`, ex.input);
      const outBox = createExampleBox(`Выход #${idx + 1}`, ex.output);

      pair.appendChild(inBox);
      pair.appendChild(outBox);
      examplesList.appendChild(pair);
    });

    const solContainer = document.getElementById('solutionCodeContainer');
    solContainer.appendChild(createCodeBlock(problem.code, 'cpp'));
  }

  function createExampleBox(title, content) {
    const box = document.createElement('div');
    box.className = 'example-box';

    const head = document.createElement('div');
    head.className = 'example-box-head';

    const titleSpan = document.createElement('span');
    titleSpan.textContent = title;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm';
    btn.textContent = '[ COPY ]';
    btn.addEventListener('click', () => copyText(content, btn));

    head.appendChild(titleSpan);
    head.appendChild(btn);

    const pre = document.createElement('pre');
    pre.textContent = content;

    box.appendChild(head);
    box.appendChild(pre);
    return box;
  }

  function renderNotes() {
    document.title = 'Конспекты и записи — CP//TERMINAL';
    setActiveNav('notes');

    const topics = ['Все', ...DATA.topics];

    appEl.innerHTML = `
      <div class="section-head">
        <div>
          <span class="section-kicker">THEORY // КОНСПЕКТЫ И ЗАПИСИ</span>
          <h1>Теория алгоритмов (${DATA.notes.length})</h1>
        </div>
      </div>

      <section class="filters-panel" aria-label="Фильтры конспектов">
        <div class="search-row">
          <label class="search-input-wrap" aria-label="Поиск конспекта">
            <span class="search-prefix">grep&gt;</span>
            <input
              type="search"
              id="noteSearchInput"
              class="search-input"
              placeholder="Поиск по названию, теме или алгоритму..."
              value="${escapeHtml(noteFilterState.search)}"
              autocomplete="off"
            >
          </label>
          <button type="button" id="resetNotesBtn" class="btn">Сбросить</button>
        </div>

        <div class="filter-group" id="noteTopicGroup">
          <span class="filter-label">Тема:</span>
          ${topics.map((t) => `
            <button type="button" class="chip ${noteFilterState.topic === t ? 'active' : ''}" data-value="${escapeHtml(t)}">${escapeHtml(t)}</button>
          `).join('')}
        </div>

        <div class="filters-footer">
          <span class="mono" id="notesCount"></span>
        </div>
      </section>

      <div id="notesGrid" class="notes-grid" aria-live="polite"></div>
    `;

    const searchInput = document.getElementById('noteSearchInput');
    const resetBtn = document.getElementById('resetNotesBtn');
    const topicGroup = document.getElementById('noteTopicGroup');

    function updateNotesList() {
      const grid = document.getElementById('notesGrid');
      const countEl = document.getElementById('notesCount');
      if (!grid || !countEl) return;

      const q = noteFilterState.search.trim().toLowerCase();
      const filtered = DATA.notes.filter((n) => {
        if (noteFilterState.topic !== 'Все' && n.topic !== noteFilterState.topic) return false;
        if (q) {
          const hay = `${n.title} ${n.topic} ${n.level} ${n.summary}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      countEl.textContent = `Показано: ${filtered.length} из ${DATA.notes.length}`;

      if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><p>Конспекты по запросу не найдены.</p></div>`;
        return;
      }

      grid.innerHTML = filtered.map((note) => `
        <article class="note-card card-interactive">
          <div>
            <div class="note-card-meta">
              <span class="meta-pill">${escapeHtml(note.topic)}</span>
              <span class="tag">${escapeHtml(note.readTime)}</span>
            </div>
            <h3>${escapeHtml(note.title)}</h3>
            <p>${escapeHtml(note.summary)}</p>
          </div>
          <div>
            <div class="problem-row-tags" style="margin-bottom: 0.9rem;">
              <span class="tag">${escapeHtml(note.level)}</span>
              <span class="tag">Задач: ${note.related.length}</span>
            </div>
            <a href="#/note/${encodeURIComponent(note.id)}" class="btn">Читать конспект →</a>
          </div>
        </article>
      `).join('');
    }

    searchInput.addEventListener('input', (e) => {
      noteFilterState.search = e.target.value;
      updateNotesList();
    });

    resetBtn.addEventListener('click', () => {
      noteFilterState.search = '';
      noteFilterState.topic = 'Все';
      renderNotes();
    });

    topicGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      noteFilterState.topic = btn.dataset.value;
      topicGroup.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      updateNotesList();
    });

    updateNotesList();
  }

  function renderNoteDetail(id) {
    const note = DATA.notes.find((n) => n.id === id);
    if (!note) {
      renderNotFound(`Конспект «${id}» не найден.`);
      return;
    }

    document.title = `${note.title} — CP//TERMINAL`;
    setActiveNav('notes');

    const relatedProblems = note.related
      .map((pid) => DATA.problems.find((p) => p.id === pid))
      .filter(Boolean);

    appEl.innerHTML = `
      <div class="breadcrumb-bar">
        <a href="#/notes" class="btn">← Все конспекты</a>
      </div>

      <header class="problem-header-card">
        <span class="section-kicker">THEORY // ${escapeHtml(note.topic)}</span>
        <h1>${escapeHtml(note.title)}</h1>
        <div class="problem-meta-row">
          <span class="meta-pill">${escapeHtml(note.level)}</span>
          <span class="meta-pill">Чтение: ${escapeHtml(note.readTime)}</span>
        </div>
        <p style="margin-bottom: 0;">${escapeHtml(note.summary)}</p>
      </header>

      <div class="note-layout">
        <aside class="note-toc" aria-label="Оглавление статьи">
          <div class="note-toc-title">Оглавление</div>
          <ul class="note-toc-list">
            ${note.sections.map((sec, idx) => `
              <li>
                <button type="button" class="toc-btn" data-target="sec-${idx}">
                  0${idx + 1}. ${escapeHtml(sec.heading)}
                </button>
              </li>
            `).join('')}
            ${relatedProblems.length ? `
              <li>
                <button type="button" class="toc-btn" data-target="sec-related">
                  0${note.sections.length + 1}. Задачи для закрепления
                </button>
              </li>
            ` : ''}
          </ul>
        </aside>

        <div class="note-article" id="noteArticleBody"></div>
      </div>
    `;

    const articleBody = document.getElementById('noteArticleBody');

    note.sections.forEach((sec, idx) => {
      const secEl = document.createElement('section');
      secEl.className = 'note-section';
      secEl.id = `sec-${idx}`;

      const h2 = document.createElement('h2');
      h2.textContent = sec.heading;
      secEl.appendChild(h2);

      const contentDiv = document.createElement('div');
      contentDiv.innerHTML = sec.html;
      secEl.appendChild(contentDiv);

      if (sec.code) {
        secEl.appendChild(createCodeBlock(sec.code, 'cpp'));
      }

      articleBody.appendChild(secEl);
    });

    if (relatedProblems.length) {
      const relSec = document.createElement('section');
      relSec.className = 'note-section';
      relSec.id = 'sec-related';
      relSec.innerHTML = `
        <h2>Задачи для закрепления</h2>
        <div class="problems-list">
          ${relatedProblems.map((p) => {
            const solved = isSolved(p.id);
            return `
              <div class="problem-row ${solved ? 'is-solved' : ''}">
                <span class="mono">${solved ? '[✓]' : '[ ]'}</span>
                <div class="problem-row-main">
                  <a href="#/problem/${encodeURIComponent(p.id)}" class="problem-link">${escapeHtml(p.title)}</a>
                  <div class="problem-origin">${escapeHtml(p.origin)}</div>
                </div>
                <div class="problem-row-meta">
                  <span class="${difficultyBadgeClass(p.difficulty)}">${escapeHtml(p.difficulty)}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      articleBody.appendChild(relSec);
    }

    appEl.querySelectorAll('.toc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function renderTerms() {
    document.title = 'Глоссарий терминов — CP//TERMINAL';
    setActiveNav('terms');

    const categories = ['Все', ...DATA.termCategories];

    appEl.innerHTML = `
      <div class="section-head">
        <div>
          <span class="section-kicker">GLOSSARY // СЛОВАРЬ ОЛИМПИАДНИКА</span>
          <h1>Термины и понятия (${DATA.terms.length})</h1>
        </div>
      </div>

      <section class="filters-panel" aria-label="Фильтры терминов">
        <div class="search-row">
          <label class="search-input-wrap" aria-label="Поиск термина">
            <span class="search-prefix">grep&gt;</span>
            <input
              type="search"
              id="termSearchInput"
              class="search-input"
              placeholder="Поиск по термину, аббревиатуре или определению..."
              value="${escapeHtml(termFilterState.search)}"
              autocomplete="off"
            >
          </label>
          <button type="button" id="resetTermsBtn" class="btn">Сбросить</button>
        </div>

        <div class="filter-group" id="termCategoryGroup">
          <span class="filter-label">Категория:</span>
          ${categories.map((cat) => `
            <button type="button" class="chip ${termFilterState.category === cat ? 'active' : ''}" data-value="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
          `).join('')}
        </div>

        <div class="filters-footer">
          <span class="mono" id="termsCount"></span>
        </div>
      </section>

      <section id="termsGrid" class="terms-grid" aria-live="polite"></section>
    `;

    const searchInput = document.getElementById('termSearchInput');
    const resetBtn = document.getElementById('resetTermsBtn');
    const catGroup = document.getElementById('termCategoryGroup');

    function updateTermsList() {
      const grid = document.getElementById('termsGrid');
      const countEl = document.getElementById('termsCount');
      if (!grid || !countEl) return;

      const q = termFilterState.search.trim().toLowerCase();
      const filtered = DATA.terms.filter((t) => {
        if (termFilterState.category !== 'Все' && t.category !== termFilterState.category) return false;
        if (q) {
          const hay = `${t.term} ${t.category} ${t.short} ${t.details}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      countEl.textContent = `Показано: ${filtered.length} из ${DATA.terms.length}`;

      if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><p>Термины по запросу не найдены.</p></div>`;
        return;
      }

      grid.innerHTML = filtered.map((t) => `
        <article class="term-card">
          <div class="term-card-head">
            <h3>${escapeHtml(t.term)}</h3>
            <span class="tag">${escapeHtml(t.category)}</span>
          </div>
          <p class="term-short">${escapeHtml(t.short)}</p>
          <p class="term-details">${t.details}</p>
        </article>
      `).join('');

      delete grid.dataset.katexDone;
      enhance(grid);
    }

    searchInput.addEventListener('input', (e) => {
      termFilterState.search = e.target.value;
      updateTermsList();
    });

    resetBtn.addEventListener('click', () => {
      termFilterState.search = '';
      termFilterState.category = 'Все';
      renderTerms();
    });

    catGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      termFilterState.category = btn.dataset.value;
      catGroup.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      updateTermsList();
    });

    updateTermsList();
  }

  function renderArchives() {
    document.title = 'Проверенные архивы и источники — CP//TERMINAL';
    setActiveNav('archives');

    const categories = ['Все', ...DATA.archiveCategories];

    appEl.innerHTML = `
      <div class="section-head">
        <div>
          <span class="section-kicker">SOURCES // ПРОВЕРЕННЫЕ АРХИВЫ И ПЛАТФОРМЫ</span>
          <h1>Внешние архивы, судьи и учебники (${DATA.archives.length})</h1>
        </div>
      </div>

      <section class="filters-panel" aria-label="Фильтры архивов">
        <div class="search-row">
          <label class="search-input-wrap" aria-label="Поиск архива">
            <span class="search-prefix">grep&gt;</span>
            <input
              type="search"
              id="archiveSearchInput"
              class="search-input"
              placeholder="Поиск по названию, олимпиаде или описанию..."
              value="${escapeHtml(archiveFilterState.search)}"
              autocomplete="off"
            >
          </label>
          <button type="button" id="resetArchivesBtn" class="btn">Сбросить</button>
        </div>

        <div class="filter-group" id="archiveCategoryGroup">
          <span class="filter-label">Тип:</span>
          ${categories.map((cat) => `
            <button type="button" class="chip ${archiveFilterState.category === cat ? 'active' : ''}" data-value="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
          `).join('')}
        </div>

        <div class="filters-footer">
          <span class="mono" id="archivesCount"></span>
        </div>
      </section>

      <section id="archivesGrid" class="archives-grid" aria-live="polite"></section>
    `;

    const searchInput = document.getElementById('archiveSearchInput');
    const resetBtn = document.getElementById('resetArchivesBtn');
    const catGroup = document.getElementById('archiveCategoryGroup');

    function updateArchivesList() {
      const grid = document.getElementById('archivesGrid');
      const countEl = document.getElementById('archivesCount');
      if (!grid || !countEl) return;

      const q = archiveFilterState.search.trim().toLowerCase();
      const filtered = DATA.archives.filter((a) => {
        if (archiveFilterState.category !== 'Все' && a.category !== archiveFilterState.category) return false;
        if (q) {
          const hay = `${a.name} ${a.category} ${a.lang} ${a.description}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      countEl.textContent = `Показано: ${filtered.length} из ${DATA.archives.length}`;

      if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><p>Источники по запросу не найдены.</p></div>`;
        return;
      }

      grid.innerHTML = filtered.map((a) => `
        <article class="archive-card card-interactive">
          <div>
            <div class="archive-card-meta">
              <span class="meta-pill">${escapeHtml(a.category)}</span>
              <span class="tag">${escapeHtml(a.lang)}</span>
            </div>
            <h3>${escapeHtml(a.name)}</h3>
            <p>${escapeHtml(a.description)}</p>
          </div>
          <div class="archive-card-foot">
            <span class="verified-badge">[ VERIFIED ]</span>
            <a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Открыть ↗</a>
          </div>
        </article>
      `).join('');
    }

    searchInput.addEventListener('input', (e) => {
      archiveFilterState.search = e.target.value;
      updateArchivesList();
    });

    resetBtn.addEventListener('click', () => {
      archiveFilterState.search = '';
      archiveFilterState.category = 'Все';
      renderArchives();
    });

    catGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      archiveFilterState.category = btn.dataset.value;
      catGroup.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      updateArchivesList();
    });

    updateArchivesList();
  }

  function renderTemplates() {
    document.title = 'Шпаргалки и шаблоны C++ — CP//TERMINAL';
    setActiveNav('templates');

    appEl.innerHTML = `
      <div class="section-head">
        <div>
          <span class="section-kicker">TEMPLATES // ШПАРГАЛКИ C++20</span>
          <h1>Шаблоны и фрагменты кода</h1>
        </div>
      </div>
      <div class="templates-list" id="templatesList"></div>
    `;

    const listEl = document.getElementById('templatesList');
    DATA.templates.forEach((tpl) => {
      const card = document.createElement('article');
      card.className = 'template-card';

      const head = document.createElement('div');
      head.className = 'template-card-head';

      const h2 = document.createElement('h2');
      h2.textContent = tpl.title;

      const desc = document.createElement('p');
      desc.textContent = tpl.description;

      head.appendChild(h2);
      head.appendChild(desc);
      card.appendChild(head);
      card.appendChild(createCodeBlock(tpl.code, tpl.lang || 'cpp'));

      listEl.appendChild(card);
    });
  }

  function renderNotFound(message) {
    document.title = '404 — CP//TERMINAL';
    setActiveNav('');
    appEl.innerHTML = `
      <div class="empty-state">
        <h1>404 // СТРАНИЦА НЕ НАЙДЕНА</h1>
        <p>${escapeHtml(message || 'Запрошенный маршрут не существует.')}</p>
        <a href="#/" class="btn btn-primary">Вернуться на главную</a>
      </div>
    `;
  }

  /* ========================================================================
     Hash Router
     ======================================================================== */
  function router() {
    const rawHash = window.location.hash || '#/';
    const clean = rawHash.replace(/^#/, '') || '/';
    const parts = clean.split('/').filter(Boolean);

    delete appEl.dataset.katexDone;
    closeMobileMenu();

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === 'problems' && parts.length === 1) {
      renderProblems();
    } else if (parts[0] === 'problem' && parts[1]) {
      renderProblemDetail(decodeURIComponent(parts[1]));
    } else if (parts[0] === 'notes' && parts.length === 1) {
      renderNotes();
    } else if (parts[0] === 'note' && parts[1]) {
      renderNoteDetail(decodeURIComponent(parts[1]));
    } else if (parts[0] === 'terms' && parts.length === 1) {
      renderTerms();
    } else if (parts[0] === 'archives' && parts.length === 1) {
      renderArchives();
    } else if (parts[0] === 'templates' && parts.length === 1) {
      renderTemplates();
    } else {
      renderNotFound();
    }

    window.scrollTo(0, 0);
    enhance(appEl);
  }

  window.addEventListener('hashchange', router);
  router();
})();
