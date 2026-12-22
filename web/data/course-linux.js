/* ================= Linux 基础 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.linux = {
  id: 'linux',
  name: 'Linux 基础',
  badge: 'LNX',
  group: 'other',
  cat: 'cs',
  desc: '从目录结构到 Shell 脚本，掌握 Linux 服务器开发的必备命令与权限管理。',
  level: '计算机专业基础',
  chapters: [
    {
      id: 'linux1', title: 'Linux 简介与目录结构', duration: '14 分钟',
      intro: 'Linux 是一个自由开源的操作系统内核，服务器、云计算、嵌入式设备几乎都运行在 Linux 之上。本章先认识 Linux 的来历与特点，再重点掌握它的文件系统层次结构，这是后续所有命令操作的基础。',
      content: [
        { t: 'h2', v: 'Linux 是什么' },
        { t: 'p', v: 'Linux 诞生于 1991 年，由芬兰大学生林纳斯·托瓦兹开发。严格来说 Linux 只是一个操作系统内核，而我们平时说的 Linux 系统，指的是内核加上 GNU 工具、Shell、桌面环境等组成的一套完整发行版。' },
        { t: 'ul', v: ['开源免费：源代码公开，任何人都可以自由使用、修改和再分发。', '多用户多任务：多个用户可以同时登录，多个程序可以同时运行，互不干扰。', '一切皆文件：设备、磁盘、管道、网络套接字在 Linux 中都被抽象为文件，统一用文件接口访问。', '稳定高效：内核精简，资源占用低，可以连续运行数年不需要重启。', '强大的命令行：Shell 命令组合起来可以完成极其复杂的任务，而且可以写成脚本自动执行。'] },
        { t: 'h2', v: '常见发行版' },
        { t: 'table', head: ['发行版', '包管理器', '特点'], rows: [['Ubuntu', 'apt', '界面友好，社区活跃，最适合初学者入门'], ['Debian', 'apt', '稳定可靠，很多发行版的父辈'], ['CentOS / Rocky Linux', 'yum / dnf', '企业服务器常用，稳定优先'], ['Fedora', 'dnf', '技术较新，适合尝鲜'], ['Arch Linux', 'pacman', '滚动更新，高度定制，适合进阶玩家']] },
        { t: 'h2', v: '文件系统层次结构' },
        { t: 'p', v: 'Linux 没有 Windows 那样的 C 盘 D 盘概念，整个文件系统是一棵以斜杠开头的单根树，所有分区、设备都挂载到这棵树的某个目录上。这样的设计让路径统一，访问设备就像访问普通目录一样简单。' },
        { t: 'code', lang: 'bash', label: '根目录结构', v: '/                  根目录，一切路径的起点\n├── bin/           存放最常用的命令（如 ls、cp），实际多为 /usr/bin 的链接\n├── boot/          内核与引导配置文件\n├── dev/           设备文件，如 sda 硬盘、tty 终端\n├── etc/           系统与软件的配置文件\n├── home/          普通用户的家目录，如 /home/alice\n├── root/          root 管理员的家目录\n├── tmp/           临时文件，重启可能被清空\n├── usr/           用户程序与数据，/usr/bin、/usr/lib 都在这里\n├── var/           经常变化的数据，如日志 /var/log\n├── opt/           额外安装的第三方软件\n└── proc/          虚拟文件系统，反映内核与进程的实时状态' },
        { t: 'ul', v: ['bin 与 sbin：存放系统命令，sbin 里的命令通常需要管理员权限，s 代表 super。', 'etc：几乎所有系统配置都放在这里，如网络配置、用户信息、服务配置。', 'home 与 root：普通用户和管理员的家目录，用户登录后默认进入自己的家目录。', 'usr：用户安装的软件与库文件，可以理解为 Unix System Resource。', 'var：日志、缓存、邮件队列等经常变化的数据。', 'proc：虚拟目录，不占磁盘空间，内容由内核动态生成，可以查看 CPU、内存、进程信息。'] },
        { t: 'img', src: 'img/linux/linux-fhs.png', alt: 'Linux 目录树：一切从根目录 / 开始', cap: 'Linux 目录树：一切从根目录 / 开始' },
        { t: 'h2', v: '路径与当前目录' },
        { t: 'p', v: '路径分为绝对路径和相对路径。绝对路径以斜杠开头，从根目录出发，任何时候指向都相同；相对路径不以斜杠开头，是相对于当前工作目录而言的。特殊符号点表示当前目录，两个点表示上一级目录，波浪号表示当前用户的家目录，短横线表示上一次所在的目录。' },
        { t: 'code', lang: 'bash', label: '路径示例', v: '# 查看当前所在的目录\npwd\n\n# 切换到根目录下的 etc 目录（绝对路径）\ncd /etc\n\n# 进入当前目录下的 nginx 子目录（相对路径）\ncd nginx\n\n# 回到上一级目录\ncd ..\n\n# 回到家目录，三种写法等价\ncd\ncd ~\ncd /home/alice\n\n# 返回上一次所在的目录\ncd -' },
        { t: 'h2', v: '常用环境变量与帮助' },
        { t: 'code', lang: 'bash', label: '查看环境信息', v: '# 查看系统内核版本\nuname -r\n\n# 查看发行版信息\ncat /etc/os-release\n\n# 查看当前登录用户名\nwhoami\n\n# 查看命令的帮助手册，按 q 退出\nman ls\n\n# 查看命令的简短说明\nls --help\n\n# 查看当前 Shell 类型\necho $SHELL' },
        { t: 'table', head: ['环境变量', '含义'], rows: [['$HOME', '当前用户的家目录路径'], ['$USER', '当前用户名'], ['$PATH', '系统查找可执行命令的目录列表，用冒号分隔'], ['$PWD', '当前工作目录'], ['$SHELL', '当前使用的 Shell 程序路径']] },
        { t: 'tip', v: '<b>小提示：</b>Linux 的文件名严格区分大小写，File.txt 和 file.txt 是两个不同的文件。另外 Linux 没有盘符的概念，U 盘插上后会挂载到 /media 或 /mnt 下的某个目录，直接用 cd 进入那个目录就能访问里面的文件。' }
      ],
      quiz: [
        { q: '在 Linux 中，哪个目录用于存放系统配置文件？', options: ['/bin', '/etc', '/home', '/var'], answer: 1, explain: '/etc 存放系统和软件的配置文件；/bin 是常用命令，/home 是用户家目录，/var 存放日志等经常变化的数据。' },
        { q: '执行 cd .. 命令的作用是什么？', options: ['切换到根目录', '切换到用户家目录', '切换到上一级目录', '返回上一次所在的目录'], answer: 2, explain: '一个点表示当前目录，两个点表示上一级目录，所以 cd .. 是回到父目录；cd - 才是返回上一次所在目录。' },
        { q: '在 Linux 中，“一切皆文件”这一设计思想指的是？', options: ['所有文件都必须有扩展名', '设备、管道、套接字等都被抽象为文件，用统一接口访问', '所有文件都放在根目录下', '文件内容只能是文本'], answer: 1, explain: 'Linux 把硬件设备、管道、网络套接字等都抽象成文件，因此可以用统一的 open、read、write 接口来操作它们。' }
      ]
    },
    {
      id: 'linux2', title: '文件与目录操作命令', duration: '16 分钟',
      intro: 'Linux 的日常工作大部分是在命令行里完成的，而最常用的就是文件和目录操作命令。本章系统整理查看、创建、复制、移动、删除、查找这几类命令，并讲清它们最常用的参数。',
      content: [
        { t: 'h2', v: '查看目录与文件' },
        { t: 'code', lang: 'bash', label: 'ls 常用用法', v: '# 列出当前目录下的文件\nls\n\n# 列出详细信息：权限、属主、大小、修改时间\nls -l\n\n# 显示隐藏文件（以点开头的文件）\nls -a\n\n# 递归列出所有子目录内容\nls -R\n\n# 按修改时间从新到旧排序，并以易读方式显示大小\nls -lt\nls -lh\n\n# 查看目录本身的详细信息而不是目录内容\nls -ld /etc' },
        { t: 'table', head: ['ls 参数', '作用'], rows: [['-l', '以长格式显示详细信息'], ['-a', '显示所有文件，包括隐藏文件'], ['-h', '与 -l 配合，把文件大小显示为 KB、MB 等易读单位'], ['-t', '按修改时间排序'], ['-r', '逆序排列'], ['-R', '递归显示子目录']] },
        { t: 'h2', v: '创建、删除与复制' },
        { t: 'code', lang: 'bash', label: 'mkdir cp mv rm', v: '# 创建单个目录\nmkdir demo\n\n# 递归创建多级目录，父目录不存在时一并创建\nmkdir -p project/src/utils\n\n# 创建空文件\ntouch hello.txt\n\n# 复制文件\ncp hello.txt backup.txt\n\n# 复制目录必须加 -r，-i 表示覆盖前询问\ncp -ri project project_bak\n\n# 移动文件或重命名\nmv backup.txt /tmp/\nmv old_name.txt new_name.txt\n\n# 删除文件\nrm hello.txt\n\n# 递归删除目录，-i 逐个确认\nrm -r project_bak\nrm -ri project_bak\n\n# 强制删除目录，不做任何提示，慎用\nrm -rf project_bak' },
        { t: 'p', v: '注意 rm 命令在 Linux 中没有回收站，删除后很难恢复。执行 rm -rf 之前一定要确认路径，尤其是变量为空时，可能误删整个目录。建议平时使用 rm -i 逐个确认，或者用 mv 把文件移到回收目录。' },
        { t: 'h2', v: '查看文件内容' },
        { t: 'table', head: ['命令', '适用场景'], rows: [['cat', '查看小文件，一次性输出全部内容'], ['tac', '从最后一行开始反向输出'], ['more', '分屏查看大文件，只能向下翻页'], ['less', '分屏查看大文件，可上下翻页，支持搜索'], ['head -n 20', '查看文件前 20 行'], ['tail -n 20', '查看文件后 20 行'], ['tail -f', '实时跟踪文件新增内容，查看日志必备']] },
        { t: 'code', lang: 'bash', label: '查看文件示例', v: '# 查看文件内容\ncat /etc/hosts\n\n# 查看文件前 10 行\nhead -n 10 access.log\n\n# 实时查看日志输出，按 Ctrl+C 退出\ntail -f /var/log/nginx/access.log\n\n# 统计文件的行数、单词数、字节数\nwc -l access.log\n\n# 在文件中搜索包含 error 的行，并显示行号\ngrep -n error access.log' },
        { t: 'h2', v: '查找文件：find 与 locate' },
        { t: 'p', v: 'find 命令在指定目录下递归搜索文件，功能非常强大，可以按名称、大小、类型、修改时间、权限等条件查找，还能配合 -exec 对找到的文件执行后续命令。' },
        { t: 'code', lang: 'bash', label: 'find 常用用法', v: '# 按文件名查找\nfind /home -name "*.txt"\n\n# 忽略大小写查找\nfind /home -iname "readme*"\n\n# 按文件类型查找：f 普通文件，d 目录\nfind /var -type d -name "log"\n\n# 查找 7 天内修改过的文件\nfind /tmp -mtime -7\n\n# 查找大于 100M 的文件\nfind / -size +100M\n\n# 找到后删除，注意花括号与分号前的反斜杠\nfind /tmp -name "*.tmp" -exec rm -f {} \\;' },
        { t: 'h2', v: '链接文件：软链接与硬链接' },
        { t: 'p', v: '软链接类似 Windows 的快捷方式，它有自己的 inode，文件内容只是目标文件的路径，源文件删除后软链接会失效。硬链接是指向同一个 inode 的另一个名字，删除其中一个名字不影响文件内容，但硬链接不能跨文件系统，也不能对目录创建。' },
        { t: 'code', lang: 'bash', label: '创建链接', v: '# 创建软链接（符号链接），推荐使用绝对路径\nln -s /usr/local/app/run.sh /usr/bin/myapp\n\n# 创建硬链接\nln data.txt data_hard.txt\n\n# 查看文件的 inode 号与链接计数\nls -li data.txt data_hard.txt\n\n# 查看软链接指向的目标\nreadlink /usr/bin/myapp' },
        { t: 'h2', v: '压缩与解压' },
        { t: 'code', lang: 'bash', label: 'tar 打包压缩', v: '# 打包并压缩成 tar.gz\ntar -zcvf project.tar.gz project/\n\n# 解压到当前目录\ntar -zxvf project.tar.gz\n\n# 解压到指定目录\ntar -zxvf project.tar.gz -C /opt/\n\n# 只查看压缩包内容，不解压\ntar -ztvf project.tar.gz\n\n# 参数记忆：c 创建、x 解压、z 用 gzip、v 显示过程、f 指定文件名' },
        { t: 'ul', v: ['打包与压缩的区别：打包只是把多个文件合成一个文件，压缩是通过算法减小体积，tar 可以配合 gzip、bzip2 等完成两件事。', '常见扩展名：.tar 只是打包，.tar.gz 是 gzip 压缩，.tar.bz2 是 bzip2 压缩，.zip 是 zip 格式，可以用 unzip 解压。', '查看磁盘占用：du -sh 目录 查看目录总大小，df -h 查看各分区使用情况。'] },
        { t: 'tip', v: '<b>小提示：</b>用 Tab 键自动补全路径是 Linux 命令行最高效的习惯，既能少打字又能避免拼错。输入命令时如果忘了参数，可以按两次 Tab 或使用 man 命令查看帮助。' }
      ],
      quiz: [
        { q: '要递归创建一个多级目录（父目录不存在时自动创建），应该使用哪个命令？', options: ['mkdir dir', 'mkdir -p a/b/c', 'touch a/b/c', 'cd -p a/b/c'], answer: 1, explain: 'mkdir 的 -p 参数会自动创建所有不存在的父目录，所以可以一次创建多级目录。' },
        { q: '关于软链接和硬链接，下列说法正确的是？', options: ['硬链接可以跨文件系统创建', '软链接与源文件共享同一个 inode', '源文件删除后，软链接会变成失效的悬空链接', '硬链接可以指向目录'], answer: 2, explain: '软链接内容只是路径字符串，源文件删除后它就指向一个不存在的目标；硬链接共享 inode 但不能跨文件系统，也不能指向目录。' },
        { q: '要实时查看日志文件不断追加的新内容，应该使用哪个命令？', options: ['cat access.log', 'head -f access.log', 'tail -f access.log', 'less access.log'], answer: 2, explain: 'tail -f 会持续跟踪文件末尾新增的内容，是查看实时日志的标准做法。' }
      ]
    },
    {
      id: 'linux3', title: '用户权限与文本处理', duration: '16 分钟',
      intro: 'Linux 是多用户系统，每个文件都有明确的属主和权限。理解权限模型可以避免“为什么我改不了这个文件”的困惑，也能保证服务器安全。本章还介绍管道、重定向和三剑客 grep、sed、awk 的基础用法。',
      content: [
        { t: 'h2', v: '用户与用户组' },
        { t: 'p', v: 'Linux 中的用户分为三类：root 管理员（UID 为 0，拥有最高权限）、系统用户（用于运行服务，一般不能登录）和普通用户。用户组用于批量管理权限，每个用户至少属于一个主组，还可以属于多个附加组。' },
        { t: 'code', lang: 'bash', label: '用户管理命令', v: '# 查看当前用户和所属组\nid\n\n# 查看系统中所有登录用户\nwho\n\n# 创建新用户，并自动创建家目录\nuseradd -m -s /bin/bash alice\n\n# 设置密码\npasswd alice\n\n# 创建用户组\ngroupadd developers\n\n# 把用户加入附加组\nusermod -aG developers alice\n\n# 查看用户所属的所有组\ngroups alice\n\n# 切换用户\nsu - alice\n\n# 以管理员身份执行单条命令\nsudo systemctl restart nginx' },
        { t: 'h2', v: '文件权限模型' },
        { t: 'p', v: '每个文件都有三类权限：读（r，数字 4）、写（w，数字 2）、执行（x，数字 1），分别作用于文件属主、属组和其他用户三个身份。用 ls -l 查看时，第一列的十个字符就描述了文件类型和权限。' },
        { t: 'code', lang: 'bash', label: '读懂权限字符串', v: '-rwxr-xr--  1 alice developers  4096 Jan 1 10:00 run.sh\n\n第 1 位：文件类型\n   - 普通文件   d 目录   l 软链接   c 字符设备   b 块设备\n\n第 2-4 位：属主 alice 的权限   rwx = 读 + 写 + 执行 = 7\n第 5-7 位：属组 developers 的权限  r-x = 读 + 执行 = 5\n第 8-10 位：其他用户的权限       r-- = 只读 = 4\n\n所以该文件权限可以写成 754' },
        { t: 'table', head: ['数字', '权限', '含义'], rows: [['4', 'r', '可读，目录可列出内容'], ['2', 'w', '可写，目录可新建删除文件'], ['1', 'x', '可执行，目录可进入'], ['0', '无权限', '不能进行任何操作'], ['7', 'rwx', '读 + 写 + 执行'], ['6', 'rw-', '读 + 写'], ['5', 'r-x', '读 + 执行']] },
        { t: 'code', lang: 'bash', label: '修改权限与属主', v: '# 数字方式：属主 rwx，属组 r-x，其他 r--\nchmod 754 run.sh\n\n# 符号方式：给属主加执行权限，去掉其他用户的写权限\nchmod u+x run.sh\nchmod o-w run.sh\n\n# 递归修改目录及其内部所有文件的权限\nchmod -R 755 /var/www/html\n\n# 修改文件属主和属组\nchown alice:developers data.txt\n\n# 只修改属组\nchgrp developers data.txt\n\n# 递归修改整个目录的属主\nchown -R alice:developers /home/alice/project' },
        { t: 'p', v: '目录的权限含义与文件略有不同：读权限决定能否列出目录内容，写权限决定能否在目录中创建、删除、重命名文件，执行权限决定能否进入该目录。注意：删除文件看的是目录的写权限，而不是文件本身的权限。' },
        { t: 'img', src: 'img/linux/linux-permission.png', alt: 'ls -l 输出各字段：文件类型、三组权限、硬链接数、属主、属组、大小、修改时间与文件名', cap: 'ls -l 输出各字段：文件类型、三组权限、硬链接数、属主、属组、大小、修改时间与文件名' },
        { t: 'img', src: 'img/linux/linux-perm-bits.png', alt: '权限字符串十个字符：第 1 位是文件类型，第 2-4 位属主、第 5-7 位属组、第 8-10 位其他用户', cap: '权限字符串十个字符：第 1 位是文件类型，第 2-4 位属主、第 5-7 位属组、第 8-10 位其他用户' },
        { t: 'h2', v: '重定向与管道' },
        { t: 'p', v: 'Linux 中每个程序都有三个标准流：标准输入（0）、标准输出（1）和标准错误（2）。重定向可以把它们的流向改变为文件，管道则可以把前一个命令的输出直接作为后一个命令的输入。' },
        { t: 'code', lang: 'bash', label: '重定向与管道示例', v: '# 把输出写入文件，覆盖原有内容\nls -l > list.txt\n\n# 把输出追加到文件末尾\nls -l >> list.txt\n\n# 把错误信息单独重定向到文件\nfind / -name "*.log" 2> errors.txt\n\n# 标准输出和标准错误都写入同一个文件\nmake > build.log 2>&1\n\n# 管道：把 ps 的输出交给 grep 过滤\nps -ef | grep nginx\n\n# 统计当前登录用户数\nwho | wc -l\n\n# 分页查看管道结果\ncat access.log | grep 404 | less' },
        { t: 'h2', v: '文本处理三剑客' },
        { t: 'p', v: 'grep 负责按模式搜索文本，sed 负责流式编辑文本，awk 负责按列处理文本。三者配合管道使用，可以完成绝大多数日志分析和数据筛选工作。' },
        { t: 'code', lang: 'bash', label: 'grep sed awk 常用写法', v: '# grep：搜索包含 error 的行，显示行号并忽略大小写\ngrep -in error app.log\n\n# grep：反向匹配，显示不包含 error 的行\ngrep -v error app.log\n\n# grep：递归搜索目录中的文件\ngrep -rn "timeout" /etc/nginx/\n\n# sed：把文件中的 old 替换为 new，直接修改原文件\nsed -i "s/old/new/g" config.txt\n\n# sed：只打印第 10 到 20 行\nsed -n "10,20p" access.log\n\n# awk：按空格分隔，打印第 1 列和第 3 列\nawk "{print $1, $3}" data.txt\n\n# awk：统计第 2 列的总和\nawk "{sum += $2} END {print sum}" data.txt' },
        { t: 'ul', v: ['grep 常用参数：-i 忽略大小写、-n 显示行号、-v 反向匹配、-r 递归目录、-c 只输出匹配行数。', 'sed 常用操作：s 替换、d 删除、p 打印（常与 -n 连用）、-i 直接修改原文件。', 'awk 的语法是 模式 { 动作 }，内置变量 $0 表示整行，$1 到 $n 表示各列，NR 表示当前行号，NF 表示当前行字段数。', 'sort 排序、uniq 去重（常与 sort 配合）、cut 按列截取、tr 字符替换，都是处理文本的常用工具。'] },
        { t: 'h2', v: '修改主机名与查看系统信息' },
        { t: 'code', lang: 'bash', label: '系统信息命令', v: '# 查看主机名\nhostname\n\n# 永久修改主机名\nhostnamectl set-hostname web-server\n\n# 查看内存使用情况，-h 表示易读格式\nfree -h\n\n# 查看磁盘分区使用情况\ndf -h\n\n# 查看目录占用空间\ndu -sh /var/log\n\n# 查看 CPU 信息\nlscpu\n\n# 实时查看系统资源占用，按 q 退出\ntop' },
        { t: 'tip', v: '<b>小提示：</b>不要随意使用 chmod 777，这等于把文件的读、写、执行权限开放给所有人，是严重的安全隐患。正确的做法是按最小权限原则，只给需要的身份必要的权限。修改配置文件时使用 sudo 而不是直接切换到 root 用户。' }
      ],
      quiz: [
        { q: '某文件的权限为 rwxr-xr--，用数字表示应该是？', options: ['777', '754', '755', '644'], answer: 1, explain: '属主 rwx 为 7，属组 r-x 为 5，其他 r-- 为 4，合起来是 754。' },
        { q: '要把脚本 run.sh 的执行权限授予属主，应该使用哪个命令？', options: ['chmod u+x run.sh', 'chmod o+x run.sh', 'chown u+x run.sh', 'chmod 444 run.sh'], answer: 0, explain: 'u 表示属主（user），+x 表示增加执行权限；o 表示其他用户，chown 用于修改属主而不是权限。' },
        { q: '命令 ps -ef | grep nginx 中管道符的作用是？', options: ['把两条命令并行执行', '把前一个命令的标准输出作为后一个命令的标准输入', '把结果重定向到文件', '把两条命令都放到后台执行'], answer: 1, explain: '管道符把前一个命令的输出直接传递给后一个命令作为输入，这里就是把进程列表交给 grep 过滤出含 nginx 的行。' }
      ]
    },
    {
      id: 'linux4', title: '软件包与进程管理', duration: '16 分钟',
      intro: '在服务器上，我们经常需要安装软件、启动服务、查看进程和排查端口占用。本章讲解两种主流包管理器 apt 与 yum、systemd 服务管理、进程查看与结束，以及 crontab 定时任务。',
      content: [
        { t: 'h2', v: '软件包管理' },
        { t: 'p', v: 'Linux 发行版通常使用包管理器来安装、升级、卸载软件。包管理器会自动解决依赖关系，把软件和它需要的库一起安装好。Debian 系列（Ubuntu）使用 apt，RedHat 系列（CentOS、Rocky）使用 yum 或 dnf。' },
        { t: 'code', lang: 'bash', label: 'Ubuntu 下使用 apt', v: '# 更新软件包索引\nsudo apt update\n\n# 升级已安装的软件\nsudo apt upgrade -y\n\n# 安装软件\nsudo apt install -y nginx\n\n# 卸载软件（保留配置文件）\nsudo apt remove nginx\n\n# 彻底卸载，同时删除配置文件\nsudo apt purge nginx\n\n# 清理不再需要的依赖包\nsudo apt autoremove\n\n# 搜索软件包\napt search nginx' },
        { t: 'code', lang: 'bash', label: 'CentOS 下使用 yum / dnf', v: '# 安装软件\nyum install -y nginx\n\n# 卸载软件\nyum remove nginx\n\n# 搜索软件\nyum search nginx\n\n# 查看已安装的软件包\nyum list installed\n\n# 更新所有软件包\nyum update -y' },
        { t: 'table', head: ['操作', 'apt（Debian 系）', 'yum（RedHat 系）'], rows: [['更新索引', 'apt update', 'yum makecache'], ['安装', 'apt install 包名', 'yum install 包名'], ['卸载', 'apt remove 包名', 'yum remove 包名'], ['搜索', 'apt search 关键词', 'yum search 关键词'], ['列出已安装', 'apt list --installed', 'yum list installed'], ['查看信息', 'apt show 包名', 'yum info 包名']] },
        { t: 'h2', v: '进程的概念与查看' },
        { t: 'p', v: '进程是程序的一次运行实例。每个进程都有一个唯一的进程号 PID，还有一个父进程号 PPID。查看进程最常用的命令是 ps 和 top：ps 用于查看某一时刻的进程快照，top 用于实时动态地查看。' },
        { t: 'code', lang: 'bash', label: 'ps 与 top 常用用法', v: '# 查看当前终端下的进程\nps\n\n# 查看系统中所有进程的完整信息\nps -ef\n\n# 查看所有进程的资源占用情况\nps aux\n\n# 配合 grep 查找指定进程\nps -ef | grep nginx\n\n# 实时查看进程与资源占用，按 q 退出\ntop\n\n# 在 top 中按 M 按内存排序，按 P 按 CPU 排序\n\n# 查看进程的详细信息\nps -p 1234 -o pid,ppid,cmd' },
        { t: 'ul', v: ['PID：进程的唯一标识号；PPID：父进程的标识号。', 'STAT 列表示进程状态：R 运行、S 睡眠、D 不可中断睡眠、T 暂停、Z 僵尸进程。', 'VSZ 表示虚拟内存占用，RSS 表示实际占用的物理内存。', '僵尸进程：子进程已结束但父进程没有回收它，会一直占用进程表项；孤儿进程：父进程先退出，会被 init 或 systemd 收养。'] },
        { t: 'h2', v: '结束进程与查看端口' },
        { t: 'code', lang: 'bash', label: 'kill 与端口查看', v: '# 正常结束进程，发送 SIGTERM 信号（15）\nkill 1234\n\n# 强制结束进程，发送 SIGKILL 信号（9），慎用\nkill -9 1234\n\n# 按进程名批量结束\nkillall nginx\n\n# 后台运行一个程序，终端关闭后仍继续运行\nnohup python app.py > app.log 2>&1 &\n\n# 查看后台任务列表\njobs\n\n# 把后台任务调到前台\nfg %1\n\n# 查看端口占用情况\nss -tulnp\nnetstat -tulnp\n\n# 查看指定端口被哪个进程占用\nlsof -i:8080' },
        { t: 'table', head: ['信号', '编号', '含义'], rows: [['SIGHUP', '1', '挂起，很多服务约定为重新加载配置'], ['SIGINT', '2', '中断，相当于按下 Ctrl+C'], ['SIGKILL', '9', '强制杀死，进程无法捕获或忽略'], ['SIGTERM', '15', '终止请求，进程可以捕获并做清理工作'], ['SIGSTOP', '19', '暂停进程，无法被忽略']] },
        { t: 'h2', v: 'systemd 服务管理' },
        { t: 'p', v: '现代 Linux 发行版普遍使用 systemd 管理服务。用 systemctl 命令可以启动、停止、重启服务，还能设置开机自启，比早期的 service 和 chkconfig 命令统一得多。' },
        { t: 'code', lang: 'bash', label: 'systemctl 常用命令', v: '# 启动、停止、重启服务\nsudo systemctl start nginx\nsudo systemctl stop nginx\nsudo systemctl restart nginx\n\n# 重新加载配置，不中断服务\nsudo systemctl reload nginx\n\n# 查看服务运行状态\nsystemctl status nginx\n\n# 设置开机自启与取消开机自启\nsudo systemctl enable nginx\nsudo systemctl disable nginx\n\n# 查看所有正在运行的服务\nsystemctl list-units --type=service\n\n# 查看服务日志\njournalctl -u nginx -f' },
        { t: 'h2', v: '定时任务 crontab' },
        { t: 'p', v: 'crontab 可以让系统按设定的时间周期自动执行脚本，适合做日志清理、数据备份等工作。时间格式由五个字段组成，依次是分、时、日、月、周。' },
        { t: 'code', lang: 'bash', label: 'crontab 配置', v: '# 编辑当前用户的定时任务\ncrontab -e\n\n# 查看当前用户的定时任务\ncrontab -l\n\n# 时间格式：分 时 日 月 周 命令\n# 每天凌晨 2 点执行备份脚本\n0 2 * * * /home/alice/backup.sh >> /var/log/backup.log 2>&1\n\n# 每 5 分钟执行一次\n*/5 * * * * /usr/bin/check.sh\n\n# 每周一上午 9 点执行\n0 9 * * 1 /home/alice/weekly.sh\n\n# 每小时的 30 分执行\n30 * * * * /home/alice/hourly.sh' },
        { t: 'tip', v: '<b>小提示：</b>kill -9 会让进程来不及保存数据、释放资源，可能导致数据损坏，只有正常 kill 无效时才使用。写 crontab 时脚本里的路径建议全部使用绝对路径，因为 cron 环境下的 PATH 与登录时不同，很多“手动执行正常、定时任务失败”的问题都出在这里。' }
      ],
      quiz: [
        { q: '在 Ubuntu 中安装 nginx 软件包，应该使用哪个命令？', options: ['sudo apt install nginx', 'sudo yum install nginx', 'sudo systemctl install nginx', 'sudo make install nginx'], answer: 0, explain: 'Ubuntu 属于 Debian 系，使用 apt 包管理器；yum 用于 CentOS 等 RedHat 系发行版。' },
        { q: '要强制结束 PID 为 1234 的进程，应该执行？', options: ['kill 1234', 'kill -9 1234', 'kill -1 1234', 'killall 1234'], answer: 1, explain: 'kill -9 发送 SIGKILL 信号，强制杀死进程；kill 1234 默认发送 15 号 SIGTERM 信号，是正常终止请求。' },
        { q: 'crontab 表达式 0 2 * * * 表示的含义是？', options: ['每天凌晨 2 点执行一次', '每 2 分钟执行一次', '每小时的第 2 分钟执行', '每月 2 号执行一次'], answer: 0, explain: '五个字段依次是分、时、日、月、周，0 2 表示第 2 小时的第 0 分钟，后面三个星号表示每天、每月、每周都生效。' }
      ]
    },
    {
      id: 'linux5', title: 'Shell 脚本基础', duration: '18 分钟',
      intro: 'Shell 脚本把一系列 Linux 命令写进文件，让系统自动执行，是运维自动化的基础。本章从第一个脚本讲起，介绍变量、参数、条件判断、循环和函数，学完就能写出实用的自动化脚本。',
      content: [
        { t: 'h2', v: '第一个 Shell 脚本' },
        { t: 'p', v: 'Shell 脚本是一个纯文本文件，第一行通常写着井号加叹号再加解释器路径，用来告诉系统用哪个程序来执行它。脚本写好后需要添加执行权限才能直接运行，也可以用 bash 命令来运行而不需要权限。' },
        { t: 'code', lang: 'bash', label: 'hello.sh', v: '#!/bin/bash\n\n# 这是注释，井号后面的内容不会被执行\necho "Hello, Shell!"\necho "当前用户：$(whoami)"\necho "当前目录：$(pwd)"\n\n# 定义变量并输出\nname="CodeHub"\necho "欢迎使用 $name 编程学习平台"' },
        { t: 'code', lang: 'bash', label: '运行脚本', v: '# 方式一：先加执行权限再直接运行\nchmod +x hello.sh\n./hello.sh\n\n# 方式二：用解释器运行，不需要执行权限\nbash hello.sh\n\n# 调试脚本：显示每一行执行的命令\nbash -x hello.sh' },
        { t: 'h2', v: '变量与参数' },
        { t: 'p', v: 'Shell 变量不需要声明类型，直接赋值即可。注意等号两边不能有空格，取值时要在变量名前加美元符号，推荐用花括号包起来避免歧义。' },
        { t: 'code', lang: 'bash', label: '变量与参数', v: '#!/bin/bash\n\n# 定义变量（等号两边不能有空格）\nuser="alice"\nage=20\n\n# 使用变量\necho "用户：$user，年龄：${age}岁"\n\n# 只读变量，不能修改\nreadonly PI=3.14\n\n# 把命令的执行结果赋值给变量\nnow=$(date +"%Y-%m-%d %H:%M:%S")\necho "当前时间：$now"\n\n# 删除变量\nunset age\n\n# 脚本参数：$0 是脚本名，$1 到 $9 是位置参数\necho "脚本名：$0"\necho "第一个参数：$1"\necho "参数个数：$#"\necho "所有参数：$@"' },
        { t: 'table', head: ['特殊变量', '含义'], rows: [['$0', '当前脚本的文件名'], ['$1 到 $9', '传入脚本的位置参数'], ['$#', '参数的总个数'], ['$@', '所有参数的列表'], ['$?', '上一条命令的退出状态，0 表示成功'], ['$$', '当前脚本的进程号'], ['$!', '后台运行的最后一个进程的进程号']] },
        { t: 'h2', v: '字符串与算术运算' },
        { t: 'code', lang: 'bash', label: '字符串与运算', v: '#!/bin/bash\n\nstr="Hello World"\n\n# 获取字符串长度\necho "${#str}"\n\n# 截取子串：从下标 0 开始取 5 个字符\necho "${str:0:5}"\n\n# 字符串拼接\ngreeting="你好, "${str}"!"\necho "$greeting"\n\n# 算术运算需要用两个小括号\na=10\nb=3\necho $((a + b))\necho $((a - b))\necho $((a * b))\necho $((a / b))\necho $((a % b))\n\n# 用 bc 计算小数\necho "10 / 3" | bc -l' },
        { t: 'h2', v: '条件判断' },
        { t: 'p', v: 'Shell 中的条件判断使用 if、then、elif、else、fi 这几个关键字。判断条件写在方括号里，注意方括号内侧两边都要有空格，否则会报语法错误。' },
        { t: 'code', lang: 'bash', label: 'if 判断', v: '#!/bin/bash\n\nread -p "请输入成绩：" score\n\nif [ "$score" -ge 90 ]; then\n    echo "优秀"\nelif [ "$score" -ge 75 ]; then\n    echo "良好"\nelif [ "$score" -ge 60 ]; then\n    echo "及格"\nelse\n    echo "不及格"\nfi\n\n# 判断文件是否存在\nif [ -f "/etc/nginx/nginx.conf" ]; then\n    echo "配置文件存在"\nfi\n\n# 判断目录是否存在\nif [ -d "/var/log" ]; then\n    echo "日志目录存在"\nfi' },
        { t: 'table', head: ['文件测试', '含义'], rows: [['-e 路径', '文件或目录是否存在'], ['-f 路径', '是否为普通文件'], ['-d 路径', '是否为目录'], ['-r / -w / -x', '是否可读 / 可写 / 可执行'], ['-s 路径', '文件存在且大小不为零']] },
        { t: 'table', head: ['比较运算符', '含义'], rows: [['-eq / -ne', '数值相等 / 不相等'], ['-gt / -lt', '数值大于 / 小于'], ['-ge / -le', '数值大于等于 / 小于等于'], ['= / !=', '字符串相等 / 不相等'], ['-z / -n', '字符串为空 / 不为空'], ['&& / || / !', '逻辑与 / 或 / 非']] },
        { t: 'h2', v: '循环结构' },
        { t: 'code', lang: 'bash', label: 'for 与 while 循环', v: '#!/bin/bash\n\n# for 循环遍历列表\nfor name in alice bob tom; do\n    echo "你好，$name"\ndone\n\n# for 循环遍历数字序列\nfor i in {1..5}; do\n    echo "第 $i 次循环"\ndone\n\n# 遍历目录下的所有 txt 文件\nfor file in *.txt; do\n    echo "处理文件：$file"\ndone\n\n# while 循环\ncount=1\nwhile [ "$count" -le 5 ]; do\n    echo "count = $count"\n    count=$((count + 1))\ndone\n\n# 读取文件的每一行\nwhile read -r line; do\n    echo "行内容：$line"\ndone < data.txt' },
        { t: 'p', v: 'for 循环适合遍历一个已知的列表或序列，while 循环适合条件成立时反复执行。循环体内可以用 break 立即跳出整个循环，用 continue 跳过本次循环剩下的语句直接进入下一次判断。读取文件时配合 while read 是逐行处理文本的标准写法。' },
        { t: 'h2', v: '函数与脚本实战' },
        { t: 'code', lang: 'bash', label: '函数定义与调用', v: '#!/bin/bash\n\n# 定义函数\ngreet() {\n    local name="$1"        # local 表示局部变量\n    echo "你好，$name"\n    return 0               # 返回状态码，0 表示成功\n}\n\n# 调用函数\ngreet "alice"\ngreet "bob"\n\n# 带返回值的函数：通过 echo 输出结果，再用命令替换接收\nget_date() {\n    echo $(date +"%Y-%m-%d")\n}\ntoday=$(get_date)\necho "今天是 $today"' },
        { t: 'code', lang: 'bash', label: '实用示例：批量备份脚本 backup.sh', v: '#!/bin/bash\n\n# 备份指定目录到 /backup，文件名带日期\nSRC_DIR="/home/alice/project"\nBACKUP_DIR="/backup"\nDATE=$(date +"%Y%m%d_%H%M%S")\nTARGET="$BACKUP_DIR/project_$DATE.tar.gz"\n\n# 检查源目录是否存在\nif [ ! -d "$SRC_DIR" ]; then\n    echo "错误：源目录 $SRC_DIR 不存在"\n    exit 1\nfi\n\n# 备份目录不存在就创建\nmkdir -p "$BACKUP_DIR"\n\n# 执行打包备份\ntar -zcf "$TARGET" "$SRC_DIR"\n\n# 判断上一条命令是否成功\nif [ $? -eq 0 ]; then\n    echo "备份成功：$TARGET"\nelse\n    echo "备份失败"\n    exit 1\nfi' },
        { t: 'ul', v: ['脚本开头一定要写 #!/bin/bash，明确指定解释器。', '变量取值建议统一写成 ${var} 的形式，避免与后面的字符混淆。', '判断语句中的变量最好加上双引号，防止变量为空时导致语法错误。', '脚本要写注释，复杂逻辑拆成函数，方便日后维护。', '重要脚本开头可以加 set -e，让任何一条命令出错时立即退出。'] },
        { t: 'tip', v: '<b>小提示：</b>Shell 对空格非常敏感：赋值时等号两边不能有空格，条件判断的方括号内侧必须有空格，这些是最常见的报错原因。写完脚本可以先用 bash -x 脚本名 跟踪执行过程，一眼就能看出是哪一行出的问题。' }
      ],
      quiz: [
        { q: 'Shell 脚本第一行的 #!/bin/bash 的作用是什么？', options: ['这是一行注释，没有任何作用', '指定执行该脚本所使用的解释器', '定义脚本的编码格式', '声明脚本中使用的变量'], answer: 1, explain: '这行称为 shebang，用来告诉系统用哪个解释器来执行脚本，这里指定使用 bash。' },
        { q: '在 Shell 中定义变量 name 并赋值为 alice，正确的写法是？', options: ['name = alice', 'name="alice"', 'var name = "alice"', 'name: "alice"'], answer: 1, explain: 'Shell 变量赋值等号两边不能有空格，直接写 name="alice" 即可。' },
        { q: 'Shell 中判断变量 score 是否大于等于 60，正确的条件是？', options: ['[ $score >= 60 ]', '[ "$score" -ge 60 ]', 'if ($score >= 60)', '[[ $score > 60 ]]'], answer: 1, explain: 'Shell 中数值比较使用 -ge 表示大于等于，字符串比较才用 = 和 !=，且方括号内侧需要空格。' }
      ]
    }
  ]
};
