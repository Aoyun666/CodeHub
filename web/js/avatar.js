/* ================= CodeHub 头像系统 =================
 * 三种头像形态：
 *   { avatar: '学' }                      —— 文字头像（默认）
 *   { avatarPreset: 'cat' }               —— 预设头像（渐变底 + 图形符号）
 *   { avatarImage: 'data:image/...' }     —— 用户上传的自定义图片（压缩后存 dataURL）
 * 另外商店里的「流光头像框」会以 state.owned 含 'avatar' 决定是否显示金环。
 */
(function () {
  'use strict';

  var MAX_SIDE = 256;      // 压缩后的最大边长（像素）
  var MAX_BYTES = 260 * 1024;  // dataURL 体积上限，超过继续降质

  function esc(s) { return window.UI ? UI.esc(s) : String(s == null ? '' : s); }

  // 按字符截断（emoji 是代理对，不能用 slice 按码元切）
  function sliceChars(s, n) {
    return Array.from(String(s == null ? '' : s)).slice(0, n).join('');
  }

  /* ---------- 当前头像形态 ---------- */
  function current() {
    var st = window.Store ? Store.state : {};
    if (st.avatarImage) return { kind: 'image', src: st.avatarImage };
    if (st.avatarPreset && window.PresetAvatar && PresetAvatar.byId(st.avatarPreset)) {
      var p = PresetAvatar.byId(st.avatarPreset);
      return { kind: 'preset', preset: p, emoji: p.emoji, grad: p.grad };
    }
    return { kind: 'text', text: st.avatar || '学' };
  }

  /* ---------- 渲染成一个头像元素 ----------
   * opts.cls   额外 class（如 'avatar' / 'profile-avatar'）
   * opts.frame 是否允许显示已拥有的头像框
   */
  function html(opts) {
    opts = opts || {};
    var cur = current();
    var cls = (opts.cls || 'avatar');
    var ownedFrame = window.Store && Store.ownsItem('avatar');
    if (ownedFrame) cls += ' has-frame';
    var inner;
    if (cur.kind === 'image') {
      inner = '<img class="av-img" src="' + esc(cur.src) + '" alt="头像" draggable="false">';
    } else if (cur.kind === 'preset') {
      inner = '<span class="av-emoji" style="background:' + cur.grad + '">' + cur.emoji + '</span>';
    } else {
      inner = '<span class="av-text">' + esc(cur.text) + '</span>';
    }
    return '<span class="av-box ' + cls + '" data-avatar-box="1">' + inner + '</span>';
  }

  /* 就地刷新页面上所有头像（不整页重绘）
   * 注意保留原元素的 id / class（侧边栏 #userAvatar 依赖 id 定位） */
  function refresh() {
    document.querySelectorAll('[data-avatar-box]').forEach(function (box) {
      var tmp = document.createElement('div');
      var baseCls = (' ' + box.className + ' ').replace(/\sav-box\s/g, ' ').replace(/\shas-frame\s/g, ' ').trim();
      tmp.innerHTML = html({ cls: baseCls });
      var fresh = tmp.firstChild;
      if (!fresh) return;
      if (box.id) fresh.id = box.id;
      box.replaceWith(fresh);
    });
  }

  /* ---------- 图片处理：裁剪正方形 → 缩到 256 → 转 JPEG/PNG dataURL ---------- */
  function processFile(file, cb) {
    if (!file) return cb({ ok: false, msg: '没有选择文件' });
    if (!/^image\//.test(file.type || '')) return cb({ ok: false, msg: '只能上传图片文件（jpg / png / gif / webp）' });
    if (file.size > 12 * 1024 * 1024) return cb({ ok: false, msg: '图片太大了（超过 12 MB），请换一张小一点的' });

    var reader = new FileReader();
    reader.onerror = function () { cb({ ok: false, msg: '图片读取失败，请重试' }); };
    reader.onload = function () {
      var img = new Image();
      img.onerror = function () { cb({ ok: false, msg: '这张图片无法解析，请换一张试试' }); };
      img.onload = function () {
        try {
          var side = Math.min(img.width, img.height);
          var sx = Math.floor((img.width - side) / 2);
          var sy = Math.floor((img.height - side) / 2);
          var size = Math.min(MAX_SIDE, side);
          var canvas = document.createElement('canvas');
          canvas.width = size; canvas.height = size;
          var ctx = canvas.getContext('2d');
          // 透明 PNG 转 JPEG 时铺白底，避免透明区域变黑
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

          var type = /png|gif|webp/.test(file.type) ? 'image/png' : 'image/jpeg';
          var quality = 0.9;
          var dataUrl = canvas.toDataURL(type, quality);
          // 体积超标则继续降质 / 缩小尺寸
          var tries = 0;
          while (dataUrl.length > MAX_BYTES && tries < 6) {
            tries++;
            if (type === 'image/png') {
              // PNG 无法调质量，先尝试转 JPEG
              type = 'image/jpeg';
              dataUrl = canvas.toDataURL(type, 0.85);
            } else {
              quality = Math.max(0.5, quality - 0.12);
              dataUrl = canvas.toDataURL(type, quality);
            }
          }
          if (dataUrl.length > MAX_BYTES) return cb({ ok: false, msg: '图片压缩后仍然过大，请换一张更简单的图片' });
          cb({ ok: true, dataUrl: dataUrl, w: size, h: size, bytes: dataUrl.length });
        } catch (e) {
          cb({ ok: false, msg: '图片处理失败：' + (e && e.message ? e.message : '未知错误') });
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- 选择器弹窗 ---------- */
  function openPicker() {
    var cur = current();
    var curPreset = cur.kind === 'preset' ? cur.preset.id : '';
    var curText = cur.kind === 'text' ? cur.text : (Store.state.avatar || '学');
    var presets = (window.PRESET_AVATARS || []).map(function (p) {
      return '<button class="av-opt' + (p.id === curPreset ? ' active' : '') + '" data-av-preset="' + p.id + '" title="' + esc(p.name) + '">' +
        '<span class="av-opt-emoji" style="background:' + p.grad + '">' + p.emoji + '</span>' +
        '<span class="av-opt-name">' + esc(p.name) + '</span></button>';
    }).join('');

    var htmlStr =
      '<span class="modal-icon">🖼️</span>' +
      '<h3>更换头像</h3>' +
      '<p style="font-size:13px;color:var(--text-3)">文字头像、预设头像、上传图片三种形态随时切换。图片只保存在本机。</p>' +
      '<div class="av-section-title">文字头像 <span>用一个或两个字作为头像，随时可改</span></div>' +
      '<div class="av-text-row">' +
        '<button class="av-text-opt' + (cur.kind === 'text' ? ' active' : '') + '" id="avUseText" title="使用文字头像">' +
          '<span class="av-text-preview" id="avTextPreview">' + esc(curText) + '</span>' +
          '<span class="av-opt-name">使用文字头像</span>' +
        '</button>' +
        '<div class="av-text-edit">' +
          '<input type="text" id="avTextInput" value="' + esc(curText) + '" placeholder="1-2 个字" aria-label="头像文字">' +
          '<button class="btn soft small" id="avTextApply">应用</button>' +
        '</div>' +
      '</div>' +
      '<div class="av-section-title">预设头像 <span>点一下立即生效</span></div>' +
      '<div class="av-grid">' + presets + '</div>' +
      '<div class="av-section-title">上传自定义头像 <span>自动裁成正方形并压缩到 256×256</span></div>' +
      '<div class="av-upload-row">' +
        '<input type="file" id="avFile" accept="image/png,image/jpeg,image/gif,image/webp" style="display:none">' +
        '<button class="btn soft small" id="avPickBtn">📁 选择图片…</button>' +
        '<span class="av-upload-hint" id="avUploadHint">支持 jpg / png / gif / webp，最大 12 MB</span>' +
      '</div>' +
      '<div class="modal-actions">' +
        '<button class="btn ghost small" id="avClose">关闭</button>' +
      '</div>';

    UI.openModal(htmlStr);

    var box = document.getElementById('modalBox');
    var textInput = document.getElementById('avTextInput');
    var textPreview = document.getElementById('avTextPreview');
    var useTextBtn = document.getElementById('avUseText');

    function syncPreview() {
      var v = String(textInput.value || '').trim();
      textPreview.textContent = v ? sliceChars(v, 2) : curText;
    }
    textInput.addEventListener('input', syncPreview);
    textInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); applyText(); }
    });

    function applyText() {
      var v = String(textInput.value || '').trim();
      if (!v) {
        UI.toast('请先输入 1-2 个字', 'err', '!');
        textInput.focus();
        return;
      }
      var r = Store.setAvatarText(v);
      if (!r || r.ok === false) {
        UI.toast((r && r.msg) || '设置失败', 'err', '!');
        return;
      }
      UI.closeModal();
      refresh();
      if (window.App && App.refreshChrome) App.refreshChrome();
      UI.toast('已切换为文字头像「' + sliceChars(v, 2) + '」', 'ok', '✓');
    }

    /* 整块「使用文字头像」按钮：输入框为空时先提示输入，有内容则直接应用；
       输入框里已有内容时直接应用当前文字，保证任何时候都能切回文字头像 */
    useTextBtn.onclick = function () { applyText(); };
    document.getElementById('avTextApply').onclick = function (e) { e.stopPropagation(); applyText(); };

    box.querySelectorAll('[data-av-preset]').forEach(function (btn) {
      btn.onclick = function () {
        Store.setAvatarPreset(btn.getAttribute('data-av-preset'));
        UI.closeModal();
        refresh();
        if (window.App && App.refreshChrome) App.refreshChrome();
        UI.toast('头像已更换', 'ok', '✓');
      };
    });

    var fileInput = document.getElementById('avFile');
    var hint = document.getElementById('avUploadHint');
    document.getElementById('avPickBtn').onclick = function () { fileInput.click(); };
    document.getElementById('avClose').onclick = UI.closeModal;
    fileInput.onchange = function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      hint.textContent = '正在处理图片…';
      processFile(f, function (r) {
        if (!r.ok) {
          hint.textContent = r.msg;
          hint.className = 'av-upload-hint err';
          UI.toast(r.msg, 'err', '!');
          return;
        }
        Store.setAvatarImage(r.dataUrl);
        UI.closeModal();
        refresh();
        if (window.App && App.refreshChrome) App.refreshChrome();
        UI.toast('自定义头像已更新（' + Math.round(r.bytes / 1024) + ' KB）', 'ok', '✓');
      });
    };
    document.getElementById('modalMask').onclick = function (e) {
      if (e.target === document.getElementById('modalMask')) UI.closeModal();
    };
  }

  window.Avatar = {
    current: current,
    html: html,
    refresh: refresh,
    processFile: processFile,
    openPicker: openPicker
  };
})();
