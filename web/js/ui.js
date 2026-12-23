/* ================= CodeHub 通用 UI 工具 ================= */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function el(id) { return document.getElementById(id); }

  /* ---------- Toast ---------- */
  function toast(msg, type, icon) {
    var wrap = el('toastWrap');
    if (!wrap) return;
    var t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    var ic = icon || (type === 'gain' ? '★' : type === 'err' ? '!' : type === 'ok' ? '✓' : 'i');
    t.innerHTML = '<span class="ico">' + esc(ic) + '</span><span>' + esc(msg) + '</span>';
    wrap.appendChild(t);
    setTimeout(function () {
      t.classList.add('out');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 260);
    }, 2400);
  }

  function gainToast(amount, title) {
    toast('+' + amount + ' 积分  ' + (title || ''), 'gain', '★');
  }

  /* ---------- Modal ---------- */
  function openModal(html) {
    var mask = el('modalMask');
    el('modalBox').innerHTML = html;
    mask.classList.add('show');
  }
  function closeModal() {
    el('modalMask').classList.remove('show');
  }

  function confirmModal(opts) {
    return new Promise(function (resolve) {
      var html =
        '<span class="modal-icon">' + esc(opts.icon || '❓') + '</span>' +
        '<h3>' + esc(opts.title || '确认') + '</h3>' +
        '<p>' + (opts.html || esc(opts.text || '')) + '</p>' +
        '<div class="modal-actions">' +
        '<button class="btn ghost small" id="mCancel">' + esc(opts.cancelText || '取消') + '</button>' +
        '<button class="btn ' + (opts.danger ? 'danger' : '') + ' small" id="mOk">' + esc(opts.okText || '确定') + '</button>' +
        '</div>';
      openModal(html);
      el('mCancel').onclick = function () { closeModal(); resolve(false); };
      el('mOk').onclick = function () { closeModal(); resolve(true); };
      el('modalMask').onclick = function (e) { if (e.target === el('modalMask')) { closeModal(); resolve(false); } };
    });
  }

  /* ---------- 代码高亮（轻量词法着色） ---------- */
  var LANG_KW = {
    c: 'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while _Bool _Complex',
    cpp: 'alignas alignof and auto bool break case catch char class const constexpr const_cast continue decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept nullptr operator private protected public register reinterpret_cast return short signed sizeof static static_cast struct switch template this throw true try typedef typeid typename union unsigned using virtual void volatile while wchar_t std string vector cout cin endl include define',
    csharp: 'abstract as base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using var virtual void volatile while async await record get set init nameof',
    java: 'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new null package private protected public return short static strictfp super switch synchronized this throw throws transient true try var void volatile while String System out println public static void main args',
    rust: 'as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while String Vec Option Result Some None Ok Err println vec macro_rules i32 i64 u32 u64 usize f64 bool char str',
    python: 'and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield print len range list dict set tuple str int float bool self',
    sql: 'select from where insert into values update set delete create table drop alter add index view primary key foreign references not null default and or order by group having limit join inner left right on as distinct union all exists in between like is count sum avg max min desc asc int varchar char text date datetime decimal primary key auto_increment unique constraint check engine charset',
    bash: 'cd ls pwd mkdir rmdir cp mv rm touch cat echo grep find chmod chown sudo apt yum dnf install remove update upgrade tar zip unzip ps top kill systemctl service ssh scp git make gcc python pip npm node curl wget export source if then fi for do done while case esac function echo',
    html: 'html head body div span p a img ul ol li table tr td th h1 h2 h3 h4 form input button label script link meta title style class id href src alt',
    css: 'color background margin padding border display flex grid position width height font border-radius box-shadow align-items justify-content gap transition hover',
    js: 'var let const function return if else for while do switch case break continue new this typeof instanceof class extends super import export from default async await try catch finally throw true false null undefined console document window',
    text: '',
    '': ''
  };
  var LANG_TYPES = {
    c: 'int char float double long short unsigned signed void size_t',
    cpp: 'int char float double long short unsigned signed void bool string vector auto size_t cout cin endl',
    csharp: 'int char float double long short byte decimal bool string object void var Console',
    java: 'int char float double long short byte boolean String void var System',
    rust: 'i32 i64 u32 u64 usize f64 f32 bool char str String Vec Option Result Some None Ok Err',
    python: 'int float str bool list dict tuple set bytes object',
    sql: 'int varchar char text date datetime decimal float double bigint tinyint',
    bash: 'string',
    html: '',
    css: '',
    js: 'string number boolean object array',
    text: '',
    '': ''
  };

  var HL_RES = {
    c: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,
    sql: /(--[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,
    bash: /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,
    python: /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,
    html: /(<!--[\s\S]*?-->|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g,
    css: /(\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g
  };

  function highlight(code, lang) {
    lang = (lang || 'c').toLowerCase();
    // 纯文本（数学推导、示意图）不做着色，原样显示
    if (lang === 'text' || lang === 'plain') return esc(code);
    var kw = (LANG_KW[lang] || LANG_KW.c).split(' ');
    var types = (LANG_TYPES[lang] || '').split(' ');
    var re = HL_RES[lang] || HL_RES.c;
    re.lastIndex = 0;
    function colorPlain(raw) {
      var res = '', last = 0, mm;
      var wre = /([A-Za-z_][A-Za-z0-9_]*)(\s*\()?|(\d+(?:\.\d+)?)/g;
      while ((mm = wre.exec(raw)) !== null) {
        res += esc(raw.slice(last, mm.index));
        if (mm[1]) {
          var name = mm[1];
          if (mm[2] !== undefined) {
            res += '<span class="' + (kw.indexOf(name) >= 0 ? 'tok-kw' : 'tok-fn') + '">' + name + '</span>' + esc(mm[2]);
          } else if (kw.indexOf(name) >= 0) {
            res += '<span class="tok-kw">' + name + '</span>';
          } else if (types.indexOf(name) >= 0) {
            res += '<span class="tok-type">' + name + '</span>';
          } else {
            res += name;
          }
        } else {
          res += '<span class="tok-num">' + mm[3] + '</span>';
        }
        last = wre.lastIndex;
      }
      res += esc(raw.slice(last));
      return res;
    }
    // 注释与字符串先按原文切出，其余部分再着色；所有片段各自转义，避免二次处理 HTML 实体
    var out = '', last = 0, m;
    while ((m = re.exec(code)) !== null) {
      out += colorPlain(code.slice(last, m.index));
      var token = m[0];
      var isComment = token.indexOf('//') === 0 || token.indexOf('/*') === 0 || token.indexOf('--') === 0 ||
        token.indexOf('#') === 0 || token.indexOf('<!--') === 0;
      out += '<span class="' + (isComment ? 'tok-com' : 'tok-str') + '">' + esc(token) + '</span>';
      last = re.lastIndex;
    }
    out += colorPlain(code.slice(last));
    return out;
  }

  function codeBlock(code, lang, label) {
    var id = 'cb_' + Math.random().toString(36).slice(2, 9);
    return '<div class="code-block">' +
      '<div class="code-head">' +
      '<div class="dots"><i></i><i></i><i></i></div>' +
      '<span class="lang">' + esc(label || lang || 'code') + '</span>' +
      '<button class="code-copy" data-copy="' + id + '">复制</button>' +
      '</div>' +
      '<pre><code id="' + id + '">' + highlight(code, lang) + '</code></pre>' +
      '</div>';
  }

  function bindCopyButtons(root) {
    function markCopied(btn) {
      btn.textContent = '已复制';
      setTimeout(function () { btn.textContent = '复制'; }, 1200);
    }
    function legacyCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    (root || document).querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.onclick = function () {
        var node = document.getElementById(btn.getAttribute('data-copy'));
        if (!node) return;
        var text = node.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          // 剪贴板权限被拒（或页面未聚焦）时，回退到 execCommand，失败则明确提示，避免静默无反应
          navigator.clipboard.writeText(text).then(function () {
            markCopied(btn);
          }, function () {
            if (legacyCopy(text)) markCopied(btn);
            else toast('复制失败，请手动选中代码复制', 'err', '!');
          });
        } else {
          if (legacyCopy(text)) markCopied(btn);
          else toast('复制失败，请手动选中代码复制', 'err', '!');
        }
      };
    });
  }

  /* ---------- 时间格式 ---------- */
  function fmtTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return m + '-' + day + ' ' + hh + ':' + mm;
  }

  /* ---------- 渐变徽标色 ---------- */
  var GRADS = {
    c: 'linear-gradient(135deg,#5b6ee1,#3a4cc0)',
    cpp: 'linear-gradient(135deg,#0e7fb8,#0a5c8a)',
    csharp: 'linear-gradient(135deg,#7b4bd6,#4f2fa8)',
    java: 'linear-gradient(135deg,#e07a3f,#b34a1e)',
    rust: 'linear-gradient(135deg,#b7410e,#7a2a08)',
    math: 'linear-gradient(135deg,#7b5cf0,#4b2fbf)',
    linear: 'linear-gradient(135deg,#5f6ee8,#333f9e)',
    prob: 'linear-gradient(135deg,#2f9e8f,#146b5e)',
    mysql: 'linear-gradient(135deg,#0f7fa8,#0a5570)',
    redis: 'linear-gradient(135deg,#d94f3d,#9c2a1c)',
    python: 'linear-gradient(135deg,#e0a02f,#a86a10)',
    dsa: 'linear-gradient(135deg,#5c6bc0,#2f3a80)',
    os: 'linear-gradient(135deg,#8e5bd8,#5a2ea6)',
    net: 'linear-gradient(135deg,#1f9d8b,#0d6b5c)',
    linux: 'linear-gradient(135deg,#4a4f5c,#22252e)',
    git: 'linear-gradient(135deg,#e2593f,#a5341f)',
    web: 'linear-gradient(135deg,#3a8ee6,#1d5fa8)'
  };
  function langGrad(id) { return GRADS[id] || 'linear-gradient(135deg,#6c5ce7,#8b7cff)'; }

  window.UI = {
    esc: esc, el: el, toast: toast, gainToast: gainToast,
    openModal: openModal, closeModal: closeModal, confirmModal: confirmModal,
    highlight: highlight, codeBlock: codeBlock, bindCopyButtons: bindCopyButtons,
    fmtTime: fmtTime, langGrad: langGrad
  };
})();
