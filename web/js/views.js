/* ================= CodeHub 页面视图 ================= */
(function () {
  'use strict';

  var esc = UI.esc;

  /* ---------- 内容渲染：把章节 content 数组转成 HTML ---------- */
  function renderBlocks(blocks) {
    var html = '';
    blocks.forEach(function (b) {
      switch (b.t) {
        case 'h2': html += '<h2>' + esc(b.v) + '</h2>'; break;
        case 'h3': html += '<h3>' + esc(b.v) + '</h3>'; break;
        case 'p': html += '<p>' + esc(b.v) + '</p>'; break;
        case 'ul':
          html += '<ul>' + b.v.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
          break;
        case 'ol':
          html += '<ol>' + b.v.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
          break;
        case 'tip': html += '<div class="tip">' + b.v + '</div>'; break;
        case 'warn': html += '<div class="warn">' + b.v + '</div>'; break;
        case 'table':
          html += '<table><thead><tr>' + b.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
            b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
            '</tbody></table>';
          break;
        case 'code': html += UI.codeBlock(b.v, b.lang, b.label); break;
        case 'img':
          html += '<figure class="fig">' +
            '<img src="' + esc(b.src) + '" alt="' + esc(b.alt || '') + '" loading="lazy" data-zoom="1">' +
            (b.cap ? '<figcaption>' + esc(b.cap) + '</figcaption>' : '') +
            '</figure>';
          break;
        default: html += '<p>' + esc(b.v) + '</p>';
      }
    });
    return html;
  }

  /* ================= 首页 ================= */
  function viewHome() {
    var st = Store.overallStats();
    var lv = Store.levelInfo();
    var courses = Store.langCourses();
    var continueHtml = '';

    if (Store.state.last) {
      var lc = Store.getCourse(Store.state.last.courseId);
      if (lc) {
        var ch = lc.chapters.find(function (c) { return c.id === Store.state.last.chapterId; });
        if (ch) {
          continueHtml = '<div class="continue-item card hover" data-go="#/learn/' + lc.id + '/' + ch.id + '">' +
            '<div class="continue-badge" style="background:' + UI.langGrad(lc.id) + '">' + esc(lc.badge) + '</div>' +
            '<div class="continue-info"><div class="continue-title">' + esc(ch.title) + '</div>' +
            '<div class="continue-sub">' + esc(lc.name) + ' · 上次学习</div></div>' +
            '<span class="continue-arrow">→</span></div>';
        }
      }
    }
    // 推荐下一个未完成的章节
    var nextCourse = null, nextChapter = null;
    for (var i = 0; i < courses.length; i++) {
      var cs = Store.courseStats(courses[i].id);
      if (cs.done < cs.total) {
        nextCourse = courses[i];
        for (var j = 0; j < courses[i].chapters.length; j++) {
          if (!Store.isChapterDone(courses[i].id, courses[i].chapters[j].id)) {
            nextChapter = courses[i].chapters[j];
            break;
          }
        }
        break;
      }
    }
    var nextHtml = '';
    var sameAsLast = Store.state.last && nextCourse && nextChapter &&
      Store.state.last.courseId === nextCourse.id && Store.state.last.chapterId === nextChapter.id;
    if (nextCourse && nextChapter && !sameAsLast) {
      nextHtml = '<div class="continue-item card hover" data-go="#/learn/' + nextCourse.id + '/' + nextChapter.id + '">' +
        '<div class="continue-badge" style="background:' + UI.langGrad(nextCourse.id) + '">' + esc(nextCourse.badge) + '</div>' +
        '<div class="continue-info"><div class="continue-title">' + esc(nextChapter.title) + '</div>' +
        '<div class="continue-sub">' + esc(nextCourse.name) + ' · 推荐继续</div></div>' +
        '<span class="continue-arrow">→</span></div>';
    }
    var allDone = st.totalChapters > 0 && st.doneChapters >= st.totalChapters;
    if (!continueHtml && !nextHtml) {
      // 全部章节都学完时不能再说「还没有学习记录」，否则和进度 100% 自相矛盾
      continueHtml = allDone
        ? '<div class="card" style="padding:20px;color:var(--text-3);grid-column:1/-1">🎉 全部 ' + st.totalChapters + ' 个章节都已完成！可以回到课程里复习，或者去做课后习题刷新成绩。</div>'
        : '<div class="card" style="padding:20px;color:var(--text-3);grid-column:1/-1">还没有学习记录，从下面选一门语言开始吧！</div>';
    }

    var langCards = courses.map(function (c) {
      var cs = Store.courseStats(c.id);
      return '<div class="lang-card card hover" data-go="#/course/' + c.id + '">' +
        '<div class="lang-badge" style="background:' + UI.langGrad(c.id) + '">' + esc(c.badge) + '</div>' +
        '<div class="lang-name">' + esc(c.name) + '</div>' +
        '<div class="lang-desc">' + esc(c.desc) + '</div>' +
        '<div class="progress"><i style="width:' + cs.percent + '%"></i></div>' +
        '<div class="lang-meta"><span>' + cs.total + ' 章</span><span>' + cs.percent + '%</span></div>' +
        '</div>';
    }).join('');

    // 「其他课程」入口：数学 / 数据库 / 计算机专业基础
    var others = Store.otherCourses();
    var otherEntryHtml = '';
    if (others.length) {
      var oCh = 0;
      others.forEach(function (c) { oCh += c.chapters.length; });
      var preview = others.slice(0, 6).map(function (c) {
        return '<div class="other-chip" data-go="#/course/' + c.id + '">' +
          '<span class="other-chip-badge" style="background:' + UI.langGrad(c.id) + '">' + esc(c.badge) + '</span>' +
          '<span>' + esc(c.name) + '</span></div>';
      }).join('');
      otherEntryHtml = '<div class="section-title"><h2>其他课程</h2><a class="more" data-go="#/more">进入课程中心 →</a></div>' +
        '<div class="other-entry card hover" data-go="#/more">' +
          '<div class="other-entry-left">' +
            '<div class="other-entry-ico">📚</div>' +
            '<div><div class="other-entry-title">高等数学 · 线性代数 · 数据库 · 计算机专业基础</div>' +
            '<div class="other-entry-desc">共 ' + others.length + ' 门课程、' + oCh + ' 个章节，同样配有课后习题与积分奖励。点击进入按分类查看全部课程。</div></div>' +
          '</div>' +
          '<div class="other-entry-chips">' + preview + '</div>' +
          '<span class="other-entry-go">进入 →</span>' +
        '</div>';
    }

    return '<div class="view-enter">' +
      '<div class="hero">' +
        '<div class="hero-left">' +
          '<span class="hero-tag">★ 积分学习 · 全程无广告无付费</span>' +
          '<h1>你好，' + esc(Store.state.name) + '！今天也要学点编程</h1>' +
          '<p>五大编程语言 + 数学、数据库、计算机专业基础共 ' + Store.courseList().length + ' 门系统课程，学完章节做习题即可赚取积分，积分可在商城兑换奖励。所有功能全部免费开放，没有任何会员限制。</p>' +
          '<div class="hero-stats">' +
            '<div class="hero-stat"><b>' + st.doneChapters + ' / ' + st.totalChapters + '</b><span>已完成章节</span></div>' +
            '<div class="hero-stat"><b>' + st.quizDone + '</b><span>已完成习题</span></div>' +
            '<div class="hero-stat"><b>' + Store.state.earned + '</b><span>累计获得积分</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-right">' +
          '<div class="hero-ring" style="--p:' + st.percent + '%"><div class="hero-ring-inner"><b>' + st.percent + '%</b><span>学习进度</span></div></div>' +
          '<button class="btn" data-go="' + (nextCourse && nextChapter ? '#/learn/' + nextCourse.id + '/' + nextChapter.id : '#/courses') + '">' + (st.doneChapters ? '继续学习' : '开始学习') + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="stat-grid">' +
        '<div class="stat-card card"><div class="stat-ico g">★</div><div><div class="stat-num">' + Store.state.points + '</div><div class="stat-label">当前可用积分</div></div></div>' +
        '<div class="stat-card card"><div class="stat-ico p">Lv.' + lv.lv + '</div><div><div class="stat-num">' + esc(lv.name) + '</div><div class="stat-label">当前等级</div></div></div>' +
        '<div class="stat-card card"><div class="stat-ico s">✓</div><div><div class="stat-num">' + st.quizPerfect + '</div><div class="stat-label">习题满分次数</div></div></div>' +
        '<div class="stat-card card"><div class="stat-ico a">🔥</div><div><div class="stat-num">' + Store.streakInfo().count + ' 天</div><div class="stat-label">连续学习</div></div></div>' +
      '</div>' +

      '<div class="section-title"><h2>编程语言</h2><a class="more" data-go="#/courses">查看全部 →</a></div>' +
      '<div class="lang-grid">' + langCards + '</div>' +

      otherEntryHtml +

      '<div class="section-title"><h2>继续学习</h2></div>' +
      '<div class="continue-list">' + (continueHtml || '') + nextHtml + '</div>' +
      '</div>';
  }

  /* ================= 课程列表 ================= */
  var courseFilter = 'all';
  function viewCourses() {
    var courses = Store.langCourses();
    var chips = '<button class="chip ' + (courseFilter === 'all' ? 'active' : '') + '" data-filter="all">全部</button>' +
      courses.map(function (c) {
        return '<button class="chip ' + (courseFilter === c.id ? 'active' : '') + '" data-filter="' + c.id + '">' + esc(c.name) + '</button>';
      }).join('');

    var list = courses.filter(function (c) { return courseFilter === 'all' || c.id === courseFilter; });
    var grid = list.map(function (c) {
      var cs = Store.courseStats(c.id);
      return '<div class="course-card card hover" data-go="#/course/' + c.id + '">' +
        '<div class="course-top">' +
          '<div class="course-badge" style="background:' + UI.langGrad(c.id) + '">' + esc(c.badge) + '</div>' +
          '<div><div class="course-title">' + esc(c.name) + '</div><div class="course-sub">' + esc(c.level) + ' · ' + c.chapters.length + ' 个章节</div></div>' +
        '</div>' +
        '<div class="course-desc">' + esc(c.desc) + '</div>' +
        '<div class="progress"><i style="width:' + cs.percent + '%"></i></div>' +
        '<div class="course-foot"><span>' + cs.done + ' / ' + cs.total + ' 章已完成</span><span>' + cs.percent + '%</span></div>' +
        '<div class="course-cta"><span class="pill primary">' + (cs.done ? '继续学习' : '开始学习') + '</span><span class="go">进入课程 →</span></div>' +
        '</div>';
    }).join('');

    return '<div class="view-enter">' +
      '<div class="page-head"><div><div class="page-title">全部课程</div><div class="page-desc">选择一门语言，从第一章开始系统学习；每章都配有课后习题，学完即可获得积分。</div></div></div>' +
      '<div class="filter-row">' + chips + '</div>' +
      '<div class="course-grid">' + grid + '</div>' +
      '</div>';
  }

  /* ================= 其他课程（子目录） ================= */
  var MORE_CATS = [
    { id: 'math', name: '数学基础', icon: '📐', desc: '高等数学、线性代数、概率论 —— 算法与数据分析的数学地基' },
    { id: 'db', name: '数据库', icon: '🗄️', desc: 'MySQL 与 Redis —— 后端开发绕不开的数据存储与缓存' },
    { id: 'cs', name: '计算机专业基础', icon: '🧠', desc: 'Python、数据结构与算法、操作系统、网络、Linux、Git、Web 前端' }
  ];

  function viewMore() {
    var all = Store.otherCourses();
    var totalCh = 0, totalQuiz = 0;
    all.forEach(function (c) {
      totalCh += c.chapters.length;
      c.chapters.forEach(function (ch) { totalQuiz += ch.quiz.length; });
    });

    var sections = MORE_CATS.map(function (cat) {
      var list = all.filter(function (c) { return c.cat === cat.id; });
      if (!list.length) return '';
      var chCount = 0;
      list.forEach(function (c) { chCount += c.chapters.length; });

      var cards = list.map(function (c) {
        var cs = Store.courseStats(c.id);
        return '<div class="course-card card hover" data-go="#/course/' + c.id + '">' +
          '<div class="course-top">' +
            '<div class="course-badge" style="background:' + UI.langGrad(c.id) + '">' + esc(c.badge) + '</div>' +
            '<div><div class="course-title">' + esc(c.name) + '</div><div class="course-sub">' + esc(c.level) + ' · ' + c.chapters.length + ' 个章节</div></div>' +
          '</div>' +
          '<div class="course-desc">' + esc(c.desc) + '</div>' +
          '<div class="progress"><i style="width:' + cs.percent + '%"></i></div>' +
          '<div class="course-foot"><span>' + cs.done + ' / ' + cs.total + ' 章已完成</span><span>' + cs.percent + '%</span></div>' +
          '<div class="course-cta"><span class="pill primary">' + (cs.done ? '继续学习' : '开始学习') + '</span><span class="go">进入课程 →</span></div>' +
          '</div>';
      }).join('');

      return '<div class="more-sec">' +
        '<div class="more-sec-head">' +
          '<div class="more-sec-ico">' + cat.icon + '</div>' +
          '<div><div class="more-sec-title">' + esc(cat.name) + ' <span class="more-sec-count">' + list.length + ' 门 · ' + chCount + ' 章</span></div>' +
          '<div class="more-sec-desc">' + esc(cat.desc) + '</div></div>' +
        '</div>' +
        '<div class="course-grid">' + cards + '</div>' +
        '</div>';
    }).join('');

    return '<div class="view-enter">' +
      '<div class="page-head"><div><div class="page-title">其他课程</div>' +
      '<div class="page-desc">编程之外的数学、数据库与计算机专业基础课程，共 ' + all.length + ' 门、' + totalCh + ' 个章节、' + totalQuiz + ' 道课后习题；学习与习题同样计入积分。</div></div>' +
      '<button class="btn ghost small" data-go="#/courses">← 返回编程语言</button></div>' +
      '<div class="more-grid">' + sections + '</div>' +
      '</div>';
  }


  /* ================= 课程详情 ================= */
  function viewCourse(courseId) {
    var c = Store.getCourse(courseId);
    if (!c) return '<div class="view-enter"><div class="page-head"><div><div class="page-title">课程不存在</div><div class="page-desc">该课程可能已被移除，请返回课程列表重新选择。</div></div><button class="btn ghost small" data-go="#/courses">← 返回课程</button></div></div>';
    var cs = Store.courseStats(courseId);

    var chapters = c.chapters.map(function (ch, i) {
      var done = Store.isChapterDone(courseId, ch.id);
      var q = Store.getQuizResult(courseId, ch.id);
      var active = !done && (i === 0 || Store.isChapterDone(courseId, c.chapters[i - 1].id));
      var cls = done ? 'done' : (active ? 'active' : '');
      var status = done
        ? '<span class="pill success">✓ 已完成</span>'
        : '<span class="pill">未学习</span>';
      var quizPill = q ? '<span class="pill gold">习题 ' + q.score + '/' + q.total + '</span>' : '';
      return '<div class="chapter-card card hover ' + cls + '" data-go="#/learn/' + c.id + '/' + ch.id + '">' +
        '<div class="chapter-num">' + (done ? '✓' : (i + 1)) + '</div>' +
        '<div class="chapter-info"><div class="chapter-title">' + esc(ch.title) + '</div>' +
        '<div class="chapter-sub">' + esc(ch.duration) + ' · ' + ch.quiz.length + ' 道课后习题</div></div>' +
        '<div class="chapter-right">' + quizPill + status + '<span style="color:var(--muted)">→</span></div>' +
        '</div>';
    }).join('');

    return '<div class="view-enter">' +
      '<div class="learn-top"><button class="back" data-go="' + (c.group === 'other' ? '#/more' : '#/courses') + '">← ' + (c.group === 'other' ? '返回其他课程' : '返回课程') + '</button></div>' +
      '<div class="course-hero" style="background:' + UI.langGrad(c.id) + '">' +
        '<div class="big-badge">' + esc(c.badge) + '</div>' +
        '<div><h1>' + esc(c.name) + '</h1><p>' + esc(c.desc) + '</p>' +
          '<div class="meta"><span>' + esc(c.level) + '</span><span>' + c.chapters.length + ' 个章节</span><span>学完每章 +15 积分</span><span>完成习题 +15 积分</span></div>' +
        '</div>' +
        '<div class="hero-progress"><b>' + cs.percent + '%</b><span>已完成 ' + cs.done + '/' + cs.total + '</span></div>' +
      '</div>' +
      '<div class="section-title"><h2>章节目录</h2></div>' +
      '<div class="chapter-list">' + chapters + '</div>' +
      '</div>';
  }

  /* ================= 学习页 ================= */
  function viewLearn(courseId, chapterId) {
    var c = Store.getCourse(courseId);
    if (!c) return '<div class="view-enter"><div class="page-head"><div><div class="page-title">课程不存在</div><div class="page-desc">该课程可能已被移除，请返回课程列表重新选择。</div></div><button class="btn ghost small" data-go="#/courses">← 返回课程</button></div></div>';
    var idx = -1;
    for (var i = 0; i < c.chapters.length; i++) if (c.chapters[i].id === chapterId) { idx = i; break; }
    if (idx < 0) return '<div class="view-enter"><div class="page-head"><div><div class="page-title">章节不存在</div><div class="page-desc">该章节可能已被移除，请返回课程目录重新选择。</div></div><button class="btn ghost small" data-go="#/course/' + c.id + '">← 返回课程目录</button></div></div>';
    var ch = c.chapters[idx];
    var prev = c.chapters[idx - 1], next = c.chapters[idx + 1];
    var done = Store.isChapterDone(courseId, chapterId);
    var qres = Store.getQuizResult(courseId, chapterId);
    var cs = Store.courseStats(courseId);

    Store.setLast(courseId, chapterId);
    Store.touchStreak();

    var contentHtml = renderBlocks(ch.content);

    var prevBtn = prev
      ? '<button class="btn ghost small" data-go="#/learn/' + c.id + '/' + prev.id + '">← 上一章</button>'
      : '<span></span>';
    var nextBtn = next
      ? '<button class="btn small" data-go="#/learn/' + c.id + '/' + next.id + '">下一章 →</button>'
      : '<button class="btn small" data-go="#/course/' + c.id + '">返回课程目录</button>';

    var doneBanner = done
      ? '<div class="done-banner"><span class="big">✓</span><span>本章已完成学习，获得 15 积分。' + (qres ? '习题最好成绩：' + qres.score + '/' + qres.total + '。' : '别忘了完成下面的课后习题哦。') + '</span></div>'
      : '<div class="lesson-nav">' +
          '<span class="hint">读完本节内容后，点击右侧按钮标记完成（+15 积分）</span>' +
          '<button class="btn" id="markDoneBtn">✓ 完成本章学习 +15 积分</button>' +
        '</div>';

    var quizHtml = renderQuiz(c, ch, qres);

    return '<div class="view-enter"><div class="learn-wrap">' +
      '<div class="learn-top">' +
        '<button class="back" data-go="#/course/' + c.id + '">← ' + esc(c.name) + '</button>' +
        '<span class="crumbs">第 ' + (idx + 1) + ' 章 / 共 ' + c.chapters.length + ' 章</span>' +
        '<span class="spacer"></span>' +
        '<div class="learn-progress"><span>' + cs.done + '/' + cs.total + '</span><div class="progress thin" style="flex:1"><i style="width:' + cs.percent + '%"></i></div></div>' +
      '</div>' +
      '<div class="lesson-card card">' +
        '<div class="lesson-head"><h1>' + esc(ch.title) + '</h1>' +
          '<span class="pill primary">' + esc(c.name) + '</span>' +
          '<span class="pill">' + esc(ch.duration) + '</span>' +
          (done ? '<span class="pill success">✓ 已完成</span>' : '') +
        '</div>' +
        '<div class="lesson-intro">' + esc(ch.intro) + '</div>' +
        '<div class="prose">' + contentHtml + '</div>' +
        doneBanner +
      '</div>' +
      quizHtml +
      '<div class="lesson-nav" style="border-top:none;padding-top:8px;margin-top:14px">' + prevBtn + nextBtn + '</div>' +
      '</div></div>';
  }

  /* ---------- 习题渲染 ---------- */
  function renderQuiz(c, ch, qres) {
    var qs = ch.quiz;
    var items = qs.map(function (q, i) {
      var body = '';
      if (q.options) {
        body = '<div class="quiz-options">' + q.options.map(function (opt, oi) {
          return '<button class="quiz-opt" data-q="' + i + '" data-o="' + oi + '">' +
            '<span class="key">' + 'ABCD'[oi] + '</span><span>' + esc(opt) + '</span></button>';
        }).join('') + '</div>';
      } else {
        body = '<div class="quiz-fill"><input type="text" data-q="' + i + '" placeholder="输入答案（不区分大小写）" autocomplete="off">' +
          '<button class="btn soft small" data-check="' + i + '">检查</button></div>';
      }
      return '<div class="quiz-q" data-qi="' + i + '">' +
        '<div class="quiz-q-title"><span class="idx">' + (i + 1) + '.</span><span>' + esc(q.q) + '</span></div>' +
        body +
        '<div class="quiz-explain" id="explain_' + i + '" style="display:none"></div>' +
        '</div>';
    }).join('');

    return '<div class="quiz-card card" id="quizCard">' +
      '<div class="quiz-head">' +
        '<h2>📝 课后习题 <span class="pill gold">做完本章习题 +15 积分（每章一次）</span></h2>' +
        '<span class="pill">' + qs.length + ' 题</span>' +
      '</div>' +
      '<div id="quizBest" style="display:' + (qres ? 'block' : 'none') + '"><div class="done-banner" style="margin:0 0 10px"><span class="big">🏆</span><span>历史最好成绩：' + (qres ? qres.score + ' / ' + qres.total : '') + '，可重新作答刷新成绩。</span></div></div>' +
      '<div id="quizQuestions">' + items + '</div>' +
      '<div class="quiz-foot">' +
        '<div class="quiz-score" id="quizScore">尚未作答</div>' +
        '<div style="display:flex;gap:10px">' +
          '<button class="btn ghost small" id="quizResetBtn">重做</button>' +
          '<button class="btn small" id="quizSubmitBtn">提交答案</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function bindQuiz(c, ch) {
    var quizCard = document.getElementById('quizCard');
    if (!quizCard) return;
    var qs = ch.quiz;
    var answers = {};       // index -> selected option or input text
    var submitted = false;

    quizCard.querySelectorAll('.quiz-opt').forEach(function (btn) {
      btn.onclick = function () {
        if (submitted) return;
        var qi = Number(btn.getAttribute('data-q'));
        var oi = Number(btn.getAttribute('data-o'));
        answers[qi] = oi;
        quizCard.querySelectorAll('.quiz-opt[data-q="' + qi + '"]').forEach(function (b) {
          b.classList.remove('selected');
        });
        btn.classList.add('selected');
      };
    });

    function checkFill(qi) {
      var input = quizCard.querySelector('input[data-q="' + qi + '"]');
      if (!input || submitted) return;
      var q = qs[qi];
      var val = input.value.trim().toLowerCase();
      var ans = String(q.answer).trim().toLowerCase();
      input.classList.remove('correct', 'wrong');
      input.classList.add(val === ans ? 'correct' : 'wrong');
      answers[qi] = val;
      var ex = document.getElementById('explain_' + qi);
      ex.style.display = 'block';
      ex.innerHTML = (val === ans ? '✅ 回答正确！' : '❌ 正确答案是：<b>' + esc(String(q.answer)) + '</b>。') + ' ' + esc(q.explain || '');
    }

    quizCard.querySelectorAll('[data-check]').forEach(function (btn) {
      btn.onclick = function () { checkFill(Number(btn.getAttribute('data-check'))); };
    });
    quizCard.querySelectorAll('.quiz-fill input').forEach(function (inp) {
      inp.onkeydown = function (e) { if (e.key === 'Enter') checkFill(Number(inp.getAttribute('data-q'))); };
    });

    var submitBtn = document.getElementById('quizSubmitBtn');
    var resetBtn = document.getElementById('quizResetBtn');
    var scoreEl = document.getElementById('quizScore');

    submitBtn.onclick = function () {
      if (submitted) return;
      var answered = 0;
      qs.forEach(function (q, i) {
        if (q.options) { if (answers[i] !== undefined) answered++; }
        else {
          var inp = quizCard.querySelector('input[data-q="' + i + '"]');
          if (inp && inp.value.trim()) answered++;
        }
      });
      if (answered === 0) { UI.toast('请先作答后再提交', 'err', '!'); return; }
      submitted = true;
      var correct = 0;
      qs.forEach(function (q, i) {
        var ex = document.getElementById('explain_' + i);
        if (q.options) {
          var chosen = answers[i];
          var opts = quizCard.querySelectorAll('.quiz-opt[data-q="' + i + '"]');
          opts.forEach(function (b, oi) {
            b.classList.remove('selected');
            if (oi === q.answer) b.classList.add('correct');
            else if (oi === chosen) b.classList.add('wrong');
          });
          var ok = chosen === q.answer;
          if (ok) correct++;
          ex.style.display = 'block';
          ex.innerHTML = (ok ? '✅ 回答正确！' : '❌ 正确答案是：<b>' + 'ABCD'[q.answer] + '. ' + esc(q.options[q.answer]) + '</b>。') + ' ' + esc(q.explain || '');
        } else {
          var input = quizCard.querySelector('input[data-q="' + i + '"]');
          var val = (input ? input.value : '').trim().toLowerCase();
          var ans = String(q.answer).trim().toLowerCase();
          var ok2 = val === ans;
          if (ok2) correct++;
          if (input) {
            input.classList.remove('correct', 'wrong');
            input.classList.add(ok2 ? 'correct' : 'wrong');
          }
          ex.style.display = 'block';
          ex.innerHTML = (ok2 ? '✅ 回答正确！' : '❌ 正确答案是：<b>' + esc(String(q.answer)) + '</b>。') + ' ' + esc(q.explain || '');
        }
      });

      var total = qs.length;
      var perfect = correct === total;
      var prevRes = Store.getQuizResult(c.id, ch.id);

      scoreEl.textContent = '得分：' + correct + ' / ' + total + (perfect ? '  🎉 全对！' : '');
      scoreEl.className = 'quiz-score ' + (correct === total ? 'ok' : 'bad');

      // 记录成绩并发放积分：每章首次提交给 15 分，重做/提分不重复发放
      var before = Store.state.points;
      Store.saveQuizResult(c.id, ch.id, correct, total);
      var delta = Store.state.points - before;

      // 局部刷新「历史最好成绩」横幅，不整页重绘
      var bestNow = Store.getQuizResult(c.id, ch.id);
      var bestWrap = document.getElementById('quizBest');
      if (bestNow && bestWrap) {
        bestWrap.querySelector('.done-banner span:last-child').textContent =
          '历史最好成绩：' + bestNow.score + ' / ' + bestNow.total + '，可重新作答刷新成绩。';
        bestWrap.style.display = 'block';
      }

      if (delta > 0) {
        UI.gainToast(delta, '完成课后习题');
        showRewardModal(correct, total, delta, perfect);
      } else if (prevRes && correct > prevRes.score) {
        UI.toast('成绩已刷新为 ' + correct + '/' + total + '，本章习题积分已发放过，不重复发放', '', 'i');
      } else {
        UI.toast('本次得分 ' + correct + '/' + total + '，本章习题积分已发放过，不重复发放', '', 'i');
      }

      submitBtn.disabled = true;
      submitBtn.textContent = '已提交';
    };

    resetBtn.onclick = function () {
      submitted = false;
      answers = {};
      submitBtn.disabled = false;
      submitBtn.textContent = '提交答案';
      scoreEl.textContent = '尚未作答';
      scoreEl.className = 'quiz-score';
      quizCard.querySelectorAll('.quiz-opt').forEach(function (b) { b.classList.remove('selected', 'correct', 'wrong'); });
      quizCard.querySelectorAll('.quiz-fill input').forEach(function (inp) {
        inp.value = ''; inp.classList.remove('correct', 'wrong');
      });
      quizCard.querySelectorAll('.quiz-explain').forEach(function (e) { e.style.display = 'none'; });
    };
  }

  function showRewardModal(correct, total, delta, perfect) {
    var html =
      '<span class="modal-icon">' + (perfect ? '🏆' : '🎉') + '</span>' +
      '<h3>' + (perfect ? '全部答对，太棒了！' : '习题完成！') + '</h3>' +
      '<p>本次答对 <b>' + correct + ' / ' + total + '</b> 题' + (perfect ? '，全部答对！' : '。') + '</p>' +
      '<div class="reward"><span>★</span><span>+' + delta + ' 积分</span></div>' +
      '<p style="font-size:13px;color:var(--text-3)">当前积分：' + Store.state.points + ' 分，可前往积分商城兑换奖励。</p>' +
      '<div class="modal-actions">' +
        '<button class="btn ghost small" id="mClose">继续学习</button>' +
        '<button class="btn small" id="mShop">去积分商城 →</button>' +
      '</div>';
    UI.openModal(html);
    document.getElementById('mClose').onclick = UI.closeModal;
    document.getElementById('mShop').onclick = function () { UI.closeModal(); location.hash = '#/shop'; };
    document.getElementById('modalMask').onclick = function (e) { if (e.target === document.getElementById('modalMask')) UI.closeModal(); };
  }

  /* ================= 习题总览 ================= */
  function viewExercises() {
    var courses = Store.courseList();

    var rows = '';
    courses.forEach(function (c) {
      var items = c.chapters.map(function (ch) {
        var q = Store.getQuizResult(c.id, ch.id);
        var status = q
          ? '<span class="pill ' + (q.score === q.total ? 'success' : 'gold') + '">' + q.score + ' / ' + q.total + '</span>'
          : '<span class="pill">未做</span>';
        return '<div class="chapter-card card hover" data-go="#/learn/' + c.id + '/' + ch.id + '">' +
          '<div class="chapter-num" style="background:' + UI.langGrad(c.id) + ';color:#fff">' + esc(c.badge) + '</div>' +
          '<div class="chapter-info"><div class="chapter-title">' + esc(ch.title) + '</div>' +
          '<div class="chapter-sub">' + esc(c.name) + ' · ' + ch.quiz.length + ' 题</div></div>' +
          '<div class="chapter-right">' + status + '<span style="color:var(--muted)">→</span></div></div>';
      }).join('');
      rows += '<div class="section-title"><h2>' + esc(c.name) + '</h2><a class="more" data-go="#/course/' + c.id + '">课程详情 →</a></div>' +
        '<div class="chapter-list">' + items + '</div>';
    });
    return '<div class="view-enter">' +
      '<div class="page-head"><div><div class="page-title">课后习题</div><div class="page-desc">每章都有课后习题，做完一章的习题 +15 积分（每章限一次）。点击题目进入对应章节作答。</div></div></div>' +
      rows + '</div>';
  }

  /* ================= 积分商城 ================= */
  var shopCat = 'all';

  function viewShop() {
    var items = window.SHOP_ITEMS || [];
    var cats = window.SHOP_CATS || [{ id: 'all', name: '全部' }];

    var counts = {};
    items.forEach(function (it) { counts[it.type] = (counts[it.type] || 0) + 1; });

    var chips = cats.map(function (c) {
      var n = c.id === 'all' ? items.length : (counts[c.id] || 0);
      return '<button class="chip ' + (shopCat === c.id ? 'active' : '') + '" data-shopcat="' + c.id + '">' +
        esc(c.name) + ' <span class="chip-count">' + n + '</span></button>';
    }).join('');

    var list = items.filter(function (it) { return shopCat === 'all' || it.type === shopCat; });

    var grid = list.map(function (it) {
      var owned = Store.ownsItem(it.id);
      var canAfford = Store.state.points >= it.price;
      var wearing = Store.state.title === it.id && owned;
      var cls = 'shop-card card ' + (owned ? 'owned ' : '') + (it.type === 'title' ? 'is-title ' : '');
      var badge = '';
      if (wearing) badge = '<span class="owned-tag wearing">佩戴中</span>';
      else if (owned) badge = '<span class="owned-tag">已拥有</span>';
      else if (it.type === 'title') badge = '<span class="type-tag">称号</span>';

      var action;
      if (it.type === 'title' && owned) {
        action = wearing
          ? '<button class="btn ghost small" disabled>佩戴中</button>'
          : '<button class="btn soft small" data-wear="' + it.id + '">佩戴</button>';
      } else if (owned) {
        action = '<button class="btn ghost small" disabled>已拥有</button>';
      } else {
        action = '<button class="btn ' + (canAfford ? '' : 'ghost') + ' small" data-buy="' + it.id + '">' + (canAfford ? '兑换' : '积分不足') + '</button>';
      }

      return '<div class="' + cls + '">' + badge +
        '<div class="shop-emoji">' + it.emoji + '</div>' +
        '<div class="shop-name">' + esc(it.name) + '</div>' +
        '<div class="shop-desc">' + esc(it.desc) + '</div>' +
        '<div class="shop-foot">' +
          '<div class="shop-price">★ ' + it.price + ' <small>积分</small></div>' + action +
        '</div>' +
      '</div>';
    }).join('');

    var ordersHtml = Store.state.orders.length
      ? '<div class="orders-list">' + Store.state.orders.map(function (o) {
          var extra = (o.prize !== undefined && o.prize !== null) ? '<span class="prize">开出 ' + o.prize + ' 积分</span>' : '';
          return '<div class="order-item"><span class="emoji">' + o.emoji + '</span><span class="name">' + esc(o.name) + '</span>' + extra +
            '<span class="time">' + UI.fmtTime(o.at) + '</span><span class="cost">-' + o.cost + ' 分</span></div>';
        }).join('') + '</div>'
      : '<div class="card" style="padding:20px;color:var(--text-3)">还没有兑换记录，快去学习赚积分吧！</div>';

    return '<div class="view-enter">' +
      '<div class="shop-hero">' +
        '<div><h1>★ 积分商城</h1><p>用学习赚来的积分兑换奖励，所有商品均可用积分兑换，无需付费。虚拟特权兑换后立即生效；生活奖励与称号均为自我奖励，作者为爱发电，不会真的给予或兑现实物。</p></div>' +
        '<div class="shop-balance"><span class="star">★</span><div><b>' + Store.state.points + '</b><span>当前可用积分</span></div></div>' +
      '</div>' +
      '<div class="filter-row">' + chips + '</div>' +
      '<div class="shop-grid">' + grid + '</div>' +
      '<div class="section-title"><h2>兑换记录</h2></div>' +
      ordersHtml +
      '</div>';
  }

  function bindShop() {
    document.querySelectorAll('[data-shopcat]').forEach(function (chip) {
      chip.onclick = function () {
        shopCat = chip.getAttribute('data-shopcat');
        App.renderKeepScroll();
      };
    });

    // 佩戴 / 卸下称号
    document.querySelectorAll('[data-wear]').forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute('data-wear');
        var r = Store.setTitle(id);
        if (r.ok) {
          UI.toast('已佩戴称号', 'ok', '🏅');
          App.renderKeepScroll();
        } else {
          UI.toast(r.msg || '佩戴失败', 'err', '!');
        }
      };
    });

    document.querySelectorAll('[data-buy]').forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute('data-buy');
        var item = Store.findItem(id);
        if (!item) return;
        if (Store.ownsItem(item.id)) { UI.toast('已拥有该商品', '', 'i'); return; }
        if (Store.state.points < item.price) {
          UI.toast('积分不足，还差 ' + (item.price - Store.state.points) + ' 分', 'err', '!');
          return;
        }
        UI.confirmModal({
          icon: item.emoji || '🎁',
          title: '确认兑换',
          html: '确定花费 <b>' + item.price + ' 积分</b> 兑换「' + esc(item.name) + '」吗？<br><span style="color:var(--text-3);font-size:13px">兑换后剩余 ' + (Store.state.points - item.price) + ' 积分。</span>',
          okText: '确认兑换'
        }).then(function (ok) {
          if (!ok) return;
          var r = Store.buyItem(item);
          if (r.ok) {
            if (r.prize !== undefined) {
              // 盲盒：直接告诉用户开出了多少积分
              UI.openModal(
                '<span class="modal-icon">🎁</span>' +
                '<h3>盲盒已开启</h3>' +
                '<p>花费 200 积分，开出了</p>' +
                '<div class="reward"><span>★</span><span>' + r.prize + ' 积分</span></div>' +
                '<p style="font-size:13px;color:var(--text-3)">当前积分：' + Store.state.points + ' 分。</p>' +
                '<div class="modal-actions"><button class="btn small" id="mBoxOk">收下</button></div>'
              );
              document.getElementById('mBoxOk').onclick = function () { UI.closeModal(); App.renderKeepScroll(); };
              document.getElementById('modalMask').onclick = function (e) { if (e.target === document.getElementById('modalMask')) { UI.closeModal(); App.renderKeepScroll(); } };
            } else if (item.type === 'title') {
              UI.toast('已购买并佩戴称号「' + item.title + '」', 'ok', item.emoji || '🏅');
              App.renderKeepScroll();
            } else if (item.id === 'avatar') {
              UI.toast('已解锁流光头像框', 'ok', '🖼️');
              App.renderKeepScroll();
            } else if (item.id === 'signature') {
              UI.toast('已解锁个性签名，可在「我的」里编辑', 'ok', '✍️');
              App.renderKeepScroll();
            } else {
              UI.toast('兑换成功：' + item.name, 'ok', item.emoji || '🎁');
              App.renderKeepScroll();
            }
          } else {
            UI.toast(r.msg || '兑换失败', 'err', '!');
          }
        });
      };
    });
  }

  /* ================= 我的 ================= */
  function viewProfile() {
    var lv = Store.levelInfo();
    var st = Store.overallStats();
    var courses = Store.courseList();

    var courseStatsHtml = courses.map(function (c) {
      var cs = Store.courseStats(c.id);
      return '<div class="record"><div class="continue-badge" style="background:' + UI.langGrad(c.id) + ';width:30px;height:30px;border-radius:9px;font-size:11px;flex:0 0 30px">' + esc(c.badge) + '</div>' +
        '<span>' + esc(c.name) + '</span><span style="margin-left:auto;color:var(--text-3);font-size:12.5px">' + cs.done + '/' + cs.total + ' 章</span>' +
        '<span class="plus" style="color:var(--primary)">' + cs.percent + '%</span></div>';
    }).join('');

    var achievements = [
      { ico: '🌱', name: '初来乍到', desc: '完成第一个章节', ok: st.doneChapters >= 1 },
      { ico: '📖', name: '勤学不辍', desc: '完成 10 个章节', ok: st.doneChapters >= 10 },
      { ico: '🎓', name: '学富五车', desc: '完成 25 个章节', ok: st.doneChapters >= 25 },
      { ico: '✅', name: '首战告捷', desc: '完成一次课后习题', ok: st.quizDone >= 1 },
      { ico: '🏆', name: '满分选手', desc: '习题全对一次', ok: st.quizPerfect >= 1 },
      { ico: '💯', name: '百题斩', desc: '习题全对 10 次', ok: st.quizPerfect >= 10 },
      { ico: '💰', name: '小有积蓄', desc: '累计获得 100 积分', ok: Store.state.earned >= 100 },
      { ico: '⭐', name: '积分大户', desc: '累计获得 500 积分', ok: Store.state.earned >= 500 },
      { ico: '🛍️', name: '首次兑换', desc: '在商城兑换一次', ok: Store.state.orders.length >= 1 },
      { ico: '👑', name: '大师之路', desc: '达到 Lv.6 大师', ok: lv.lv >= 6 }
    ];
    var achieveHtml = achievements.map(function (a) {
      return '<div class="achieve ' + (a.ok ? 'unlocked' : '') + '"><span class="ico">' + a.ico + '</span><div><b>' + a.name + '</b><span>' + a.desc + '</span></div></div>';
    }).join('');

    var recordsHtml = Store.state.records.length
      ? Store.state.records.slice(0, 60).map(function (r) {
          return '<div class="record"><span>' + (r.kind === 'earn' ? '📈' : '🛒') + '</span><span>' + esc(r.title) + '</span>' +
            '<span class="time" style="margin-left:auto">' + UI.fmtTime(r.at) + '</span>' +
            '<span class="plus" style="' + (r.amount < 0 ? 'color:var(--danger)' : '') + '">' + (r.amount > 0 ? '+' : '') + r.amount + '</span></div>';
        }).join('')
      : '<div class="card" style="padding:20px;color:var(--text-3)">暂无积分记录</div>';

    var titleItem = Store.currentTitle();
    var titleHtml = titleItem
      ? '<div class="profile-title"><span class="title-ico">' + titleItem.emoji + '</span>' + esc(titleItem.title) + '</div>'
      : '';
    var sigOwned = Store.ownsItem('signature');
    var sigHtml = '';
    if (sigOwned) {
      sigHtml = '<div class="profile-signature" id="signatureBox">' +
        (Store.state.signature ? esc(Store.state.signature) : '<span class="placeholder">点击添加一句学习宣言…</span>') +
        '</div>';
    }

    return '<div class="view-enter">' +
      '<div class="page-head"><div><div class="page-title">个人中心</div><div class="page-desc">查看你的学习进度、等级、成就与积分记录。</div></div></div>' +
      '<div class="profile-grid">' +
        '<div class="profile-card card">' +
          '<div class="profile-avatar-wrap">' +
            Avatar.html({ cls: 'profile-avatar' }) +
            '<button class="profile-avatar-edit" id="profileAvatarBtn" title="更换头像" aria-label="更换头像">✎</button>' +
          '</div>' +
          '<div class="profile-name">' + esc(Store.state.name) + '</div>' +
          titleHtml +
          '<div class="profile-sub">Lv.' + lv.lv + ' ' + esc(lv.name) + '</div>' +
          sigHtml +
          '<div class="profile-points"><b>' + Store.state.points + '</b><span>当前可用积分</span></div>' +
          '<div class="level-bar">' +
            '<div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-3)"><span>等级进度</span><span>' + (lv.next ? '距 Lv.' + lv.next.lv + ' 还差 ' + lv.remain + ' 积分' : '已达最高等级') + '</span></div>' +
            '<div class="progress"><i style="width:' + lv.percent + '%"></i></div>' +
            '<div class="level-tip">累计获得积分：' + Store.state.earned + ' · 累计消费：' + Store.state.spent + '</div>' +
          '</div>' +
          '<div class="level-tip" style="margin-top:10px">连续学习 ' + Store.streakInfo().count + ' 天 🔥</div>' +
        '</div>' +
        '<div>' +
          '<div class="section-title" style="margin-top:0"><h2>学习概览</h2></div>' +
          '<div class="stat-grid" style="margin-top:0">' +
            '<div class="stat-card card"><div class="stat-ico p">📚</div><div><div class="stat-num">' + st.doneChapters + '</div><div class="stat-label">已完成章节</div></div></div>' +
            '<div class="stat-card card"><div class="stat-ico s">✅</div><div><div class="stat-num">' + st.quizDone + '</div><div class="stat-label">已完成习题</div></div></div>' +
            '<div class="stat-card card"><div class="stat-ico g">★</div><div><div class="stat-num">' + Store.state.earned + '</div><div class="stat-label">累计获得积分</div></div></div>' +
            '<div class="stat-card card"><div class="stat-ico a">🛍️</div><div><div class="stat-num">' + Store.state.orders.length + '</div><div class="stat-label">商城兑换次数</div></div></div>' +
          '</div>' +
          '<div class="section-title"><h2>各科进度</h2></div>' +
          '<div class="records">' + courseStatsHtml + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="section-title"><h2>成就徽章</h2></div>' +
      '<div class="achieve-grid">' + achieveHtml + '</div>' +
      '<div class="section-title"><h2>积分记录</h2></div>' +
      '<div class="records">' + recordsHtml + '</div>' +
      '</div>';
  }

  function bindProfile() {
    var avBtn = document.getElementById('profileAvatarBtn');
    if (avBtn) avBtn.onclick = function () { Avatar.openPicker(); };
    var sigBox = document.getElementById('signatureBox');
    if (sigBox) sigBox.onclick = function () { openSignatureEditor(); };
  }

  function openSignatureEditor() {
    var cur = Store.state.signature || '';
    UI.openModal(
      '<span class="modal-icon">✍️</span>' +
      '<h3>编辑个性签名</h3>' +
      '<p style="font-size:13px;color:var(--text-3)">最多 40 个字，会显示在个人主页昵称下方。</p>' +
      '<input type="text" id="sigInput" class="sig-input" maxlength="40" placeholder="例如：每天进步一点点" value="' + esc(cur) + '">' +
      '<div class="modal-actions">' +
        '<button class="btn ghost small" id="sigCancel">取消</button>' +
        '<button class="btn small" id="sigSave">保存</button>' +
      '</div>'
    );
    var inp = document.getElementById('sigInput');
    inp.focus();
    document.getElementById('sigCancel').onclick = UI.closeModal;
    // 点遮罩也能关闭（此前只有取消按钮和 Esc 生效，点空白处无反应）
    document.getElementById('modalMask').onclick = function (e) {
      if (e.target === document.getElementById('modalMask')) UI.closeModal();
    };
    document.getElementById('sigSave').onclick = function () {
      Store.setSignature(inp.value);
      UI.closeModal();
      UI.toast('签名已保存', 'ok', '✓');
      // 局部更新签名文本，不整页重绘，保留滚动位置
      var sigEl = document.getElementById('signatureBox');
      if (sigEl) {
        sigEl.innerHTML = Store.state.signature
          ? esc(Store.state.signature)
          : '<span class="placeholder">点击添加一句学习宣言…</span>';
      }
    };
    inp.onkeydown = function (e) { if (e.key === 'Enter') document.getElementById('sigSave').click(); };
  }

  /* ================= 设置 ================= */
  function viewSettings() {
    var dark = Store.state.theme === 'dark';
    var skin = window.Skins ? Skins.current() : { id: 'default', emoji: '✨', name: '默认 · 星云紫' };
    // 统计文案按课程数据实时计算，避免写死数字与实际内容脱节
    var langList = Store.langCourses();
    var otherList = Store.otherCourses();
    var langChapters = 0, langQuiz = 0, otherChapters = 0, otherQuiz = 0;
    langList.forEach(function (c) { langChapters += c.chapters.length; c.chapters.forEach(function (ch) { langQuiz += ch.quiz.length; }); });
    otherList.forEach(function (c) { otherChapters += c.chapters.length; c.chapters.forEach(function (ch) { otherQuiz += ch.quiz.length; }); });
    var otherCount = otherList.length;
    var totalCourses = langList.length + otherList.length;
    return '<div class="view-enter">' +
      '<div class="page-head"><div><div class="page-title">设置</div><div class="page-desc">个性化你的学习空间。所有数据仅保存在本机，不会上传。</div></div></div>' +
      '<div class="settings-list">' +
        '<div class="setting-row card"><div><div class="label">深色模式</div><div class="desc">切换深色/浅色界面主题</div></div><button class="switch ' + (dark ? 'on' : '') + '" id="themeSwitch" aria-label="深色模式"></button></div>' +
        '<div class="setting-row card" style="align-items:flex-start"><div><div class="label">界面皮肤</div><div class="desc">四季、传统节日与圣诞主题；切换后深浅色自动适配</div></div><span class="pill primary skin-current">' + skin.emoji + ' ' + esc(skin.name) + '</span></div>' +
        '<div class="skin-panel card" id="skinPanel">' + (window.Skins ? Skins.pickerHtml() : '') + '</div>' +
        '<div class="setting-row card"><div><div class="label">昵称</div><div class="desc">显示在首页和侧边栏</div></div><input type="text" id="nameInput" value="' + esc(Store.state.name) + '" maxlength="12"></div>' +
        '<div class="setting-row card"><div><div class="label">头像</div><div class="desc">可以从 12 个预设头像里挑，也可以上传自己的图片</div></div><div class="setting-avatar">' + Avatar.html({ cls: 'avatar avatar-sm' }) + '<button class="btn soft small" id="avatarPickBtn">更换头像</button></div></div>' +
        '<div class="setting-row card"><div><div class="label">头像文字</div><div class="desc">用 1-2 个字作为文字头像，点「设为头像」即可切回</div></div><div class="setting-avatar"><input type="text" id="avatarInput" value="' + esc(Store.state.avatar) + '"><button class="btn soft small" id="useTextAvatarBtn">设为头像</button></div></div>' +
        '<div class="setting-row card" style="justify-content:flex-start"><button class="btn small" id="saveProfileBtn">保存资料</button></div>' +
        '<div class="setting-row card danger-zone"><div><div class="label">重置全部数据</div><div class="desc">清空学习进度、积分、订单与设置，恢复初始状态（不可恢复）</div></div><button class="btn danger small" id="resetBtn">重置</button></div>' +
      '</div>' +
      '<div class="section-title"><h2>关于</h2></div>' +
      '<div class="card" style="padding:20px 22px;max-width:720px;color:var(--text-2);font-size:13.5px;line-height:1.8">' +
        '<b style="color:var(--text)">CodeHub 编程学习</b> · 版本 1.3<br>' +
        '编程语言：C / C++ / C# / Java / Rust，共 ' + (window.COURSES ? (Store.langCourses().length) : 5) + ' 门语言课程、' + langChapters + ' 个章节、' + langQuiz + ' 道课后习题。<br>' +
        '其他课程：高等数学、线性代数、概率论与数理统计、MySQL、Redis、Python、数据结构与算法、操作系统、计算机网络、Linux、Git、Web 前端，共 ' + otherCount + ' 门、' + otherChapters + ' 个章节、' + otherQuiz + ' 道课后习题。<br>' +
        '合计 ' + totalCourses + ' 门课程、' + (langChapters + otherChapters) + ' 个章节、' + (langQuiz + otherQuiz) + ' 道课后习题。<br>' +
        '界面皮肤：共 ' + (window.Skins ? Skins.list.length : 13) + ' 套（默认 + 四季 + 传统节日 + 圣诞），浅色 / 深色自动适配。<br>' +
        '积分商城：共 ' + (window.SHOP_ITEMS ? SHOP_ITEMS.length : 21) + ' 件商品，含生活奖励、专属称号（' + (window.SHOP_ITEMS ? SHOP_ITEMS.filter(function (i) { return i.type === 'title'; }).length : 10) + ' 个可佩戴称号）与虚拟特权。<br>' +
        '头像：内置 ' + (window.PRESET_AVATARS ? PRESET_AVATARS.length : 12) + ' 个预设头像，也支持上传自定义图片（自动裁成正方形并压缩到 256×256）。<br>' +
        '积分规则：学完一章 +15；做完一章的课后习题 +15（每章限一次）；积分可在积分商城兑换奖励。<br>' +
        '全部功能免费开放，无会员机制。数据保存在本机浏览器存储中，完全离线可用。' +
      '</div>' +
      '</div>';
  }

  function bindSettings() {
    var sw = document.getElementById('themeSwitch');
    if (sw) sw.onclick = function () {
      var next = Store.state.theme === 'dark' ? 'light' : 'dark';
      Store.setTheme(next);
      App.applyTheme();
      sw.classList.toggle('on', next === 'dark');
    };
    var skinPanel = document.getElementById('skinPanel');
    if (skinPanel && window.Skins) Skins.bind(skinPanel);
    var saveBtn = document.getElementById('saveProfileBtn');
    if (saveBtn) saveBtn.onclick = function () {
      var n = document.getElementById('nameInput').value;
      var a = document.getElementById('avatarInput').value;
      if (!String(n || '').trim()) { UI.toast('昵称不能为空', 'err', '!'); return; }
      var textChanged = a.trim() && a.trim() !== Store.state.avatar;
      Store.setProfile(n, a);
      // 只有用户真的改了「头像文字」，才切回文字头像；否则保留已选的预设/自定义头像
      if (textChanged) Store.setAvatarText(a);
      UI.toast('资料已保存', 'ok', '✓');
      App.refreshChrome();
      Avatar.refresh();
    };
    var avatarPickBtn = document.getElementById('avatarPickBtn');
    if (avatarPickBtn) avatarPickBtn.onclick = function () { Avatar.openPicker(); };
    /* 设为文字头像：无论当前是预设头像还是上传图片，都能切回文字头像 */
    var useTextBtn = document.getElementById('useTextAvatarBtn');
    if (useTextBtn) useTextBtn.onclick = function () {
      var t = String(document.getElementById('avatarInput').value || '').trim();
      if (!t) { UI.toast('请先输入 1-2 个字', 'err', '!'); return; }
      var r = Store.setAvatarText(t);
      if (!r || r.ok === false) { UI.toast((r && r.msg) || '设置失败', 'err', '!'); return; }
      UI.toast('已切换为文字头像「' + (Array.from(t).slice(0, 2).join('')) + '」', 'ok', '✓');
      App.refreshChrome();
      Avatar.refresh();
    };
    var resetBtn = document.getElementById('resetBtn');
    if (resetBtn) resetBtn.onclick = function () {
      UI.confirmModal({
        icon: '⚠️', title: '重置全部数据',
        text: '将清空所有学习进度、积分、订单和设置，且无法恢复。确定继续吗？',
        okText: '确认重置', danger: true
      }).then(function (ok) {
        if (!ok) return;
        Store.resetAll();
        App.applyTheme();
        UI.toast('已重置全部数据', 'ok', '✓');
        location.hash = '#/home';
        App.render();
      });
    };
  }

  window.Views = {
    renderBlocks: renderBlocks,
    home: viewHome,
    courses: viewCourses,
    more: viewMore,
    course: viewCourse,
    learn: viewLearn,
    bindQuiz: bindQuiz,
    exercises: viewExercises,
    shop: viewShop,
    bindShop: bindShop,
    profile: viewProfile,
    bindProfile: bindProfile,
    settings: viewSettings,
    bindSettings: bindSettings,
    setCourseFilter: function (f) { courseFilter = f; }
  };
})();
