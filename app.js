/* ============================================================================
 * Sinh Học 12 Hub — Logic ứng dụng (vanilla JS, offline-first, localStorage)
 * Chuẩn CT GDPT 2018 · Hỗ trợ file:// và http://
 * ============================================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'bio12_hub_state_v1';
  const TOPICS = window.BIO_TOPICS || [];
  const QUESTIONS = window.BIO_QUESTIONS || [];
  const SOURCES = window.BIO_SOURCES || { files: [], statusBreakdown: {}, questionStats: {} };
  const EXAM_TIPS = window.BIO_EXAM_TIPS || [];
  const EXAM_SPEC = window.BIO_EXAM_SPEC || { matrix: [], lessons: [], compareTable: null };

  // Flatten lessons for fast lookup
  const ALL_LESSONS = [];
  const LESSON_MAP = {};
  const TOPIC_MAP = {};
  TOPICS.forEach((t) => {
    TOPIC_MAP[t.id] = t;
    t.lessons.forEach((l) => {
      const enriched = { ...l, topicId: t.id, topicTitle: t.title, topicColor: t.color, badge: t.badge };
      ALL_LESSONS.push(enriched);
      LESSON_MAP[l.id] = enriched;
    });
  });

  // Question counts per lesson
  const QCOUNT_BY_LESSON = {};
  QUESTIONS.forEach((q) => {
    QCOUNT_BY_LESSON[q.lessonId] = (QCOUNT_BY_LESSON[q.lessonId] || 0) + 1;
  });

  // ---------- State & localStorage ----------
  const defaultState = {
    theme: 'light',
    activeView: 'theory',
    activeLessonId: ALL_LESSONS[0]?.id || 'b1',
    doneLessons: {},       // { lessonId: true }
    fcStatus: {},          // { 'lessonId:idx': 'mastered' | 'review' }
    starred: {},           // { questionId: true }
    examSpecDone: {},      // { matrixId: true }
    answeredTotal: 0,
    answeredCorrect: 0,
    history: []            // [{ date, title, score, maxScore, correct, total, durationSec, wrongIds }]
  };

  function isPlainObj(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      if (!isPlainObj(parsed)) return { ...defaultState };
      const safeLessonId = LESSON_MAP[parsed.activeLessonId] ? parsed.activeLessonId : defaultState.activeLessonId;
      const safeView = ['theory', 'practice', 'exam', 'formulas', 'progress'].includes(parsed.activeView) ? parsed.activeView : 'theory';
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        activeView: safeView,
        activeLessonId: safeLessonId,
        doneLessons: isPlainObj(parsed.doneLessons) ? parsed.doneLessons : {},
        fcStatus: isPlainObj(parsed.fcStatus) ? parsed.fcStatus : {},
        starred: isPlainObj(parsed.starred) ? parsed.starred : {},
        examSpecDone: isPlainObj(parsed.examSpecDone) ? parsed.examSpecDone : {},
        answeredTotal: Number.isFinite(Number(parsed.answeredTotal)) ? Math.max(0, Number(parsed.answeredTotal)) : 0,
        answeredCorrect: Number.isFinite(Number(parsed.answeredCorrect)) ? Math.max(0, Number(parsed.answeredCorrect)) : 0,
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Không lưu được localStorage:', e);
    }
  }

  // ---------- Safe helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Allow safe scientific markup tags already produced by our parser (sub, sup, b, strong, i, em, code, br)
  function safeBioHtml(str) {
    if (!str) return '';
    let s = String(str)
      // Normalize pre-escaped entities so escHtml doesn't double-escape them into literal &amp; / &gt;
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"');
    const tokens = [];
    s = s.replace(/<\/?(sub|sup|b|strong|i|em|code|br)\s*\/?>/gi, (m) => {
      tokens.push(m);
      return `\u0000${tokens.length - 1}\u0000`;
    });
    s = escHtml(s).replace(/\n/g, '<br>');
    s = s.replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return s;
  }

  function stripTags(str) {
    return String(str || '').replace(/<[^>]+>/g, '');
  }

  function formatNumber(n, decimals = 2) {
    if (!isFinite(n)) return '—';
    return Number(n).toLocaleString('vi-VN', { maximumFractionDigits: decimals });
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalizeShortAns(val) {
    return String(val ?? '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/%$/, '');
  }

  function checkShortAns(userVal, expected) {
    const u = normalizeShortAns(userVal);
    const e = normalizeShortAns(expected);
    if (!u) return false;
    if (u === e) return true;
    const un = Number(u);
    const en = Number(e);
    if (!Number.isNaN(un) && !Number.isNaN(en) && Math.abs(un - en) <= 1e-4) return true;
    return false;
  }

  function renderTablesHtml(tables) {
    if (!tables || !tables.length) return '';
    return tables
      .map((rows) => {
        if (!rows || !rows.length) return '';
        const head = rows[0];
        const body = rows.slice(1);
        return `<div class="table-wrap"><table class="data-table"><thead><tr>${head
          .map((c) => `<th>${safeBioHtml(c)}</th>`)
          .join('')}</tr></thead><tbody>${body
          .map((r) => `<tr>${r.map((c) => `<td>${safeBioHtml(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`;
      })
      .join('');
  }

  // ---------- Theme ----------
  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    $('#themeIconSun').classList.toggle('hidden', state.theme === 'dark');
    $('#themeIconMoon').classList.toggle('hidden', state.theme === 'light');
    saveState();
  }

  $('#themeToggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // ---------- Navigation ----------
  function switchView(viewName) {
    state.activeView = viewName;
    saveState();
    $$('.nav-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === viewName));
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    if (viewName === 'progress') renderProgressView();
    if (viewName === 'exam') renderExamView();
    if (viewName === 'formulas') {
      updateDnaCalc();
      updateHwCalc();
      renderFormulaSheet();
    }
    if (viewName === 'practice') updateMatchCount();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $$('.nav-tab').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));
  $('#brandHome').addEventListener('click', () => switchView('theory'));

  // Mobile sidebar
  function openMobileSidebar() {
    $('#theorySidebar').classList.add('open');
    $('#sidebarBackdrop').classList.remove('hidden');
  }
  function closeMobileSidebar() {
    $('#theorySidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.add('hidden');
  }
  $('#sidebarToggle').addEventListener('click', openMobileSidebar);
  $('#sidebarBackdrop').addEventListener('click', closeMobileSidebar);

  // ==========================================================================
  // VIEW 1: THEORY & FLASHCARDS
  // ==========================================================================
  let collapsedTopics = {};
  let theoryMode = 'summary'; // 'summary' | 'flashcard'
  let fcDeck = [];
  let fcIndex = 0;

  function renderTopicTree() {
    const tree = $('#topicTree');
    tree.innerHTML = TOPICS.map((t) => {
      const doneCount = t.lessons.filter((l) => state.doneLessons[l.id]).length;
      const isCollapsed = !!collapsedTopics[t.id];
      return `
        <div class="topic-group ${isCollapsed ? 'collapsed' : ''}" data-topic="${t.id}">
          <button class="topic-toggle" type="button">
            <span class="topic-label">
              <span>${escHtml(t.title)}</span>
              <small>${doneCount}/${t.lessons.length} bài · ${t.badge}</small>
            </span>
            <span class="chev">▾</span>
          </button>
          <div class="lesson-list">
            ${t.lessons
              .map((l) => {
                const isActive = l.id === state.activeLessonId;
                const isDone = !!state.doneLessons[l.id];
                const qn = QCOUNT_BY_LESSON[l.id] || 0;
                return `<button class="lesson-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-lesson="${l.id}" type="button">
                  <span class="lesson-dot" aria-hidden="true"></span>
                  <span>${escHtml(l.title)}${qn ? ` <span class="muted-sm">(${qn})</span>` : ''}</span>
                </button>`;
              })
              .join('')}
          </div>
        </div>`;
    }).join('');

    const totalDone = ALL_LESSONS.filter((l) => state.doneLessons[l.id]).length;
    $('#sidebarProgressText').textContent = `Đã thuộc ${totalDone}/${ALL_LESSONS.length} bài`;
    $('#sidebarProgressBar').style.width = `${ALL_LESSONS.length ? (totalDone / ALL_LESSONS.length) * 100 : 0}%`;

    tree.querySelectorAll('.topic-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const grp = btn.closest('.topic-group');
        const tid = grp.dataset.topic;
        collapsedTopics[tid] = !collapsedTopics[tid];
        grp.classList.toggle('collapsed', collapsedTopics[tid]);
      });
    });

    tree.querySelectorAll('.lesson-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectLesson(btn.dataset.lesson);
        closeMobileSidebar();
      });
    });
  }

  $('#btnExpandAll').addEventListener('click', () => {
    const anyOpen = TOPICS.some((t) => !collapsedTopics[t.id]);
    TOPICS.forEach((t) => (collapsedTopics[t.id] = anyOpen));
    $('#btnExpandAll').textContent = anyOpen ? 'Mở rộng' : 'Thu gọn';
    renderTopicTree();
  });

  function selectLesson(lessonId) {
    if (!LESSON_MAP[lessonId]) return;
    state.activeLessonId = lessonId;
    collapsedTopics[LESSON_MAP[lessonId].topicId] = false;
    saveState();
    renderTopicTree();
    renderLessonDetail();
    if (theoryMode === 'flashcard') buildFlashcardDeck();
  }

  function renderLessonDetail() {
    const l = LESSON_MAP[state.activeLessonId] || ALL_LESSONS[0];
    if (!l) return;
    const idx = ALL_LESSONS.findIndex((x) => x.id === l.id);
    const prev = ALL_LESSONS[idx - 1];
    const next = ALL_LESSONS[idx + 1];
    const isDone = !!state.doneLessons[l.id];
    const qn = QCOUNT_BY_LESSON[l.id] || 0;

    const formulasHtml =
      l.formulas && l.formulas.length
        ? `<div class="section-block">
            <h2>∑ Công thức tính nhanh</h2>
            <div class="formula-cards">
              ${l.formulas
                .map(
                  (f) => `<div class="formula-card">
                    <div class="formula-label">${safeBioHtml(f.label)}</div>
                    <div class="formula-expr">${safeBioHtml(f.expr)}</div>
                    ${f.note ? `<div class="formula-note">${safeBioHtml(f.note)}</div>` : ''}
                  </div>`
                )
                .join('')}
            </div>
          </div>`
        : '';

    const tablesHtml =
      l.tables && l.tables.length
        ? `<div class="section-block">
            <h2>▦ Bảng so sánh &amp; ghi nhớ</h2>
            <div style="display:flex;flex-direction:column;gap:12px;">
              ${l.tables
                .map(
                  (tb) => `<div class="table-wrap"><table class="data-table">
                    ${tb.caption ? `<caption>${escHtml(tb.caption)}</caption>` : ''}
                    <thead><tr>${tb.headers.map((h) => `<th>${safeBioHtml(h)}</th>`).join('')}</tr></thead>
                    <tbody>${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${safeBioHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table></div>`
                )
                .join('')}
            </div>
          </div>`
        : '';

    $('#lessonDetail').innerHTML = `
      <article class="card">
        <div class="lesson-hero">
          <div style="min-width:0;flex:1;">
            <span class="badge badge-teal">${escHtml(l.badge)} · ${escHtml(l.topicTitle)}</span>
            <h1>${escHtml(l.title)}</h1>
            <p class="lesson-summary">${escHtml(l.summary)}</p>
            <div class="kw-row">${(l.keywords || []).map((k) => `<span class="kw-pill">#${escHtml(k)}</span>`).join('')}</div>
          </div>
          <div class="lesson-actions">
            <button id="btnToggleLessonDone" class="btn btn-sm ${isDone ? 'btn-success-soft' : 'btn-soft'}">
              ${isDone ? '✓ Đã thuộc bài' : 'Đánh dấu đã thuộc'}
            </button>
          </div>
        </div>

        <div class="section-block" style="margin-top:0;">
          <h2>✦ Kiến thức trọng tâm</h2>
          <ul class="bullet-list">${(l.bullets || []).map((b) => `<li>${safeBioHtml(b)}</li>`).join('')}</ul>
        </div>

        ${formulasHtml}
        ${tablesHtml}

        <div class="section-block">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--border);">
            <span class="muted-sm">📚 Ngân hàng có <strong>${qn}</strong> câu hỏi (Trắc nghiệm, Đ/S, Trả lời ngắn) thuộc bài này và <strong>${(l.flashcards || []).length}</strong> flashcard.</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-soft btn-sm" id="btnJumpLessonFc">Ôn Flashcard</button>
              <button class="btn btn-primary btn-sm" id="btnJumpLessonQuiz">Làm bài tập (${qn} câu)</button>
            </div>
          </div>
        </div>

        <div class="lesson-nav-foot">
          ${prev ? `<button class="btn btn-outline btn-sm" data-nav-lesson="${prev.id}">← ${escHtml(prev.title)}</button>` : '<span></span>'}
          ${next ? `<button class="btn btn-outline btn-sm" data-nav-lesson="${next.id}">${escHtml(next.title)} →</button>` : '<span></span>'}
        </div>
      </article>
    `;

    $('#btnToggleLessonDone').addEventListener('click', () => {
      if (state.doneLessons[l.id]) delete state.doneLessons[l.id];
      else state.doneLessons[l.id] = true;
      saveState();
      renderTopicTree();
      renderLessonDetail();
    });
    $('#btnJumpLessonFc').addEventListener('click', () => setTheoryMode('flashcard'));
    $('#btnJumpLessonQuiz').addEventListener('click', () => startLessonPractice(l.topicId, l.id));
    $('#lessonDetail').querySelectorAll('[data-nav-lesson]').forEach((b) =>
      b.addEventListener('click', () => {
        selectLesson(b.dataset.navLesson);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
    );
  }

  function setTheoryMode(mode) {
    theoryMode = mode;
    $('#modeSummary').classList.toggle('active', mode === 'summary');
    $('#modeFlashcard').classList.toggle('active', mode === 'flashcard');
    $('#lessonDetail').classList.toggle('hidden', mode === 'flashcard');
    $('#flashcardPanel').classList.toggle('hidden', mode !== 'flashcard');
    if (mode === 'flashcard') buildFlashcardDeck();
  }

  $('#modeSummary').addEventListener('click', () => setTheoryMode('summary'));
  $('#modeFlashcard').addEventListener('click', () => setTheoryMode('flashcard'));
  $('#btnPracticeThisLesson').addEventListener('click', () => {
    const l = LESSON_MAP[state.activeLessonId];
    if (l) startLessonPractice(l.topicId, l.id);
  });

  // Exam tips banner
  $('#examTipsList').innerHTML = EXAM_TIPS.map((t) => `<li>${safeBioHtml(t)}</li>`).join('');
  $('#btnShowExamTips').addEventListener('click', () => $('#examTipsPanel').classList.toggle('hidden'));
  $('#btnCloseTips').addEventListener('click', () => $('#examTipsPanel').classList.add('hidden'));

  // Theory Search
  function runTheorySearch() {
    const q = $('#theorySearch').value.trim();
    $('#theorySearchClear').classList.toggle('hidden', !q);
    const box = $('#theorySearchResults');
    if (!q) {
      box.classList.add('hidden');
      return;
    }
    const ql = q.toLowerCase();
    const hits = [];
    ALL_LESSONS.forEach((l) => {
      const hay = [
        l.title,
        l.summary,
        ...(l.keywords || []),
        ...(l.bullets || []).map(stripTags),
        ...(l.formulas || []).map((f) => `${f.label} ${stripTags(f.expr)} ${stripTags(f.note || '')}`),
        ...(l.flashcards || []).map((c) => `${stripTags(c.q)} ${stripTags(c.a)}`)
      ].join(' · ');
      const idx = hay.toLowerCase().indexOf(ql);
      if (idx !== -1) {
        const start = Math.max(0, idx - 35);
        const snippet = escHtml(hay.slice(start, idx + q.length + 75)).replace(
          new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
          (m) => `<mark>${m}</mark>`
        );
        hits.push({ lesson: l, snippet });
      }
    });

    box.classList.remove('hidden');
    if (!hits.length) {
      box.innerHTML = `<div class="muted-sm">Không tìm thấy từ khóa "<strong>${escHtml(q)}</strong>" trong phần lý thuyết. Thử tìm ngắn hơn (vd: <code>operon</code>, <code>Hardy</code>, <code>Okazaki</code>, <code>Down</code>).</div>`;
      return;
    }
    box.innerHTML = `<div class="muted-sm" style="margin-bottom:8px;">Tìm thấy <strong>${hits.length}</strong> bài khớp từ khóa "<strong>${escHtml(q)}</strong>":</div>` +
      hits.map((h) => `<div class="sr-item" data-sr-lesson="${h.lesson.id}">
        <div style="font-weight:700;font-size:14px;">${escHtml(h.lesson.title)} <span class="badge">${escHtml(h.lesson.badge)}</span></div>
        <div class="muted-sm">…${h.snippet}…</div>
      </div>`).join('');
    box.querySelectorAll('[data-sr-lesson]').forEach((el) =>
      el.addEventListener('click', () => {
        selectLesson(el.dataset.srLesson);
        setTheoryMode('summary');
        box.classList.add('hidden');
        closeMobileSidebar();
      })
    );
  }

  $('#theorySearch').addEventListener('input', runTheorySearch);
  $('#theorySearchClear').addEventListener('click', () => {
    $('#theorySearch').value = '';
    runTheorySearch();
  });

  // Flashcards
  function buildFlashcardDeck() {
    const scope = $('#fcScope').value;
    const cur = LESSON_MAP[state.activeLessonId];
    let cards = [];
    const pushFrom = (lesson) => {
      (lesson.flashcards || []).forEach((c, i) => {
        cards.push({ key: `${lesson.id}:${i}`, lessonTitle: lesson.title, q: c.q, a: c.a });
      });
    };
    if (scope === 'lesson' && cur) pushFrom(cur);
    else if (scope === 'topic' && cur) {
      TOPIC_MAP[cur.topicId].lessons.forEach(pushFrom);
    } else if (scope === 'review') {
      ALL_LESSONS.forEach((l) => {
        (l.flashcards || []).forEach((c, i) => {
          const key = `${l.id}:${i}`;
          if (state.fcStatus[key] === 'review') cards.push({ key, lessonTitle: l.title, q: c.q, a: c.a });
        });
      });
    } else {
      ALL_LESSONS.forEach(pushFrom);
    }
    fcDeck = cards;
    fcIndex = 0;
    renderFlashcard();
  }

  function renderFlashcard() {
    const cardEl = $('#fcCard');
    cardEl.classList.remove('flipped');
    if (!fcDeck.length) {
      $('#fcCounter').textContent = '0 / 0';
      $('#fcLessonBadge').textContent = 'Trống';
      $('#fcQuestion').innerHTML = 'Chưa có thẻ ghi nhớ trong phạm vi này. Hãy chuyển sang "Toàn bộ Flashcard lớp 12".';
      $('#fcAnswer').innerHTML = '—';
      return;
    }
    const item = fcDeck[fcIndex];
    const st = state.fcStatus[item.key];
    $('#fcCounter').textContent = `${fcIndex + 1} / ${fcDeck.length}`;
    $('#fcLessonBadge').textContent = item.lessonTitle + (st === 'mastered' ? ' · ✓ Đã nhớ' : st === 'review' ? ' · Cần ôn' : '');
    $('#fcQuestion').innerHTML = safeBioHtml(item.q);
    $('#fcAnswer').innerHTML = safeBioHtml(item.a);
  }

  $('#fcScope').addEventListener('change', buildFlashcardDeck);
  $('#fcShuffle').addEventListener('click', () => {
    fcDeck = shuffleArr(fcDeck);
    fcIndex = 0;
    renderFlashcard();
  });
  $('#fcCard').addEventListener('click', () => $('#fcCard').classList.toggle('flipped'));
  $('#fcPrev').addEventListener('click', () => {
    if (!fcDeck.length) return;
    fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
    renderFlashcard();
  });
  $('#fcNext').addEventListener('click', () => {
    if (!fcDeck.length) return;
    fcIndex = (fcIndex + 1) % fcDeck.length;
    renderFlashcard();
  });
  $('#fcMarkMastered').addEventListener('click', () => {
    if (!fcDeck.length) return;
    state.fcStatus[fcDeck[fcIndex].key] = 'mastered';
    saveState();
    if (fcIndex < fcDeck.length - 1) fcIndex++;
    renderFlashcard();
  });
  $('#fcMarkReview').addEventListener('click', () => {
    if (!fcDeck.length) return;
    state.fcStatus[fcDeck[fcIndex].key] = 'review';
    saveState();
    renderFlashcard();
  });

  document.addEventListener('keydown', (e) => {
    if (state.activeView !== 'theory' || theoryMode !== 'flashcard') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.code === 'Space') {
      e.preventDefault();
      $('#fcCard').classList.toggle('flipped');
    } else if (e.code === 'ArrowRight') {
      $('#fcNext').click();
    } else if (e.code === 'ArrowLeft') {
      $('#fcPrev').click();
    }
  });

  // ==========================================================================
  // VIEW 2: PRACTICE & MOCK TESTS
  // ==========================================================================
  let activeQuiz = null; // { title, questions, answers, checked, submitted, timerId, remainingSec, startTime }

  function populatePracticeFilters() {
    const fTopic = $('#fTopic');
    const hasDacta = QUESTIONS.some((q) => q.topic === 'dacta');
    fTopic.innerHTML = `<option value="all">Tất cả chuyên đề</option>` +
      TOPICS.map((t) => `<option value="${t.id}">${escHtml(t.title)}</option>`).join('') +
      (hasDacta ? `<option value="dacta">Ôn thi theo Đặc tả (21 câu)</option>` : '');
    refreshLessonFilter();

    if (!Array.isArray(window.BIO_QUESTIONS) || QUESTIONS.length === 0) {
      $('#bankStatsSubtitle').innerHTML =
        `<strong style="color:var(--danger);">Lỗi tải dữ liệu:</strong> Không nạp được <code>./data/questions.js</code> (0 câu hỏi khả dụng). Hãy kiểm tra đường dẫn thư mục hoặc mở bản <code>sinh-hoc-12-standalone.html</code> trên điện thoại.`;
      $('#starredCountChip').textContent = Object.keys(state.starred).length;
      return;
    }

    const nMcq = QUESTIONS.filter((q) => q.type === 'mcq').length;
    const nTf = QUESTIONS.filter((q) => q.type === 'tf').length;
    const nSa = QUESTIONS.filter((q) => q.type === 'sa').length;
    const nRev = QUESTIONS.filter((q) => q.needs_review).length;
    $('#bankStatsSubtitle').innerHTML =
      `Hiện có <strong>${QUESTIONS.length.toLocaleString('vi-VN')}</strong> câu hỏi từ tài liệu local: <strong>${nMcq}</strong> TN 4 lựa chọn · <strong>${nTf}</strong> Đúng/Sai · <strong>${nSa}</strong> Trả lời ngắn (${nRev} câu gắn cờ <code>needs_review</code>).`;
    $('#starredCountChip').textContent = Object.keys(state.starred).length;
  }

  function refreshLessonFilter() {
    const tid = $('#fTopic').value;
    const fLesson = $('#fLesson');
    const lessons =
      tid === 'all'
        ? ALL_LESSONS
        : tid === 'dacta'
        ? (EXAM_SPEC.lessons || [])
        : TOPIC_MAP[tid]?.lessons || [];
    const extras = tid === 'all' ? [{ id: 'pbc2027', title: 'Đề thi thử Chuyên Phan Bội Châu (PDF)' }] : [];
    fLesson.innerHTML = `<option value="all">Tất cả bài học</option>` +
      [...lessons, ...extras]
        .map((l) => `<option value="${l.id}">${escHtml(l.title)} (${QCOUNT_BY_LESSON[l.id] || 0})</option>`)
        .join('');
  }

  function getFilteredQuestions() {
    const topic = $('#fTopic').value;
    const lesson = $('#fLesson').value;
    const type = $('#fType').value;
    const diff = $('#fDiff').value;
    const excludeImg = $('#fExcludeImg').checked;
    const onlyStarred = $('#fOnlyStarred').checked;
    const onlyReview = $('#fOnlyReview').checked;

    return QUESTIONS.filter((q) => {
      if (topic !== 'all' && q.topic !== topic) return false;
      if (lesson !== 'all' && q.lessonId !== lesson) return false;
      if (type !== 'all' && q.type !== type) return false;
      if (diff !== 'all' && q.difficulty !== diff) return false;
      if (excludeImg && q.hasImage && !q.sourceImage) return false;
      if (onlyStarred && !state.starred[q.id]) return false;
      if (onlyReview && !q.needs_review) return false;
      return true;
    });
  }

  function updateMatchCount() {
    const matches = getFilteredQuestions();
    $('#matchCountText').innerHTML = `Phù hợp: <strong>${matches.length.toLocaleString('vi-VN')}</strong> câu hỏi`;
    $('#btnStartQuiz').disabled = matches.length === 0;
    const pdfBtn = $('#btnExportFilterPdf');
    if (pdfBtn) {
      pdfBtn.disabled = matches.length === 0;
      const cntVal = $('#fCount').value;
      const planned = cntVal === 'all' ? matches.length : Math.min(matches.length, Number(cntVal));
      pdfBtn.textContent = planned > 0 ? `Xuất PDF (${planned} câu)` : 'Xuất PDF đề lọc';
    }
    $('#starredCountChip').textContent = Object.keys(state.starred).length;
  }

  ['#fTopic', '#fLesson', '#fType', '#fDiff', '#fCount', '#fExcludeImg', '#fOnlyStarred', '#fOnlyReview'].forEach((sel) => {
    $(sel).addEventListener('change', () => {
      if (sel === '#fTopic') refreshLessonFilter();
      updateMatchCount();
    });
  });

  function startLessonPractice(topicId, lessonId) {
    switchView('practice');
    $('#fTopic').value = topicId;
    refreshLessonFilter();
    $('#fLesson').value = lessonId;
    $('#fType').value = 'all';
    $('#fDiff').value = 'all';
    $('#fOnlyStarred').checked = false;
    $('#fOnlyReview').checked = false;
    $('#fCount').value = '15';
    $('#fTimer').value = '0';
    updateMatchCount();
    const pool = getFilteredQuestions();
    if (pool.length) launchQuiz(`Luyện bài: ${LESSON_MAP[lessonId]?.title || lessonId}`, shuffleArr(pool).slice(0, 15), 0);
  }

  // Presets
  $$('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const p = chip.dataset.preset;
      if (p === 'dacta') {
        const pool = QUESTIONS.filter((q) => q.topic === 'dacta');
        if (!pool.length) return;
        launchQuiz('Bộ ôn theo Ma trận Đặc tả (Thi tập trung & Tại lớp · 21 câu)', pool, 30);
      } else if (p === 'free') {
        $('#fTopic').value = 'all';
        refreshLessonFilter();
        $('#fType').value = 'all';
        $('#fDiff').value = 'all';
        $('#fExcludeImg').checked = true;
        $('#fOnlyStarred').checked = false;
        $('#fOnlyReview').checked = false;
        $('#fCount').value = '15';
        $('#fTimer').value = '0';
        updateMatchCount();
        const pool = getFilteredQuestions();
        launchQuiz('Luyện tập tự do (15 câu)', shuffleArr(pool).slice(0, 15), 0);
      } else if (p === 'thpt2025') {
        // Authentic 2025+ TN THPT structure: 18 MCQ + 4 TF + 6 SA = 28 questions, 50 min
        const base = QUESTIONS.filter((q) => !q.hasImage);
        const mcq = shuffleArr(base.filter((q) => q.type === 'mcq')).slice(0, 18);
        const tf = shuffleArr(base.filter((q) => q.type === 'tf')).slice(0, 4);
        const sa = shuffleArr(base.filter((q) => q.type === 'sa')).slice(0, 6);
        launchQuiz('Đề thi thử TN THPT (18 TN · 4 Đ/S · 6 TLN)', [...mcq, ...tf, ...sa], 50);
      } else if (p === 'pbc') {
        const pool = QUESTIONS.filter((q) => q.lessonId === 'pbc2027');
        if (!pool.length) return;
        launchQuiz('Đề Chuyên Phan Bội Châu (Nghệ An — OCR từ PDF)', pool, 30);
      } else if (p === 'starred') {
        const pool = QUESTIONS.filter((q) => state.starred[q.id]);
        if (!pool.length) {
          alert('Bạn chưa gắn sao câu hỏi nào. Nhấn biểu tượng ★ trên câu hỏi để lưu lại!');
          return;
        }
        launchQuiz(`Ôn tập câu gắn sao (${pool.length} câu)`, pool, 0);
      } else if (p === 'review') {
        const pool = QUESTIONS.filter((q) => q.sourceImage || q.lessonId === 'pbc2027');
        launchQuiz(`Câu OCR từ ảnh & PDF (${pool.length} câu · needs_review)`, pool, 0);
      }
    });
  });

  $('#btnStartQuiz').addEventListener('click', () => {
    let pool = getFilteredQuestions();
    if (!pool.length) return;
    if ($('#fShuffle').checked) pool = shuffleArr(pool);
    const cntVal = $('#fCount').value;
    if (cntVal !== 'all') pool = pool.slice(0, Number(cntVal));
    const timerMin = Number($('#fTimer').value || 0);
    const tName = $('#fTopic').value === 'all' ? 'Tổng hợp' : $('#fTopic').value === 'dacta' ? 'Ôn thi theo Đặc tả' : TOPIC_MAP[$('#fTopic').value]?.title;
    launchQuiz(`Luyện tập: ${tName} (${pool.length} câu)`, pool, timerMin);
  });

  function stopTimer() {
    if (activeQuiz && activeQuiz.timerId) {
      clearInterval(activeQuiz.timerId);
      activeQuiz.timerId = null;
    }
  }

  function launchQuiz(title, qList, timerMinutes) {
    stopTimer();
    activeQuiz = {
      title,
      questions: qList,
      answers: {},    // { qId: index | {a,b,c,d} | string }
      checked: {},    // { qId: true }
      submitted: false,
      startTime: Date.now(),
      remainingSec: timerMinutes > 0 ? timerMinutes * 60 : 0,
      timerId: null
    };

    $('#practiceSetup').classList.add('hidden');
    $('#quizResultBanner').classList.add('hidden');
    $('#practiceRunner').classList.remove('hidden');
    $('#quizModeTitle').textContent = title;
    $('#btnSubmitQuiz').classList.remove('hidden');
    $('#btnRetryWrongSide').classList.add('hidden');

    if (timerMinutes > 0) {
      $('#timerDisplay').classList.remove('hidden');
      updateTimerText();
      activeQuiz.timerId = setInterval(() => {
        activeQuiz.remainingSec--;
        updateTimerText();
        if (activeQuiz.remainingSec <= 0) {
          stopTimer();
          submitQuiz(true);
        }
      }, 1000);
    } else {
      $('#timerDisplay').classList.add('hidden');
    }

    renderQuizAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateTimerText() {
    const s = Math.max(0, activeQuiz.remainingSec);
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    const el = $('#timerDisplay');
    el.textContent = `⏱ ${mm}:${ss}`;
    el.classList.toggle('urgent', s <= 120);
  }

  $('#btnExitQuiz').addEventListener('click', () => {
    stopTimer();
    activeQuiz = null;
    $('#practiceRunner').classList.add('hidden');
    $('#quizResultBanner').classList.add('hidden');
    $('#practiceSetup').classList.remove('hidden');
    updateMatchCount();
  });

  function isAnswered(q) {
    const a = activeQuiz.answers[q.id];
    if (q.type === 'mcq') return typeof a === 'number';
    if (q.type === 'tf') return a && Object.keys(a).length > 0;
    return typeof a === 'string' && a.trim().length > 0;
  }

  // Evaluate a single question -> { status: 'ok'|'partial'|'bad'|'unanswered', pts, maxPts }
  function gradeQuestion(q) {
    const a = activeQuiz.answers[q.id];
    if (q.type === 'mcq') {
      const maxPts = 0.25;
      if (typeof a !== 'number') return { status: 'unanswered', pts: 0, maxPts };
      return a === q.answer ? { status: 'ok', pts: maxPts, maxPts } : { status: 'bad', pts: 0, maxPts };
    }
    if (q.type === 'tf') {
      const maxPts = 1.0;
      if (!a || !Object.keys(a).length) return { status: 'unanswered', pts: 0, maxPts };
      let right = 0;
      q.statements.forEach((s) => {
        if (a[s.key] === s.answer) right++;
      });
      // Authentic 2025+ VN Ministry of Education scoring for True/False:
      const mapPts = [0, 0.1, 0.25, 0.5, 1.0];
      const pts = mapPts[right];
      const status = right === 4 ? 'ok' : right === 0 ? 'bad' : 'partial';
      return { status, pts, maxPts, rightCount: right };
    }
    // sa
    const maxPts = 0.25;
    if (typeof a !== 'string' || !a.trim()) return { status: 'unanswered', pts: 0, maxPts };
    return checkShortAns(a, q.answer) ? { status: 'ok', pts: maxPts, maxPts } : { status: 'bad', pts: 0, maxPts };
  }

  function renderQuestionCard(q, idx) {
    const revealed = activeQuiz.submitted || !!activeQuiz.checked[q.id];
    const g = revealed ? gradeQuestion(q) : null;
    const stateCls = g ? `state-${g.status}` : '';
    const isStar = !!state.starred[q.id];
    const typeLabel = q.type === 'mcq' ? 'TN 4 lựa chọn' : q.type === 'tf' ? 'Đúng / Sai' : 'Trả lời ngắn';
    const diffLabel = q.difficulty === 'remember' ? 'Nhận biết' : q.difficulty === 'understand' ? 'Thông hiểu' : 'Vận dụng';

    let bodyHtml = '';
    if (q.type === 'mcq') {
      const chosen = activeQuiz.answers[q.id];
      bodyHtml = `<div class="mcq-options">
        ${q.options
          .map((opt, oi) => {
            const letter = ['A', 'B', 'C', 'D'][oi];
            let cls = '';
            if (revealed) {
              if (oi === q.answer) cls = 'correct';
              else if (oi === chosen) cls = 'wrong';
            } else if (oi === chosen) cls = 'selected';
            return `<button class="opt-btn ${cls}" type="button" data-q="${q.id}" data-opt="${oi}" ${revealed ? 'disabled' : ''}>
              <span class="opt-letter">${letter}</span>
              <span>${safeBioHtml(opt)}</span>
            </button>`;
          })
          .join('')}
      </div>`;
    } else if (q.type === 'tf') {
      const ansMap = activeQuiz.answers[q.id] || {};
      bodyHtml = `<div class="tf-list">
        ${q.statements
          .map((s) => {
            const val = ansMap[s.key];
            let rowCls = '';
            let tag = '';
            if (revealed) {
              const ok = val === s.answer;
              rowCls = ok ? 'ok' : 'bad';
              tag = `<span class="badge ${ok ? 'badge-ok' : 'badge-bad'}">Đ/A: ${s.answer ? 'Đúng' : 'Sai'}</span>`;
            }
            return `<div class="tf-row ${rowCls}">
              <div><strong>${s.key})</strong> ${safeBioHtml(s.text)} ${tag}</div>
              <div class="tf-btns">
                <button type="button" class="tf-choice ${val === true ? 'selected' : ''}" data-tf-q="${q.id}" data-tf-k="${s.key}" data-tf-v="1" ${revealed ? 'disabled' : ''}>Đúng</button>
                <button type="button" class="tf-choice ${val === false ? 'selected' : ''}" data-tf-q="${q.id}" data-tf-k="${s.key}" data-tf-v="0" ${revealed ? 'disabled' : ''}>Sai</button>
              </div>
            </div>`;
          })
          .join('')}
      </div>`;
    } else {
      const curVal = activeQuiz.answers[q.id] || '';
      bodyHtml = `<div class="sa-wrap">
        <input type="text" class="input-text sa-input" placeholder="Nhập đáp án số…" data-sa-q="${q.id}" value="${escHtml(curVal)}" ${revealed ? 'disabled' : ''} />
        ${
          revealed
            ? `<span class="badge ${g.status === 'ok' ? 'badge-ok' : 'badge-bad'}">Đáp án đúng: ${escHtml(q.answer)}</span>`
            : `<span class="muted-sm">Chấp nhận dấu phẩy hoặc dấu chấm thập phân (vd: <code>0,25</code> hoặc <code>0.25</code>)</span>`
        }
      </div>`;
    }

    const expHtml = revealed
      ? `<div class="q-exp">
          <strong class="exp-title">
            ${g.status === 'ok' ? '✓ Chính xác!' : g.status === 'partial' ? `◐ Đúng ${g.rightCount}/4 ý (+${g.pts}đ)` : g.status === 'bad' ? '✗ Chưa chính xác' : '○ Chưa trả lời'}
            — Lời giải &amp; Giải thích
          </strong>
          <div>${q.explanation ? safeBioHtml(q.explanation) : '<em class="muted-sm">Câu này chưa có lời giải chi tiết trong tệp gốc.</em>'}</div>
        </div>`
      : '';

    const imgBtn = q.sourceImage
      ? `<button type="button" class="btn btn-soft btn-sm" data-toggle-img="${q.id}">Xem ảnh gốc</button>`
      : '';
    const imgBox = q.sourceImage
      ? `<div class="q-img-preview hidden" id="imgbox-${q.id}">
          <div class="muted-sm" style="margin-bottom:6px;">Ảnh gốc: <code>${escHtml(q.sourceImage)}</code></div>
          <img src="./${escHtml(encodeURI(q.sourceImage))}" alt="Ảnh nguồn ${escHtml(q.sourceImage)}" loading="lazy" data-src-img="${q.id}" />
          <div class="img-missing-note hidden" id="imgerr-${q.id}">
            Ảnh gốc được lưu cục bộ (không tải lên bản chia sẻ công khai để bảo vệ bản quyền tài liệu và tối ưu tốc độ tải). Bạn vẫn có thể đọc đầy đủ nội dung câu hỏi và lời giải ngay bên dưới.
          </div>
        </div>`
      : '';

    return `<div class="q-card ${stateCls}" id="qcard-${q.id}">
      <div class="q-head">
        <div class="q-badges">
          <span class="q-num">Câu ${idx + 1}</span>
          <span class="badge badge-teal">${typeLabel}</span>
          <span class="badge">${diffLabel}</span>
          <span class="badge badge-blue">${escHtml(q.lessonTitle)}</span>
          ${q.needs_review ? `<span class="badge badge-warn" title="Câu OCR hoặc có hình ảnh gốc — nên kiểm tra lại trước khi dùng làm đáp án chính thức">⚠ needs_review</span>` : ''}
        </div>
        <button type="button" class="star-btn ${isStar ? 'active' : ''}" data-star="${q.id}" title="Gắn sao lưu câu hỏi">${isStar ? '★' : '☆'}</button>
      </div>
      <div class="q-prompt">${safeBioHtml(q.prompt)}</div>
      ${q.tables ? `<div class="q-tables">${renderTablesHtml(q.tables)}</div>` : ''}
      ${bodyHtml}
      <div class="q-foot">
        <span class="q-src">Nguồn: <code>${escHtml(q.source)}</code> (Câu ${q.sourceNum})</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${imgBtn}
          ${!activeQuiz.submitted ? `<button type="button" class="btn btn-soft btn-sm" data-check="${q.id}">${revealed ? 'Đã kiểm tra' : 'Kiểm tra câu này'}</button>` : ''}
        </div>
      </div>
      ${imgBox}
      ${expHtml}
    </div>`;
  }

  function renderQuizAll() {
    if (!activeQuiz) return;
    $('#quizBody').innerHTML = activeQuiz.questions.map((q, i) => renderQuestionCard(q, i)).join('');
    bindQuizHandlers();
    renderPalette();
  }

  function rerenderSingleCard(qId) {
    const idx = activeQuiz.questions.findIndex((q) => q.id === qId);
    if (idx === -1) return;
    const oldEl = $(`#qcard-${qId}`);
    if (!oldEl) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = renderQuestionCard(activeQuiz.questions[idx], idx);
    oldEl.replaceWith(wrap.firstElementChild);
    bindCardHandlers($(`#qcard-${qId}`));
    renderPalette();
  }

  function bindCardHandlers(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeQuiz.answers[btn.dataset.q] = Number(btn.dataset.opt);
        rerenderSingleCard(btn.dataset.q);
      });
    });
    rootEl.querySelectorAll('[data-tf-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.tfQ;
        const k = btn.dataset.tfK;
        const v = btn.dataset.tfV === '1';
        activeQuiz.answers[qId] = { ...(activeQuiz.answers[qId] || {}), [k]: v };
        rerenderSingleCard(qId);
      });
    });
    rootEl.querySelectorAll('[data-sa-q]').forEach((inp) => {
      inp.addEventListener('input', () => {
        activeQuiz.answers[inp.dataset.saQ] = inp.value;
        renderPalette();
      });
    });
    rootEl.querySelectorAll('[data-check]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.check;
        activeQuiz.checked[qId] = true;
        rerenderSingleCard(qId);
      });
    });
    rootEl.querySelectorAll('[data-star]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.star;
        if (state.starred[qId]) delete state.starred[qId];
        else state.starred[qId] = true;
        saveState();
        btn.classList.toggle('active', !!state.starred[qId]);
        btn.textContent = state.starred[qId] ? '★' : '☆';
        renderPalette();
      });
    });
    rootEl.querySelectorAll('[data-toggle-img]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = $(`#imgbox-${btn.dataset.toggleImg}`);
        if (box) box.classList.toggle('hidden');
      });
    });
    rootEl.querySelectorAll('[data-src-img]').forEach((img) => {
      img.addEventListener('error', () => {
        img.classList.add('hidden');
        const note = $(`#imgerr-${img.dataset.srcImg}`);
        if (note) note.classList.remove('hidden');
      }, { once: true });
    });
  }

  function bindQuizHandlers() {
    bindCardHandlers($('#quizBody'));
  }

  function renderPalette() {
    if (!activeQuiz) return;
    let ansCount = 0;
    $('#questionPalette').innerHTML = activeQuiz.questions
      .map((q, i) => {
        const revealed = activeQuiz.submitted || !!activeQuiz.checked[q.id];
        const cls = ['pal-btn'];
        if (revealed) {
          const g = gradeQuestion(q);
          if (g.status !== 'unanswered') cls.push(g.status);
        } else if (isAnswered(q)) {
          cls.push('answered');
        }
        if (isAnswered(q)) ansCount++;
        if (state.starred[q.id]) cls.push('starred');
        return `<button type="button" class="${cls.join(' ')}" data-jump="${q.id}">${i + 1}</button>`;
      })
      .join('');
    $('#quizProgressLabel').textContent = `${ansCount} / ${activeQuiz.questions.length} câu đã trả lời`;
    $('#questionPalette').querySelectorAll('[data-jump]').forEach((b) =>
      b.addEventListener('click', () => {
        const el = $(`#qcard-${b.dataset.jump}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
    );
  }

  function submitQuiz(autoByTimer = false) {
    if (!activeQuiz || activeQuiz.submitted) return;
    stopTimer();
    activeQuiz.submitted = true;
    const durationSec = Math.round((Date.now() - activeQuiz.startTime) / 1000);

    let pts = 0;
    let maxPts = 0;
    let fullCorrect = 0;
    const wrongIds = [];
    const byTopic = {};

    activeQuiz.questions.forEach((q) => {
      const g = gradeQuestion(q);
      pts += g.pts;
      maxPts += g.maxPts;
      byTopic[q.topic] = byTopic[q.topic] || { ok: 0, total: 0 };
      byTopic[q.topic].total++;
      if (g.status === 'ok') {
        fullCorrect++;
        byTopic[q.topic].ok++;
      } else {
        wrongIds.push(q.id);
      }
    });

    const score10 = maxPts > 0 ? (pts / maxPts) * 10 : 0;
    const acc = activeQuiz.questions.length ? Math.round((fullCorrect / activeQuiz.questions.length) * 100) : 0;

    state.answeredTotal += activeQuiz.questions.length;
    state.answeredCorrect += fullCorrect;
    state.history.unshift({
      date: new Date().toISOString(),
      title: activeQuiz.title,
      score10: Number(score10.toFixed(2)),
      rawPts: Number(pts.toFixed(2)),
      maxPts: Number(maxPts.toFixed(2)),
      correct: fullCorrect,
      total: activeQuiz.questions.length,
      durationSec,
      wrongIds
    });
    if (state.history.length > 40) state.history = state.history.slice(0, 40);
    saveState();

    // Render result banner
    const banner = $('#quizResultBanner');
    banner.classList.remove('hidden');
    // Insert right before quizBody inside runner
    const runner = $('#practiceRunner');
    runner.insertBefore(banner, runner.querySelector('.quiz-layout'));

    const mins = Math.floor(durationSec / 60);
    const secs = durationSec % 60;

    banner.innerHTML = `
      <div class="result-top">
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
          <div class="score-circle">
            <strong>${score10.toFixed(2)}</strong>
            <span>/ 10 điểm</span>
          </div>
          <div>
            <h2 style="margin:0;font-size:19px;">${autoByTimer ? '⏰ Hết giờ — Đã tự động nộp bài!' : '🎉 Hoàn thành bài làm!'}</h2>
            <p class="muted" style="margin:4px 0 0;">Đúng trọn vẹn <strong>${fullCorrect}/${activeQuiz.questions.length}</strong> câu (${acc}%) · Điểm thô: <strong>${pts.toFixed(2)}/${maxPts.toFixed(2)}</strong> · Thời gian: <strong>${mins}p ${secs}s</strong></p>
            <div class="result-actions">
              ${wrongIds.length ? `<button id="btnRetryWrong" class="btn btn-warn-soft btn-sm">↺ Làm lại ${wrongIds.length} câu sai/chưa trọn vẹn</button>` : `<span class="badge badge-ok">Xuất sắc — không có câu sai!</span>`}
              <button id="btnNewQuizSame" class="btn btn-soft btn-sm">Làm đề mới</button>
            </div>
          </div>
        </div>
      </div>
      <div class="topic-breakdown">
        ${Object.entries(byTopic)
          .map(([tid, d]) => {
            const pct = Math.round((d.ok / d.total) * 100);
            return `<div class="tb-item">
              <div class="tb-row"><span>${escHtml(TOPIC_MAP[tid]?.title || tid)}</span><span>${d.ok}/${d.total} (${pct}%)</span></div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>`;
          })
          .join('')}
      </div>
    `;

    $('#btnSubmitQuiz').classList.add('hidden');
    if (wrongIds.length) {
      $('#btnRetryWrongSide').classList.remove('hidden');
      $('#btnRetryWrongSide').textContent = `↺ Làm lại ${wrongIds.length} câu sai`;
      $('#btnRetryWrong').addEventListener('click', () => retryWrongQuestions(wrongIds));
      $('#btnRetryWrongSide').onclick = () => retryWrongQuestions(wrongIds);
    }
    $('#btnNewQuizSame').addEventListener('click', () => $('#btnExitQuiz').click());

    renderQuizAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function retryWrongQuestions(ids) {
    const set = new Set(ids);
    const pool = QUESTIONS.filter((q) => set.has(q.id));
    if (!pool.length) return;
    launchQuiz(`Làm lại câu sai (${pool.length} câu)`, pool, 0);
  }

  $('#btnSubmitQuiz').addEventListener('click', () => submitQuiz(false));

  // ---------- Direct .PDF File Download (offline: html2canvas + jsPDF) ----------
  let pdfExportPool = [];
  let isExportingPdf = false;

  function slugifyPdfName(title) {
    const clean = String(title || 'de-sinh-hoc-12')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64);
    return (clean || 'de-sinh-hoc-12') + '.pdf';
  }

  function openPdfModal(defaultTitle, defaultDuration, qList) {
    if (!qList || !qList.length) {
      alert('Không có câu hỏi nào để xuất PDF.');
      return;
    }
    pdfExportPool = qList;
    const t = defaultTitle || 'Đề luyện tập Sinh học 12';
    $('#pdfTitle').value = t;
    $('#pdfFileName').value = slugifyPdfName(t);
    $('#pdfDuration').value = defaultDuration || '50 phút';
    const nMcq = qList.filter((q) => q.type === 'mcq').length;
    const nTf = qList.filter((q) => q.type === 'tf').length;
    const nSa = qList.filter((q) => q.type === 'sa').length;
    $('#pdfModalCount').textContent = `${qList.length} câu (${nMcq} TN · ${nTf} Đ/S · ${nSa} TLN)${qList.length > 80 ? ' — lưu ý số trang lớn, quá trình tạo file sẽ lâu hơn' : ''}`;
    $('#pdfStatusBox').classList.add('hidden');
    $('#pdfProgressBar').style.width = '0%';
    $('#btnConfirmPdf').disabled = false;
    $('#btnConfirmPdf').textContent = '⬇ Tải file PDF về máy';
    $('#pdfExportModal').classList.remove('hidden');
    $('#pdfTitle').focus();
  }

  function closePdfModal() {
    if (isExportingPdf) return;
    $('#pdfExportModal').classList.add('hidden');
  }

  function buildPdfBlocks(qList, opts) {
    const mcq = qList.filter((q) => q.type === 'mcq');
    const tf = qList.filter((q) => q.type === 'tf');
    const sa = qList.filter((q) => q.type === 'sa');
    const showAns = opts.mode === 'answers' || opts.mode === 'full';
    const showFull = opts.mode === 'full';
    const diffName = (d) => (d === 'remember' ? 'Nhận biết' : d === 'understand' ? 'Thông hiểu' : 'Vận dụng');
    const metaHtml = (q) =>
      opts.includeMeta
        ? ` <span class="pr-meta">[${diffName(q.difficulty)} · ${escHtml(q.lessonTitle || q.topic)}]</span>`
        : '';

    const blocks = []; // { html, isHeading?, pageBreakBefore? }
    blocks.push({
      html: `<div class="pr-header">
        <div class="pr-header-top">
          <div>
            <div class="pr-brand">SINH HỌC 12 HUB · CT GDPT 2018</div>
            <div class="pr-sub">Ôn thi Tốt nghiệp THPT &amp; Đánh giá năng lực</div>
          </div>
          <div class="pr-right">
            <h1 class="pr-title">${escHtml(opts.title)}</h1>
            <div class="pr-sub">Thời gian làm bài: <strong>${escHtml(opts.duration || 'Không giới hạn')}</strong> · Tổng số: <strong>${qList.length} câu</strong></div>
          </div>
        </div>
        ${
          opts.includeHeader
            ? `<div class="pr-student">
                <span>Họ và tên: ………………………………………………</span>
                <span>Lớp: …………………</span>
                <span>Điểm: …………</span>
              </div>`
            : ''
        }
      </div>`
    });

    if (mcq.length) {
      blocks.push({
        isHeading: true,
        html: `<h2 class="pr-section">PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (${mcq.length} câu)</h2>`
      });
      mcq.forEach((q, i) => {
        const shortOpts = q.options.every((o) => stripTags(o).length <= 34);
        blocks.push({
          html: `<div class="pr-q">
            <div class="pr-q-stem"><strong>Câu ${i + 1}.</strong> ${safeBioHtml(q.prompt)}${metaHtml(q)}</div>
            ${q.tables ? `<div class="pr-tables">${renderTablesHtml(q.tables)}</div>` : ''}
            <div class="pr-opts ${shortOpts ? 'cols-2' : 'cols-1'}">
              ${q.options.map((o, oi) => `<div><strong>${['A', 'B', 'C', 'D'][oi]}.</strong> ${safeBioHtml(o)}</div>`).join('')}
            </div>
          </div>`
        });
      });
    }

    if (tf.length) {
      blocks.push({
        isHeading: true,
        html: `<h2 class="pr-section">PHẦN II. Câu trắc nghiệm đúng sai (${tf.length} câu)</h2>
          <p class="pr-note">Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn Đúng (Đ) hoặc Sai (S).</p>`
      });
      tf.forEach((q, i) => {
        blocks.push({
          html: `<div class="pr-q">
            <div class="pr-q-stem"><strong>Câu ${i + 1}.</strong> ${safeBioHtml(q.prompt)}${metaHtml(q)}</div>
            ${q.tables ? `<div class="pr-tables">${renderTablesHtml(q.tables)}</div>` : ''}
            <table class="pr-tf-table">
              <thead><tr><th style="width:36px;text-align:center;">Ý</th><th>Nội dung phát biểu</th><th style="width:82px;text-align:center;">Đ / S</th></tr></thead>
              <tbody>
                ${q.statements
                  .map((s) => `<tr><td style="text-align:center;"><strong>${s.key})</strong></td><td>${safeBioHtml(s.text)}</td><td style="text-align:center;">☐ Đ &nbsp; ☐ S</td></tr>`)
                  .join('')}
              </tbody>
            </table>
          </div>`
        });
      });
    }

    if (sa.length) {
      blocks.push({
        isHeading: true,
        html: `<h2 class="pr-section">PHẦN III. Câu trắc nghiệm trả lời ngắn (${sa.length} câu)</h2>`
      });
      sa.forEach((q, i) => {
        blocks.push({
          html: `<div class="pr-q">
            <div class="pr-q-stem"><strong>Câu ${i + 1}.</strong> ${safeBioHtml(q.prompt)}${metaHtml(q)}</div>
            ${q.tables ? `<div class="pr-tables">${renderTablesHtml(q.tables)}</div>` : ''}
            <div class="pr-sa-line">Đáp án: _________________________</div>
          </div>`
        });
      });
    }

    if (showAns) {
      blocks.push({
        pageBreakBefore: true,
        isHeading: true,
        html: `<h1 class="pr-ans-title">BẢNG ĐÁP ÁN${showFull ? ' &amp; HƯỚNG DẪN GIẢI CHI TIẾT' : ''}</h1>
          <div class="pr-sub" style="text-align:center;margin-bottom:10px;">${escHtml(opts.title)}</div>`
      });

      if (mcq.length) {
        blocks.push({
          html: `<h3 class="pr-sub-h">Phần I — Trắc nghiệm 4 lựa chọn</h3>
            <div class="pr-ans-grid">${mcq.map((q, i) => `<div class="pr-ans-cell"><strong>${i + 1}</strong><span>${['A', 'B', 'C', 'D'][q.answer]}</span></div>`).join('')}</div>`
        });
      }
      if (tf.length) {
        blocks.push({
          html: `<h3 class="pr-sub-h">Phần II — Trắc nghiệm Đúng / Sai</h3>
            <table class="pr-key-table"><thead><tr><th>Câu</th><th>a)</th><th>b)</th><th>c)</th><th>d)</th></tr></thead><tbody>
              ${tf.map((q, i) => `<tr><td><strong>Câu ${i + 1}</strong></td>${q.statements.map((s) => `<td>${s.answer ? 'Đ' : 'S'}</td>`).join('')}</tr>`).join('')}
            </tbody></table>`
        });
      }
      if (sa.length) {
        blocks.push({
          html: `<h3 class="pr-sub-h">Phần III — Trắc nghiệm Trả lời ngắn</h3>
            <div class="pr-ans-grid">${sa.map((q, i) => `<div class="pr-ans-cell pr-ans-wide"><strong>Câu ${i + 1}</strong><span>${escHtml(q.answer)}</span></div>`).join('')}</div>`
        });
      }

      if (showFull) {
        const pushExp = (arr, labelPrefix, fmtAns) => {
          if (!arr.length) return;
          blocks.push({ isHeading: true, html: `<h3 class="pr-sub-h">Lời giải chi tiết — ${labelPrefix}</h3>` });
          arr.forEach((q, i) => {
            blocks.push({
              html: `<div class="pr-exp-item"><strong>Câu ${i + 1} (Đ/A: ${fmtAns(q)}):</strong> ${q.explanation ? safeBioHtml(q.explanation) : '<em>Chưa có lời giải chi tiết trong tệp gốc.</em>'}</div>`
            });
          });
        };
        pushExp(mcq, 'Phần I', (q) => ['A', 'B', 'C', 'D'][q.answer]);
        pushExp(tf, 'Phần II', (q) => q.statements.map((s) => `${s.key}:${s.answer ? 'Đ' : 'S'}`).join(' · '));
        pushExp(sa, 'Phần III', (q) => escHtml(q.answer));
      }
    }

    return blocks;
  }

  function createPdfPageEl(pageNum) {
    const page = document.createElement('div');
    page.className = 'pdf-page';
    const body = document.createElement('div');
    body.className = 'pdf-page-body';
    const foot = document.createElement('div');
    foot.className = 'pdf-page-footer';
    foot.innerHTML = `<span>Sinh Học 12 Hub · CT GDPT 2018</span><span class="pdf-pg-num">Trang ${pageNum}</span>`;
    page.appendChild(body);
    page.appendChild(foot);
    return { page, body, foot };
  }

  async function downloadPdfFile() {
    if (isExportingPdf || !pdfExportPool.length) return;

    if (typeof window.html2canvas !== 'function' || !window.jspdf || !window.jspdf.jsPDF) {
      alert('Không tải được thư viện tạo PDF offline (./vendor/html2canvas.min.js hoặc ./vendor/jspdf.umd.min.js). Hãy kiểm tra lại thư mục vendor/ hoặc dùng bản sinh-hoc-12-standalone.html.');
      return;
    }

    const modeEl = document.querySelector('input[name="pdfMode"]:checked');
    const title = $('#pdfTitle').value.trim() || 'Đề luyện tập Sinh học 12';
    let fileName = $('#pdfFileName').value.trim() || slugifyPdfName(title);
    fileName = fileName.replace(/[\\/:*?"<>|]/g, '-');
    if (!/\.pdf$/i.test(fileName)) fileName += '.pdf';

    const opts = {
      title,
      duration: $('#pdfDuration').value.trim() || 'Không giới hạn',
      mode: modeEl ? modeEl.value : 'questions',
      includeHeader: $('#pdfIncludeHeader').checked,
      includeMeta: $('#pdfIncludeMeta').checked
    };

    isExportingPdf = true;
    const btn = $('#btnConfirmPdf');
    const statusBox = $('#pdfStatusBox');
    const statusText = $('#pdfStatusText');
    const progBar = $('#pdfProgressBar');
    btn.disabled = true;
    btn.textContent = 'Đang tạo file PDF…';
    statusBox.classList.remove('hidden');
    statusText.textContent = 'Đang dàn trang A4…';
    progBar.style.width = '5%';

    // Create offscreen staging container with fixed A4 width (794px @ 96dpi)
    const stage = document.createElement('div');
    stage.className = 'pdf-stage';
    document.body.appendChild(stage);

    try {
      const blocks = buildPdfBlocks(pdfExportPool, opts);
      const maxBodyHeight = 1018; // 1123px A4 height - 44px top - 61px bottom/footer
      const pages = [];
      let cur = createPdfPageEl(1);
      stage.appendChild(cur.page);
      pages.push(cur);

      // Build DOM wrappers so heading stays glued with next block if it overflows
      const blockNodes = blocks.map((b) => {
        const el = document.createElement('div');
        el.innerHTML = b.html;
        el.dataset.isHeading = b.isHeading ? '1' : '0';
        el.dataset.pageBreak = b.pageBreakBefore ? '1' : '0';
        return el;
      });

      for (let i = 0; i < blockNodes.length; i++) {
        const node = blockNodes[i];
        const forceBreak = node.dataset.pageBreak === '1';

        if (forceBreak && cur.body.children.length > 0) {
          cur = createPdfPageEl(pages.length + 1);
          stage.appendChild(cur.page);
          pages.push(cur);
        }

        cur.body.appendChild(node);

        if (cur.body.scrollHeight > maxBodyHeight && cur.body.children.length > 1) {
          cur.body.removeChild(node);
          // If the previous child was a section heading, pull it onto the new page too (avoid orphan heading)
          const prevEl = cur.body.lastElementChild;
          const movePrev = prevEl && prevEl.dataset.isHeading === '1' && cur.body.children.length > 1;
          if (movePrev) cur.body.removeChild(prevEl);

          cur = createPdfPageEl(pages.length + 1);
          stage.appendChild(cur.page);
          pages.push(cur);
          if (movePrev) cur.body.appendChild(prevEl);
          cur.body.appendChild(node);
        }
      }

      // Stamp total page counts in footers
      const totalPages = pages.length;
      pages.forEach((p, idx) => {
        p.foot.querySelector('.pdf-pg-num').textContent = `Trang ${idx + 1} / ${totalPages}`;
      });

      // Render each page with html2canvas -> jsPDF
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });

      for (let i = 0; i < totalPages; i++) {
        statusText.textContent = `Đang tạo PDF… trang ${i + 1} / ${totalPages}`;
        progBar.style.width = `${Math.round(((i + 0.5) / totalPages) * 100)}%`;
        await new Promise((r) => setTimeout(r, 16));

        const canvas = await window.html2canvas(pages[i].page, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          logging: false,
          width: 794,
          height: 1123,
          windowWidth: 794
        });
        const imgData = canvas.toDataURL('image/jpeg', 0.92);
        if (i > 0) doc.addPage('a4', 'portrait');
        doc.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
      }

      statusText.textContent = `Hoàn tất! Đang tải "${fileName}"…`;
      progBar.style.width = '100%';
      doc.save(fileName);

      await new Promise((r) => setTimeout(r, 350));
      isExportingPdf = false;
      closePdfModal();
    } catch (err) {
      console.error('Lỗi xuất PDF:', err);
      statusText.textContent = 'Có lỗi khi tạo file PDF: ' + (err?.message || err);
      btn.disabled = false;
      btn.textContent = 'Thử tải lại PDF';
      isExportingPdf = false;
    } finally {
      if (stage.parentNode) stage.parentNode.removeChild(stage);
      if (!isExportingPdf) {
        btn.disabled = false;
        btn.textContent = '⬇ Tải file PDF về máy';
      }
    }
  }

  $('#pdfTitle').addEventListener('input', () => {
    $('#pdfFileName').value = slugifyPdfName($('#pdfTitle').value);
  });

  $('#btnExportFilterPdf').addEventListener('click', () => {
    let pool = getFilteredQuestions();
    if (!pool.length) return;
    if ($('#fShuffle').checked) pool = shuffleArr(pool);
    const cntVal = $('#fCount').value;
    if (cntVal !== 'all') pool = pool.slice(0, Number(cntVal));
    const tName =
      $('#fTopic').value === 'all'
        ? 'Tổng hợp'
        : $('#fTopic').value === 'dacta'
        ? 'Ôn thi theo Đặc tả'
        : TOPIC_MAP[$('#fTopic').value]?.title;
    const timerMin = Number($('#fTimer').value || 0);
    openPdfModal(`Đề luyện tập Sinh học 12 — ${tName}`, timerMin > 0 ? `${timerMin} phút` : 'Không giới hạn', pool);
  });

  $('#btnExportQuizPdf').addEventListener('click', () => {
    if (!activeQuiz || !activeQuiz.questions.length) return;
    const min = activeQuiz.remainingSec > 0 ? `${Math.ceil(activeQuiz.remainingSec / 60)} phút` : 'Theo đề';
    openPdfModal(activeQuiz.title, min, activeQuiz.questions);
  });

  $('#btnClosePdfModal').addEventListener('click', closePdfModal);
  $('#btnCancelPdf').addEventListener('click', closePdfModal);
  $('#btnConfirmPdf').addEventListener('click', downloadPdfFile);
  $('#pdfExportModal').addEventListener('click', (e) => {
    if (e.target.id === 'pdfExportModal') closePdfModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#pdfExportModal').classList.contains('hidden')) closePdfModal();
  });

  // ==========================================================================
  // VIEW: ÔN THI (TÁCH RIÊNG LÝ THUYẾT & BÀI TẬP THEO ĐẶC TẢ)
  // ==========================================================================
  let examSubTab = 'theory';      // 'theory' | 'practice'
  let examFilter = 'all';         // 'all' | 'central' | 'class'
  let examTypeFilter = 'all';     // 'all' | 'mcq' | 'tf' | 'sa'
  let examAnswers = {};           // { qId: idx | {a,b,c,d} | string }
  let examChecked = {};           // { qId: true }

  const EXAM_QUESTIONS = QUESTIONS.filter((q) => q.topic === 'dacta');

  function getExamFilteredQuestions() {
    return EXAM_QUESTIONS.filter((q) => {
      if (examTypeFilter !== 'all' && q.type !== examTypeFilter) return false;
      if (examFilter === 'central' && !(q.tags || []).includes('thi-tap-trung')) return false;
      if (examFilter === 'class' && !(q.tags || []).includes('tai-lop')) return false;
      return true;
    });
  }

  function setExamSubTab(tab) {
    examSubTab = tab;
    $('#examTabTheory').classList.toggle('active', tab === 'theory');
    $('#examTabPractice').classList.toggle('active', tab === 'practice');
    $('#examTheoryPanel').classList.toggle('hidden', tab !== 'theory');
    $('#examPracticePanel').classList.toggle('hidden', tab !== 'practice');
    if (tab === 'theory') renderExamTheory();
    else renderExamPractice();
  }

  function gradeExamItem(q) {
    const a = examAnswers[q.id];
    if (q.type === 'mcq') {
      const maxPts = 0.25;
      if (typeof a !== 'number') return { status: 'unanswered', pts: 0, maxPts };
      return a === q.answer ? { status: 'ok', pts: maxPts, maxPts } : { status: 'bad', pts: 0, maxPts };
    }
    if (q.type === 'tf') {
      const maxPts = 1.0;
      if (!a || !Object.keys(a).length) return { status: 'unanswered', pts: 0, maxPts };
      let right = 0;
      q.statements.forEach((s) => {
        if (a[s.key] === s.answer) right++;
      });
      const pts = [0, 0.1, 0.25, 0.5, 1.0][right];
      return { status: right === 4 ? 'ok' : right === 0 ? 'bad' : 'partial', pts, maxPts, rightCount: right };
    }
    const maxPts = 0.25;
    if (typeof a !== 'string' || !a.trim()) return { status: 'unanswered', pts: 0, maxPts };
    return checkShortAns(a, q.answer) ? { status: 'ok', pts: maxPts, maxPts } : { status: 'bad', pts: 0, maxPts };
  }

  function renderExamTheory() {
    const matrix = EXAM_SPEC.matrix || [];
    const doneAll = matrix.filter((m) => state.examSpecDone[m.id]).length;
    $('#examSpecProgressText').textContent = `${doneAll} / ${matrix.length} mục đạt`;
    $('#examSpecProgressBar').style.width = `${matrix.length ? (doneAll / matrix.length) * 100 : 0}%`;

    const shownMatrix = matrix.filter((m) => examFilter === 'all' || (m.exams || []).includes(examFilter));
    $('#examMatrixList').innerHTML = shownMatrix
      .map((m) => {
        const done = !!state.examSpecDone[m.id];
        const lvlCls = m.level === 'NB' ? 'badge-blue' : m.level === 'TH' ? 'badge-teal' : 'badge-warn';
        return `<label class="exam-matrix-item ${done ? 'done' : ''}">
          <input type="checkbox" data-ex-mid="${m.id}" ${done ? 'checked' : ''} />
          <div style="min-width:0;flex:1;">
            <div class="exam-m-meta">
              <strong>${escHtml(m.unit)}</strong>
              <span class="badge ${lvlCls}">${escHtml(m.level)}</span>
              ${(m.exams || []).includes('central') ? '<span class="badge">Thi tập trung</span>' : ''}
              ${(m.exams || []).includes('class') ? '<span class="badge">Tại lớp</span>' : ''}
            </div>
            <div class="exam-m-req">${escHtml(m.req)}</div>
            <div class="muted-sm" style="font-family:ui-monospace,Consolas,monospace;font-size:12px;">${escHtml(m.refs)}</div>
          </div>
        </label>`;
      })
      .join('');

    $('#examMatrixList').querySelectorAll('[data-ex-mid]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.examSpecDone[cb.dataset.exMid] = true;
        else delete state.examSpecDone[cb.dataset.exMid];
        saveState();
        renderExamTheory();
      });
    });

    const cards = (EXAM_SPEC.lessons || []).filter((l) => examFilter === 'all' || (l.exams || []).includes(examFilter));
    $('#examTheoryCards').innerHTML = cards
      .map((l) => {
        const formulasHtml = l.formulas && l.formulas.length
          ? `<div class="formula-cards" style="margin-top:12px;">
              ${l.formulas.map((f) => `<div class="formula-card">
                <div class="formula-label">${safeBioHtml(f.label)}</div>
                <div class="formula-expr">${safeBioHtml(f.expr)}</div>
                ${f.note ? `<div class="formula-note">${safeBioHtml(f.note)}</div>` : ''}
              </div>`).join('')}
            </div>`
          : '';
        const tablesHtml = l.tables && l.tables.length
          ? l.tables.map((tb) => `<div class="table-wrap" style="margin-top:12px;"><table class="data-table">
              ${tb.caption ? `<caption>${escHtml(tb.caption)}</caption>` : ''}
              <thead><tr>${tb.headers.map((h) => `<th>${safeBioHtml(h)}</th>`).join('')}</tr></thead>
              <tbody>${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${safeBioHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table></div>`).join('')
          : '';
        return `<article class="card">
          <div class="exam-card-head">
            <h2 class="card-title" style="margin:0;color:var(--primary);">${escHtml(l.title)}</h2>
            <button type="button" class="btn btn-soft btn-sm" data-ex-practice-unit="${l.id}">Luyện mạch này →</button>
          </div>
          <p class="muted" style="margin-bottom:10px;">${escHtml(l.summary)}</p>
          <ul class="bullet-list">${(l.bullets || []).map((b) => `<li>${safeBioHtml(b)}</li>`).join('')}</ul>
          ${formulasHtml}
          ${tablesHtml}
        </article>`;
      })
      .join('');

    $('#examTheoryCards').querySelectorAll('[data-ex-practice-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.dataset.exPracticeUnit;
        const pool = EXAM_QUESTIONS.filter((q) => q.lessonId === uid);
        if (pool.length) {
          switchView('practice');
          launchQuiz(`Ôn thi đặc tả: ${btn.closest('article').querySelector('h2').textContent}`, pool, 0);
        }
      });
    });

    const ct = EXAM_SPEC.compareTable;
    $('#examCompareWrap').innerHTML = ct
      ? `<div class="table-wrap"><table class="data-table">
          <caption>${escHtml(ct.caption)}</caption>
          <thead><tr>${ct.headers.map((h) => `<th>${safeBioHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>${ct.rows.map((r) => `<tr>${r.map((c) => `<td>${safeBioHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`
      : '';
  }

  function updateExamScoreLabel() {
    const shown = getExamFilteredQuestions();
    const checked = shown.filter((q) => examChecked[q.id]);
    const ok = checked.filter((q) => gradeExamItem(q).status === 'ok').length;
    $('#examQuizScoreLabel').textContent = `Hiển thị ${shown.length} câu · Đúng trọn vẹn ${ok}/${checked.length}`;
  }

  function renderExamPractice() {
    const list = getExamFilteredQuestions();
    updateExamScoreLabel();
    const box = $('#examQuizList');
    if (!list.length) {
      box.innerHTML = `<div class="card empty-state">Không có câu hỏi nào khớp bộ lọc đề/dạng đang chọn.</div>`;
      return;
    }
    box.innerHTML = list
      .map((q, idx) => {
        const revealed = !!examChecked[q.id];
        const g = revealed ? gradeExamItem(q) : null;
        const stateCls = g ? `state-${g.status}` : '';
        const isStar = !!state.starred[q.id];
        const typeLabel = q.type === 'mcq' ? 'P.I · MCQ' : q.type === 'tf' ? 'P.II · Đúng/Sai' : 'P.III · Trả lời ngắn';
        const diffLabel = q.difficulty === 'remember' ? 'NB' : q.difficulty === 'understand' ? 'TH' : 'VD';
        const examBadges = [
          (q.tags || []).includes('thi-tap-trung') ? '<span class="badge">Thi tập trung</span>' : '',
          (q.tags || []).includes('tai-lop') ? '<span class="badge">Tại lớp</span>' : ''
        ].join('');

        let bodyHtml = '';
        if (q.type === 'mcq') {
          const chosen = examAnswers[q.id];
          bodyHtml = `<div class="mcq-options">
            ${q.options.map((opt, oi) => {
              let cls = '';
              if (revealed) {
                if (oi === q.answer) cls = 'correct';
                else if (oi === chosen) cls = 'wrong';
              } else if (oi === chosen) cls = 'selected';
              return `<button class="opt-btn ${cls}" type="button" data-eq="${q.id}" data-eopt="${oi}">
                <span class="opt-letter">${['A', 'B', 'C', 'D'][oi]}</span>
                <span>${safeBioHtml(opt)}</span>
              </button>`;
            }).join('')}
          </div>`;
        } else if (q.type === 'tf') {
          const map = examAnswers[q.id] || {};
          bodyHtml = `<div class="tf-list">
            ${q.statements.map((s) => {
              const val = map[s.key];
              const rowCls = revealed ? (val === s.answer ? 'ok' : 'bad') : '';
              const tag = revealed ? `<span class="badge ${val === s.answer ? 'badge-ok' : 'badge-bad'}">Đ/A: ${s.answer ? 'Đúng' : 'Sai'}</span>` : '';
              return `<div class="tf-row ${rowCls}">
                <div><strong>${s.key})</strong> ${safeBioHtml(s.text)} ${tag}</div>
                <div class="tf-btns">
                  <button type="button" class="tf-choice ${val === true ? 'selected' : ''}" data-etfq="${q.id}" data-etfk="${s.key}" data-etfv="1">Đúng</button>
                  <button type="button" class="tf-choice ${val === false ? 'selected' : ''}" data-etfq="${q.id}" data-etfk="${s.key}" data-etfv="0">Sai</button>
                </div>
              </div>`;
            }).join('')}
          </div>`;
        } else {
          const curVal = examAnswers[q.id] || '';
          bodyHtml = `<div class="sa-wrap">
            <input type="text" class="input-text sa-input" placeholder="Nhập đáp án số…" data-esaq="${q.id}" value="${escHtml(curVal)}" />
            ${revealed ? `<span class="badge ${g.status === 'ok' ? 'badge-ok' : 'badge-bad'}">Đáp án đúng: ${escHtml(q.answer)}</span>` : '<span class="muted-sm">Chỉ nhập số (vd: <code>25</code> hoặc <code>15</code>)</span>'}
          </div>`;
        }

        const expHtml = revealed
          ? `<div class="q-exp">
              <strong class="exp-title">
                ${g.status === 'ok' ? '✓ Chính xác!' : g.status === 'partial' ? `◐ Đúng ${g.rightCount}/4 ý (+${g.pts}đ)` : g.status === 'bad' ? '✗ Chưa chính xác' : '○ Chưa trả lời'}
                — Giải thích
              </strong>
              <div>${safeBioHtml(q.explanation)}</div>
            </div>`
          : '';

        return `<div class="q-card ${stateCls}">
          <div class="q-head">
            <div class="q-badges">
              <span class="q-num">Câu ${idx + 1}</span>
              <span class="badge badge-teal">${typeLabel}</span>
              <span class="badge badge-blue">${diffLabel}</span>
              ${examBadges}
            </div>
            <button type="button" class="star-btn ${isStar ? 'active' : ''}" data-estar="${q.id}" title="Gắn sao lưu câu hỏi">${isStar ? '★' : '☆'}</button>
          </div>
          <div class="q-prompt">${safeBioHtml(q.prompt)}</div>
          ${bodyHtml}
          <div class="q-foot">
            <span class="q-src">${escHtml(q.lessonTitle)}</span>
            <button type="button" class="btn btn-soft btn-sm" data-echk="${q.id}">${revealed ? 'Đã kiểm tra' : 'Kiểm tra câu này'}</button>
          </div>
          ${expHtml}
        </div>`;
      })
      .join('');

    box.querySelectorAll('[data-eq]').forEach((b) =>
      b.addEventListener('click', () => {
        examAnswers[b.dataset.eq] = Number(b.dataset.eopt);
        examChecked[b.dataset.eq] = false;
        renderExamPractice();
      })
    );
    box.querySelectorAll('[data-etfq]').forEach((b) =>
      b.addEventListener('click', () => {
        const id = b.dataset.etfq;
        examAnswers[id] = { ...(examAnswers[id] || {}), [b.dataset.etfk]: b.dataset.etfv === '1' };
        examChecked[id] = false;
        renderExamPractice();
      })
    );
    box.querySelectorAll('[data-esaq]').forEach((inp) =>
      inp.addEventListener('input', () => {
        examAnswers[inp.dataset.esaq] = inp.value;
        examChecked[inp.dataset.esaq] = false;
      })
    );
    box.querySelectorAll('[data-echk]').forEach((b) =>
      b.addEventListener('click', () => {
        examChecked[b.dataset.echk] = true;
        renderExamPractice();
      })
    );
    box.querySelectorAll('[data-estar]').forEach((b) =>
      b.addEventListener('click', () => {
        const id = b.dataset.estar;
        if (state.starred[id]) delete state.starred[id];
        else state.starred[id] = true;
        saveState();
        b.classList.toggle('active', !!state.starred[id]);
        b.textContent = state.starred[id] ? '★' : '☆';
      })
    );
  }

  function renderExamView() {
    $('#examTabPractice').textContent = `Bài tập theo đặc tả (${EXAM_QUESTIONS.length} câu)`;
    setExamSubTab(examSubTab);
  }

  $('#examTabTheory').addEventListener('click', () => setExamSubTab('theory'));
  $('#examTabPractice').addEventListener('click', () => setExamSubTab('practice'));
  $('#btnGoExamPractice').addEventListener('click', () => {
    setExamSubTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $$('.exam-pill').forEach((btn) =>
    btn.addEventListener('click', () => {
      examFilter = btn.dataset.examFilter;
      $$('.exam-pill').forEach((b) => b.classList.toggle('active', b === btn));
      $('#examQuizSummary').classList.add('hidden');
      if (examSubTab === 'theory') renderExamTheory();
      else renderExamPractice();
    })
  );

  $$('.exam-qf-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      examTypeFilter = btn.dataset.eqf;
      $$('.exam-qf-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderExamPractice();
    })
  );

  $('#btnExamGradeAll').addEventListener('click', () => {
    const shown = getExamFilteredQuestions();
    let pts = 0, maxPts = 0, ok = 0;
    shown.forEach((q) => {
      examChecked[q.id] = true;
      const g = gradeExamItem(q);
      pts += g.pts;
      maxPts += g.maxPts;
      if (g.status === 'ok') ok++;
    });
    const score10 = maxPts > 0 ? (pts / maxPts) * 10 : 0;
    const sum = $('#examQuizSummary');
    sum.classList.remove('hidden');
    sum.innerHTML = `<div class="result-top">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
        <div class="score-circle"><strong>${score10.toFixed(2)}</strong><span>/ 10 điểm</span></div>
        <div>
          <h2 style="margin:0;font-size:18px;">Kết quả bài tập theo đặc tả</h2>
          <p class="muted">Đúng trọn vẹn <strong>${ok}/${shown.length}</strong> câu · Điểm thô: <strong>${pts.toFixed(2)}/${maxPts.toFixed(2)}</strong> (thang điểm TN THPT 2025+).</p>
        </div>
      </div>
    </div>`;
    renderExamPractice();
    sum.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  $('#btnExamResetQuiz').addEventListener('click', () => {
    examAnswers = {};
    examChecked = {};
    $('#examQuizSummary').classList.add('hidden');
    renderExamPractice();
  });

  // ==========================================================================
  // VIEW 3: FORMULAS & LIVE CALCULATORS
  // ==========================================================================
  function updateDnaCalc() {
    const mode = $('#dnaInputMode').value;
    const rawVal = Number($('#dnaVal').value) || 0;
    const pctA = Math.min(50, Math.max(0, Number($('#dnaPctA').value) || 0));
    const k = Math.max(0, Math.min(20, Math.floor(Number($('#dnaRep').value) || 0)));

    $('#dnaValLabel').textContent =
      mode === 'L' ? 'Chiều dài L (Å)' : mode === 'pairs' ? 'Số cặp nucleotide (N/2)' : 'Tổng số nucleotide (N)';

    let N = rawVal;
    if (mode === 'L') N = (rawVal / 3.4) * 2;
    else if (mode === 'pairs') N = rawVal * 2;

    const L_A = (N / 2) * 3.4;
    const L_nm = L_A / 10;
    const C = N / 20;
    const A = (N * pctA) / 100;
    const G = N / 2 - A;
    const H = 2 * A + 3 * G;
    const pdBetween = Math.max(0, N - 2);
    const pdTotal = Math.max(0, 2 * N - 2);
    const aaFresh = Math.max(0, Math.floor(N / 6) - 1);
    const aaDone = Math.max(0, Math.floor(N / 6) - 2);
    const dnaAfterK = Math.pow(2, k);
    const nEnv = N * (dnaAfterK - 1);

    $('#dnaCalcOutput').innerHTML = `
      <div class="calc-stat"><span>Tổng số nu (N)</span><strong>${formatNumber(N, 0)} nu</strong></div>
      <div class="calc-stat"><span>Chiều dài (L)</span><strong>${formatNumber(L_A, 1)} Å (${formatNumber(L_nm, 1)} nm)</strong></div>
      <div class="calc-stat"><span>Số chu kì xoắn (C)</span><strong>${formatNumber(C, 1)} chu kì</strong></div>
      <div class="calc-stat"><span>Số liên kết Hydrogen (H)</span><strong>${formatNumber(H, 0)} LK</strong></div>
      <div class="calc-stat"><span>A = T (${formatNumber(pctA, 1)}%)</span><strong>${formatNumber(A, 0)} nu</strong></div>
      <div class="calc-stat"><span>G = C (${formatNumber(50 - pctA, 1)}%)</span><strong>${formatNumber(G, 0)} nu</strong></div>
      <div class="calc-stat"><span>LK phosphodiester</span><strong>${formatNumber(pdBetween, 0)} (giữa nu) / ${formatNumber(pdTotal, 0)}</strong></div>
      <div class="calc-stat"><span>Amino acid (mã không phân mảnh)</span><strong>${formatNumber(aaFresh, 0)} (mới) / ${formatNumber(aaDone, 0)} (hoàn chỉnh)</strong></div>
      <div class="calc-stat calc-wide"><span>Sau ${k} lần tái bản liên tiếp</span><strong>${formatNumber(dnaAfterK, 0)} DNA con · N<sub>mt</sub> = ${formatNumber(nEnv, 0)} nu</strong></div>
    `;
  }

  function updateHwCalc() {
    const d0 = Math.max(0, Number($('#hwAA').value) || 0);
    const h0 = Math.max(0, Number($('#hwAa').value) || 0);
    const r0 = Math.max(0, Number($('#hwee').value) || 0);
    const n = Math.max(0, Math.min(20, Math.floor(Number($('#hwGen').value) || 0)));
    const sum = d0 + h0 + r0;

    if (sum <= 0) {
      $('#hwCalcOutput').innerHTML = `<div class="calc-stat calc-wide">Nhập tỉ lệ kiểu gene hợp lệ (tổng &gt; 0).</div>`;
      return;
    }
    const d = d0 / sum;
    const h = h0 / sum;
    const r = r0 / sum;
    const p = d + h / 2;
    const q = r + h / 2;
    const isEq = Math.abs(Math.sqrt(d) + Math.sqrt(r) - 1) < 0.005;

    // Hardy-Weinberg equilibrium
    const eqD = p * p;
    const eqH = 2 * p * q;
    const eqR = q * q;

    // Selfing after n generations
    const snH = h / Math.pow(2, n);
    const snD = d + (h - snH) / 2;
    const snR = r + (h - snH) / 2;

    $('#hwCalcOutput').innerHTML = `
      <div class="calc-stat"><span>Tần số allele p(A)</span><strong>${p.toFixed(4)}</strong></div>
      <div class="calc-stat"><span>Tần số allele q(a)</span><strong>${q.toFixed(4)}</strong></div>
      <div class="calc-stat calc-wide"><span>Kiểm tra cân bằng (√d + √r = 1)</span><strong>${isEq ? '✓ Đang cân bằng di truyền' : '✗ Chưa cân bằng (cần 1 thế hệ ngẫu phối)'}${Math.abs(sum - 1) > 0.01 ? ` · đã chuẩn hóa tổng=${sum.toFixed(2)}` : ''}</strong></div>
      <div class="calc-stat calc-wide"><span>Cấu trúc cân bằng Hardy–Weinberg (ngẫu phối)</span><strong>${eqD.toFixed(4)} AA : ${eqH.toFixed(4)} Aa : ${eqR.toFixed(4)} aa</strong></div>
      <div class="calc-stat calc-wide"><span>Sau n = ${n} thế hệ tự thụ phấn</span><strong>${snD.toFixed(4)} AA : ${snH.toFixed(4)} Aa : ${snR.toFixed(4)} aa</strong></div>
    `;
  }

  ['#dnaInputMode', '#dnaVal', '#dnaPctA', '#dnaRep'].forEach((s) => $(s).addEventListener('input', updateDnaCalc));
  ['#hwAA', '#hwAa', '#hwee', '#hwGen'].forEach((s) => $(s).addEventListener('input', updateHwCalc));

  function renderFormulaSheet() {
    const q = ($('#formulaFilter').value || '').trim().toLowerCase();
    const list = [];
    ALL_LESSONS.forEach((l) => {
      (l.formulas || []).forEach((f) => {
        const hay = `${l.title} ${l.topicTitle} ${f.label} ${stripTags(f.expr)} ${stripTags(f.note || '')}`.toLowerCase();
        if (!q || hay.includes(q)) list.push({ ...f, lessonTitle: l.title, badge: l.badge });
      });
    });
    $('#allFormulasList').innerHTML = list.length
      ? list
          .map(
            (f) => `<div class="formula-card">
              <div class="formula-label">${safeBioHtml(f.label)} <span class="badge" style="margin-left:4px;">${escHtml(f.badge)}</span></div>
              <div class="formula-expr">${safeBioHtml(f.expr)}</div>
              <div class="formula-note">${safeBioHtml(f.note || f.lessonTitle)}</div>
            </div>`
          )
          .join('')
      : '<div class="empty-state">Không tìm thấy công thức khớp bộ lọc.</div>';
  }
  $('#formulaFilter').addEventListener('input', renderFormulaSheet);

  // ==========================================================================
  // VIEW 4: PROGRESS & SOURCES
  // ==========================================================================
  function renderProgressView() {
    const doneLessons = ALL_LESSONS.filter((l) => state.doneLessons[l.id]).length;
    const fcTotal = ALL_LESSONS.reduce((s, l) => s + (l.flashcards || []).length, 0);
    const fcMastered = Object.values(state.fcStatus).filter((v) => v === 'mastered').length;
    const starCount = Object.keys(state.starred).length;
    const acc = state.answeredTotal ? Math.round((state.answeredCorrect / state.answeredTotal) * 100) : 0;

    $('#progressKpis').innerHTML = `
      <div class="kpi-card"><span>Bài lý thuyết đã thuộc</span><strong>${doneLessons}/${ALL_LESSONS.length}</strong><small>${Math.round((doneLessons / ALL_LESSONS.length) * 100)}% chương trình</small></div>
      <div class="kpi-card"><span>Flashcard đã nhớ</span><strong>${fcMastered}/${fcTotal}</strong><small>${Object.values(state.fcStatus).filter((v) => v === 'review').length} thẻ cần ôn lại</small></div>
      <div class="kpi-card"><span>Tỉ lệ đúng tổng thể</span><strong>${acc}%</strong><small>${state.answeredCorrect}/${state.answeredTotal} câu đã chấm</small></div>
      <div class="kpi-card"><span>Câu hỏi đã gắn sao</span><strong>${starCount}</strong><small>${state.history.length} lượt làm bài đã lưu</small></div>
    `;

    // History table
    const hc = $('#historyContainer');
    if (!state.history.length) {
      hc.innerHTML = `<div class="empty-state">Chưa có lịch sử làm bài. Hãy sang mục <strong>Luyện tập &amp; Thi thử</strong> để bắt đầu!</div>`;
    } else {
      hc.innerHTML = `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Thời gian</th><th>Bài / Đề</th><th>Điểm / 10</th><th>Đúng / Tổng</th><th>Thời lượng</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${state.history
            .map((h, i) => {
              const dt = new Date(h.date).toLocaleString('vi-VN');
              const m = Math.floor((h.durationSec || 0) / 60);
              const s = (h.durationSec || 0) % 60;
              return `<tr>
                <td>${escHtml(dt)}</td>
                <td>${escHtml(h.title)}</td>
                <td><span class="badge ${h.score10 >= 8 ? 'badge-ok' : h.score10 >= 5 ? 'badge-warn' : 'badge-bad'}">${h.score10.toFixed(2)}</span></td>
                <td>${h.correct}/${h.total}</td>
                <td>${m}p ${s}s</td>
                <td>${h.wrongIds && h.wrongIds.length ? `<button class="link-btn" data-hist-retry="${i}">Làm lại ${h.wrongIds.length} câu sai</button>` : '—'}</td>
              </tr>`;
            })
            .join('')}
        </tbody>
      </table></div>`;
      hc.querySelectorAll('[data-hist-retry]').forEach((b) =>
        b.addEventListener('click', () => {
          const item = state.history[Number(b.dataset.histRetry)];
          if (item && item.wrongIds?.length) {
            switchView('practice');
            retryWrongQuestions(item.wrongIds);
          }
        })
      );
    }

    // Sources summary
    const bd = SOURCES.statusBreakdown || {};
    $('#sourcesSummaryText').textContent =
      `Tổng cộng ${SOURCES.totalWorkspaceFiles || 0} file local · ${bd.ingested || 0} .docx đã trích xuất · ${bd.ingested_ocr || 0} file OCR (PDF/ảnh) · ${bd.pending_ocr || 0} ảnh chờ OCR · ${(bd.skipped || 0) + (bd.skipped_duplicate || 0)} file bỏ qua/trùng.`;
    renderSourcesTable();
  }

  function renderSourcesTable() {
    const sf = $('#srcStatusFilter').value;
    const q = ($('#srcSearch').value || '').trim().toLowerCase();
    const labelMap = {
      ingested: ['Đã trích xuất', 'badge-ok'],
      ingested_ocr: ['Đã OCR', 'badge-teal'],
      ingested_partial: ['Tham khảo một phần', 'badge-blue'],
      inspected_diagram_only: ['Đã xem (sơ đồ)', 'badge-warn'],
      pending_ocr: ['Chờ OCR', 'badge-warn'],
      reference_toc: ['SGK tham chiếu', 'badge-blue'],
      skipped: ['Bỏ qua', 'badge-bad'],
      skipped_duplicate: ['Trùng lặp', 'badge']
    };
    const filtered = (SOURCES.files || []).filter((f) => {
      if (sf === 'skipped') {
        if (!['skipped', 'skipped_duplicate'].includes(f.status)) return false;
      } else if (sf !== 'all' && f.status !== sf) return false;
      if (q && !f.path.toLowerCase().includes(q) && !(f.note || '').toLowerCase().includes(q)) return false;
      return true;
    });
    $('#sourcesTbody').innerHTML = filtered
      .map((f) => {
        const [lbl, cls] = labelMap[f.status] || [f.status, 'badge'];
        return `<tr>
          <td><code>${escHtml(f.path)}</code>${f.needs_review ? ' <span class="badge badge-warn">needs_review</span>' : ''}</td>
          <td>${escHtml(f.ext)}</td>
          <td><span class="badge ${cls}">${lbl}</span></td>
          <td>${f.extractedQuestions || '—'}</td>
          <td class="muted-sm">${escHtml(f.note)}</td>
        </tr>`;
      })
      .join('');
  }

  $('#srcStatusFilter').addEventListener('change', renderSourcesTable);
  $('#srcSearch').addEventListener('input', renderSourcesTable);

  $('#btnResetProgress').addEventListener('click', () => {
    if (!confirm('Xóa toàn bộ tiến độ bài học, trạng thái flashcard, câu gắn sao và lịch sử thi thử?')) return;
    const themeKeep = state.theme;
    state = { ...defaultState, theme: themeKeep };
    saveState();
    renderTopicTree();
    renderLessonDetail();
    renderExamView();
    renderProgressView();
    updateMatchCount();
  });

  // ---------- Init ----------
  applyTheme(state.theme);
  renderTopicTree();
  renderLessonDetail();
  populatePracticeFilters();
  updateMatchCount();
  renderExamView();
  updateDnaCalc();
  updateHwCalc();
  renderFormulaSheet();
  if (state.activeView && state.activeView !== 'theory') switchView(state.activeView);
  window.__BIO_APP_READY = true;
})();
