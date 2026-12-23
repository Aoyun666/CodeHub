/* ================= CodeHub 路由与应用外壳 ================= */
(function () {
  'use strict';

  var VIEW_TITLES = {
    home: '首页',
    courses: '课程',
    more: '其他课程',
    course: '课程详情',
    learn: '学习',
    exercises: '习题',
    shop: '积分商城',
    profile: '我的',
    settings: '设置'
  };

  function applyTheme() {
    var theme = Store.state.theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    // 先落主题，再按“皮肤 + 深浅色”展开 CSS 变量
    if (window.Skins) Skins.apply();
    // 通知桌面外壳同步标题栏颜色（浏览器中打开时无此 API，忽略即可）
    try {
      if (window.pywebview && window.pywebview.api && window.pywebview.api.set_dark) {
        window.pywebview.api.set_dark(theme === 'dark');
      }
    } catch (e) { /* 忽略 */ }
  }

  // pywebview 注入 API 是异步的，就绪后补发一次主题同步
  window.addEventListener('pywebviewready', function () {
    applyTheme();
  });

  function refreshChrome() {
    // 设置页的深色开关（顶栏按钮切换主题时也要跟着变）
    var sw = document.getElementById('themeSwitch');
    if (sw) sw.classList.toggle('on', Store.state.theme === 'dark');
    var pn = document.getElementById('pointsNum');
    var tpn = document.getElementById('topPointsNum');
    if (pn) pn.textContent = Store.state.points;
    if (tpn) tpn.textContent = Store.state.points;
    var un = document.getElementById('userName');
    var ua = document.getElementById('userAvatar');
    var ul = document.getElementById('userLevel');
    var lv = Store.levelInfo();
    if (un) un.textContent = Store.state.name;
    // 设置页的「头像文字」输入框跟着当前文字头像走（正在输入时不打断）
    var ai = document.getElementById('avatarInput');
    if (ai && document.activeElement !== ai) ai.value = Store.state.avatar || '学';
    if (ua && window.Avatar) {
      // 侧边栏头像：统一走头像系统（文字 / 预设 / 自定义图片）
      ua.outerHTML = Avatar.html({ cls: 'avatar' }).replace('data-avatar-box="1"', 'id="userAvatar" data-avatar-box="1"');
    } else if (ua) {
      ua.textContent = Store.state.avatar;
    }
    if (ul) ul.textContent = 'Lv.' + lv.lv + ' ' + lv.name;
  }

  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    if (!h) return { view: 'home', params: [] };
    var parts = h.split('/');
    return { view: parts[0] || 'home', params: parts.slice(1) };
  }

  function setActiveNav(view) {
    var navView = view;
    if (view === 'course' || view === 'learn') {
      // 其他课程下的详情/学习页仍高亮「其他课程」
      var cid = parseHash().params[0];
      var c = cid ? Store.getCourse(cid) : null;
      navView = (c && c.group === 'other') ? 'more' : 'courses';
    }
    document.querySelectorAll('.nav-item').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-view') === navView);
    });
  }

  // keepScroll=true 时保留当前滚动位置（商城内兑换/佩戴后刷新列表用）
  function render(keepScroll) {
    var route = parseHash();
    var view = route.view;
    var params = route.params;
    var container = document.getElementById('view');
    var html = '';

    switch (view) {
      case 'home': html = Views.home(); break;
      case 'courses': html = Views.courses(); break;
      case 'more': html = Views.more(); break;
      case 'course': html = Views.course(params[0]); break;
      case 'learn': html = Views.learn(params[0], params[1]); break;
      case 'exercises': html = Views.exercises(); break;
      case 'shop': html = Views.shop(); break;
      case 'profile': html = Views.profile(); break;
      case 'settings': html = Views.settings(); break;
      default: html = Views.home();
    }

    var keep = keepScroll === true ? container.scrollTop : 0;
    container.innerHTML = html;
    // 切页回到顶部；不用平滑滚动，否则新页面会先停在旧滚动位置再缓慢回弹
    container.scrollTop = keep;
    document.getElementById('pageTitle').textContent = VIEW_TITLES[view] || 'CodeHub';
    setActiveNav(view);
    refreshChrome();
    bindDynamic(view, params);
    document.getElementById('sidebar').classList.remove('open');
    hideSearch();
    // 切换页面时关掉仍开着的弹窗（例如在商城点开盲盒后直接跳转）
    var mask = document.getElementById('modalMask');
    if (mask && mask.classList.contains('show')) UI.closeModal();
  }

  function bindDynamic(view, params) {
    // 通用 data-go 导航
    document.querySelectorAll('#view [data-go]').forEach(function (node) {
      node.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        location.hash = node.getAttribute('data-go');
      };
    });
    UI.bindCopyButtons(document.getElementById('view'));

    if (view === 'courses') {
      document.querySelectorAll('[data-filter]').forEach(function (chip) {
        chip.onclick = function () {
          Views.setCourseFilter(chip.getAttribute('data-filter'));
          render();
        };
      });
    }

    if (view === 'learn') {
      var c = Store.getCourse(params[0]);
      var ch = c && c.chapters.find(function (x) { return x.id === params[1]; });
      if (c && ch) Views.bindQuiz(c, ch);

      var markBtn = document.getElementById('markDoneBtn');
      if (markBtn) markBtn.onclick = function () {
        var r = Store.markChapterDone(params[0], params[1]);
        if (r.first) {
          UI.gainToast(r.reward, '完成章节「' + ch.title + '」');
          // 不整页重绘：只把按钮区换成完成横幅，保留习题作答状态与当前滚动位置
          var nav = markBtn.parentNode;
          var banner = document.createElement('div');
          banner.className = 'done-banner';
          banner.innerHTML = '<span class="big">✓</span><span>本章已完成学习，获得 ' + r.reward + ' 积分。</span>';
          nav.parentNode.replaceChild(banner, nav);
          var head = document.querySelector('.lesson-head');
          if (head && !head.querySelector('.pill.success')) {
            var pill = document.createElement('span');
            pill.className = 'pill success';
            pill.textContent = '✓ 已完成';
            head.appendChild(pill);
          }
          // 顶部章节进度（0/10 -> 1/10）同步刷新，不必整页重绘
          var lp = document.querySelector('.learn-progress');
          if (lp) {
            var cs2 = Store.courseStats(params[0]);
            var span = lp.querySelector('span');
            var bar = lp.querySelector('i');
            if (span) span.textContent = cs2.done + '/' + cs2.total;
            if (bar) bar.style.width = cs2.percent + '%';
          }
          refreshChrome();
        }
      };
    }

    if (view === 'shop') Views.bindShop();
    if (view === 'profile') Views.bindProfile();
    if (view === 'settings') Views.bindSettings();
  }

  /* ---------- 搜索 ---------- */
  // 把章节正文块拼成纯文本用于匹配：不能直接 JSON.stringify，否则 "t"/"p"/"code" 等字段名会命中所有章节
  function blockText(blocks) {
    var out = [];
    blocks.forEach(function (b) {
      if (typeof b.v === 'string') out.push(b.v);
      else if (Array.isArray(b.v)) out.push(b.v.join(' '));
      if (b.head) out.push(b.head.join(' '));
      if (b.rows) b.rows.forEach(function (r) { out.push(r.join(' ')); });
      if (b.alt) out.push(b.alt);
      if (b.cap) out.push(b.cap);
    });
    return out.join(' ');
  }

  // 章节正文纯文本缓存（首次搜索时构建，后续搜索复用）
  var searchIndex = null;
  function buildSearchIndex() {
    var idx = [];
    Store.courseList().forEach(function (c) {
      c.chapters.forEach(function (ch) {
        idx.push({ c: c, ch: ch, text: (ch.title + ' ' + ch.intro + ' ' + blockText(ch.content) + ' ' +
          ch.quiz.map(function (q) { return q.q + ' ' + (q.explain || ''); }).join(' ')).toLowerCase() });
      });
    });
    return idx;
  }

  function doSearch(keyword) {
    var panel = document.getElementById('searchPanel');
    var kw = keyword.trim().toLowerCase();
    if (!kw) { hideSearch(); return; }
    if (!searchIndex) searchIndex = buildSearchIndex();
    var results = [];
    Store.courseList().forEach(function (c) {
      if (c.name.toLowerCase().indexOf(kw) >= 0 || c.desc.toLowerCase().indexOf(kw) >= 0) {
        results.push({ type: '课程', title: c.name, sub: c.desc, go: '#/course/' + c.id });
      }
    });
    searchIndex.forEach(function (e) {
      if (e.text.indexOf(kw) >= 0) {
        results.push({ type: '章节', title: e.ch.title, sub: e.c.name, go: '#/learn/' + e.c.id + '/' + e.ch.id });
      }
    });
    if (!results.length) {
      panel.innerHTML = '<div class="search-empty">没有找到与「' + UI.esc(keyword) + '」相关的内容</div>';
    } else {
      panel.innerHTML = results.slice(0, 20).map(function (r) {
        return '<div class="search-item" data-go="' + r.go + '"><span class="tag">' + r.type + '</span>' +
          '<div style="flex:1;min-width:0"><div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + UI.esc(r.title) + '</div>' +
          '<div style="font-size:12px;color:var(--text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + UI.esc(r.sub) + '</div></div></div>';
      }).join('');
      panel.querySelectorAll('[data-go]').forEach(function (item) {
        item.onclick = function () {
          location.hash = item.getAttribute('data-go');
          document.getElementById('searchInput').value = '';
          hideSearch();
        };
      });
    }
    panel.classList.add('show');
  }
  function hideSearch() {
    var panel = document.getElementById('searchPanel');
    if (panel) panel.classList.remove('show');
  }

  /* ---------- 皮肤选择器（顶栏弹出层） ---------- */
  function openSkinPop() {
    var pop = document.getElementById('skinPop');
    if (!pop) return;
    pop.innerHTML = '<div class="skin-pop-title">选择皮肤 <span>共 ' + Skins.list.length + ' 套 · 深浅色自动适配</span></div>' +
      '<div class="skin-pop-grid">' + Skins.popHtml() + '</div>';
    pop.classList.add('show');
    Skins.bind(pop);
  }
  function hideSkinPop() {
    var pop = document.getElementById('skinPop');
    if (pop) pop.classList.remove('show');
  }
  function toggleSkinPop() {
    var pop = document.getElementById('skinPop');
    if (!pop) return;
    if (pop.classList.contains('show')) hideSkinPop(); else openSkinPop();
  }

  function init() {
    applyTheme();
    refreshChrome();

    window.addEventListener('hashchange', render);

    // 主题按钮
    document.getElementById('themeBtn').onclick = function () {
      Store.setTheme(Store.state.theme === 'dark' ? 'light' : 'dark');
      applyTheme();
    };

    // 皮肤按钮
    var skinBtn = document.getElementById('skinBtn');
    if (skinBtn) skinBtn.onclick = function (e) {
      e.stopPropagation();
      hideSearch();
      toggleSkinPop();
    };

    // 点击空白处收起皮肤面板
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#skinPop') && !e.target.closest('#skinBtn')) hideSkinPop();
    });

    // 皮肤切换后：同步顶栏弹出层与设置页的选中态，不整页重绘以免打断当前操作
    document.addEventListener('skin:change', function () {
      var active = Skins.current().id;
      var s = Skins.byId(active) || Skins.list[0];
      document.querySelectorAll('#skinPop [data-skin]').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-skin') === active);
      });
      var cur = document.querySelector('#view .skin-current');
      if (cur) cur.textContent = s.emoji + ' ' + s.name;
      var cards = document.querySelectorAll('#view .skin-card[data-skin]');
      if (cards.length) {
        cards.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-skin') === active); });
      }
      UI.toast('已切换皮肤：' + s.name, 'ok', '🎨');
    });

    // 商城快捷入口
    document.getElementById('quickShopBtn').onclick = function () { location.hash = '#/shop'; };
    document.getElementById('pointsCard').onclick = function (e) {
      if (e.target.id !== 'quickShopBtn') location.hash = '#/profile';
    };

    // 移动端菜单
    document.getElementById('menuBtn').onclick = function () {
      document.getElementById('sidebar').classList.toggle('open');
    };

    // 搜索
    var input = document.getElementById('searchInput');
    var timer = null;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { doSearch(input.value); }, 180);
    });
    input.addEventListener('focus', function () { if (input.value.trim()) doSearch(input.value); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#searchPanel') && e.target.id !== 'searchInput') hideSearch();
    });

    // 状态变化时刷新积分等外壳信息
    Store.on('points', function () { refreshChrome(); });
    Store.on('state:change', function () { refreshChrome(); });

    // 全局 Esc 关闭弹窗 / 搜索 / 皮肤面板
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        UI.closeModal(); hideSearch(); hideSkinPop();
        document.getElementById('modalBox').classList.remove('lightbox');
      }
    });

    // 插图点击放大查看
    document.addEventListener('click', function (e) {
      var img = e.target.closest ? e.target.closest('.prose .fig img[data-zoom]') : null;
      if (!img) return;
      e.preventDefault();
      UI.openModal(
        '<div class="lightbox-wrap">' +
          '<img class="lightbox-img" src="' + UI.esc(img.getAttribute('src')) + '" alt="' + UI.esc(img.getAttribute('alt') || '') + '">' +
          '<div class="lightbox-cap">' + UI.esc(img.getAttribute('alt') || '') + '</div>' +
        '</div>'
      );
      document.getElementById('modalBox').classList.add('lightbox');
      document.getElementById('modalMask').onclick = function (ev) {
        if (ev.target === document.getElementById('modalMask')) UI.closeModal();
      };
    });
    // 关闭后移除 lightbox 宽弹窗样式
    document.addEventListener('click', function (e) {
      if (e.target.id === 'modalMask') {
        document.getElementById('modalBox').classList.remove('lightbox');
      }
    });

    if (!location.hash) location.hash = '#/home';
    render();
  }

  window.App = {
    render: render,
    renderKeepScroll: function () { render(true); },
    applyTheme: applyTheme,
    refreshChrome: refreshChrome,
    hideSkinPop: hideSkinPop
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
