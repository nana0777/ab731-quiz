(function () {
  'use strict';

  // ---------------- Quiz config ----------------
  // This app is a generic quiz engine: everything below reads from QUIZ_CONFIG (config.js) and
  // QUESTIONS (questions.js) instead of hardcoding a specific exam's name, categories, or size.
  // See REUSE_GUIDE.md for how to point this same index.html/style.css/app.js at a new quiz set.

  var CONFIG = Object.assign({
    quizId: 'quiz',
    appTitle: 'Web問題集',
    examName: 'この問題集',
    examSize: 40,
    otherCategoryLabel: 'その他',
  }, (typeof QUIZ_CONFIG !== 'undefined' && QUIZ_CONFIG) || {});

  var STORAGE_KEY = CONFIG.quizId + '_progress_v1';
  var EXAM_SIZE = CONFIG.examSize;

  // Category list is derived from the data itself (first-seen order) by default, so any question
  // set works automatically with zero config. If config.js sets categoryOrder explicitly (as PL-900's
  // does, to preserve its curated ordering), that order is used instead, with any category found in
  // the data but missing from the list appended before the "other" bucket. A category matching
  // otherCategoryLabel is always pinned last.
  function deriveCategoryOrder(questions) {
    var seen = {};
    var order = [];
    questions.forEach(function (q) {
      if (!seen[q.category]) {
        seen[q.category] = true;
        order.push(q.category);
      }
    });

    if (Array.isArray(CONFIG.categoryOrder) && CONFIG.categoryOrder.length) {
      var preferredSet = {};
      CONFIG.categoryOrder.forEach(function (c) { preferredSet[c] = true; });
      var extras = order.filter(function (c) { return !preferredSet[c]; });
      order = CONFIG.categoryOrder.concat(extras);
    }

    var otherLabel = CONFIG.otherCategoryLabel;
    var idx = order.indexOf(otherLabel);
    if (idx !== -1) {
      order.splice(idx, 1);
      order.push(otherLabel);
    }
    return order;
  }

  var CATEGORY_ORDER = deriveCategoryOrder(QUESTIONS.concat(
    typeof ADDITIONAL_QUESTIONS !== 'undefined' && Array.isArray(ADDITIONAL_QUESTIONS) ? ADDITIONAL_QUESTIONS : []
  ));

  // ---------------- Question data: overrides & custom questions ----------------
  // QUESTIONS (from questions.js) is the original dataset and is never mutated.
  // Edits and additions made in the "問題管理" screen are layered on top of it in localStorage,
  // then merged into ALL_QUESTIONS. Exporting writes the merged result out as a new questions.js.

  var OVERRIDES_KEY = CONFIG.quizId + '_question_overrides';
  var CUSTOM_KEY = CONFIG.quizId + '_custom_questions';
  var CUSTOM_COUNTER_KEY = CONFIG.quizId + '_custom_counter';

  function loadOverrides() {
    try {
      var raw = localStorage.getItem(OVERRIDES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveOverrides(obj) {
    try { localStorage.setItem(OVERRIDES_KEY, JSON.stringify(obj)); } catch (e) { /* ignore */ }
  }

  function loadCustomQuestions() {
    try {
      var raw = localStorage.getItem(CUSTOM_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomQuestions(arr) {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(arr)); } catch (e) { /* ignore */ }
  }

  function nextCustomId() {
    var n = 1000;
    try {
      n = parseInt(localStorage.getItem(CUSTOM_COUNTER_KEY), 10) || 1000;
    } catch (e) { /* ignore */ }
    n += 1;
    try { localStorage.setItem(CUSTOM_COUNTER_KEY, String(n)); } catch (e) { /* ignore */ }
    return n;
  }

  // Built-in extra question batches (e.g. questions_additional.js) are optional: they ship as a
  // separate file/script tag so questions.js itself (the original dataset) is never touched.
  var BASE_QUESTIONS = QUESTIONS.concat(
    typeof ADDITIONAL_QUESTIONS !== 'undefined' && Array.isArray(ADDITIONAL_QUESTIONS) ? ADDITIONAL_QUESTIONS : []
  );

  var RAW_QUESTIONS_BY_ID = {};
  BASE_QUESTIONS.forEach(function (q) { RAW_QUESTIONS_BY_ID[q.id] = q; });

  // Base questions (original + built-in extra batches) can't be physically removed from their
  // source files from the browser, so "deleting" one just hides it from study/lists via this id
  // list (a soft delete/tombstone). Custom questions (added via 問題管理) have no source
  // file to preserve, so deleting one removes it outright from CUSTOM_KEY instead — see
  // btn-edit-delete's handler.
  var DELETED_KEY = CONFIG.quizId + '_deleted_questions';

  function loadDeletedIds() {
    try {
      var raw = localStorage.getItem(DELETED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveDeletedIds(ids) {
    try { localStorage.setItem(DELETED_KEY, JSON.stringify(ids)); } catch (e) { /* ignore */ }
  }

  function isDeleted(id) {
    return loadDeletedIds().indexOf(id) !== -1;
  }

  var ALL_QUESTIONS = [];
  var ALL_QUESTIONS_BY_ID = {};
  // Unfiltered resolved base questions (overrides applied, but deleted ones still included) —
  // used by the 問題管理 screen so a soft-deleted question can still be found, viewed and restored.
  var ALL_BASE_BY_ID = {};

  function refreshAllQuestions() {
    var overrides = loadOverrides();
    var overridesChanged = false;
    Object.keys(overrides).forEach(function (id) {
      var base = RAW_QUESTIONS_BY_ID[id];
      if (!base) return;
      var ovNormalized = JSON.stringify(normalizeQuestion(Object.assign({}, overrides[id])));
      var baseNormalized = JSON.stringify(normalizeQuestion(Object.assign({}, base)));
      if (ovNormalized === baseNormalized) {
        delete overrides[id];
        overridesChanged = true;
      }
    });
    if (overridesChanged) saveOverrides(overrides);

    var custom = loadCustomQuestions();
    var deletedIds = loadDeletedIds();
    var deletedSet = {};
    deletedIds.forEach(function (id) { deletedSet[id] = true; });

    var resolvedBase = BASE_QUESTIONS.map(function (q) {
      var ov = overrides[q.id];
      return ov ? ov : q;
    });

    ALL_BASE_BY_ID = {};
    resolvedBase.forEach(function (q) { ALL_BASE_BY_ID[q.id] = q; });

    var visibleBase = resolvedBase.filter(function (q) { return !deletedSet[q.id]; });
    ALL_QUESTIONS = visibleBase.concat(custom);
    ALL_QUESTIONS_BY_ID = {};
    ALL_QUESTIONS.forEach(function (q) { ALL_QUESTIONS_BY_ID[q.id] = q; });
  }

  function getDeletedQuestions() {
    return loadDeletedIds().map(function (id) { return ALL_BASE_BY_ID[id]; }).filter(Boolean);
  }

  // ---------------- One-time migrations of data saved in this browser ----------------
  // ブラウザに保存済みの回答・自己評価・チェック・編集内容を、データ改訂に合わせて読み替える。
  // 適用順: (1) 選択肢の並び替え（旧番号） → (2) 問題番号の振り直し → (3) 廃止した項目の整理。
  // それぞれ一度だけ実行し、実行済みの印を localStorage に残す。
  (function migrateStoredData() {
    function flagKey(name) { return CONFIG.quizId + '_' + name; }
    function isDone(name) {
      try { return !!localStorage.getItem(flagKey(name)); } catch (e) { return true; }
    }
    function markDone(name) {
      try { localStorage.setItem(flagKey(name), '1'); } catch (e) { /* ignore */ }
    }

    var prog = loadProgress();
    var overrides = loadOverrides();
    var deletedIds = loadDeletedIds();
    var custom = loadCustomQuestions();
    var progChanged = false, ovChanged = false, delChanged = false, customChanged = false;

    // (1) 選択肢の並び替え。選んだ記号を新しい並びに読み替える（「編集済み」の問題は元の並びのまま）。
    var letterRemaps = [];
    if (typeof QUESTION_LETTER_REMAP !== 'undefined') letterRemaps.push(QUESTION_LETTER_REMAP);
    if (typeof QUESTION_LETTER_REMAP_2 !== 'undefined') letterRemaps.push(QUESTION_LETTER_REMAP_2);
    letterRemaps.forEach(function (remap) {
      if (!remap || !remap.map) return;
      var name = 'letter_remap_' + remap.revision;
      if (isDone(name)) return;
      Object.keys(remap.map).forEach(function (id) {
        var rec = prog[id];
        if (!rec || !rec.selectedLetters || !rec.selectedLetters.length) return;
        if (overrides[id]) return;
        var m = remap.map[id];
        rec.selectedLetters = rec.selectedLetters.map(function (l) { return m[l] || l; });
        progChanged = true;
      });
      markDone(name);
    });

    // (2) 問題番号の振り直し。回答履歴・自己評価・チェック・編集内容・削除済みの印を新しい番号に付け替える。
    if (typeof QUESTION_ID_REMAP !== 'undefined' && QUESTION_ID_REMAP.map) {
      var idName = 'id_remap_' + QUESTION_ID_REMAP.revision;
      if (!isDone(idName)) {
        var idMap = QUESTION_ID_REMAP.map;
        var has = Object.prototype.hasOwnProperty;
        var newProg = {};
        Object.keys(prog).forEach(function (id) {
          var target = has.call(idMap, id) ? idMap[id] : id;
          newProg[target] = prog[id];
        });
        prog = newProg;
        progChanged = true;

        var newOverrides = {};
        Object.keys(overrides).forEach(function (id) {
          var target = has.call(idMap, id) ? idMap[id] : id;
          var ov = overrides[id];
          if (ov && has.call(idMap, id)) ov.id = target;
          newOverrides[target] = ov;
        });
        overrides = newOverrides;
        ovChanged = true;

        deletedIds = deletedIds.map(function (id) { return has.call(idMap, id) ? idMap[id] : id; });
        delChanged = true;

        markDone(idName);
      }
    }

    // (3) 廃止した項目（カスタムタグ・追加問題の区分・要確認フラグ・AI作成の区分）を、保存済みの編集内容から取り除く。
    var cleanName = 'legacy_fields_cleaned_2026-10c';
    if (!isDone(cleanName)) {
      var strip = function (q) {
        if (!q || typeof q !== 'object') return false;
        var touched = false;
        ['needsReview', 'reviewReasons', 'imported', 'sourceDocument'].forEach(function (k) {
          if (k in q) { delete q[k]; touched = true; }
        });
        if (Array.isArray(q.tags) && q.tags.length) { q.tags = []; touched = true; }
        if (q.source === 'ai') { q.source = 'manual'; touched = true; }
        return touched;
      };
      Object.keys(overrides).forEach(function (id) { if (strip(overrides[id])) ovChanged = true; });
      custom.forEach(function (q) { if (strip(q)) customChanged = true; });
      markDone(cleanName);
    }

    if (progChanged) saveProgress(prog);
    if (ovChanged) saveOverrides(overrides);
    if (delChanged) saveDeletedIds(deletedIds);
    if (customChanged) saveCustomQuestions(custom);

    // 廃止したAI機能で保存されていたAPIキー等の設定を削除する。
    try { localStorage.removeItem(CONFIG.quizId + '_ai_config'); } catch (e) { /* ignore */ }
  })();

  // 旧カテゴリ名（改訂前のデータ）のまま保存されている「編集済み」問題・自分で追加した問題を、
  // 新しいカテゴリ名に読み替える。編集済みの問題は、questions.js 側の新しい分類を優先する。
  (function migrateLegacyCategories() {
    if (typeof CATEGORY_LEGACY_REMAP === 'undefined') return;
    var legacy = CATEGORY_LEGACY_REMAP;
    var has = Object.prototype.hasOwnProperty;
    var overrides = loadOverrides();
    var ovChanged = false;
    Object.keys(overrides).forEach(function (id) {
      var ov = overrides[id];
      if (!ov || !has.call(legacy, ov.category)) return;
      var base = RAW_QUESTIONS_BY_ID[id];
      ov.category = base && !has.call(legacy, base.category) ? base.category : legacy[ov.category];
      ovChanged = true;
    });
    if (ovChanged) saveOverrides(overrides);
    var custom = loadCustomQuestions();
    var customChanged = false;
    custom.forEach(function (q) {
      if (q && has.call(legacy, q.category)) { q.category = legacy[q.category]; customChanged = true; }
    });
    if (customChanged) saveCustomQuestions(custom);
  })();

  refreshAllQuestions();

  function normalizeQuestion(q) {
    var correctCount = q.options.filter(function (o) { return o.isCorrect; }).length;
    q.multiSelect = correctCount > 1;
    q.requiredCount = Math.max(correctCount, 1);
    q.tags = Array.isArray(q.tags) ? q.tags : [];
    // 廃止した項目（要確認フラグ・追加問題の区分）は保持しない
    delete q.needsReview;
    delete q.reviewReasons;
    delete q.imported;
    delete q.sourceDocument;
    return q;
  }

  // A question is one of two origins: the shipped dataset (オリジナル問題), or something the user
  // typed in themselves via 問題管理 (自分で追加).
  function getQuestionOrigin(q) {
    if (q.custom) return { key: 'user', label: '自分で追加' };
    return { key: 'original', label: 'オリジナル問題' };
  }

  function computeOriginCounts(questions) {
    var counts = { original: 0, user: 0 };
    questions.forEach(function (q) { counts[getQuestionOrigin(q).key]++; });
    return counts;
  }

  // カスタムタグは、オリジナル/自分で追加のような構造的な分類とは別に、
  // ユーザーが自由に名前を付けて問題に付与できるタグ（初期状態ではどの問題にも付いていません）。
  // 専用の保存先は持たず、各問題オブジェクトの tags 配列（編集は上書き/カスタム問題データ経由）に保持する。
  function computeAllTagsUsed(questions) {
    var seen = {};
    var tags = [];
    questions.forEach(function (q) {
      (q.tags || []).forEach(function (t) {
        if (!seen[t]) { seen[t] = true; tags.push(t); }
      });
    });
    tags.sort(function (a, b) { return a.localeCompare(b, 'ja'); });
    return tags;
  }

  // ---------------- Progress storage ----------------

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      /* ignore quota / privacy-mode errors */
    }
  }

  var progress = loadProgress();

  function getRecord(id) {
    return progress[id] || null;
  }

  function recordAnswer(id, selectedLetters, correct) {
    var prev = progress[id] || {};
    progress[id] = {
      answered: true,
      correct: correct,
      selectedLetters: selectedLetters,
      selfEval: prev.selfEval || null,
      lastAnsweredAt: new Date().toISOString(),
    };
    saveProgress(progress);
  }

  function recordSelfEval(id, evalMark) {
    var prev = progress[id] || { answered: false, correct: null, selectedLetters: [] };
    prev.selfEval = evalMark;
    progress[id] = prev;
    saveProgress(progress);
  }

  function recordChecked(id, checked) {
    var prev = progress[id] || { answered: false, correct: null, selectedLetters: [] };
    prev.checked = checked;
    progress[id] = prev;
    saveProgress(progress);
  }

  function resetAllProgress() {
    progress = {};
    saveProgress(progress);
  }

  // ---------------- Copy to clipboard (外部ツールで問題を確認したいとき用) ----------------

  function buildCopyPromptText(q) {
    var lines = [];
    lines.push('【' + CONFIG.examName + ' 模擬問題】');
    lines.push('');
    lines.push('問題:');
    lines.push(q.questionText);
    lines.push('');
    lines.push('選択肢:');
    q.options.forEach(function (o) {
      lines.push(o.letter + '. ' + o.text);
    });
    lines.push('');
    var correctLetters = q.options.filter(function (o) { return o.isCorrect; }).map(function (o) { return o.letter; });
    lines.push('正解: ' + (correctLetters.length ? correctLetters.join(', ') : '(不明)'));
    lines.push('');
    lines.push('公式解説:');
    lines.push(q.explanation);
    lines.push('');
    lines.push('---');
    lines.push('この問題について、わかりやすく解説してください。上の正解や解説におかしな点があれば、それも指摘してください。');
    return lines.join('\n');
  }

  // ---------------- Screen navigation ----------------

  var screens = {};
  document.querySelectorAll('.screen').forEach(function (el) {
    screens[el.id] = el;
  });

  // 学習モードごとの表示（色・名前・ひとこと説明）。トップのモードカード、各画面上部のバナー、
  // ヘッダーのチップ、画面の配色（body の data-mode）で「今どのモードにいるか」を示す。
  var MODE_INFO = {
    normal: { name: '通常モード', desc: '1問ずつ回答し、すぐに正誤と解説を確認します' },
    exam: { name: '模試モード', desc: '回答中は正解を表示せず、最後にまとめて採点します' },
    review: { name: '復習モード', desc: '間違えた問題・△や×を付けた問題などを再出題します' },
  };

  function modeForScreen(id) {
    if (id === 'screen-normal-setup') return 'normal';
    if (id === 'screen-exam-setup' || id === 'screen-exam' || id === 'screen-exam-result') return 'exam';
    if (id === 'screen-review-setup') return 'review';
    if (id === 'screen-quiz') return session && session.mode === 'review' ? 'review' : 'normal';
    return '';
  }

  function fillModeBanner(el, mode) {
    var info = MODE_INFO[mode];
    if (!el || !info) return;
    el.className = 'mode-banner mode-banner-' + mode;
    el.innerHTML = '';
    var name = document.createElement('span');
    name.className = 'mode-banner-name';
    name.textContent = info.name;
    var desc = document.createElement('span');
    desc.className = 'mode-banner-desc';
    desc.textContent = el.getAttribute('data-banner-desc') || info.desc;
    el.appendChild(name);
    el.appendChild(desc);
  }

  function applyModeTheme(id) {
    var mode = modeForScreen(id);
    if (mode) document.body.setAttribute('data-mode', mode);
    else document.body.removeAttribute('data-mode');

    var chip = document.getElementById('header-mode-chip');
    if (chip) {
      chip.hidden = !mode;
      chip.textContent = mode ? MODE_INFO[mode].name : '';
    }
    if (id === 'screen-quiz') fillModeBanner(document.getElementById('quiz-mode-banner'), mode);
  }

  document.querySelectorAll('.mode-banner[data-banner-mode]').forEach(function (el) {
    var m = el.getAttribute('data-banner-mode');
    if (MODE_INFO[m]) fillModeBanner(el, m);
  });

  function showScreen(id) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle('active', key === id);
    });
    applyModeTheme(id);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  document.querySelectorAll('[data-nav="home"]').forEach(function (btn) {
    btn.addEventListener('click', function () { goHome(); });
  });
  document.getElementById('nav-home').addEventListener('click', function () { goHome(); });

  function openManual() {
    showScreen('screen-manual');
  }
  document.getElementById('nav-manual').addEventListener('click', openManual);
  document.getElementById('btn-open-manual').addEventListener('click', openManual);

  function goHome() {
    if (typeof stopExamTimer === 'function') stopExamTimer();
    renderDashboard();
    showScreen('screen-home');
  }

  // ---------------- Dashboard ----------------

  function renderDashboard() {
    var total = ALL_QUESTIONS.length;
    var answered = 0, correct = 0, maru = 0, sankaku = 0, batsu = 0;

    var catTotal = {}, catAnswered = {}, catCorrect = {};
    CATEGORY_ORDER.forEach(function (c) { catTotal[c] = 0; catAnswered[c] = 0; catCorrect[c] = 0; });

    ALL_QUESTIONS.forEach(function (q) {
      catTotal[q.category] = (catTotal[q.category] || 0) + 1;
      var rec = getRecord(q.id);
      if (rec && rec.answered) {
        answered++;
        if (rec.correct) correct++;
        catAnswered[q.category] = (catAnswered[q.category] || 0) + 1;
        if (rec.correct) catCorrect[q.category] = (catCorrect[q.category] || 0) + 1;
      }
      if (rec && rec.selfEval === '○') maru++;
      if (rec && rec.selfEval === '△') sankaku++;
      if (rec && rec.selfEval === '×') batsu++;
    });

    document.getElementById('stat-answered').textContent = answered + ' / ' + total;
    document.getElementById('stat-accuracy').textContent = answered > 0 ? Math.round((correct / answered) * 100) + '%' : '-';

    var originCounts = computeOriginCounts(ALL_QUESTIONS);
    var breakdownParts = ['オリジナル問題 ' + originCounts.original + '問'];
    if (originCounts.user > 0) breakdownParts.push('自分で追加した問題 ' + originCounts.user + '問');
    document.getElementById('dataset-breakdown').textContent = '内訳: ' + breakdownParts.join(' / ');

    document.getElementById('stat-maru').textContent = maru;
    document.getElementById('stat-sankaku').textContent = sankaku;
    document.getElementById('stat-batsu').textContent = batsu;

    var catContainer = document.getElementById('category-stats');
    catContainer.innerHTML = '';
    CATEGORY_ORDER.forEach(function (cat) {
      var t = catTotal[cat] || 0;
      if (t === 0) return;
      var a = catAnswered[cat] || 0;
      var c = catCorrect[cat] || 0;
      var pct = a > 0 ? Math.round((c / a) * 100) : 0;
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'category-stat-row';
      row.title = 'クリックすると「' + cat + '」だけを通常モードで学習します';
      row.innerHTML =
        '<div class="category-stat-name">' + escapeHtml(cat) + '</div>' +
        '<div class="category-stat-count">' + a + ' / ' + t + '問</div>' +
        '<div class="category-stat-bar-bg"><div class="category-stat-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="category-stat-pct">' + (a > 0 ? pct + '%' : '-') + '</div>';
      row.addEventListener('click', function () { startCategoryStudy(cat); });
      catContainer.appendChild(row);
    });
  }

  function startCategoryStudy(cat) {
    var ids = ALL_QUESTIONS.filter(function (q) { return q.category === cat; }).map(function (q) { return q.id; });
    if (ids.length === 0) return;
    startSession('normal', ids);
    showScreen('screen-quiz');
    renderQuizQuestion();
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function questionDisplayText(q) {
    if (!q.multiSelect) return q.questionText;
    if (/[（(]\s*\d+\s*つ選択\s*[）)]/.test(q.questionText)) return q.questionText;
    if (/\d+\s*つ\s*(選んで|選び|選択)/.test(q.questionText)) return q.questionText;
    return q.questionText + '　(' + q.requiredCount + 'つ選択)';
  }

  // ---------------- Quiz session state ----------------

  var session = null;
  // session = { mode: 'normal'|'review'|'exam', ids: [...], index: 0,
  //             sessionAnswers: { id: { selectedLetters, correct } } }

  function startSession(mode, ids) {
    session = {
      mode: mode,
      ids: ids,
      index: 0,
      sessionAnswers: {},
    };
    // 通常モード（カテゴリ別学習を含む）は、前回の続きから再開できるよう
    // 最初の未回答問題までスキップする。模試・復習モードは常に先頭から。
    if (mode === 'normal') {
      for (var i = 0; i < ids.length; i++) {
        var rec = getRecord(ids[i]);
        if (!rec || !rec.answered) { session.index = i; break; }
      }
    }
  }

  // ---------------- Tag filtering (shared by normal / exam / review setup) ----------------

  // タグ絞り込み用セレクトを「すべてのタグ」＋実際に使われているカスタムタグで埋める。
  // カテゴリ選択と組み合わせられるよう、件数はカテゴリ選択と無関係にタグ単体の件数を表示する。
  function populateTagSelect(selectEl) {
    var current = selectEl.value;
    selectEl.innerHTML = '';
    var optAll = document.createElement('option');
    optAll.value = 'ALL';
    optAll.textContent = 'すべてのタグ';
    selectEl.appendChild(optAll);
    var usedTags = computeAllTagsUsed(ALL_QUESTIONS);
    usedTags.forEach(function (t) {
      var count = ALL_QUESTIONS.filter(function (q) { return (q.tags || []).indexOf(t) !== -1; }).length;
      var opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t + ' (' + count + '問)';
      selectEl.appendChild(opt);
    });
    // タグがひとつも使われていないときは、絞り込み欄ごと隠す
    var hasTags = usedTags.length > 0;
    selectEl.hidden = !hasTags;
    var labelEl = selectEl.previousElementSibling;
    if (labelEl && labelEl.tagName === 'LABEL') labelEl.hidden = !hasTags;
    if (!hasTags) selectEl.value = 'ALL';
    if (Array.prototype.some.call(selectEl.options, function (o) { return o.value === current; })) {
      selectEl.value = current;
    }
  }

  function matchesTagValue(q, tagValue) {
    if (!tagValue || tagValue === 'ALL') return true;
    return (q.tags || []).indexOf(tagValue) !== -1;
  }

  // ---------------- Normal mode setup ----------------

  var normalCategorySelect = document.getElementById('normal-category-select');
  var normalTagSelect = document.getElementById('normal-tag-select');
  function populateNormalCategories() {
    normalCategorySelect.innerHTML = '';
    var optAll = document.createElement('option');
    optAll.value = 'ALL';
    optAll.textContent = 'すべて (' + ALL_QUESTIONS.length + '問)';
    normalCategorySelect.appendChild(optAll);
    CATEGORY_ORDER.forEach(function (cat) {
      var count = ALL_QUESTIONS.filter(function (q) { return q.category === cat; }).length;
      if (count === 0) return;
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat + ' (' + count + '問)';
      normalCategorySelect.appendChild(opt);
    });
  }
  populateNormalCategories();

  document.getElementById('btn-mode-normal').addEventListener('click', function () {
    populateNormalCategories();
    populateTagSelect(normalTagSelect);
    showScreen('screen-normal-setup');
  });

  document.getElementById('btn-normal-start').addEventListener('click', function () {
    var cat = normalCategorySelect.value;
    var tag = normalTagSelect.value;
    var ids = ALL_QUESTIONS
      .filter(function (q) { return (cat === 'ALL' || q.category === cat) && matchesTagValue(q, tag); })
      .map(function (q) { return q.id; });
    if (ids.length === 0) return;
    startSession('normal', ids);
    showScreen('screen-quiz');
    renderQuizQuestion();
  });

  // ---------------- Review mode setup ----------------

  function getFilteredSets() {
    var wrong = [], sankaku = [], unanswered = [], checked = [];
    ALL_QUESTIONS.forEach(function (q) {
      var rec = getRecord(q.id);
      if (rec && rec.answered && rec.correct === false) wrong.push(q.id);
      // 「△・×を付けた問題」（キー名は旧称のまま sankaku）
      if (rec && (rec.selfEval === '△' || rec.selfEval === '×')) sankaku.push(q.id);
      if (!rec || !rec.answered) unanswered.push(q.id);
      if (rec && rec.checked) checked.push(q.id);
    });
    return { wrong: wrong, sankaku: sankaku, unanswered: unanswered, checked: checked };
  }

  var reviewCategorySelect = document.getElementById('review-category-select');
  var reviewTagSelect = document.getElementById('review-tag-select');

  function populateReviewCategorySelect() {
    reviewCategorySelect.innerHTML = '';
    var optAll = document.createElement('option');
    optAll.value = 'ALL';
    optAll.textContent = 'すべてのカテゴリ';
    reviewCategorySelect.appendChild(optAll);
    CATEGORY_ORDER.forEach(function (cat) {
      var count = ALL_QUESTIONS.filter(function (q) { return q.category === cat; }).length;
      if (count === 0) return;
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat + ' (' + count + '問)';
      reviewCategorySelect.appendChild(opt);
    });
  }

  document.getElementById('btn-mode-review').addEventListener('click', function () {
    var sets = getFilteredSets();
    document.getElementById('count-wrong').textContent = '(' + sets.wrong.length + '問)';
    document.getElementById('count-sankaku').textContent = '(' + sets.sankaku.length + '問)';
    document.getElementById('count-unanswered').textContent = '(' + sets.unanswered.length + '問)';
    document.getElementById('count-checked').textContent = '(' + sets.checked.length + '問)';
    populateReviewCategorySelect();
    populateTagSelect(reviewTagSelect);
    updateReviewTargetCount();
    showScreen('screen-review-setup');
  });

  ['review-wrong', 'review-sankaku', 'review-unanswered', 'review-checked'].forEach(function (id) {
    document.getElementById(id).addEventListener('change', updateReviewTargetCount);
  });
  reviewCategorySelect.addEventListener('change', updateReviewTargetCount);
  reviewTagSelect.addEventListener('change', updateReviewTargetCount);

  function computeReviewIds() {
    var sets = getFilteredSets();
    var idSet = {};
    if (document.getElementById('review-wrong').checked) sets.wrong.forEach(function (id) { idSet[id] = true; });
    if (document.getElementById('review-sankaku').checked) sets.sankaku.forEach(function (id) { idSet[id] = true; });
    if (document.getElementById('review-unanswered').checked) sets.unanswered.forEach(function (id) { idSet[id] = true; });
    if (document.getElementById('review-checked').checked) sets.checked.forEach(function (id) { idSet[id] = true; });
    var ids = Object.keys(idSet).map(Number);
    var cat = reviewCategorySelect.value;
    if (cat && cat !== 'ALL') {
      ids = ids.filter(function (id) {
        var q = ALL_QUESTIONS_BY_ID[id];
        return q && q.category === cat;
      });
    }
    var tag = reviewTagSelect.value;
    ids = ids.filter(function (id) {
      var q = ALL_QUESTIONS_BY_ID[id];
      return q && matchesTagValue(q, tag);
    });
    return ids.sort(function (a, b) { return a - b; });
  }

  function updateReviewTargetCount() {
    document.getElementById('review-target-count').textContent = computeReviewIds().length;
  }

  document.getElementById('btn-review-start').addEventListener('click', function () {
    var ids = computeReviewIds();
    if (ids.length === 0) return;
    startSession('review', ids);
    showScreen('screen-quiz');
    renderQuizQuestion();
  });

  function downloadTextFile(filename, text) {
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  document.getElementById('btn-review-download').addEventListener('click', function () {
    var ids = computeReviewIds();
    if (ids.length === 0) {
      window.alert('対象の問題がありません。');
      return;
    }
    var lines = [];
    lines.push('【' + CONFIG.examName + ' 復習問題一覧】対象 ' + ids.length + '問');
    lines.push('');
    ids.forEach(function (id, idx) {
      var q = ALL_QUESTIONS_BY_ID[id];
      if (!q) return;
      var rec = getRecord(id);
      lines.push('===== 問題 ' + (idx + 1) + '（No.' + id + '／' + q.category + '）=====');
      lines.push(questionDisplayText(q));
      lines.push('');
      lines.push('選択肢:');
      q.options.forEach(function (opt) {
        lines.push(opt.letter + '. ' + opt.text + (opt.isCorrect ? '　←正解' : ''));
      });
      lines.push('');
      if (rec && rec.answered) {
        lines.push('あなたの回答: ' + (rec.selectedLetters || []).join(', ') + '（' + (rec.correct ? '正解' : '不正解') + '）');
      } else {
        lines.push('あなたの回答: 未回答');
      }
      lines.push('自己評価: ' + (rec && rec.selfEval ? rec.selfEval : 'なし') + (rec && rec.checked ? '／チェック済み' : ''));
      lines.push('');
      lines.push('解説:');
      lines.push(q.explanation);
      lines.push('');
    });
    lines.push('---');
    lines.push('上記は自分が苦手な問題の一覧です。共通する弱点やパターンを分析し、理解を助けるための簡潔なまとめ（あんちょこ）を作成してください。');
    var dateStr = new Date().toISOString().slice(0, 10);
    downloadTextFile(CONFIG.quizId + '_review_' + dateStr + '.txt', lines.join('\n'));
  });

  // ==== 一時的: 外部AIに相談するためのコピー機能（公開版では、このブロックごと削除してください） ====
  function buildAiCopyText(q, answerInfo) {
    var lines = ['【問題】', questionDisplayText(q), '', '【選択肢】'];
    q.options.forEach(function (opt) {
      lines.push(opt.letter + '. ' + opt.text + (opt.isCorrect ? '　←正解' : ''));
    });
    if (answerInfo && answerInfo.selectedLetters) {
      lines.push('', '【あなたの回答】' + answerInfo.selectedLetters.join(', ') + '（' + (answerInfo.correct ? '正解' : '不正解') + '）');
    }
    lines.push('', '【解説】', q.explanation);
    return lines.join('\n');
  }

  function copyTextToClipboard(text, btn) {
    function done(ok) {
      if (!btn) return;
      if (!btn.dataset.originalLabel) btn.dataset.originalLabel = btn.textContent;
      btn.textContent = ok ? 'コピーしました！' : 'コピーに失敗しました';
      setTimeout(function () { btn.textContent = btn.dataset.originalLabel; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { done(true); }, function (err) { done(false); throw err; });
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        done(ok);
        if (ok) resolve(); else reject(new Error('コピーに失敗しました。'));
      } catch (e) {
        done(false);
        reject(e);
      }
    });
  }
  // ==== ここまで ====

  // ---------------- Quiz screen (normal / review) ----------------

  var quizProgressEl = document.getElementById('quiz-progress');
  var quizCategoryBadge = document.getElementById('quiz-category-badge');
  var quizOriginBadge = document.getElementById('quiz-origin-badge');
  var quizQuestionText = document.getElementById('quiz-question-text');
  var quizOptions = document.getElementById('quiz-options');
  var quizResult = document.getElementById('quiz-result');
  var quizResultLine = document.getElementById('quiz-result-line');
  var quizExplanation = document.getElementById('quiz-explanation');
  var btnQuizPrev = document.getElementById('btn-quiz-prev');
  var btnQuizNext = document.getElementById('btn-quiz-next');
  var btnQuizCheckToggle = document.getElementById('btn-quiz-check-toggle');
  var btnQuizCopyAi = document.getElementById('btn-quiz-copy-ai'); // 一時的: 公開版では削除

  if (btnQuizCopyAi) {
    btnQuizCopyAi.addEventListener('click', function () {
      var q = currentQuestion();
      var answerInfo = session.sessionAnswers[q.id];
      copyTextToClipboard(buildAiCopyText(q, answerInfo), btnQuizCopyAi);
    });
  }

  function updateCheckToggleButton(btn, id) {
    var rec = getRecord(id);
    var isChecked = !!(rec && rec.checked);
    btn.classList.toggle('active', isChecked);
    btn.textContent = isChecked ? '★ チェック済み' : '☆ チェック';
  }

  btnQuizCheckToggle.addEventListener('click', function () {
    var q = currentQuestion();
    var rec = getRecord(q.id);
    var next = !(rec && rec.checked);
    recordChecked(q.id, next);
    updateCheckToggleButton(btnQuizCheckToggle, q.id);
  });

  function currentQuestion() {
    var id = session.ids[session.index];
    return ALL_QUESTIONS_BY_ID[id];
  }

  function renderQuizQuestion() {
    var q = currentQuestion();
    var total = session.ids.length;

    quizProgressEl.textContent = (session.index + 1) + ' / ' + total + '問';
    quizCategoryBadge.textContent = q.category;

    var origin = getQuestionOrigin(q);
    if (origin.key === 'original') {
      quizOriginBadge.hidden = true;
    } else {
      quizOriginBadge.hidden = false;
      quizOriginBadge.textContent = origin.label;
      quizOriginBadge.className = 'badge badge-origin-' + origin.key;
    }

    updateCheckToggleButton(btnQuizCheckToggle, q.id);

    quizQuestionText.textContent = questionDisplayText(q);

    var answeredThisSession = session.sessionAnswers[q.id];
    // 通常モード（カテゴリ別学習を含む）は、以前の回答履歴を残したまま再開できるようにする。
    // 模試・復習モードは記憶力を試す性質上、毎回まっさらな状態から解答させる。
    if (!answeredThisSession && session.mode === 'normal') {
      var persistedRec = getRecord(q.id);
      if (persistedRec && persistedRec.answered) {
        answeredThisSession = { selectedLetters: persistedRec.selectedLetters, correct: persistedRec.correct };
        session.sessionAnswers[q.id] = answeredThisSession;
      }
    }
    var inputType = q.multiSelect ? 'checkbox' : 'radio';

    quizOptions.innerHTML = '';
    q.options.forEach(function (opt) {
      var item = document.createElement('label');
      item.className = 'option-item';
      var isSelected = answeredThisSession && answeredThisSession.selectedLetters.indexOf(opt.letter) !== -1;
      if (isSelected) item.classList.add('selected');

      var input = document.createElement('input');
      input.type = inputType;
      input.name = 'quiz-option';
      input.value = opt.letter;
      input.checked = isSelected;

      if (answeredThisSession) {
        input.disabled = true;
        item.classList.add('disabled');
        if (opt.isCorrect) item.classList.add('correct-answer');
        else if (isSelected && !opt.isCorrect) item.classList.add('wrong-answer');
      } else {
        input.addEventListener('change', function () {
          if (!q.multiSelect) {
            quizOptions.querySelectorAll('.option-item').forEach(function (el) { el.classList.remove('selected'); });
          }
          item.classList.toggle('selected', input.checked);

          var selected = Array.prototype.map.call(
            quizOptions.querySelectorAll('input:checked'),
            function (el) { return el.value; }
          );
          // 単一選択は選んだ瞬間に、複数選択は必要数を選び終えた瞬間に自動で採点する
          // （「回答する」ボタンを押す手間を省くため）。
          if (!q.multiSelect ? selected.length > 0 : selected.length === q.requiredCount) {
            submitQuizAnswer(q, selected);
          }
        });
      }

      var letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = opt.letter;

      var textSpan = document.createElement('span');
      textSpan.className = 'option-text';
      textSpan.textContent = opt.text;

      item.appendChild(input);
      item.appendChild(letterSpan);
      item.appendChild(textSpan);

      if (answeredThisSession) {
        var mark = document.createElement('span');
        if (opt.isCorrect) {
          mark.className = 'option-mark mark-correct';
          mark.textContent = '正解';
        } else if (isSelected) {
          mark.className = 'option-mark mark-wrong';
          mark.textContent = 'あなたの回答';
        }
        if (mark.textContent) item.appendChild(mark);
      }

      quizOptions.appendChild(item);
    });

    if (answeredThisSession) {
      showQuizResult(q, answeredThisSession);
    } else {
      quizResult.hidden = true;
    }

    btnQuizPrev.disabled = session.index === 0;
    btnQuizNext.hidden = session.index >= total - 1 && !answeredThisSession;
    btnQuizNext.textContent = session.index >= total - 1 ? '完了 (トップへ)' : '次へ →';
  }

  function showQuizResult(q, answerInfo) {
    quizResult.hidden = false;
    quizResultLine.textContent = answerInfo.correct ? '正解です' : '不正解です';
    quizResultLine.className = 'result-line ' + (answerInfo.correct ? 'is-correct' : 'is-incorrect');
    quizExplanation.textContent = q.explanation;

    var rec = getRecord(q.id);
    var currentEval = rec ? rec.selfEval : null;
    quizResult.querySelectorAll('.eval-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.eval === currentEval);
    });
  }

  function submitQuizAnswer(q, selected) {
    var correctLetters = q.options.filter(function (o) { return o.isCorrect; }).map(function (o) { return o.letter; });
    var isCorrect = selected.length === correctLetters.length &&
      selected.every(function (l) { return correctLetters.indexOf(l) !== -1; });

    session.sessionAnswers[q.id] = { selectedLetters: selected, correct: isCorrect };
    recordAnswer(q.id, selected, isCorrect);

    renderQuizQuestion();
  }

  quizResult.querySelectorAll('.eval-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var q = currentQuestion();
      var mark = btn.dataset.eval;
      var rec = getRecord(q.id);
      var newMark = rec && rec.selfEval === mark ? null : mark;
      recordSelfEval(q.id, newMark);
      quizResult.querySelectorAll('.eval-btn').forEach(function (b) {
        b.classList.toggle('active', b.dataset.eval === newMark);
      });
    });
  });

  btnQuizPrev.addEventListener('click', function () {
    if (session.index > 0) {
      session.index--;
      renderQuizQuestion();
    }
  });

  btnQuizNext.addEventListener('click', function () {
    if (session.index < session.ids.length - 1) {
      session.index++;
      renderQuizQuestion();
    } else {
      goHome();
    }
  });

  // ---------------- Exam mode ----------------

  var examCategorySelect = document.getElementById('exam-category-select');
  var examTagSelect = document.getElementById('exam-tag-select');
  var examCountInput = document.getElementById('exam-count-input');
  var examTimerEnabledCheckbox = document.getElementById('exam-timer-enabled');
  var examMinutesInput = document.getElementById('exam-minutes-input');
  var examMinutesTouched = false; // once the user edits minutes directly, stop auto-recomputing it from count

  function populateExamCategorySelect() {
    examCategorySelect.innerHTML = '';
    var optAll = document.createElement('option');
    optAll.value = 'ALL';
    optAll.textContent = 'すべて (' + ALL_QUESTIONS.length + '問)';
    examCategorySelect.appendChild(optAll);
    CATEGORY_ORDER.forEach(function (cat) {
      var count = ALL_QUESTIONS.filter(function (q) { return q.category === cat; }).length;
      if (count === 0) return;
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat + ' (' + count + '問)';
      examCategorySelect.appendChild(opt);
    });
  }

  function examCategoryPool() {
    var cat = examCategorySelect.value;
    var tag = examTagSelect.value;
    return ALL_QUESTIONS.filter(function (q) { return (cat === 'ALL' || q.category === cat) && matchesTagValue(q, tag); });
  }

  function updateExamSetupHints(source) {
    var available = examCategoryPool().length;
    document.getElementById('exam-setup-available').textContent = available;
    examCountInput.max = available || 1;
    if (parseInt(examCountInput.value, 10) > available) examCountInput.value = available || 1;

    var count = Math.max(1, parseInt(examCountInput.value, 10) || 1);

    if (source === 'minutes') examMinutesTouched = true;
    if (!examMinutesTouched) {
      var defaultSeconds = CONFIG.secondsPerQuestion || 67.5;
      examMinutesInput.value = Math.max(1, Math.round((count * defaultSeconds) / 60));
    }

    document.getElementById('exam-setup-count-echo').textContent = count;
    var minutes = Math.max(1, parseInt(examMinutesInput.value, 10) || 1);
    var perQuestionSec = Math.round((minutes * 60) / count);
    document.getElementById('exam-setup-per-question').textContent = perQuestionSec;
  }

  document.getElementById('btn-mode-exam').addEventListener('click', function () {
    populateExamCategorySelect();
    populateTagSelect(examTagSelect);
    examCountInput.value = Math.min(EXAM_SIZE, ALL_QUESTIONS.length) || 1;
    examTimerEnabledCheckbox.checked = true;
    examMinutesTouched = false;
    updateExamSetupHints();
    showScreen('screen-exam-setup');
  });

  examCategorySelect.addEventListener('change', function () { updateExamSetupHints('category'); });
  examTagSelect.addEventListener('change', function () { updateExamSetupHints('tag'); });
  examCountInput.addEventListener('input', function () { updateExamSetupHints('count'); });
  examMinutesInput.addEventListener('input', function () { updateExamSetupHints('minutes'); });

  document.getElementById('btn-exam-start').addEventListener('click', function () {
    var cat = examCategorySelect.value;
    var pool = examCategoryPool().map(function (q) { return q.id; });
    if (pool.length === 0) return;
    shuffle(pool);
    var count = Math.max(1, Math.min(parseInt(examCountInput.value, 10) || EXAM_SIZE, pool.length));
    var ids = pool.slice(0, count);

    startSession('exam', ids);
    session.examCategory = cat;

    var minutes = Math.max(1, parseInt(examMinutesInput.value, 10) || 1);
    var useTimer = examTimerEnabledCheckbox.checked;
    session.examEndTime = useTimer ? (Date.now() + minutes * 60 * 1000) : null;

    showScreen('screen-exam');
    renderExamQuestion();
    startExamTimer();
  });

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  // ---------------- Exam mode: countdown timer ----------------

  var examTimerInterval = null;
  var examCountdownEl = document.getElementById('exam-countdown');

  function startExamTimer() {
    stopExamTimer();
    if (!session || !session.examEndTime) {
      examCountdownEl.hidden = true;
      return;
    }
    examCountdownEl.hidden = false;
    tickExamTimer();
    examTimerInterval = setInterval(tickExamTimer, 1000);
  }

  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function tickExamTimer() {
    if (!session || !session.examEndTime) return;
    var remainingMs = session.examEndTime - Date.now();
    var over = remainingMs <= 0;
    var totalSec = Math.ceil(Math.abs(remainingMs) / 1000);
    var m = Math.floor(totalSec / 60);
    var s = totalSec % 60;
    var clock = (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
    examCountdownEl.textContent = over ? ('超過 +' + clock) : ('残り時間 ' + clock);
    examCountdownEl.classList.toggle('is-low', !over && totalSec <= 60);
    examCountdownEl.classList.toggle('is-over', over);
    // Timer keeps counting past zero into overtime; the exam is never auto-submitted.
  }

  // ---------------- Exam mode: attempt history ----------------

  var EXAM_HISTORY_KEY = CONFIG.quizId + '_exam_history';
  var EXAM_HISTORY_LIMIT = 50;

  function loadExamHistory() {
    try {
      var raw = localStorage.getItem(EXAM_HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveExamHistory(list) {
    try { localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }

  function recordExamAttempt(record) {
    var list = loadExamHistory();
    list.unshift(record);
    if (list.length > EXAM_HISTORY_LIMIT) list.length = EXAM_HISTORY_LIMIT;
    saveExamHistory(list);
    return list;
  }

  var examProgressEl = document.getElementById('exam-progress');
  var examQuestionText = document.getElementById('exam-question-text');
  var examOptions = document.getElementById('exam-options');
  var btnExamPrev = document.getElementById('btn-exam-prev');
  var btnExamNext = document.getElementById('btn-exam-next');
  var btnExamFinish = document.getElementById('btn-exam-finish');
  var btnExamCheckToggle = document.getElementById('btn-exam-check-toggle');

  btnExamCheckToggle.addEventListener('click', function () {
    var q = currentQuestion();
    var rec = getRecord(q.id);
    var next = !(rec && rec.checked);
    recordChecked(q.id, next);
    updateCheckToggleButton(btnExamCheckToggle, q.id);
  });

  function renderExamQuestion() {
    var q = currentQuestion();
    var total = session.ids.length;
    examProgressEl.textContent = (session.index + 1) + ' / ' + total + '問';
    updateCheckToggleButton(btnExamCheckToggle, q.id);

    examQuestionText.textContent = questionDisplayText(q);

    var existing = session.sessionAnswers[q.id];
    var inputType = q.multiSelect ? 'checkbox' : 'radio';

    examOptions.innerHTML = '';
    q.options.forEach(function (opt) {
      var item = document.createElement('label');
      item.className = 'option-item';
      var isSelected = existing && existing.selectedLetters.indexOf(opt.letter) !== -1;
      if (isSelected) item.classList.add('selected');

      var input = document.createElement('input');
      input.type = inputType;
      input.name = 'exam-option';
      input.value = opt.letter;
      input.checked = isSelected;

      input.addEventListener('change', function () {
        if (!q.multiSelect) {
          examOptions.querySelectorAll('.option-item').forEach(function (el) { el.classList.remove('selected'); });
        }
        item.classList.toggle('selected', input.checked);
        var selected = Array.prototype.map.call(
          examOptions.querySelectorAll('input:checked'),
          function (el) { return el.value; }
        );
        session.sessionAnswers[q.id] = { selectedLetters: selected };
      });

      var letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = opt.letter;
      var textSpan = document.createElement('span');
      textSpan.className = 'option-text';
      textSpan.textContent = opt.text;

      item.appendChild(input);
      item.appendChild(letterSpan);
      item.appendChild(textSpan);
      examOptions.appendChild(item);
    });

    btnExamPrev.disabled = session.index === 0;
    var isLast = session.index >= total - 1;
    btnExamNext.hidden = isLast;
    btnExamFinish.hidden = !isLast;
  }

  btnExamPrev.addEventListener('click', function () {
    if (session.index > 0) { session.index--; renderExamQuestion(); }
  });
  btnExamNext.addEventListener('click', function () {
    if (session.index < session.ids.length - 1) { session.index++; renderExamQuestion(); }
  });

  btnExamFinish.addEventListener('click', function () {
    finishExam();
  });

  function finishExam() {
    stopExamTimer();
    var timedOut = !!(session.examEndTime && Date.now() >= session.examEndTime);

    var results = [];
    var correctCount = 0;
    session.ids.forEach(function (id) {
      var q = ALL_QUESTIONS_BY_ID[id];
      var ans = session.sessionAnswers[id] || { selectedLetters: [] };
      var correctLetters = q.options.filter(function (o) { return o.isCorrect; }).map(function (o) { return o.letter; });
      var selected = ans.selectedLetters || [];
      var isCorrect = selected.length > 0 && selected.length === correctLetters.length &&
        selected.every(function (l) { return correctLetters.indexOf(l) !== -1; });
      if (isCorrect) correctCount++;
      recordAnswer(id, selected, isCorrect);
      results.push({ q: q, selected: selected, correct: isCorrect });
    });

    var total = results.length;
    var pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    var categoryLabel = (session.examCategory && session.examCategory !== 'ALL') ? session.examCategory : 'すべて';

    recordExamAttempt({
      timestamp: new Date().toISOString(),
      category: categoryLabel,
      total: total,
      correct: correctCount,
      pct: pct,
      timedOut: timedOut,
    });

    renderExamResult(results, correctCount, timedOut);
    showScreen('screen-exam-result');
  }

  function formatHistoryDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return d.getFullYear() + '/' + pad(d.getMonth() + 1) + '/' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function renderExamHistory() {
    var history = loadExamHistory();
    var listEl = document.getElementById('exam-history-list');
    listEl.innerHTML = '';

    if (history.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'exam-history-empty';
      empty.textContent = 'まだ受験履歴がありません。';
      listEl.appendChild(empty);
      return;
    }

    history.forEach(function (rec, idx) {
      var row = document.createElement('div');
      row.className = 'exam-history-item' + (idx === 0 ? ' is-latest' : '');
      row.innerHTML =
        '<span class="exam-history-date">' + escapeHtml(formatHistoryDate(rec.timestamp)) + (idx === 0 ? '（今回）' : '') + '</span>' +
        '<span class="exam-history-category">' + escapeHtml(rec.category) + '</span>' +
        '<span>' + rec.correct + ' / ' + rec.total + '問</span>' +
        '<span class="exam-history-score">' + rec.pct + '%' + (rec.timedOut ? '　⏱️超過' : '') + '</span>';
      listEl.appendChild(row);
    });
  }

  function renderExamResult(results, correctCount, timedOut) {
    var total = results.length;
    var pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    document.getElementById('exam-score-line').textContent =
      '正答率 ' + pct + '%　(' + correctCount + ' / ' + total + '問正解)';
    document.getElementById('exam-score-sub').textContent = timedOut
      ? '⏱️ 持ち時間を超過してから採点しました。'
      : '';

    renderExamHistory();

    var listEl = document.getElementById('exam-result-list');
    listEl.innerHTML = '';

    results.forEach(function (r, idx) {
      var q = r.q;
      var item = document.createElement('div');
      item.className = 'exam-result-item ' + (r.correct ? 'is-correct' : 'is-incorrect');

      var origin = getQuestionOrigin(q);
      var originBadgeHtml = origin.key === 'original' ? '' :
        '<span class="badge badge-origin-' + origin.key + '">' + escapeHtml(origin.label) + '</span>';

      var head = document.createElement('div');
      head.className = 'exam-result-head';
      head.innerHTML =
        '<span class="exam-result-qnum">問題' + q.id + ' ・ ' + escapeHtml(q.category) + '</span>' +
        originBadgeHtml +
        '<span class="exam-result-status ' + (r.correct ? 'is-correct' : 'is-incorrect') + '">' + (r.correct ? '正解' : '不正解') + '</span>';

      var body = document.createElement('div');
      body.className = 'exam-result-body';

      var qText = document.createElement('p');
      qText.className = 'question-text';
      qText.textContent = q.questionText;

      var optsWrap = document.createElement('div');
      optsWrap.className = 'options-list';
      q.options.forEach(function (opt) {
        var optEl = document.createElement('div');
        optEl.className = 'option-item disabled';
        var isSelected = r.selected.indexOf(opt.letter) !== -1;
        if (opt.isCorrect) optEl.classList.add('correct-answer');
        else if (isSelected) optEl.classList.add('wrong-answer');
        optEl.innerHTML =
          '<span class="option-letter">' + opt.letter + '</span><span class="option-text">' + escapeHtml(opt.text) + '</span>' +
          (opt.isCorrect ? '<span class="option-mark mark-correct">正解</span>' : (isSelected ? '<span class="option-mark mark-wrong">あなたの回答</span>' : ''));
        optsWrap.appendChild(optEl);
      });

      var explBox = document.createElement('div');
      explBox.className = 'explanation-box';
      explBox.textContent = q.explanation;

      // 一時的: 外部AIに相談するためのコピー機能（公開版では、このブロックごと削除してください）
      var copyAiRow = document.createElement('div');
      copyAiRow.className = 'ai-copy-row';
      var copyAiBtn = document.createElement('button');
      copyAiBtn.type = 'button';
      copyAiBtn.className = 'btn btn-secondary';
      copyAiBtn.textContent = '📋 問題と解答をコピー（外部AI相談用）';
      copyAiBtn.addEventListener('click', function () {
        copyTextToClipboard(buildAiCopyText(q, { selectedLetters: r.selected, correct: r.correct }), copyAiBtn);
      });
      copyAiRow.appendChild(copyAiBtn);

      body.appendChild(qText);
      body.appendChild(optsWrap);
      body.appendChild(explBox);
      body.appendChild(copyAiRow);

      var evalRow = document.createElement('div');
      evalRow.className = 'self-eval';
      evalRow.innerHTML = '<span class="self-eval-label">自己評価:</span>';
      ['○', '△', '×'].forEach(function (mark) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'eval-btn ' + (mark === '○' ? 'eval-maru' : mark === '△' ? 'eval-sankaku' : 'eval-batsu');
        b.textContent = mark;
        var rec = getRecord(q.id);
        if (rec && rec.selfEval === mark) b.classList.add('active');
        b.addEventListener('click', function () {
          var rec2 = getRecord(q.id);
          var newMark = rec2 && rec2.selfEval === mark ? null : mark;
          recordSelfEval(q.id, newMark);
          evalRow.querySelectorAll('.eval-btn').forEach(function (btn) {
            btn.classList.remove('active');
          });
          if (newMark) b.classList.add('active');
        });
        evalRow.appendChild(b);
      });
      body.appendChild(evalRow);

      head.addEventListener('click', function () {
        body.classList.toggle('open');
      });

      item.appendChild(head);
      item.appendChild(body);
      listEl.appendChild(item);
    });
  }

  // ---------------- Question management: list & navigation ----------------

  var manageSearchInput = document.getElementById('manage-search');
  var manageCategoryFilter = document.getElementById('manage-category-filter');
  var manageTagFilter = document.getElementById('manage-tag-filter');
  var manageSortSelect = document.getElementById('manage-sort');
  var manageListEl = document.getElementById('manage-list');

  (function populateManageCategoryFilter() {
    CATEGORY_ORDER.forEach(function (cat) {
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      manageCategoryFilter.appendChild(opt);
    });
  })();

  function renderManageDatasetBreakdown() {
    var counts = computeOriginCounts(ALL_QUESTIONS);
    var parts = ['オリジナル問題 ' + counts.original + '問'];
    if (counts.user > 0) parts.push('自分で追加した問題 ' + counts.user + '問');
    var deletedCount = loadDeletedIds().length;
    if (deletedCount > 0) parts.push('削除済み ' + deletedCount + '問（タグ「削除済み」で表示・復元可）');
    document.getElementById('manage-dataset-breakdown').textContent = '全' + ALL_QUESTIONS.length + '問（' + parts.join(' / ') + '）';
  }

  function openManageScreen() {
    refreshAllQuestions();
    renderManageDatasetBreakdown();
    populateManageTagFilterOptions();
    renderManageList();
    showScreen('screen-manage');
  }

  document.getElementById('nav-manage').addEventListener('click', openManageScreen);
  document.getElementById('btn-open-manage').addEventListener('click', openManageScreen);

  manageSearchInput.addEventListener('input', renderManageList);
  manageCategoryFilter.addEventListener('change', renderManageList);
  manageTagFilter.addEventListener('change', renderManageList);
  manageSortSelect.addEventListener('change', renderManageList);

  function isOverridden(id) {
    var overrides = loadOverrides();
    return !!overrides[id];
  }

  function matchesTagFilter(q, tagFilter) {
    if (tagFilter === 'ALL') return true;
    if (tagFilter === 'checked') {
      var rec = getRecord(q.id);
      return !!(rec && rec.checked);
    }
    if (tagFilter === 'edited') return !q.custom && isOverridden(q.id);
    if (tagFilter.indexOf('origin:') === 0) {
      return getQuestionOrigin(q).key === tagFilter.slice('origin:'.length);
    }
    if (tagFilter.indexOf('tag:') === 0) {
      var tagName = tagFilter.slice('tag:'.length);
      return (q.tags || []).indexOf(tagName) !== -1;
    }
    return true;
  }

  var manageTagFilterCustomGroup = document.getElementById('manage-tag-filter-custom-group');

  function populateManageTagFilterOptions() {
    var current = manageTagFilter.value;
    var tags = computeAllTagsUsed(ALL_QUESTIONS);
    manageTagFilterCustomGroup.innerHTML = '';
    tags.forEach(function (t) {
      var opt = document.createElement('option');
      opt.value = 'tag:' + t;
      opt.textContent = t;
      manageTagFilterCustomGroup.appendChild(opt);
    });
    // 選択中のタグが削除されて消えた場合は「すべてのタグ」に戻す
    if (current.indexOf('tag:') === 0 && tags.indexOf(current.slice('tag:'.length)) === -1) {
      manageTagFilter.value = 'ALL';
    } else {
      manageTagFilter.value = current;
    }
  }

  function renderManageList() {
    var keyword = manageSearchInput.value.trim().toLowerCase();
    var catFilter = manageCategoryFilter.value;
    var tagFilter = manageTagFilter.value;
    var sortBy = manageSortSelect.value;
    var showingDeleted = tagFilter === 'deleted';

    var source = showingDeleted ? getDeletedQuestions() : ALL_QUESTIONS;

    var list = source.filter(function (q) {
      if (catFilter !== 'ALL' && q.category !== catFilter) return false;
      if (!showingDeleted && !matchesTagFilter(q, tagFilter)) return false;
      if (!keyword) return true;
      if (String(q.id).indexOf(keyword) !== -1) return true;
      return (q.questionText + ' ' + q.explanation + ' ' + (q.tags || []).join(' ')).toLowerCase().indexOf(keyword) !== -1;
    });

    if (sortBy === 'category') {
      list = list.slice().sort(function (a, b) {
        var ca = CATEGORY_ORDER.indexOf(a.category);
        var cb = CATEGORY_ORDER.indexOf(b.category);
        if (ca !== cb) return ca - cb;
        return a.id - b.id;
      });
    } else {
      list = list.slice().sort(function (a, b) { return a.id - b.id; });
    }

    manageListEl.innerHTML = '';
    if (list.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'manage-list-empty';
      empty.textContent = '該当する問題がありません。';
      manageListEl.appendChild(empty);
      return;
    }

    list.forEach(function (q) {
      var row = document.createElement('div');
      row.className = 'manage-list-item';

      var idEl = document.createElement('div');
      idEl.className = 'manage-list-id';
      idEl.textContent = '問題' + q.id;

      var bodyEl = document.createElement('div');
      bodyEl.className = 'manage-list-body';

      var badges = document.createElement('div');
      badges.className = 'manage-list-badges';
      var catBadge = document.createElement('span');
      catBadge.className = 'badge';
      catBadge.textContent = q.category;
      badges.appendChild(catBadge);

      var origin = getQuestionOrigin(q);
      if (origin.key !== 'original') {
        var originBadge = document.createElement('span');
        originBadge.className = 'badge badge-origin-' + origin.key;
        originBadge.textContent = origin.label;
        badges.appendChild(originBadge);
      }

      (q.tags || []).forEach(function (t) {
        var tagBadge = document.createElement('span');
        tagBadge.className = 'badge badge-tag';
        tagBadge.textContent = '#' + t;
        badges.appendChild(tagBadge);
      });

      if (!q.custom && isOverridden(q.id)) {
        var eBadge = document.createElement('span');
        eBadge.className = 'badge badge-custom';
        eBadge.textContent = '編集済み';
        badges.appendChild(eBadge);
      }
      var checkRec = getRecord(q.id);
      if (checkRec && checkRec.checked) {
        var cBadge = document.createElement('span');
        cBadge.className = 'badge badge-checked';
        cBadge.textContent = 'チェック済み';
        badges.appendChild(cBadge);
      }
      if (showingDeleted) {
        var dBadge = document.createElement('span');
        dBadge.className = 'badge badge-deleted';
        dBadge.textContent = '削除済み';
        badges.appendChild(dBadge);
      }

      var textEl = document.createElement('div');
      textEl.className = 'manage-list-text';
      textEl.textContent = q.questionText;

      bodyEl.appendChild(badges);
      bodyEl.appendChild(textEl);

      var editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-secondary';
      editBtn.textContent = '編集';
      editBtn.addEventListener('click', function () { openEditForm(q.id); });

      row.appendChild(idEl);
      row.appendChild(bodyEl);
      row.appendChild(editBtn);
      manageListEl.appendChild(row);
    });
  }

  // ---------------- Question management: add / edit form ----------------

  var editTitle = document.getElementById('question-edit-title');
  var editCategory = document.getElementById('edit-category');
  var editQuestionText = document.getElementById('edit-question-text');
  var editOptionsList = document.getElementById('edit-options-list');
  var editExplanation = document.getElementById('edit-explanation');
  var btnEditAddOption = document.getElementById('btn-edit-add-option');
  var btnEditSave = document.getElementById('btn-edit-save');
  var btnEditCancel = document.getElementById('btn-edit-cancel');
  var btnEditRevert = document.getElementById('btn-edit-revert');
  var btnEditRestore = document.getElementById('btn-edit-restore');
  var btnEditDelete = document.getElementById('btn-edit-delete');
  var btnEditCopy = document.getElementById('btn-edit-copy');
  var editTagsList = document.getElementById('edit-tags-list');
  var editTagsInput = document.getElementById('edit-tags-input');
  var editTagsDatalist = document.getElementById('edit-tags-datalist');
  var btnEditTagAdd = document.getElementById('btn-edit-tag-add');

  var editingTags = [];

  function renderEditTags() {
    editTagsList.innerHTML = '';
    editingTags.forEach(function (t) {
      var chip = document.createElement('span');
      chip.className = 'tag-chip';
      var label = document.createElement('span');
      label.textContent = t;
      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.textContent = '×';
      removeBtn.title = 'タグ「' + t + '」を外す';
      removeBtn.addEventListener('click', function () {
        editingTags = editingTags.filter(function (x) { return x !== t; });
        renderEditTags();
      });
      chip.appendChild(label);
      chip.appendChild(removeBtn);
      editTagsList.appendChild(chip);
    });
  }

  function addEditTagFromInput() {
    var name = editTagsInput.value.trim();
    if (!name) return;
    if (editingTags.indexOf(name) === -1) {
      editingTags.push(name);
      renderEditTags();
    }
    editTagsInput.value = '';
  }

  function populateEditTagsDatalist() {
    editTagsDatalist.innerHTML = '';
    computeAllTagsUsed(ALL_QUESTIONS).forEach(function (t) {
      var opt = document.createElement('option');
      opt.value = t;
      editTagsDatalist.appendChild(opt);
    });
  }

  btnEditTagAdd.addEventListener('click', addEditTagFromInput);
  editTagsInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addEditTagFromInput();
    }
  });

  btnEditCopy.addEventListener('click', function () {
    var options = Array.prototype.map.call(editOptionsList.children, function (row, idx) {
      return {
        letter: String.fromCharCode(65 + idx),
        text: row.querySelector('input[type="text"]').value,
        isCorrect: row.querySelector('input[type="checkbox"]').checked,
      };
    });
    var formQuestion = {
      questionText: editQuestionText.value,
      options: options,
      explanation: editExplanation.value,
    };
    var text = buildCopyPromptText(formQuestion);
    copyTextToClipboard(text).then(function () {
      var original = btnEditCopy.textContent;
      btnEditCopy.textContent = '✅ コピーしました';
      setTimeout(function () { btnEditCopy.textContent = original; }, 1800);
    }).catch(function () {
      window.prompt('自動コピーできませんでした。下のテキストを選択してコピーしてください:', text);
    });
  });

  (function populateEditCategorySelect() {
    CATEGORY_ORDER.forEach(function (cat) {
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      editCategory.appendChild(opt);
    });
  })();

  var editingQuestionId = null; // null = adding a new question

  function openEditForm(id) {
    editingQuestionId = id;
    var q = id != null ? (ALL_QUESTIONS_BY_ID[id] || ALL_BASE_BY_ID[id]) : null;

    populateEditTagsDatalist();

    if (q) {
      var deleted = isDeleted(id);
      editTitle.textContent = '問題' + id + ' を編集' + (deleted ? '（削除済み）' : '');
      editCategory.value = q.category;
      editQuestionText.value = q.questionText;
      editExplanation.value = q.explanation;
      editingTags = (q.tags || []).slice();
      renderEditTags();
      renderEditOptions(q.options.map(function (o) { return { letter: o.letter, text: o.text, isCorrect: o.isCorrect }; }));
      btnEditRevert.hidden = !isOverridden(id);
      if (deleted) {
        btnEditDelete.hidden = true;
        btnEditRestore.hidden = false;
      } else {
        btnEditDelete.hidden = false;
        btnEditDelete.textContent = q.custom ? 'この問題を削除' : 'この問題を削除（一覧・出題から除外）';
        btnEditRestore.hidden = true;
      }
    } else {
      editTitle.textContent = '新しい問題を追加';
      editCategory.value = CATEGORY_ORDER[0];
      editQuestionText.value = '';
      editExplanation.value = '';
      editingTags = [];
      renderEditTags();
      renderEditOptions([{ letter: 'A', text: '', isCorrect: false }, { letter: 'B', text: '', isCorrect: false }]);
      btnEditDelete.hidden = true;
      btnEditRevert.hidden = true;
      btnEditRestore.hidden = true;
    }

    showScreen('screen-question-edit');
  }

  function renderEditOptions(options) {
    editOptionsList.innerHTML = '';
    options.forEach(function (opt) {
      addEditOptionRow(opt.text, opt.isCorrect);
    });
    relabelEditOptions();
  }

  function addEditOptionRow(text, isCorrect) {
    var row = document.createElement('div');
    row.className = 'edit-option-row';

    var letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';

    var textInput = document.createElement('input');
    textInput.type = 'text';
    textInput.value = text || '';
    textInput.placeholder = '選択肢の文章';

    var correctLabel = document.createElement('label');
    correctLabel.className = 'option-correct-label';
    var correctCheckbox = document.createElement('input');
    correctCheckbox.type = 'checkbox';
    correctCheckbox.checked = !!isCorrect;
    correctLabel.appendChild(correctCheckbox);
    correctLabel.appendChild(document.createTextNode('正解'));

    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'edit-option-remove';
    removeBtn.textContent = '✕';
    removeBtn.title = 'この選択肢を削除';
    removeBtn.addEventListener('click', function () {
      if (editOptionsList.children.length <= 2) {
        window.alert('選択肢は最低2つ必要です。');
        return;
      }
      row.remove();
      relabelEditOptions();
    });

    row.appendChild(letterSpan);
    row.appendChild(textInput);
    row.appendChild(correctLabel);
    row.appendChild(removeBtn);
    editOptionsList.appendChild(row);
  }

  function relabelEditOptions() {
    Array.prototype.forEach.call(editOptionsList.children, function (row, idx) {
      row.querySelector('.option-letter').textContent = String.fromCharCode(65 + idx) + '.';
    });
  }

  btnEditAddOption.addEventListener('click', function () {
    if (editOptionsList.children.length >= 8) {
      window.alert('選択肢は最大8つまでです。');
      return;
    }
    addEditOptionRow('', false);
    relabelEditOptions();
  });

  btnEditCancel.addEventListener('click', function () {
    showScreen('screen-manage');
  });

  document.getElementById('btn-manage-add').addEventListener('click', function () {
    openEditForm(null);
  });

  function afterQuestionDataChanged() {
    refreshAllQuestions();
    populateNormalCategories();
    renderManageDatasetBreakdown();
    populateManageTagFilterOptions();
    renderManageList();
    renderDashboard();
  }

  btnEditSave.addEventListener('click', function () {
    var category = editCategory.value;
    var questionText = editQuestionText.value.trim();
    var explanation = editExplanation.value.trim();

    if (!questionText) {
      window.alert('問題文を入力してください。');
      return;
    }

    var options = [];
    var hasCorrect = false;
    Array.prototype.forEach.call(editOptionsList.children, function (row, idx) {
      var text = row.querySelector('input[type="text"]').value.trim();
      var isCorrect = row.querySelector('input[type="checkbox"]').checked;
      if (isCorrect) hasCorrect = true;
      options.push({ letter: String.fromCharCode(65 + idx), text: text, isCorrect: isCorrect });
    });

    if (options.some(function (o) { return !o.text; })) {
      window.alert('空の選択肢があります。文章を入力するか削除してください。');
      return;
    }
    if (!hasCorrect) {
      window.alert('正解を少なくとも1つチェックしてください。');
      return;
    }

    if (editingQuestionId == null) {
      var newId = nextCustomId();
      var q = normalizeQuestion({
        id: newId,
        category: category,
        questionText: questionText,
        options: options,
        explanation: explanation,
        tags: editingTags.slice(),
        custom: true,
        source: 'manual',
      });
      var custom = loadCustomQuestions();
      custom.push(q);
      saveCustomQuestions(custom);
    } else {
      var id = editingQuestionId;
      var existing = ALL_QUESTIONS_BY_ID[id];
      var updated = normalizeQuestion(Object.assign({}, existing, {
        category: category,
        questionText: questionText,
        options: options,
        explanation: explanation,
        tags: editingTags.slice(),
      }));

      if (existing.custom) {
        var customList = loadCustomQuestions();
        var idx2 = customList.findIndex(function (c) { return c.id === id; });
        if (idx2 !== -1) customList[idx2] = updated;
        saveCustomQuestions(customList);
      } else {
        var overrides = loadOverrides();
        overrides[id] = updated;
        saveOverrides(overrides);
      }
    }

    afterQuestionDataChanged();
    showScreen('screen-manage');
  });

  btnEditRevert.addEventListener('click', function () {
    if (editingQuestionId == null) return;
    if (!window.confirm('この問題への編集を破棄し、元のデータに戻します。よろしいですか？')) return;
    var overrides = loadOverrides();
    delete overrides[editingQuestionId];
    saveOverrides(overrides);
    afterQuestionDataChanged();
    showScreen('screen-manage');
  });

  btnEditDelete.addEventListener('click', function () {
    if (editingQuestionId == null) return;
    var q = ALL_QUESTIONS_BY_ID[editingQuestionId] || ALL_BASE_BY_ID[editingQuestionId];

    if (q && q.custom) {
      if (!window.confirm('この問題を完全に削除します。元に戻せません。よろしいですか？')) return;
      var customList = loadCustomQuestions().filter(function (c) { return c.id !== editingQuestionId; });
      saveCustomQuestions(customList);
    } else {
      if (!window.confirm('この問題を一覧・出題対象から除外します。元データのファイル自体は変更されないので、「問題管理」でタグを「削除済み」に切り替えればいつでも復元できます。よろしいですか？')) return;
      var deletedIds = loadDeletedIds();
      if (deletedIds.indexOf(editingQuestionId) === -1) {
        deletedIds.push(editingQuestionId);
        saveDeletedIds(deletedIds);
      }
    }

    afterQuestionDataChanged();
    showScreen('screen-manage');
  });

  btnEditRestore.addEventListener('click', function () {
    if (editingQuestionId == null) return;
    var deletedIds = loadDeletedIds().filter(function (id) { return id !== editingQuestionId; });
    saveDeletedIds(deletedIds);
    afterQuestionDataChanged();
    showScreen('screen-manage');
  });

  // ---------------- Question management: export / import / reset ----------------

  document.getElementById('btn-manage-export').addEventListener('click', function () {
    refreshAllQuestions();
    var header = '// Exported from ' + CONFIG.appTitle + '「問題管理」画面。\n' +
      '// このブラウザで行った編集・追加を反映した全問題データです。元の questions.js と置き換えて使用してください。\n' +
      'const QUESTIONS = ';
    var body = JSON.stringify(ALL_QUESTIONS, null, 2);
    var blob = new Blob([header + body + ';\n'], { type: 'text/javascript' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'questions.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  document.getElementById('manage-import-input').addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var text = String(reader.result);
        // Accept either a raw JSON array, or a questions.js-style file containing "const QUESTIONS = [...]".
        var jsonText = text.trim();
        if (!jsonText.startsWith('[')) {
          var m = jsonText.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
          if (!m) throw new Error('QUESTIONS配列を含むJSON、またはquestions.js形式のファイルを指定してください。');
          jsonText = m[1];
        }
        var data = JSON.parse(jsonText);
        if (!Array.isArray(data)) throw new Error('配列形式のデータではありませんでした。');

        var overrides = {};
        var custom = [];
        var maxCustomId = 1000;
        var importedIds = {};
        data.forEach(function (q) {
          importedIds[q.id] = true;
          var base = RAW_QUESTIONS_BY_ID[q.id];
          if (base) {
            if (JSON.stringify(normalizeQuestion(Object.assign({}, base))) !== JSON.stringify(normalizeQuestion(Object.assign({}, q)))) {
              overrides[q.id] = normalizeQuestion(q);
            }
          } else {
            custom.push(normalizeQuestion(Object.assign({ custom: true }, q)));
            if (typeof q.id === 'number' && q.id > maxCustomId) maxCustomId = q.id;
          }
        });
        // Any base question (original / built-in extra batch) absent from the imported file is
        // treated as soft-deleted, so a round-trip export → re-import preserves deletions.
        var deletedIds = BASE_QUESTIONS
          .map(function (q) { return q.id; })
          .filter(function (id) { return !importedIds[id]; });

        saveOverrides(overrides);
        saveCustomQuestions(custom);
        saveDeletedIds(deletedIds);
        try { localStorage.setItem(CUSTOM_COUNTER_KEY, String(maxCustomId)); } catch (err) { /* ignore */ }

        afterQuestionDataChanged();
        window.alert('インポートしました（' + data.length + '問' + (deletedIds.length > 0 ? '、削除済み扱い ' + deletedIds.length + '問' : '') + '）。');
      } catch (err) {
        window.alert('インポートに失敗しました: ' + err.message);
      }
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  });

  document.getElementById('btn-manage-reset-all').addEventListener('click', function () {
    if (!window.confirm('これまでの編集・追加・削除をすべて取り消し、元のデータ(questions.js)に戻します。進捗データ(回答履歴・自己評価)は削除されません。よろしいですか？')) return;
    saveOverrides({});
    saveCustomQuestions([]);
    saveDeletedIds([]);
    try { localStorage.removeItem(CUSTOM_COUNTER_KEY); } catch (e) { /* ignore */ }
    afterQuestionDataChanged();
  });

  // ---------------- 進捗データの引っ越し（別のブラウザ・端末へ） ----------------

  var btnProgressExport = document.getElementById('btn-progress-export');
  var btnProgressImportShow = document.getElementById('btn-progress-import-show');
  var progressExportBox = document.getElementById('progress-export-box');
  var progressExportText = document.getElementById('progress-export-text');
  var progressImportBox = document.getElementById('progress-import-box');
  var progressImportText = document.getElementById('progress-import-text');
  var btnProgressImportApply = document.getElementById('btn-progress-import-apply');

  btnProgressExport.addEventListener('click', function () {
    var payload = {
      progress: localStorage.getItem(STORAGE_KEY),
      examHistory: localStorage.getItem(EXAM_HISTORY_KEY),
    };
    var text = JSON.stringify(payload);
    progressImportBox.style.display = 'none';
    progressExportBox.style.display = '';
    progressExportText.value = text;
    copyTextToClipboard(text, btnProgressExport).catch(function () { /* ignore: テキストは画面に表示済み */ });
  });

  btnProgressImportShow.addEventListener('click', function () {
    progressExportBox.style.display = 'none';
    progressImportBox.style.display = progressImportBox.style.display === 'none' ? '' : 'none';
  });

  btnProgressImportApply.addEventListener('click', function () {
    var raw = progressImportText.value.trim();
    if (!raw) return;
    var payload;
    try {
      payload = JSON.parse(raw);
    } catch (e) {
      window.alert('貼り付けたテキストを読み取れませんでした。書き出したテキストをそのまま貼り付けてください。');
      return;
    }
    if (payload.progress) localStorage.setItem(STORAGE_KEY, payload.progress);
    if (payload.examHistory) localStorage.setItem(EXAM_HISTORY_KEY, payload.examHistory);
    window.alert('進捗データを反映しました。ページを再読み込みします。');
    location.reload();
  });

  // ---------------- Reset ----------------

  document.getElementById('btn-reset').addEventListener('click', function () {
    if (window.confirm('すべての進捗データ(回答履歴・正誤・自己評価)を削除します。よろしいですか？')) {
      resetAllProgress();
      renderDashboard();
    }
  });

  // ---------------- Init ----------------

  document.title = CONFIG.appTitle;
  var appTitleEl = document.getElementById('app-title');
  if (appTitleEl) appTitleEl.textContent = CONFIG.appTitle;
  var modeExamDescEl = document.getElementById('mode-exam-desc');
  if (modeExamDescEl) modeExamDescEl.textContent = EXAM_SIZE + '問をランダム出題。回答中は正解を表示せず、最後にまとめて採点します。';

  renderDashboard();
  showScreen('screen-home');
})();
