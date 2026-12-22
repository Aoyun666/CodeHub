/* ================= CodeHub 预设头像（离线内置，不依赖网络图片） =================
 * 每个预设头像 = 渐变底色 + 一个图形符号，按 id 存进本地状态即可复原。
 */
window.PRESET_AVATARS = [
  { id: 'cat',     name: '代码猫',   emoji: '🐱', grad: 'linear-gradient(135deg,#ff9a3c,#ff5f6d)' },
  { id: 'fox',     name: '小狐狸',   emoji: '🦊', grad: 'linear-gradient(135deg,#ff8a3d,#e0442b)' },
  { id: 'panda',   name: '熊猫',     emoji: '🐼', grad: 'linear-gradient(135deg,#4b5563,#111827)' },
  { id: 'penguin', name: '企鹅',     emoji: '🐧', grad: 'linear-gradient(135deg,#2b6cb0,#1a365d)' },
  { id: 'robot',   name: '机器人',   emoji: '🤖', grad: 'linear-gradient(135deg,#5b8def,#22d3ee)' },
  { id: 'rocket',  name: '火箭',     emoji: '🚀', grad: 'linear-gradient(135deg,#6d5dfc,#3b82f6)' },
  { id: 'dragon',  name: '小龙',     emoji: '🐲', grad: 'linear-gradient(135deg,#16a34a,#065f46)' },
  { id: 'octopus', name: '章鱼',     emoji: '🐙', grad: 'linear-gradient(135deg,#a855f7,#6d28d9)' },
  { id: 'owl',     name: '猫头鹰',   emoji: '🦉', grad: 'linear-gradient(135deg,#8b6f47,#4a3520)' },
  { id: 'coffee',  name: '咖啡续命', emoji: '☕', grad: 'linear-gradient(135deg,#b45309,#78350f)' },
  { id: 'star',    name: '星辰',     emoji: '🌟', grad: 'linear-gradient(135deg,#f59e0b,#ec4899)' },
  { id: 'alien',   name: '外星人',   emoji: '👾', grad: 'linear-gradient(135deg,#22c55e,#0ea5e9)' }
];

window.PresetAvatar = {
  byId: function (id) {
    var list = window.PRESET_AVATARS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
};
