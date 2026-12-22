/* ================= Git 版本控制 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.git = {
  id: 'git',
  name: 'Git 版本控制',
  badge: 'GIT',
  group: 'other',
  cat: 'cs',
  desc: '从提交、分支到远程协作，掌握 Git 这一每个开发者都必须会的版本控制工具。',
  level: '计算机专业基础',
  chapters: [
    {
      id: 'git1', title: 'Git 简介与安装配置', duration: '13 分钟',
      intro: 'Git 是目前世界上最流行的分布式版本控制系统，Linux 内核、Android、几乎所有开源项目都用它管理代码。本章先理解 Git 的诞生背景和核心思想，再完成安装与首次配置。',
      content: [
        { t: 'h2', v: '为什么需要版本控制' },
        { t: 'p', v: '写代码时我们经常需要回到之前的某个版本：改坏了想撤销、想对比昨天和今天的区别、多人同时改同一个文件需要合并。如果只靠复制文件夹加日期命名，很快就会变成一堆无法管理的副本，版本控制工具正是为解决这些问题而生的。' },
        { t: 'ul', v: ['记录历史：每一次修改都有记录，可以随时查看、对比、回退到任意版本。', '多人协作：多个开发者可以同时修改同一项目，Git 能自动合并大部分修改。', '分支开发：可以开辟独立的分支尝试新功能，失败就丢弃，成功就合并回主线。', '备份与同步：代码推送到远程仓库，本地电脑坏了也不会丢失。'] },
        { t: 'h2', v: 'Git 的诞生与特点' },
        { t: 'p', v: 'Git 由 Linux 之父林纳斯·托瓦兹在 2005 年开发，最初是为了管理 Linux 内核代码。当时使用的商业版本控制工具不再免费，林纳斯便自己动手写了一个，目标就是速度快、完全分布式、能高效处理大项目。' },
        { t: 'table', head: ['对比项', '集中式（SVN）', '分布式（Git）'], rows: [['仓库位置', '只有服务器上有一份完整仓库', '每台电脑上都有完整仓库'], ['是否联网', '提交、查看历史都需要连接服务器', '大部分操作可以离线完成'], ['提交速度', '较慢，依赖网络', '极快，本地完成'], ['分支操作', '创建分支开销大，不够灵活', '分支极轻量，创建切换几乎瞬时'], ['容错性', '服务器损坏则历史丢失', '任何一台克隆的仓库都可以恢复完整历史']] },
        { t: 'h2', v: 'Git 的核心工作区域' },
        { t: 'p', v: '理解 Git 的关键是理解它的三个工作区域和文件的几种状态。工作区是你实际编辑文件的地方；暂存区是一个索引文件，用来暂存下一次要提交的修改；仓库是 Git 保存所有提交历史的地方。' },
        { t: 'code', lang: 'bash', label: '三个工作区域与文件流转', v: '工作区（Working Directory）    你看到的项目文件夹\n   |\n   |  git add 把修改加入暂存区\n   v\n暂存区（Stage / Index）         .git/index\n   |\n   |  git commit 把暂存区内容提交为一次记录\n   v\n本地仓库（Repository）          .git 目录\n   |\n   |  git push 推送到远程\n   v\n远程仓库（Remote）              如 GitHub、Gitee\n\n对应文件状态：\n  未跟踪 Untracked -> 已暂存 Staged -> 已提交 Committed\n  修改了已提交的文件 -> 已修改 Modified' },
        { t: 'img', src: 'img/git/git-areas.png', alt: '工作区、暂存区、Git 仓库三个区域', cap: '工作区、暂存区、Git 仓库三个区域' },
        { t: 'h2', v: '安装 Git' },
        { t: 'code', lang: 'bash', label: '各平台安装方式', v: '# Windows：到 git-scm.com 下载安装包，一路下一步即可\n# 安装后可以在开始菜单找到 Git Bash\n\n# Ubuntu / Debian 系统\nsudo apt update\nsudo apt install git -y\n\n# CentOS / Rocky 系统\nsudo yum install git -y\n\n# macOS（已安装 Homebrew 时）\nbrew install git\n\n# 验证安装是否成功\ngit --version' },
        { t: 'h2', v: '首次配置' },
        { t: 'p', v: '安装完成后必须配置用户名和邮箱，因为每一次提交都会记录作者信息。可以配置全局级别（对当前用户所有仓库生效）或仓库级别（只对当前仓库生效）。' },
        { t: 'code', lang: 'bash', label: 'Git 配置命令', v: '# 配置全局用户名和邮箱\ngit config --global user.name "Zhang San"\ngit config --global user.email "zhangsan@example.com"\n\n# 查看所有配置\ngit config --list\n\n# 查看某个配置项\ngit config --global user.name\n\n# 配置默认编辑器为 VS Code\ngit config --global core.editor "code --wait"\n\n# 让 Git 正确处理中文文件名，避免显示乱码\ngit config --global core.quotepath false\n\n# 配置换行符处理方式\ngit config --global core.autocrlf input' },
        { t: 'table', head: ['配置层级', '参数', '作用范围'], rows: [['系统级', '--system', '所有用户的默认配置'], ['全局级', '--global', '当前用户的所有仓库'], ['仓库级', '--local', '当前仓库，会覆盖全局配置']] },
        { t: 'h2', v: '获取帮助与配置别名' },
        { t: 'code', lang: 'bash', label: '帮助与别名', v: '# 查看命令的详细帮助\ngit help commit\n\n# 查看命令的简要选项说明\ngit commit -h\n\n# 配置常用命令的简写别名\ngit config --global alias.st status\ngit config --global alias.co checkout\ngit config --global alias.br branch\ngit config --global alias.lg "log --oneline --graph --all"\n\n# 配置后可以这样用\ngit st\ngit lg' },
        { t: 'tip', v: '<b>小提示：</b>user.name 和 user.email 只影响提交记录中的作者信息，与登录 GitHub 的账号密码无关。但推送到 GitHub 时，邮箱最好与 GitHub 账号绑定，否则提交记录不会关联到你的头像和贡献图。' }
      ],
      quiz: [
        { q: '与 SVN 等集中式版本控制系统相比，Git 最显著的特点是？', options: ['只能在 Linux 上运行', '分布式，每台电脑上都有完整的仓库副本', '必须有网络才能提交代码', '不支持分支'], answer: 1, explain: 'Git 是分布式版本控制系统，每个克隆都是完整仓库，提交、查看历史等操作都可以离线完成。' },
        { q: '首次使用 Git 时，配置提交者信息应使用的命令是？', options: ['git config --global user.name "张三"', 'git init --user "张三"', 'git commit --author "张三"', 'git login --name "张三"'], answer: 0, explain: '用 git config 配合 --global 参数配置全局用户名，同理还需配置 user.email。' },
        { q: 'Git 中把工作区的修改放入暂存区，应使用哪个命令？', options: ['git commit', 'git add', 'git push', 'git checkout'], answer: 1, explain: 'git add 把工作区修改加入暂存区，git commit 把暂存区内容提交到本地仓库，git push 推送到远程仓库。' }
      ]
    },
    {
      id: 'git2', title: 'Git 基本工作流', duration: '16 分钟',
      intro: '日常使用 Git 最常见的操作就是一个循环：修改文件、加入暂存区、提交到本地仓库。本章通过一个完整的项目演练，讲解 init、status、add、commit、log 等核心命令，以及查看差异和撤销修改的技巧。',
      content: [
        { t: 'h2', v: '初始化与克隆仓库' },
        { t: 'p', v: '有两种方式获得一个 Git 仓库：一是在现有项目目录中执行 git init 新建一个仓库；二是用 git clone 从远程仓库完整复制一份到本地。前者常见于新项目，后者常见于参与已有项目。' },
        { t: 'code', lang: 'bash', label: '初始化仓库', v: '# 创建并进入项目目录\nmkdir myproject\ncd myproject\n\n# 初始化仓库，会在当前目录生成隐藏的 .git 目录\ngit init\n\n# 查看生成的结果\nls -a\n\n# 克隆远程仓库到本地\ngit clone https://github.com/example/demo.git\n\n# 克隆并指定本地目录名\ngit clone https://github.com/example/demo.git mydemo' },
        { t: 'p', v: '注意 .git 目录是 Git 的数据库，保存了所有版本历史、配置和分支信息。千万不要手动删除或修改里面的文件，删掉它仓库就没了；也不要把它加入版本控制。' },
        { t: 'h2', v: '查看状态与差异' },
        { t: 'p', v: 'git status 是最常用的命令，它会告诉你当前在哪个分支、哪些文件被修改、哪些已暂存、哪些还未被跟踪。建议养成每次操作前后都执行一次的习惯，能避免很多误操作。' },
        { t: 'code', lang: 'bash', label: 'status 与 diff', v: '# 查看仓库当前状态\ngit status\n\n# 简洁模式，一行显示一个文件的状态\ngit status -s\n\n# 查看工作区与暂存区的差异（已修改但未暂存的内容）\ngit diff\n\n# 查看暂存区与上次提交的差异（已暂存但未提交的内容）\ngit diff --staged\n\n# 查看某次提交与当前工作区的差异\ngit diff HEAD -- README.md' },
        { t: 'table', head: ['状态', '含义'], rows: [['Untracked', '未跟踪，新创建的文件还没有加入 Git 管理'], ['Modified', '已修改，文件在版本库中但内容发生了变化'], ['Staged', '已暂存，修改已通过 git add 放入暂存区'], ['Committed', '已提交，修改已经安全保存到本地仓库'], ['clean', '工作区干净，没有任何未提交的改动']] },
        { t: 'img', src: 'img/git/git-lifecycle.png', alt: '文件在未修改、已修改、已暂存、已提交之间的状态流转', cap: '文件在未修改、已修改、已暂存、已提交之间的状态流转' },
        { t: 'h2', v: '添加与提交' },
        { t: 'code', lang: 'bash', label: 'add 与 commit', v: '# 添加指定文件到暂存区\ngit add README.md\n\n# 添加当前目录下所有修改\ngit add .\n\n# 添加所有已跟踪文件的修改，包括删除\ngit add -u\n\n# 提交暂存区内容，-m 后面写提交说明\ngit commit -m "初始化项目结构"\n\n# 提交所有已跟踪文件的修改，跳过 add 步骤\ngit commit -am "修复登录按钮样式"\n\n# 修改最近一次提交的说明\ngit commit --amend -m "修正后的提交说明"' },
        { t: 'p', v: '提交说明非常重要，好的提交信息能让人一眼看懂这次改了什么。推荐采用“动词 + 对象”的简短写法，例如“添加用户注册接口”“修复首页轮播图不显示的问题”，不要写 update、fix 这种毫无信息量的内容。' },
        { t: 'img', src: 'img/git/git-commit-tree.png', alt: '一次提交保存一棵树对象，并指向父提交', cap: '一次提交保存一棵树对象，并指向父提交' },
        { t: 'h2', v: '查看提交历史' },
        { t: 'code', lang: 'bash', label: 'log 常用写法', v: '# 查看完整提交历史\ngit log\n\n# 每条提交只显示一行（提交号加说明）\ngit log --oneline\n\n# 以图形方式显示分支合并情况\ngit log --oneline --graph --all\n\n# 查看最近 3 条提交\ngit log -3\n\n# 查看某次提交的具体改动\ngit show a1b2c3d\n\n# 查看某个文件的修改历史\ngit log -p README.md\n\n# 查看是谁修改了某一行代码\ngit blame README.md' },
        { t: 'h2', v: '撤销与回退修改' },
        { t: 'p', v: 'Git 的撤销操作要区分三个区域，不同区域用不同命令：撤销工作区的修改用 git restore，撤销暂存区的修改也用 git restore，回退提交则用 git reset。新版 Git 推荐使用 restore 和 switch，取代旧的 checkout。' },
        { t: 'code', lang: 'bash', label: '撤销修改的三种情况', v: '# 情况一：修改了工作区文件，想放弃修改（未 add）\ngit restore README.md\n\n# 情况二：已经 add 到暂存区，想把它撤出暂存区\ngit restore --staged README.md\n\n# 情况三：已经 commit，想撤销这次提交但保留修改在暂存区\ngit reset --soft HEAD~1\n\n# 情况四：已经 commit，想撤销提交并保留修改在工作区\ngit reset HEAD~1\n\n# 情况五：已经 commit，想彻底丢弃这次提交的所有修改\ngit reset --hard HEAD~1\n\n# 注意：--hard 会永久丢弃未提交的改动，执行前请确认！' },
        { t: 'table', head: ['reset 参数', '对提交的影响', '对暂存区的影响', '对工作区的影响'], rows: [['--soft', '撤销提交', '保留在暂存区', '不变'], ['--mixed（默认）', '撤销提交', '清空暂存区', '不变'], ['--hard', '撤销提交', '清空暂存区', '全部丢弃，危险']] },
        { t: 'h2', v: '忽略不需要提交的文件' },
        { t: 'p', v: '有些文件不应该纳入版本控制，例如编译产物、依赖目录、IDE 配置、日志和密码配置文件。在项目根目录创建 .gitignore 文件，按行写下要忽略的路径模式即可。' },
        { t: 'code', lang: 'bash', label: '.gitignore 示例', v: '# 编译产物\n*.class\n*.o\n*.exe\nbuild/\ndist/\n\n# 依赖目录\nnode_modules/\nvenv/\n__pycache__/\n\n# 日志与临时文件\n*.log\ntmp/\n.DS_Store\n\n# IDE 配置\n.idea/\n.vscode/\n*.iml\n\n# 敏感信息\n.env\nconfig.local.js' },
        { t: 'ul', v: ['已提交到版本库的文件，之后再写进 .gitignore 不会生效，需要先用 git rm --cached 把它从版本库移除。', '.gitignore 本身是一个普通文件，应该被提交到仓库中，让团队所有成员共用同一份忽略规则。', '模式中斜杠结尾表示只忽略目录，星号是通配符，感叹号表示排除（不忽略）。', '可以用 git check-ignore -v 文件名 查看某条忽略规则是由哪一行生效的。'] },
        { t: 'tip', v: '<b>小提示：</b>提交前先 git status 看看暂存区里有什么，再用 git diff --staged 确认改动内容，最后 git commit。这个三步习惯可以避免把调试代码、临时文件、密钥信息误提交到仓库，是每个开发者都应该养成的规范。' }
      ],
      quiz: [
        { q: '执行 git reset --hard HEAD~1 会产生什么效果？', options: ['撤销上一次提交，修改保留在暂存区', '撤销上一次提交，修改保留在工作区', '撤销上一次提交，并彻底丢弃该次提交的修改', '删除整个仓库'], answer: 2, explain: '--hard 会同时重置暂存区和工作区，上一次提交的所有改动被永久丢弃；--soft 才保留在暂存区。' },
        { q: '要把已修改的 README.md 加入暂存区，应该使用哪个命令？', options: ['git commit README.md', 'git add README.md', 'git push README.md', 'git save README.md'], answer: 1, explain: 'git add 把工作区的修改放入暂存区，之后才能被 git commit 提交。' },
        { q: '关于 .gitignore 文件，下列说法正确的是？', options: ['.gitignore 不会被提交到仓库', '已经提交过的文件，写进 .gitignore 后会立即被忽略', '.gitignore 中的规则对项目所有成员生效，本身应该被提交', '.gitignore 只能忽略单个文件，不能使用通配符'], answer: 2, explain: '.gitignore 本身应被提交以便团队共享规则；它只对未跟踪的文件生效，已提交的文件需要先 git rm --cached 移除；它支持星号、问号等通配符。' }
      ]
    },
    {
      id: 'git3', title: '分支与合并', duration: '16 分钟',
      intro: '分支是 Git 最强大的特性，也是团队协作的基础。有了分支，你可以在不影响主线代码的前提下开发新功能、修复紧急 bug。本章讲解分支的创建与切换、合并的两种方式，以及冲突的解决方法。',
      content: [
        { t: 'h2', v: '分支的概念' },
        { t: 'p', v: '分支可以理解成一条独立的开发线。Git 的分支本质上只是一个指向某次提交的轻量级可变指针，所以创建和切换分支的成本几乎为零。每次提交时，当前分支的指针会自动向前移动。' },
        { t: 'code', lang: 'bash', label: '分支与提交的关系', v: '        C1 --- C2 --- C3  <-- master（主分支）\n                    \\\n                     C4 --- C5  <-- feature（功能分支）\n\n说明：\n- 每个字母代表一次提交（commit），包含完整快照\n- HEAD 是一个特殊指针，指向当前所在的分支\n- 创建分支只是新建一个指针，不会复制任何文件\n- 在 feature 分支上提交，只会移动 feature 指针，master 不受影响' },
        { t: 'img', src: 'img/git/git-branch-history.png', alt: '分支只是指向某次提交的可移动指针', cap: '分支只是指向某次提交的可移动指针' },
        { t: 'h2', v: '分支的基本操作' },
        { t: 'code', lang: 'bash', label: 'branch 与 switch', v: '# 查看本地分支，星号表示当前所在分支\ngit branch\n\n# 查看所有分支，包括远程分支\ngit branch -a\n\n# 创建新分支并立即切换过去（推荐）\ngit switch -c feature-login\n\n# 等价的老写法\ngit checkout -b feature-login\n\n# 切换到已有分支\ngit switch feature-login\n\n# 合并完成后删除已合并的分支\ngit branch -d feature-login\n\n# 强制删除未合并的分支\ngit branch -D feature-login\n\n# 查看已合并到当前分支的分支列表\ngit branch --merged' },
        { t: 'img', src: 'img/git/git-head-to-master.png', alt: 'HEAD 指向当前所在的分支', cap: 'HEAD 指向当前所在的分支' },
        { t: 'h2', v: '合并的两种方式' },
        { t: 'p', v: '把一个分支的修改整合到当前分支用 git merge。如果两个分支在分叉之后各自都有新的提交，Git 会创建一个新的合并提交把两条线连起来，称为三方合并。如果当前分支没有任何新提交，Git 只需把指针向前移动，称为快进合并。' },
        { t: 'code', lang: 'bash', label: '合并操作示例', v: '# 1. 切换到主分支\ngit switch main\n\n# 2. 把功能分支合并进来\ngit merge feature-login\n\n# 3. 快进合并：如果 main 在分叉后没有新提交\n#    Git 直接把 main 指针前移到 feature-login 的位置\n\n# 4. 三方合并：双方都有新提交，生成一个新的合并提交\n#    Git 会提示输入合并说明，保存即可\n\n# 5. 取消这次合并（发生冲突想放弃时）\ngit merge --abort' },
        { t: 'table', head: ['合并方式', '命令', '特点'], rows: [['快进合并', 'git merge 分支名', '主分支无新提交时，直接移动指针，历史是一条直线'], ['三方合并', 'git merge 分支名', '双方都有提交时生成合并提交，保留完整分支历史'], ['禁止快进', 'git merge --no-ff 分支名', '强制生成合并提交，能清晰看出曾经存在过一个分支'], ['变基合并', 'git rebase 分支名', '把当前分支的提交“搬”到目标分支之后，历史是一条直线，但会改写提交历史']] },
        { t: 'img', src: 'img/git/git-basic-merging.png', alt: '合并：把两个分支的提交历史汇到一起', cap: '合并：把两个分支的提交历史汇到一起' },
        { t: 'img', src: 'img/git/git-rebase.png', alt: '变基：把当前分支的提交逐个搬到目标分支之后', cap: '变基：把当前分支的提交逐个搬到目标分支之后' },
        { t: 'h2', v: '解决合并冲突' },
        { t: 'p', v: '当两个分支修改了同一个文件的同一处内容时，Git 无法自动决定保留哪一份，就会产生冲突。此时合并会中断，文件中会出现特殊标记标出冲突区域，需要你手动编辑文件解决冲突，然后重新提交。' },
        { t: 'code', lang: 'bash', label: '冲突文件的标记', v: '<<<<<<< HEAD\n当前分支（也就是你所在的分支）中的内容\n=======\n要合并进来的那个分支中的内容\n>>>>>>> feature-login\n\n# 冲突解决步骤：\n# 1. 打开冲突文件，删除 <<<<<<< 、======= 、>>>>>>> 这些标记\n# 2. 保留正确的内容（可以是其中一方，也可以是自己整合的新内容）\n# 3. 保存文件后重新加入暂存区\ngit add 冲突的文件\n\n# 4. 完成合并提交\ngit commit -m "合并 feature-login 分支并解决冲突"\n\n# 如果想放弃合并回到合并前的状态\ngit merge --abort\n\n# 查看冲突文件列表\ngit diff --name-only --diff-filter=U' },
        { t: 'ul', v: ['冲突并不可怕，它只是在提醒你两处修改需要人来决定取舍。', '解决冲突时建议对照两边的代码，理解各自的意图，而不是无脑选一边。', 'VS Code、IDEA 等编辑器都有冲突可视化工具，可以点击按钮选择使用当前更改或传入更改。', '如果冲突太多，可以先执行 git merge --abort 回到合并前的状态，重新梳理后再合并。'] },
        { t: 'h2', v: '临时保存现场：stash' },
        { t: 'p', v: '正在开发一个功能时，突然需要切换到其他分支修一个紧急 bug，但当前改动还没完成又不想提交。这时可以用 git stash 把当前修改临时保存起来，等处理完再恢复。' },
        { t: 'code', lang: 'bash', label: 'stash 常用操作', v: '# 把当前工作区和暂存区的修改保存到 stash\ngit stash\n\n# 保存时加上说明\ngit stash push -m "登录页面半成品"\n\n# 查看所有 stash 记录\ngit stash list\n\n# 恢复最近一次 stash 并删除该记录\ngit stash pop\n\n# 恢复指定 stash，但不删除记录\ngit stash apply stash@{0}\n\n# 删除指定 stash\ngit stash drop stash@{0}\n\n# 清空所有 stash\ngit stash clear' },
        { t: 'h2', v: '分支管理策略' },
        { t: 'ul', v: ['master / main：主分支，始终保持可发布、可运行的稳定状态。', 'develop：开发分支，日常开发的集成分支，功能完成后合并到这里。', 'feature 分支：从 develop 拉出，开发新功能，完成后合并回 develop 并删除。', 'hotfix 分支：从 main 拉出，用于紧急修复线上 bug，修复后合并回 main 和 develop。', 'release 分支：发布前准备的分支，用于测试、修 bug、更新版本号。'] },
        { t: 'tip', v: '<b>小提示：</b>养成“一功能一分支”的习惯，分支名用英文短横线连接，如 feature/user-login、fix/header-overflow。功能分支开发完成后要及时合并并删除，避免分支越积越多难以管理。主分支 main 上不要直接提交代码，所有修改都通过分支合并进入。' }
      ],
      quiz: [
        { q: '创建并立即切换到名为 feature-login 的新分支，正确的命令是？', options: ['git branch feature-login', 'git switch -c feature-login', 'git merge feature-login', 'git checkout feature-login'], answer: 1, explain: 'git switch -c 等价于老写法 git checkout -b，表示创建并切换；git branch 只创建不切换，git checkout 分支名只切换。' },
        { q: '合并分支时产生冲突，解决冲突后需要执行什么操作才能完成合并？', options: ['直接关闭编辑器即可', '执行 git add 把解决后的文件加入暂存区，再 git commit', '执行 git merge --abort 放弃合并', '执行 git reset --hard 重置仓库'], answer: 1, explain: '解决冲突后要把文件重新 git add 标记为已解决，然后 git commit 完成合并提交。' },
        { q: '想把当前未完成的修改临时保存起来，以便切换分支处理其他事情，应该使用？', options: ['git stash', 'git commit', 'git clean', 'git reset'], answer: 0, explain: 'git stash 把当前工作区和暂存区的修改临时存入栈中，之后可用 git stash pop 恢复。' }
      ]
    },
    {
      id: 'git4', title: '远程仓库与 GitHub', duration: '15 分钟',
      intro: '代码只有推送到远程仓库才能真正实现团队共享和异地备份。本章讲解如何关联远程仓库、推送与拉取代码、处理远程分支，以及使用 GitHub 参与开源协作的完整流程。',
      content: [
        { t: 'h2', v: '远程仓库的概念' },
        { t: 'p', v: '远程仓库是托管在服务器上的 Git 仓库，常见平台有 GitHub、GitLab、Gitee 等。本地仓库与远程仓库通过远程名（默认是 origin）和地址关联，本地的提交通过 push 推送到远程，远程的新提交通过 pull 拉取到本地。' },
        { t: 'code', lang: 'bash', label: '本地仓库与远程仓库的关系', v: '本地仓库                         远程仓库（origin）\n\n工作区 -> 暂存区 -> 本地仓库  --push-->  远程仓库\n                        <--fetch/pull--\n\n本地仓库中还有一份远程分支的“快照”：\n  origin/main 表示上次 fetch 时远程 main 分支所在的位置\n  它会在你执行 git fetch 或 git push 时更新\n\n常用命令：\n  git remote   查看、添加、删除远程仓库\n  git push     把本地提交推送到远程\n  git pull     拉取远程更新并合并到当前分支\n  git fetch    只拉取远程更新，不自动合并' },
        { t: 'h2', v: '配置 SSH 免密登录' },
        { t: 'p', v: '使用 HTTPS 地址推送每次都要输入账号密码，配置 SSH 密钥后可以免密推送，也更安全。基本步骤是本地生成密钥对，把公钥配置到 GitHub 账号中，然后使用 SSH 地址克隆仓库。' },
        { t: 'code', lang: 'bash', label: '生成并配置 SSH 密钥', v: '# 1. 生成密钥对，一路回车即可（可设置密码短语）\nssh-keygen -t rsa -b 4096 -C "zhangsan@example.com"\n\n# 2. 查看公钥内容并复制\ncat ~/.ssh/id_rsa.pub\n\n# 3. 登录 GitHub：Settings -> SSH and GPG keys -> New SSH key\n#    把公钥内容粘贴进去保存\n\n# 4. 测试连接是否成功\nssh -T git@github.com\n\n# 5. 使用 SSH 地址克隆仓库\ngit clone git@github.com:example/demo.git' },
        { t: 'h2', v: '关联、推送与拉取' },
        { t: 'code', lang: 'bash', label: '远程操作命令', v: '# 查看当前关联的远程仓库\ngit remote -v\n\n# 添加远程仓库，命名为 origin\ngit remote add origin https://github.com/example/demo.git\n\n# 修改远程仓库地址\ngit remote set-url origin git@github.com:example/demo.git\n\n# 删除远程仓库关联\ngit remote remove origin\n\n# 首次推送并关联上游分支\ngit push -u origin main\n\n# 之后只需简写\ngit push\n\n# 拉取远程更新并合并到当前分支\ngit pull\n\n# 只拉取远程更新，不自动合并\ngit fetch origin\n\n# 推送本地分支到远程并建立关联\ngit push -u origin feature-login' },
        { t: 'p', v: '参数 -u 表示把本地分支与远程分支关联起来，设置上游分支。设置之后执行 git push 和 git pull 时就不用再指定远程名和分支名，Git 会自动使用关联的分支。' },
        { t: 'table', head: ['命令', '作用'], rows: [['git clone 地址', '完整复制远程仓库到本地'], ['git remote -v', '查看已关联的远程仓库地址'], ['git push', '把本地提交推送到远程仓库'], ['git pull', '拉取远程更新并自动合并到当前分支'], ['git fetch', '只下载远程更新，不改变工作区'], ['git remote update', '更新所有远程仓库的分支引用']] },
        { t: 'img', src: 'img/git/git-remote-branches.png', alt: '远程分支：本地与远程仓库各自记录一份提交历史', cap: '远程分支：本地与远程仓库各自记录一份提交历史' },
        { t: 'h2', v: '多人协作流程' },
        { t: 'p', v: '团队协作的核心原则是：每次开始工作前先拉取最新代码，完成功能后推送自己的分支，通过合并请求由他人审查后合入主分支。这样可以最大程度减少冲突和相互覆盖。' },
        { t: 'code', lang: 'bash', label: '标准的协作流程', v: '# 1. 克隆仓库到本地\ngit clone git@github.com:team/project.git\ncd project\n\n# 2. 每天开始工作前，先同步主分支最新代码\ngit switch main\ngit pull origin main\n\n# 3. 基于最新代码创建自己的功能分支\ngit switch -c feature/user-profile\n\n# 4. 开发过程中频繁提交\ngit add .\ngit commit -m "添加用户资料页面"\n\n# 5. 开发完成后推送到远程\ngit push -u origin feature/user-profile\n\n# 6. 在 GitHub 上发起 Pull Request，请求合并到 main\n# 7. 评审通过后合并，删除远程功能分支\ngit push origin --delete feature/user-profile' },
        { t: 'img', src: 'img/git/git-centralized-workflow.png', alt: '集中式工作流：所有人提交到同一个共享仓库', cap: '集中式工作流：所有人提交到同一个共享仓库' },
        { t: 'h2', v: 'Fork 与 Pull Request' },
        { t: 'p', v: '参与开源项目时，通常没有目标仓库的直接写入权限，这时需要先 Fork（派生）一份到自己的账号下，修改后再通过 Pull Request 请求原仓库作者合并你的修改。这是 GitHub 上最重要的协作机制。' },
        { t: 'ul', v: ['Fork：把别人的仓库复制一份到自己账号下，自己拥有完全控制权。', 'Clone：把仓库下载到本地进行开发。', 'Push：把本地提交推送到自己的远程仓库（Fork 后的仓库）。', 'Pull Request：向原仓库发起合并请求，说明你改了什么、为什么改。', 'Code Review：原作者审查代码，提出修改意见，你继续提交直到满意后合并。', '同步上游：原仓库更新后，用 git remote add upstream 原仓库地址 添加，再 git fetch upstream 同步。'] },
        { t: 'code', lang: 'bash', label: 'Fork 后同步上游仓库', v: '# 添加上游仓库（原作者的仓库）\ngit remote add upstream https://github.com/original/project.git\n\n# 查看远程仓库列表，应该有 origin 和 upstream 两个\ngit remote -v\n\n# 拉取上游最新代码\ngit fetch upstream\n\n# 切换到本地主分支并合并上游更新\ngit switch main\ngit merge upstream/main\n\n# 推送到自己的远程仓库\ngit push origin main' },
        { t: 'tip', v: '<b>小提示：</b>git pull 等价于 git fetch 加 git merge。如果希望拉取后使用变基而不是合并，可以执行 git pull --rebase，这样能让提交历史保持一条干净的直线。如果 push 时被拒绝提示 “rejected”，通常是因为远程有你本地没有的新提交，先 git pull 同步再 push 即可。' }
      ],
      quiz: [
        { q: '把本地 main 分支首次推送到远程 origin 并建立关联，应该使用哪个命令？', options: ['git push', 'git push -u origin main', 'git remote add origin', 'git clone origin main'], answer: 1, explain: '首次推送需要指定远程名和分支名，-u 参数会建立上游分支关联，之后就可以直接使用 git push。' },
        { q: 'git pull 命令等价于哪两个命令的组合？', options: ['git fetch 与 git merge', 'git add 与 git commit', 'git clone 与 git push', 'git status 与 git diff'], answer: 0, explain: 'git pull 会先从远程拉取最新提交（fetch），再合并到当前分支（merge）。' },
        { q: '在 GitHub 上参与别人的开源项目但没有写入权限，正确的流程是？', options: ['直接把本地代码推送到原仓库', '先 Fork 到自己账号，修改后发起 Pull Request', '只能下载代码，无法贡献', '必须让原作者把仓库删除'], answer: 1, explain: '没有原仓库写权限时，需要 Fork 一份到自己账号下开发，完成后通过 Pull Request 请求原作者审查并合并。' }
      ]
    },
    {
      id: 'git5', title: '标签、回滚与协作规范', duration: '15 分钟',
      intro: '项目发布时需要给某个提交打上版本标记，出了问题需要能够快速回滚到稳定的版本，团队协作还需要统一的提交规范。本章讲解标签、版本回退、revert 与 reset 的区别，以及 Git Flow 等协作规范。',
      content: [
        { t: 'h2', v: '标签：标记发布版本' },
        { t: 'p', v: '标签是指向某次提交的固定引用，通常用来标记版本发布，如 v1.0.0。与分支不同，标签创建后不会移动。Git 支持轻量标签和附注标签，正式发布推荐使用带说明的附注标签。' },
        { t: 'code', lang: 'bash', label: 'tag 常用命令', v: '# 在当前提交上创建附注标签\ngit tag -a v1.0.0 -m "首个正式版本：支持用户注册与登录"\n\n# 创建轻量标签\ngit tag v1.0.0-beta\n\n# 查看所有标签\ngit tag\n\n# 查看某个标签的详细信息\ngit show v1.0.0\n\n# 给历史提交打标签\ngit tag -a v0.9.0 a1b2c3d -m "0.9 测试版本"\n\n# 推送单个标签到远程\ngit push origin v1.0.0\n\n# 推送所有标签\ngit push origin --tags\n\n# 删除本地标签\ngit tag -d v1.0.0\n\n# 删除远程标签\ngit push origin --delete v1.0.0' },
        { t: 'h2', v: '版本回退：reset 与 revert' },
        { t: 'p', v: '回滚有两种思路：git reset 是把分支指针直接挪到某个提交，后面的提交就像没发生过一样；git revert 是创建一个新的提交来抵消某次提交的修改，历史记录完整保留。已经推送到远程的提交，应该使用 revert 而不是 reset，因为 reset 会改写历史导致协作者无法同步。' },
        { t: 'code', lang: 'bash', label: '回滚操作', v: '# 查看提交历史，确定要回到哪个版本\ngit log --oneline\n\n# 方式一：reset，直接回退到指定提交（只适合本地未推送的提交）\ngit reset --hard a1b2c3d\n\n# 方式二：revert，撤销某次提交的修改，生成新提交（安全，推荐用于已推送）\ngit revert a1b2c3d\n\n# 撤销最近一次提交\ngit revert HEAD\n\n# 回退后又后悔了？用 reflog 找回\ngit reflog\ngit reset --hard HEAD@{2}' },
        { t: 'table', head: ['对比项', 'git reset', 'git revert'], rows: [['原理', '移动分支指针，丢弃后续提交', '创建新提交，抵消指定提交的修改'], ['历史记录', '被改写，后续提交消失', '保留完整，新增一条反向提交'], ['适用场景', '本地未推送的提交', '已经推送到远程的提交'], ['对协作者影响', '会破坏他人的仓库同步', '安全，不影响其他人'], ['是否可恢复', '可通过 reflog 找回（有时限）', '本身就在历史中，可再次 revert']] },
        { t: 'h2', v: 'reflog：找回丢失的提交' },
        { t: 'p', v: 'git reflog 记录了 HEAD 的每一次移动，包括被 reset 丢弃的提交。只要提交对象还在本地仓库中，就可以通过 reflog 找到它的哈希值再恢复回来，这是 Git 给误操作准备的安全网。' },
        { t: 'code', lang: 'bash', label: '用 reflog 恢复误删的提交', v: '# 查看所有 HEAD 移动记录\ngit reflog\n\n# 输出示例：\n# a1b2c3d HEAD@{0}: reset: moving to HEAD~2\n# 9f8e7d6 HEAD@{1}: commit: 添加支付功能\n# 5c4b3a2 HEAD@{2}: commit: 添加订单列表\n\n# 找到被误删的提交 9f8e7d6，恢复它\ngit reset --hard 9f8e7d6\n\n# 或者基于它新建一个分支，避免影响当前分支\ngit branch rescue 9f8e7d6' },
        { t: 'h2', v: '提交规范' },
        { t: 'p', v: '统一的提交规范能让日志一目了然，也便于自动生成发布说明。目前业界最流行的是 Conventional Commits 规范，格式为：类型(范围): 描述。' },
        { t: 'table', head: ['类型', '含义'], rows: [['feat', '新增功能'], ['fix', '修复 bug'], ['docs', '仅修改文档'], ['style', '不影响代码含义的格式调整'], ['refactor', '重构，既不是新增功能也不是修 bug'], ['perf', '性能优化'], ['test', '增加或修改测试'], ['chore', '构建过程或辅助工具的变动']] },
        { t: 'code', lang: 'bash', label: '提交信息示例', v: '# 规范写法\ngit commit -m "feat(auth): 添加手机号验证码登录功能"\ngit commit -m "fix(cart): 修复购物车数量超过库存时未提示的问题"\ngit commit -m "docs: 更新 README 中的部署说明"\ngit commit -m "refactor(order): 拆分订单服务中过长的结算方法"\n\n# 不推荐的写法\ngit commit -m "update"\ngit commit -m "改了点东西"\ngit commit -m "fix bug"' },
        { t: 'h2', v: 'Git Flow 协作模型' },
        { t: 'p', v: 'Git Flow 是一种经典的分支管理模型，它把分支分为主分支和辅助分支两类：main 保存正式发布版本，develop 作为日常开发集成分支，feature 用于开发功能，release 用于发布准备，hotfix 用于紧急修复线上问题。' },
        { t: 'code', lang: 'bash', label: 'Git Flow 分支流转', v: 'main      ●--------●--------------●  正式版本（打 tag）\n           \\      / \\            /\nrelease     ●----●   ●----------●    发布准备\n             \\      / \\        /\ndevelop   ●---●----●---●----●---●    日常开发\n           \\    /     \\      /\nfeature     ●--●       ●----●        功能开发\n\n说明：\n- feature 从 develop 拉出，完成后合并回 develop\n- release 从 develop 拉出，测试修复后合并到 main 和 develop\n- hotfix 从 main 拉出，修复后合并到 main 和 develop' },
        { t: 'ul', v: ['Git Flow 适合版本发布节奏明确的中大型项目，分支多、流程重。', 'GitHub Flow 更简单：只有 main 分支加功能分支，通过 Pull Request 合并，适合持续部署的互联网项目。', 'GitLab Flow 在 GitHub Flow 基础上增加了环境分支（预发、生产），适合多环境部署。', '小团队和个人项目不必照搬 Git Flow，选择简单清晰的流程并坚持执行更重要。'] },
        { t: 'tip', v: '<b>小提示：</b>记住一条黄金原则：已经推送到远程公共分支的提交，永远不要用 reset 改写历史，要用 revert 生成反向提交。另外，每次发布前打上带说明的标签（如 v1.2.0），将来线上出问题时可以快速切到对应版本排查。' }
      ],
      quiz: [
        { q: '要给当前提交创建一个带说明的附注标签 v1.0.0，正确的命令是？', options: ['git tag v1.0.0', 'git tag -a v1.0.0 -m "首个正式版本"', 'git branch v1.0.0', 'git commit -m "v1.0.0"'], answer: 1, explain: 'git tag -a 创建附注标签并用 -m 指定说明；git tag v1.0.0 创建的是没有说明的轻量标签。' },
        { q: '某个已经推送到远程 main 分支的提交有问题，需要撤销它，应该使用哪个命令？', options: ['git reset --hard HEAD~1', 'git revert 提交号', 'git branch -D main', 'git clean -fd'], answer: 1, explain: '已经推送到公共分支的提交不能用 reset 改写历史，应该用 revert 创建一个反向提交来抵消修改，历史完整且不影响他人。' },
        { q: '执行 git reset --hard 误删了几次提交，可以通过什么命令找回？', options: ['git log --oneline', 'git reflog', 'git status', 'git stash list'], answer: 1, explain: 'git reflog 记录了 HEAD 的每一次移动，可以找到被 reset 丢弃的提交哈希值，再用 git reset 或 git branch 恢复。' }
      ]
    }
  ]
};
