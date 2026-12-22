/* ================= CodeHub 皮肤系统（四季 / 传统节日 / 圣诞） =================
 * 每套皮肤包含 light / dark 两套配色，由 tokens() 统一展开为 CSS 变量，
 * 直接写到 <html> 的行内样式上，覆盖 app.css 中的默认变量。
 * 颜色全部为 #rrggbb，soft / glow 等半透明色由 rgba() 现场计算。
 */
(function () {
  'use strict';

  function parseHex(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (h.length !== 6) return [0, 0, 0];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgba(hex, a) {
    var c = parseHex(hex);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }
  function mix(hexA, hexB, w) {
    var a = parseHex(hexA), b = parseHex(hexB), out = [];
    for (var i = 0; i < 3; i++) out.push(Math.round(a[i] * (1 - w) + b[i] * w));
    return '#' + out.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }

  /* ---------- 对比度自检：把文字色自动压深/提亮，保证可读性 ---------- */
  function channelLum(v) {
    var c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function luminance(hex) {
    var c = parseHex(hex);
    return 0.2126 * channelLum(c[0]) + 0.7152 * channelLum(c[1]) + 0.0722 * channelLum(c[2]);
  }
  function contrast(fg, bg) {
    var a = luminance(fg), b = luminance(bg);
    var hi = Math.max(a, b), lo = Math.min(a, b);
    return (hi + 0.05) / (lo + 0.05);
  }
  /* 逐级向黑（浅色模式）或向白（深色模式）靠拢，直到对比度达标；最多 20 级 */
  function readable(fg, bg, min, dark) {
    var cur = fg;
    for (var i = 0; i < 20 && contrast(cur, bg) < min; i++) {
      cur = mix(cur, dark ? '#ffffff' : '#000000', 0.06);
    }
    return cur;
  }
  function esc(s) { return window.UI ? window.UI.esc(s) : String(s == null ? '' : s); }

  /* ---------- 皮肤定义 ----------
   * 字段：bg / panel / panel2 / panel3 / border / borderStrong / text / text2 / text3 / muted
   *       primary / primary2 / accent / hero[3] / shop[3] / ringEnd / gold(可选) / deco(可选)
   * dark 未给出的 hero / shop / deco 自动沿用 light 的值。
   */
  var SKINS = [
    {
      id: 'default', name: '默认 · 星云紫', emoji: '✨', group: '基础', desc: '紫蓝渐变，经典外观',
      light: {
        bg: '#f4f6fb', panel: '#ffffff', panel2: '#f7f8fc', panel3: '#eef1f8',
        border: '#e3e7f0', borderStrong: '#cfd6e6',
        text: '#171a24', text2: '#4a5165', text3: '#6d7488', muted: '#8a91a5',
        primary: '#6c5ce7', primary2: '#8b7cff', accent: '#00b8d9',
        hero: ['#5b4bd6', '#7c6cf0', '#1fb6d6'], shop: ['#f5a623', '#ff7a59', '#e5487d'],
        ringEnd: '#4aa8e8', deco: ''
      },
      dark: {
        bg: '#0d1018', panel: '#151a26', panel2: '#1a2030', panel3: '#202739',
        border: '#252d40', borderStrong: '#33405c',
        text: '#eef1f8', text2: '#b8c0d4', text3: '#98a2ba', muted: '#7f8aa3',
        primary: '#8b7cff', primary2: '#a99cff', accent: '#22d3ee'
      }
    },
    {
      id: 'spring', name: '春 · 樱语', emoji: '🌸', group: '四季', desc: '樱花粉与嫩芽绿',
      light: {
        bg: '#fdf5f9', panel: '#ffffff', panel2: '#fbf1f6', panel3: '#f6e6ee',
        border: '#f2dfe8', borderStrong: '#e6c6d6',
        text: '#2a1a24', text2: '#5c4351', text3: '#7d6272', muted: '#a08a98',
        primary: '#c93b85', primary2: '#e8609f', accent: '#1f9e86',
        hero: ['#c93b85', '#e8609f', '#2fb59a'], shop: ['#e0559a', '#f07ab8', '#8f7ae8'],
        ringEnd: '#2fb59a', deco: '🌸'
      },
      dark: {
        bg: '#170f16', panel: '#211722', panel2: '#271b28', panel3: '#322232',
        border: '#3a2a3c', borderStrong: '#4d3850',
        text: '#f8eef4', text2: '#d6bfd0', text3: '#b39daf', muted: '#907d8d',
        primary: '#f07ab8', primary2: '#ff9fd0', accent: '#4fd6bd'
      }
    },
    {
      id: 'summer', name: '夏 · 碧海', emoji: '🌊', group: '四季', desc: '海蓝、晴空与阳光',
      light: {
        bg: '#f0fafb', panel: '#ffffff', panel2: '#f0f9fb', panel3: '#e2f2f6',
        border: '#d8ecf1', borderStrong: '#b9dbe5',
        text: '#0e2230', text2: '#3a5568', text3: '#557182', muted: '#7b93a2',
        primary: '#0a86b8', primary2: '#22b0e0', accent: '#f59e0b',
        hero: ['#0b7cb4', '#1f9ecf', '#2fc7b4'], shop: ['#ffb020', '#ff7a59', '#ff5f8f'],
        ringEnd: '#2fc7b4', deco: '🌊'
      },
      dark: {
        bg: '#07141b', panel: '#0f2029', panel2: '#132832', panel3: '#1a333f',
        border: '#1f3d4a', borderStrong: '#2c5666',
        text: '#e6f6fb', text2: '#b3d3de', text3: '#8fb4c2', muted: '#6f95a3',
        primary: '#35c2ee', primary2: '#6fd8f7', accent: '#fbbf24'
      }
    },
    {
      id: 'autumn', name: '秋 · 枫丹', emoji: '🍁', group: '四季', desc: '枫红与暖阳金',
      light: {
        bg: '#fdf6ef', panel: '#fffdfb', panel2: '#fbf3ea', panel3: '#f5e8da',
        border: '#f0e0cf', borderStrong: '#e0c6ab',
        text: '#2b1a10', text2: '#5e4433', text3: '#7d6350', muted: '#a08a76',
        primary: '#b8501a', primary2: '#dd7530', accent: '#b08a00',
        hero: ['#b84a12', '#e0762a', '#f2b13c'], shop: ['#c2571a', '#e07b32', '#f0a53a'],
        ringEnd: '#f2b13c', deco: '🍁'
      },
      dark: {
        bg: '#170f0a', panel: '#221710', panel2: '#291c14', panel3: '#33251a',
        border: '#3c2c1e', borderStrong: '#55402d',
        text: '#f8efe6', text2: '#d9c3ae', text3: '#b59e88', muted: '#907c68',
        primary: '#e8894a', primary2: '#f5a768', accent: '#d9b04a'
      }
    },
    {
      id: 'winter', name: '冬 · 霜雪', emoji: '❄️', group: '四季', desc: '冰蓝与雪白',
      light: {
        bg: '#f2f7fd', panel: '#ffffff', panel2: '#f2f7fc', panel3: '#e6eff8',
        border: '#dbe7f3', borderStrong: '#c0d4e8',
        text: '#10202e', text2: '#3c5366', text3: '#5a7285', muted: '#8096a8',
        primary: '#2f74b8', primary2: '#5a9fdc', accent: '#3aa8c4',
        hero: ['#2f6fb0', '#4d94d1', '#6fc3e8'], shop: ['#3b82c4', '#5fa8dd', '#8fc6ec'],
        ringEnd: '#6fc3e8', deco: '❄️'
      },
      dark: {
        bg: '#0a1119', panel: '#101a25', panel2: '#152230', panel3: '#1c2c3d',
        border: '#22364a', borderStrong: '#30495f',
        text: '#e9f3fb', text2: '#b6cade', text3: '#93a9bd', muted: '#74899c',
        primary: '#62a8e0', primary2: '#8cc6f0', accent: '#5ec8d8'
      }
    },
    {
      id: 'springfestival', name: '春节 · 朱红', emoji: '🧨', group: '传统节日', desc: '中国红配鎏金',
      light: {
        bg: '#fff5f2', panel: '#ffffff', panel2: '#fff1ec', panel3: '#fbe3da',
        border: '#f6d8cd', borderStrong: '#eab9a8',
        text: '#2c1210', text2: '#6a3a33', text3: '#8a574e', muted: '#a97b73',
        primary: '#c21b13', primary2: '#e23a2c', accent: '#d99a1a', gold: '#c08a10',
        hero: ['#c21b13', '#e23a2c', '#f0a020'], shop: ['#c21b13', '#e0563a', '#f0b23a'],
        ringEnd: '#f0a020', deco: '🧨'
      },
      dark: {
        bg: '#170a09', panel: '#211110', panel2: '#2a1614', panel3: '#351c19',
        border: '#3d211d', borderStrong: '#57302a',
        text: '#fdeeea', text2: '#e0c2bb', text3: '#bd9b93', muted: '#9a7b73',
        primary: '#f0463a', primary2: '#ff6f5f', accent: '#f0b23a', gold: '#f0b23a'
      }
    },
    {
      id: 'lantern', name: '元宵 · 灯彩', emoji: '🏮', group: '传统节日', desc: '灯火暖橙与糖金色',
      light: {
        bg: '#fff7f0', panel: '#ffffff', panel2: '#fff3e8', panel3: '#fbe7d6',
        border: '#f6ddc8', borderStrong: '#e9c3a3',
        text: '#2b1a0f', text2: '#6b4a33', text3: '#87644a', muted: '#a5856b',
        primary: '#c9501a', primary2: '#ef7c3c', accent: '#d9a400', gold: '#c08a10',
        hero: ['#c9481a', '#e56a26', '#f7c948'], shop: ['#c9501a', '#ef7c3c', '#f7c948'],
        ringEnd: '#f7c948', deco: '🏮'
      },
      dark: {
        bg: '#170e08', panel: '#21150d', panel2: '#2a1b11', panel3: '#352216',
        border: '#3d271a', borderStrong: '#573a28',
        text: '#fdf1e5', text2: '#e0c6ad', text3: '#bd9f84', muted: '#9a8168',
        primary: '#f58443', primary2: '#ffa468', accent: '#f7c948', gold: '#f7c948'
      }
    },
    {
      id: 'qingming', name: '清明 · 青雨', emoji: '🌿', group: '传统节日', desc: '新绿与细雨青',
      light: {
        bg: '#f2f8f3', panel: '#ffffff', panel2: '#f1f7f2', panel3: '#e4efe6',
        border: '#d8e8dc', borderStrong: '#b9d5c1',
        text: '#12241a', text2: '#3c5747', text3: '#577363', muted: '#7e9486',
        primary: '#2a8354', primary2: '#45a877', accent: '#4f8fc8',
        hero: ['#2b7d52', '#42996c', '#6fa8d6'], shop: ['#2a8354', '#45a877', '#7fc49a'],
        ringEnd: '#6fa8d6', deco: '🌿'
      },
      dark: {
        bg: '#0a1410', panel: '#101d17', panel2: '#14251d', panel3: '#1b3026',
        border: '#213b2e', borderStrong: '#2f5442',
        text: '#e8f4ec', text2: '#b6d0c0', text3: '#92ad9c', muted: '#748d7f',
        primary: '#4fb37a', primary2: '#7acb9c', accent: '#7fb4e0'
      }
    },
    {
      id: 'dragonboat', name: '端午 · 粽青', emoji: '🐉', group: '传统节日', desc: '粽叶青与龙舟金',
      light: {
        bg: '#f3f8f0', panel: '#ffffff', panel2: '#f0f6ec', panel3: '#e2eede',
        border: '#d6e6d0', borderStrong: '#b7d2ae',
        text: '#14220f', text2: '#3d5533', text3: '#567048', muted: '#7e9276',
        primary: '#34822a', primary2: '#58a845', accent: '#c08a1e', gold: '#b8860b',
        hero: ['#2f7a22', '#4a9c33', '#d0a03a'], shop: ['#34822a', '#58a845', '#c9a13a'],
        ringEnd: '#d0a03a', deco: '🐉'
      },
      dark: {
        bg: '#0b140a', panel: '#111d10', panel2: '#162514', panel3: '#1d301a',
        border: '#243a20', borderStrong: '#345430',
        text: '#ecf5e8', text2: '#bcd2b3', text3: '#98b08f', muted: '#7a9073',
        primary: '#63b04a', primary2: '#86cb6c', accent: '#d9b04a', gold: '#d9b04a'
      }
    },
    {
      id: 'qixi', name: '七夕 · 星河', emoji: '💫', group: '传统节日', desc: '银河紫与鹊桥粉',
      light: {
        bg: '#f5f2fb', panel: '#ffffff', panel2: '#f4f1fb', panel3: '#ebe6f7',
        border: '#e2dbf3', borderStrong: '#cabfe8',
        text: '#1a1430', text2: '#4a4166', text3: '#655c80', muted: '#877ea2',
        primary: '#5f3fd0', primary2: '#8b5ce8', accent: '#c93b8f',
        hero: ['#4a2e9e', '#7b52d9', '#e070b0'], shop: ['#7b52d9', '#b06be8', '#f08fc0'],
        ringEnd: '#e070b0', deco: '💫'
      },
      dark: {
        bg: '#0a0818', panel: '#14112a', panel2: '#191535', panel3: '#221c44',
        border: '#2a2352', borderStrong: '#3d3470',
        text: '#ece9fb', text2: '#bdb6de', text3: '#9a93c0', muted: '#7c76a3',
        primary: '#9b6bf0', primary2: '#b98cff', accent: '#f07ac0'
      }
    },
    {
      id: 'midautumn', name: '中秋 · 月华', emoji: '🌕', group: '传统节日', desc: '月夜蓝与桂花金',
      light: {
        bg: '#f7f6f0', panel: '#ffffff', panel2: '#f6f5ee', panel3: '#eeece0',
        border: '#e5e2d2', borderStrong: '#cfc9ae',
        text: '#1c1a12', text2: '#4c4733', text3: '#66604a', muted: '#8a846c',
        primary: '#8f6412', primary2: '#c1902c', accent: '#3f6bb5', gold: '#a8761a',
        hero: ['#2c3e73', '#4a63a8', '#e0b04a'], shop: ['#a8761a', '#d1a13a', '#f0cf7a'],
        ringEnd: '#e0b04a', deco: '🌕'
      },
      dark: {
        bg: '#080b16', panel: '#0f1424', panel2: '#141a2d', panel3: '#1b2338',
        border: '#222c45', borderStrong: '#33405f',
        text: '#eef1fb', text2: '#bcc5dd', text3: '#99a3bd', muted: '#7b859e',
        primary: '#e0b04a', primary2: '#f5cd72', accent: '#7f9fe0', gold: '#e0b04a'
      }
    },
    {
      id: 'chongyang', name: '重阳 · 金菊', emoji: '🌼', group: '传统节日', desc: '金菊黄与茱萸红',
      light: {
        bg: '#fdf8ee', panel: '#fffdf8', panel2: '#fbf4e6', panel3: '#f4e9d2',
        border: '#eedfc4', borderStrong: '#dcc49b',
        text: '#2a1f0e', text2: '#5d4a2c', text3: '#7a6442', muted: '#998567',
        primary: '#9a6a08', primary2: '#d09a22', accent: '#a83f1c', gold: '#a8761a',
        hero: ['#9a6a08', '#c08a1e', '#c05a2a'], shop: ['#9a6a08', '#c08a1e', '#d9603a'],
        ringEnd: '#c95a2a', deco: '🌼'
      },
      dark: {
        bg: '#150f07', panel: '#1f160c', panel2: '#261b10', panel3: '#302316',
        border: '#38291a', borderStrong: '#523c26',
        text: '#fbf1e0', text2: '#dfc9a8', text3: '#bda586', muted: '#9a8468',
        primary: '#e3a52a', primary2: '#f5be55', accent: '#e0704a', gold: '#e3a52a'
      }
    },
    {
      id: 'christmas', name: '圣诞 · 雪夜', emoji: '🎄', group: '西方节日', desc: '松绿、暖红与金铃',
      light: {
        bg: '#f2f7f5', panel: '#ffffff', panel2: '#f0f6f4', panel3: '#e2ede9',
        border: '#d7e6e0', borderStrong: '#b6d2c7',
        text: '#0f211b', text2: '#3a5348', text3: '#547063', muted: '#7b9083',
        primary: '#b31527', primary2: '#e03545', accent: '#17804a', gold: '#c08a1e',
        hero: ['#146c3c', '#1f9a52', '#c1202f'], shop: ['#b31527', '#e05545', '#c9962a'],
        ringEnd: '#c9962a', deco: '🎄'
      },
      dark: {
        bg: '#08120f', panel: '#0e1a16', panel2: '#12211b', panel3: '#182c24',
        border: '#1e352c', borderStrong: '#2a4a3d',
        text: '#eaf5f0', text2: '#b7d0c5', text3: '#93ada1', muted: '#758d82',
        primary: '#f05664', primary2: '#ff7f8a', accent: '#34c06a', gold: '#e8b93a'
      }
    }
  ];

  function byId(id) {
    for (var i = 0; i < SKINS.length; i++) if (SKINS[i].id === id) return SKINS[i];
    return null;
  }

  function current() {
    var id = (window.Store && window.Store.state && window.Store.state.skin) || 'default';
    return byId(id) || SKINS[0];
  }

  /* ---------- 把一套皮肤展开为 CSS 变量表 ---------- */
  function tokensFor(id, dark) {
    var skin = byId(id) || SKINS[0];
    var m = dark ? skin.dark : skin.light;
    var lm = skin.light;
    var hero = m.hero || lm.hero;
    var shop = m.shop || lm.shop;
    var deco = (m.deco !== undefined ? m.deco : lm.deco) || '';
    var gold = m.gold || lm.gold || (dark ? '#ffc857' : '#f5a623');
    // 自检：金色、主色、强调色作为文字必须与面板底色拉开足够对比度，否则自动压深/提亮
    gold = readable(gold, m.panel, 3.2, dark);
    var primary = readable(m.primary, m.panel, 3.4, dark);
    var primary2 = readable(m.primary2, m.panel, 3.2, dark);
    var accent = readable(m.accent, m.panel, 3.0, dark);
    // 自检：渐变上的白字（首页主视觉、按钮、选中标签、商城横幅）每个色标都要够对比度，
    // 不够的色标自动压暗，避免浅色皮肤下出现“白字看不清”。
    var gradStops = [primary, primary2, accent].map(function (c) { return readable(c, '#ffffff', 3.05, false); });
    var heroSafe = hero.map(function (c) { return readable(c, '#ffffff', 3.05, false); });
    var shopSafe = shop.map(function (c) { return readable(c, '#ffffff', 3.05, false); });
    var ringEnd = m.ringEnd || lm.ringEnd;
    var ringSafe = [primary, ringEnd].map(function (c) { return readable(c, '#ffffff', 3.05, false); });

    return {
      '--bg': m.bg,
      '--bg-grad': 'radial-gradient(1200px 600px at 85% -10%, ' + rgba(m.primary, dark ? .22 : .16) +
        ' 0%, transparent 60%), radial-gradient(900px 500px at -10% 110%, ' + rgba(m.accent, dark ? .14 : .14) +
        ' 0%, transparent 55%), ' + m.bg,
      '--panel': m.panel,
      '--panel-2': m.panel2,
      '--panel-3': m.panel3,
      '--border': m.border,
      '--border-strong': m.borderStrong,
      '--text': m.text,
      '--text-2': m.text2,
      '--text-3': m.text3,
      '--muted': m.muted,
      '--primary': primary,
      '--primary-2': primary2,
      '--primary-soft': rgba(primary, dark ? .18 : .12),
      '--accent': accent,
      '--accent-soft': rgba(accent, dark ? .15 : .13),
      '--success': dark ? '#34d399' : '#12a150',
      '--success-soft': dark ? 'rgba(52,211,153,.14)' : '#e3f8ec',
      '--danger': dark ? '#ff6b6b' : '#e5484d',
      '--danger-soft': dark ? 'rgba(255,107,107,.14)' : '#fdeaea',
      '--warn': dark ? '#fbbf24' : '#d97706',
      '--warn-soft': dark ? 'rgba(251,191,36,.14)' : '#fdf0dc',
      '--gold': gold,
      '--gold-soft': rgba(gold, dark ? .14 : .16),
      '--grad': 'linear-gradient(135deg,' + gradStops[0] + ' 0%,' + gradStops[1] + ' 45%,' + gradStops[2] + ' 100%)',
      '--grad-soft': 'linear-gradient(135deg,' + rgba(primary, dark ? .22 : .12) + ' 0%,' + rgba(accent, dark ? .16 : .12) + ' 100%)',
      '--hero-grad': 'linear-gradient(120deg,' + heroSafe[0] + ' 0%,' + heroSafe[1] + ' 45%,' + heroSafe[2] + ' 100%)',
      '--hero-glow': rgba(heroSafe[0], .32),
      '--ring-grad': 'linear-gradient(135deg,' + ringSafe[0] + ',' + ringSafe[1] + ')',
      '--hero-btn-text': heroSafe[0],
      '--hero-btn-hover': mix(heroSafe[0], '#ffffff', .92),
      '--shop-grad': 'linear-gradient(120deg,' + shopSafe[0] + ' 0%,' + shopSafe[1] + ' 55%,' + shopSafe[2] + ' 100%)',
      '--shop-glow': rgba(shopSafe[0], .3),
      '--glow': rgba(m.primary, .28),
      '--glow-strong': rgba(m.primary, .38),
      '--logo-1': m.primary2,
      '--logo-2': m.accent,
      '--deco': deco ? '"' + deco + '"' : '""'
    };
  }

  var lastSet = null;

  function apply() {
    var root = document.documentElement;
    var skin = current();
    // 存了不存在的皮肤 id（或旧版本数据没有 skin 字段）时，纠正并写回存储，避免脏值一直留着
    if (window.Store && window.Store.state && window.Store.state.skin !== skin.id) {
      window.Store.setSkin(skin.id);
    }
    var dark = root.getAttribute('data-theme') === 'dark';
    var t = tokensFor(skin.id, dark);
    for (var k in t) {
      if (Object.prototype.hasOwnProperty.call(t, k)) root.style.setProperty(k, t[k]);
    }
    root.setAttribute('data-skin', skin.id);
    lastSet = skin.id;
    return skin.id;
  }

  function set(id) {
    var s = byId(id) || SKINS[0];
    if (window.Store && window.Store.state.skin !== s.id) window.Store.setSkin(s.id);
    apply();
    document.dispatchEvent(new CustomEvent('skin:change', { detail: { id: s.id } }));
    return s.id;
  }

  /* ---------- 渲染 ---------- */
  function heroBg(skin) {
    var h = skin.light.hero;
    return 'linear-gradient(120deg,' + h[0] + ' 0%,' + h[1] + ' 45%,' + h[2] + ' 100%)';
  }

  function cardHtml(skin, activeId) {
    return '<button class="skin-card' + (skin.id === activeId ? ' active' : '') + '" data-skin="' + skin.id + '" type="button" title="' + esc(skin.desc) + '">' +
      '<span class="skin-swatch" style="background:' + heroBg(skin) + '"><span class="skin-emoji">' + skin.emoji + '</span></span>' +
      '<span class="skin-name">' + esc(skin.name) + '</span>' +
      '<span class="skin-desc">' + esc(skin.desc) + '</span>' +
      '<span class="skin-check">✓</span>' +
      '</button>';
  }

  function pickerHtml() {
    var active = current().id;
    var groups = ['基础', '四季', '传统节日', '西方节日'];
    return groups.map(function (g) {
      var items = SKINS.filter(function (s) { return s.group === g; });
      if (!items.length) return '';
      return '<div class="skin-group"><div class="skin-group-title">' + g + '</div><div class="skin-grid">' +
        items.map(function (s) { return cardHtml(s, active); }).join('') + '</div></div>';
    }).join('');
  }

  function popHtml() {
    var active = current().id;
    return SKINS.map(function (s) {
      return '<button class="skin-chip' + (s.id === active ? ' active' : '') + '" data-skin="' + s.id + '" type="button">' +
        '<span class="chip-dot" style="background:' + heroBg(s) + '"></span>' +
        '<span class="chip-name">' + s.emoji + ' ' + esc(s.name) + '</span></button>';
    }).join('');
  }

  function bind(root) {
    if (!root) return;
    root.querySelectorAll('[data-skin]').forEach(function (btn) {
      btn.onclick = function () { set(btn.getAttribute('data-skin')); };
    });
  }

  window.Skins = {
    list: SKINS,
    byId: byId,
    current: current,
    tokensFor: tokensFor,
    apply: apply,
    set: set,
    pickerHtml: pickerHtml,
    popHtml: popHtml,
    bind: bind,
    lastSet: function () { return lastSet; }
  };
})();
