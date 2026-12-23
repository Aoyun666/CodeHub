/* ================= CodeHub 状态与积分系统 ================= */
(function () {
  'use strict';

  var KEY = 'codehub_state_v1';

  var DEFAULT_STATE = {
    points: 0,
    earned: 0,
    spent: 0,
    name: '学习者',
    avatar: '学',            // 文字头像
    avatarPreset: '',        // 预设头像 id（见 data/avatars.js）
    avatarImage: '',         // 上传的自定义头像（压缩后的 dataURL）
    title: '',               // 当前佩戴的称号 itemId（见 data/shop.js）
    signature: '',           // 个性签名（兑换「个性签名」后可编辑）
    theme: 'light',
    skin: 'default',         // 皮肤 id（见 js/skins.js）
    completedChapters: {},   // "courseId/chapterId" -> { at }
    quizResults: {},         // "courseId/chapterId" -> { score, total, at }
    records: [],             // { kind:'earn'|'spend', title, amount, at }
    orders: [],              // { itemId, name, emoji, cost, at }
    owned: [],               // itemId[]
    last: null,              // { courseId, chapterId }
    streak: { date: '', count: 0 }
  };

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return clone(DEFAULT_STATE);
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Object.prototype.toString.call(parsed) === '[object Array]') {
        return clone(DEFAULT_STATE);
      }
      return normalize(parsed);
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  /* 旧版本存档、手动改坏或被其它程序写脏时，字段可能缺失或类型不对（如 null / 字符串数字）。
     这里逐字段校验并纠正，保证后续逻辑不会因为 null.xxx 或 "abc"+15 而白屏或算错积分。 */
  function normalize(parsed) {
    var s = clone(DEFAULT_STATE);
    function str(v, fallback) { return (typeof v === 'string') ? v : fallback; }
    function num(v) {
      var n = Number(v);
      return (typeof v !== 'boolean' && isFinite(n)) ? Math.max(0, Math.round(n)) : 0;
    }
    function isPlainObj(v) { return !!v && typeof v === 'object' && Object.prototype.toString.call(v) !== '[object Array]'; }
    function arr(v) { return Object.prototype.toString.call(v) === '[object Array]' ? v : []; }

    s.points = num(parsed.points);
    s.earned = num(parsed.earned);
    s.spent = num(parsed.spent);
    s.name = str(parsed.name, '').trim() ? sliceChars(str(parsed.name, '').trim(), 12) : DEFAULT_STATE.name;
    s.avatar = str(parsed.avatar, '').trim() ? sliceChars(str(parsed.avatar, '').trim(), 2) : DEFAULT_STATE.avatar;
    s.avatarPreset = str(parsed.avatarPreset, '');
    s.avatarImage = (typeof parsed.avatarImage === 'string' && parsed.avatarImage.indexOf('data:image/') === 0) ? parsed.avatarImage : '';
    s.title = str(parsed.title, '');
    s.signature = sliceChars(str(parsed.signature, ''), 40);
    s.theme = parsed.theme === 'dark' ? 'dark' : 'light';
    s.skin = str(parsed.skin, 'default') || 'default';

    s.completedChapters = isPlainObj(parsed.completedChapters) ? parsed.completedChapters : {};
    s.quizResults = isPlainObj(parsed.quizResults) ? parsed.quizResults : {};
    // 习题成绩必须是数字，否则“刷新最好成绩”的比较会出错
    for (var qk in s.quizResults) {
      var qv = s.quizResults[qk];
      if (!isPlainObj(qv) || typeof qv.score !== 'number' || typeof qv.total !== 'number' || !isFinite(qv.score) || !isFinite(qv.total)) {
        delete s.quizResults[qk];
      }
    }
    s.records = arr(parsed.records).filter(function (r) {
      return isPlainObj(r) && typeof r.amount === 'number' && isFinite(r.amount);
    });
    s.orders = arr(parsed.orders).filter(function (o) { return isPlainObj(o); });
    s.owned = arr(parsed.owned).filter(function (id) { return typeof id === 'string'; });
    s.last = (isPlainObj(parsed.last) && typeof parsed.last.courseId === 'string' && typeof parsed.last.chapterId === 'string')
      ? { courseId: parsed.last.courseId, chapterId: parsed.last.chapterId } : null;
    s.streak = (isPlainObj(parsed.streak) && typeof parsed.streak.date === 'string' &&
      typeof parsed.streak.count === 'number' && isFinite(parsed.streak.count) && parsed.streak.count >= 0)
      ? { date: parsed.streak.date, count: Math.floor(parsed.streak.count) } : { date: '', count: 0 };
    return s;
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 忽略存储异常 */ }
    emit('state:change');
  }

  var listeners = {};
  function on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); }
  function emit(evt, payload) {
    (listeners[evt] || []).forEach(function (fn) { try { fn(payload); } catch (e) { console.error(e); } });
  }

  function today() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function nowISO() { return new Date().toISOString(); }

  /* ---------- 积分 ---------- */
  function addPoints(amount, title, kind) {
    amount = Math.round(Number(amount) || 0);
    if (!amount) return;
    // 兜底：即使 state 被外部写成字符串，也按数字累加，避免出现 "abc15" 这种拼接
    state.points = Number(state.points) || 0;
    state.earned = Number(state.earned) || 0;
    state.spent = Number(state.spent) || 0;
    if (amount > 0) {
      state.points += amount;
      state.earned += amount;
    } else {
      state.points += amount;
      state.spent += -amount;
    }
    state.records.unshift({ kind: kind || (amount > 0 ? 'earn' : 'spend'), title: title, amount: amount, at: nowISO() });
    if (state.records.length > 300) state.records.length = 300;
    save();
    emit('points', { amount: amount, title: title });
  }

  function spendPoints(amount, title) {
    amount = Math.round(Number(amount) || 0);
    if (amount <= 0) return { ok: false, msg: '金额无效' };
    if (state.points < amount) return { ok: false, msg: '积分不足，还差 ' + (amount - state.points) + ' 分' };
    addPoints(-amount, title, 'spend');
    return { ok: true };
  }

  /* ---------- 章节与习题 ---------- */
  function chapterKey(courseId, chapterId) { return courseId + '/' + chapterId; }

  function isChapterDone(courseId, chapterId) {
    return !!state.completedChapters[chapterKey(courseId, chapterId)];
  }

  /* 积分规则（克制版）：学完一章 +15；做完一章的课后习题 +15（每章只发一次） */
  var CHAPTER_REWARD = 15;
  var QUIZ_REWARD = 15;

  function chapterTitle(courseId, chapterId) {
    var c = getCourse(courseId);
    if (!c) return chapterId;
    for (var i = 0; i < c.chapters.length; i++) {
      if (c.chapters[i].id === chapterId) return c.chapters[i].title;
    }
    return chapterId;
  }

  function markChapterDone(courseId, chapterId) {
    var k = chapterKey(courseId, chapterId);
    if (state.completedChapters[k]) return { first: false, reward: 0 };
    var course = getCourse(courseId);
    if (!course) return { first: false, reward: 0 };
    state.completedChapters[k] = { at: nowISO() };
    state.last = { courseId: courseId, chapterId: chapterId };
    save();
    addPoints(CHAPTER_REWARD, '完成章节：' + course.name + ' · ' + chapterTitle(courseId, chapterId), 'earn');
    return { first: true, reward: CHAPTER_REWARD };
  }

  function getQuizResult(courseId, chapterId) {
    return state.quizResults[chapterKey(courseId, chapterId)] || null;
  }

  // 习题成绩只保留最好一次；积分只看「是否提交过」——每章首次提交给 15 分，重做/提分不再补发
  function saveQuizResult(courseId, chapterId, score, total) {
    var k = chapterKey(courseId, chapterId);
    var prev = state.quizResults[k];
    if (!prev) {
      state.quizResults[k] = { score: score, total: total, at: nowISO(), rewarded: QUIZ_REWARD };
      addPoints(QUIZ_REWARD, '完成习题：' + (getCourse(courseId) ? getCourse(courseId).name : courseId) + ' · ' + chapterTitle(courseId, chapterId), 'earn');
      return { delta: QUIZ_REWARD, first: true };
    }
    if (score > prev.score) {
      state.quizResults[k] = { score: score, total: total, at: nowISO(), rewarded: prev.rewarded || QUIZ_REWARD };
      save();
      return { delta: 0, improved: true };
    }
    return { delta: 0 };
  }

  /* ---------- 查询统计 ---------- */
  function getCourse(courseId) {
    return (window.COURSES || {})[courseId];
  }

  // group 省略时返回全部课程；'lang' 为五大编程语言，'other' 为「其他课程」
  function courseList(group) {
    var out = [];
    for (var k in (window.COURSES || {})) {
      var c = window.COURSES[k];
      if (group && (c.group || 'lang') !== group) continue;
      out.push(c);
    }
    return out;
  }

  function langCourses() { return courseList('lang'); }
  function otherCourses() { return courseList('other'); }

  function courseStats(courseId) {
    var c = getCourse(courseId);
    if (!c) return { done: 0, total: 0, percent: 0, quizDone: 0 };
    var done = 0, quizDone = 0;
    c.chapters.forEach(function (ch) {
      if (isChapterDone(courseId, ch.id)) done++;
      if (state.quizResults[chapterKey(courseId, ch.id)]) quizDone++;
    });
    return {
      done: done,
      total: c.chapters.length,
      percent: c.chapters.length ? Math.round(done / c.chapters.length * 100) : 0,
      quizDone: quizDone
    };
  }

  function overallStats() {
    var courses = courseList();
    var totalCh = 0, doneCh = 0, quizDone = 0, quizPerfect = 0;
    courses.forEach(function (c) {
      totalCh += c.chapters.length;
      c.chapters.forEach(function (ch) {
        if (isChapterDone(c.id, ch.id)) doneCh++;
        var q = state.quizResults[chapterKey(c.id, ch.id)];
        if (q) { quizDone++; if (q.score === q.total) quizPerfect++; }
      });
    });
    return {
      totalChapters: totalCh,
      doneChapters: doneCh,
      quizDone: quizDone,
      quizPerfect: quizPerfect,
      percent: totalCh ? Math.round(doneCh / totalCh * 100) : 0
    };
  }

  function levels() {
    return [
      { lv: 1, name: '新手', min: 0 },
      { lv: 2, name: '学徒', min: 100 },
      { lv: 3, name: '码农', min: 300 },
      { lv: 4, name: '工程师', min: 600 },
      { lv: 5, name: '架构师', min: 1000 },
      { lv: 6, name: '大师', min: 2000 }
    ];
  }

  function levelInfo() {
    var lv = levels();
    var earned = state.earned;
    var cur = lv[0], next = null;
    for (var i = 0; i < lv.length; i++) {
      if (earned >= lv[i].min) cur = lv[i];
    }
    for (var j = 0; j < lv.length; j++) {
      if (lv[j].min > earned) { next = lv[j]; break; }
    }
    var span = next ? (next.min - cur.min) : 1;
    var got = next ? (earned - cur.min) : span;
    return {
      lv: cur.lv, name: cur.name, next: next,
      percent: next ? Math.min(100, Math.round(got / span * 100)) : 100,
      remain: next ? (next.min - earned) : 0
    };
  }

  /* ---------- 商城 ---------- */
  function findItem(id) {
    var list = window.SHOP_ITEMS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function buyItem(item) {
    if (!item) return { ok: false, msg: '商品不存在' };
    if (item.limit === 1 && state.owned.indexOf(item.id) >= 0) return { ok: false, msg: '已拥有该商品' };
    var r = spendPoints(item.price, '兑换：' + item.name);
    if (!r.ok) return r;
    state.orders.unshift({ itemId: item.id, name: item.name, emoji: item.emoji, cost: item.price, at: nowISO() });
    if (item.limit === 1) state.owned.push(item.id);
    // 称号买来即佩戴，用户之后可在商城里切换
    if (item.type === 'title') state.title = item.id;

    // 盲盒：随机返还 40 ~ 360 积分，结果记入兑换记录
    if (item.id === 'mystery') {
      var prize = 40 + Math.floor(Math.random() * 321); // 40..360
      prize = Math.round(prize / 10) * 10;              // 取整到 10 的倍数
      state.points += prize;
      state.earned += prize;
      state.records.unshift({ kind: 'earn', title: '盲盒开出 ' + prize + ' 积分', amount: prize, at: nowISO() });
      if (state.records.length > 300) state.records.length = 300;
      state.orders[0].prize = prize;
      save();
      return { ok: true, prize: prize };
    }

    save();
    return { ok: true };
  }

  function ownsItem(id) { return state.owned.indexOf(id) >= 0; }

  /* ---------- 称号 ---------- */
  function ownedTitles() {
    var out = [];
    (window.SHOP_ITEMS || []).forEach(function (it) {
      if (it.type === 'title' && ownsItem(it.id)) out.push(it);
    });
    return out;
  }

  function currentTitle() {
    if (!state.title) return null;
    var it = findItem(state.title);
    return (it && ownsItem(it.id)) ? it : null;
  }

  function setTitle(id) {
    if (!id) { state.title = ''; save(); return { ok: true }; }
    var it = findItem(id);
    if (!it || it.type !== 'title') return { ok: false, msg: '称号不存在' };
    if (!ownsItem(id)) return { ok: false, msg: '还没有拥有这个称号' };
    state.title = id;
    save();
    return { ok: true };
  }

  /* ---------- 头像 ---------- */
  // 按「字符」截断而不是按 UTF-16 码元，避免把 emoji 截成半个代理对（显示成乱码）
  function sliceChars(s, n) {
    var arr = Array.from(String(s == null ? '' : s));
    return arr.slice(0, n).join('');
  }

  function setAvatarText(text) {
    var t = String(text || '').trim();
    if (!t) return { ok: false, msg: '头像文字不能为空' };
    state.avatar = sliceChars(t, 2);
    state.avatarPreset = '';
    state.avatarImage = '';
    save();
    return { ok: true };
  }

  function setAvatarPreset(id) {
    if (!window.PresetAvatar || !window.PresetAvatar.byId(id)) return { ok: false, msg: '预设头像不存在' };
    state.avatarPreset = id;
    state.avatarImage = '';
    save();
    return { ok: true };
  }

  function setAvatarImage(dataUrl) {
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) return { ok: false, msg: '图片数据无效' };
    state.avatarImage = dataUrl;
    state.avatarPreset = '';
    save();
    return { ok: true };
  }

  function clearAvatarImage() {
    state.avatarImage = '';
    save();
    return { ok: true };
  }

  function setSignature(text) {
    state.signature = sliceChars(String(text || '').trim(), 40);
    save();
  }

  /* ---------- 设置 ---------- */
  function setTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    save();
  }

  function setSkin(id) {
    state.skin = id || 'default';
    save();
  }

  function setProfile(name, avatar) {
    // 用 sliceChars 按字符截断，避免 12 个字刚好切在 emoji 的代理对中间
    if (name && name.trim()) state.name = sliceChars(name.trim(), 12);
    // 仅记录文字头像本身；是否切换成文字头像由调用方（设置页）判断，
    // 避免“只改昵称却把已选好的预设/自定义头像冲掉”。
    if (avatar && avatar.trim()) state.avatar = sliceChars(avatar.trim(), 2);
    save();
  }

  function resetAll() {
    state = clone(DEFAULT_STATE);
    save();
    emit('state:reset');
  }

  // 连续学习天数：如果上次学习日期既不是今天也不是昨天，说明连续已中断，显示 0 天
  function streakInfo() {
    var t = today();
    var st = state.streak || { date: '', count: 0 };
    if (st.date === t) return { count: st.count || 0, active: true };
    var d = new Date();
    d.setDate(d.getDate() - 1);
    var y = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    if (st.date === y) return { count: st.count || 0, active: true };
    return { count: 0, active: false };
  }

  function touchStreak() {
    if (!state.streak || typeof state.streak !== 'object') state.streak = { date: '', count: 0 };
    if (typeof state.streak.count !== 'number' || !isFinite(state.streak.count)) state.streak.count = 0;
    var t = today();
    if (state.streak.date === t) return state.streak.count;
    var d = new Date();
    d.setDate(d.getDate() - 1);
    var y = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    state.streak.count = (state.streak.date === y) ? state.streak.count + 1 : 1;
    state.streak.date = t;
    save();
    return state.streak.count;
  }

  function setLast(courseId, chapterId) {
    state.last = { courseId: courseId, chapterId: chapterId };
    save();
  }

  window.Store = {
    get state() { return state; },
    on: on,
    save: save,
    addPoints: addPoints,
    spendPoints: spendPoints,
    chapterKey: chapterKey,
    isChapterDone: isChapterDone,
    markChapterDone: markChapterDone,
    getQuizResult: getQuizResult,
    saveQuizResult: saveQuizResult,
    getCourse: getCourse,
    courseList: courseList,
    langCourses: langCourses,
    otherCourses: otherCourses,
    courseStats: courseStats,
    overallStats: overallStats,
    levelInfo: levelInfo,
    buyItem: buyItem,
    ownsItem: ownsItem,
    findItem: findItem,
    ownedTitles: ownedTitles,
    currentTitle: currentTitle,
    setTitle: setTitle,
    setAvatarText: setAvatarText,
    setAvatarPreset: setAvatarPreset,
    setAvatarImage: setAvatarImage,
    clearAvatarImage: clearAvatarImage,
    setSignature: setSignature,
    setTheme: setTheme,
    setSkin: setSkin,
    setProfile: setProfile,
    resetAll: resetAll,
    touchStreak: touchStreak,
    streakInfo: streakInfo,
    setLast: setLast,
    today: today
  };
})();
