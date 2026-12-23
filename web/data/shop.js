/* ================= 积分商城数据 =================
 * type: life 生活奖励 / title 专属称号 / virtual 虚拟特权
 * limit: 1 表示只能兑换一次（拥有后不可重复兑换）
 */
window.SHOP_CATS = [
  { id: 'all', name: '全部' },
  { id: 'life', name: '生活奖励' },
  { id: 'title', name: '专属称号' },
  { id: 'virtual', name: '虚拟特权' }
];

window.SHOP_ITEMS = [
  /* ---------- 生活奖励：兑换后请自觉兑现 ---------- */
  { id: 'coffee', type: 'life', emoji: '☕', name: '咖啡一杯', desc: '学习累了给自己充充电，兑换后记得真的去泡一杯。', price: 120, limit: 0 },
  { id: 'rest15', type: 'life', emoji: '⏸️', name: '休息 15 分钟', desc: '理直气壮地休息一刻钟，站起来活动一下肩颈。', price: 60, limit: 0 },
  { id: 'snack', type: 'life', emoji: '🍰', name: '小零食一份', desc: '学习补给，甜度自选，补充脑力继续上路。', price: 150, limit: 0 },
  { id: 'game30', type: 'life', emoji: '🎮', name: '游戏时间 30 分钟', desc: '半小时快乐游戏时光，玩完记得回来继续学。', price: 180, limit: 0 },
  { id: 'movie', type: 'life', emoji: '🎬', name: '电影票一张', desc: '看一场想看的电影，奖励坚持学习的自己。', price: 600, limit: 0 },
  { id: 'book', type: 'life', emoji: '📚', name: '技术书籍一本', desc: '任选一本编程好书，把积分换成真正长在身上的知识。', price: 900, limit: 0 },
  { id: 'keyboard', type: 'life', emoji: '⌨️', name: '机械键盘', desc: '终极目标：一把心仪的机械键盘，敲代码的手感直接拉满。', price: 2000, limit: 1 },
  { id: 'gpu', type: 'life', emoji: '🖥️', name: '心愿硬件基金', desc: '攒够 3000 分，兑换一份硬件升级基金，给装备升个级（全站学满可得 3450 分）。', price: 3000, limit: 1 },

  /* ---------- 虚拟特权 ---------- */
  { id: 'avatar', type: 'virtual', emoji: '🖼️', name: '流光头像框', desc: '为头像加一圈流光金环，在侧边栏和个人主页都会显示。', price: 260, limit: 1 },
  { id: 'signature', type: 'virtual', emoji: '✍️', name: '个性签名', desc: '解锁个人签名栏，在个人主页昵称下方展示一句学习宣言。', price: 200, limit: 1 },
  { id: 'mystery', type: 'virtual', emoji: '🎁', name: '神秘盲盒', desc: '开启后随机返还 40 ~ 360 积分，可能是惊喜，也可能是安慰。', price: 200, limit: 0 },

  /* ---------- 专属称号：兑换后可在「我的」里佩戴 ---------- */
  { id: 'title', type: 'title', title: '卷王', emoji: '👑', name: '专属称号「卷王」', desc: '最高等级的称号，只有把学习当成习惯的人才配得上。', price: 2500, limit: 1 },
  { id: 'title-grind', type: 'title', title: '肝帝', emoji: '🔥', name: '专属称号「肝帝」', desc: '熬夜刷题、通宵调试都不在话下，肝到天亮也不喊累。', price: 1600, limit: 1 },
  { id: 'title-arch', type: 'title', title: '架构师预备役', emoji: '🏗️', name: '专属称号「架构师预备役」', desc: '已经开始思考系统怎么拆分、模块怎么解耦。', price: 1400, limit: 1 },
  { id: 'title-fullstack', type: 'title', title: '全栈新星', emoji: '🌟', name: '专属称号「全栈新星」', desc: '前后端都想学，五门语言一个都不想落下。', price: 1100, limit: 1 },
  { id: 'title-bug', type: 'title', title: 'BUG 终结者', emoji: '🛡️', name: '专属称号「BUG 终结者」', desc: '再隐蔽的 bug 也逃不过你的眼睛，报错就是线索。', price: 900, limit: 1 },
  { id: 'title-quiz', type: 'title', title: '刷题狂魔', emoji: '📝', name: '专属称号「刷题狂魔」', desc: '课后习题一道都不放过，全对才是正常操作。', price: 800, limit: 1 },
  { id: 'title-algo', type: 'title', title: '算法学徒', emoji: '🧮', name: '专属称号「算法学徒」', desc: '开始琢磨时间复杂度和空间复杂度的那批人。', price: 700, limit: 1 },
  { id: 'title-poet', type: 'title', title: '代码诗人', emoji: '🪶', name: '专属称号「代码诗人」', desc: '变量命名工整，注释写得比代码还漂亮。', price: 600, limit: 1 },
  { id: 'title-keys', type: 'title', title: '键指如飞', emoji: '⚡', name: '专属称号「键指如飞」', desc: '盲打速度飞快，思路跟上手速，代码一气呵成。', price: 500, limit: 1 },
  { id: 'title-night', type: 'title', title: '夜猫子', emoji: '🌙', name: '专属称号「夜猫子」', desc: '白天上课上班，深夜才是写代码的主场。', price: 450, limit: 1 }
];
