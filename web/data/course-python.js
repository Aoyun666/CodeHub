/* ================= Python 编程 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.python = {
  id: 'python',
  name: 'Python 编程',
  badge: 'Py',
  group: 'other',
  cat: 'cs',
  desc: '语法简洁、生态强大的万能语言。从变量、流程控制到容器、文件与面向对象，带你零基础入门 Python。',
  level: '零基础 → 进阶',
  chapters: [
    {
      id: 'py1', title: '初识 Python：简介与开发环境', duration: '15 分钟',
      intro: 'Python 由吉多·范罗苏姆于 1991 年发布，名字取自喜剧团体“蒙提·派森的飞行马戏团”。它语法简洁、生态丰富，是人工智能、数据分析、网络爬虫、自动化脚本与后端开发的热门语言。',
      content: [
        { t: 'h2', v: '为什么选择 Python' },
        { t: 'p', v: 'Python 的设计哲学是“优雅、明确、简单”。同样一个功能，Python 代码往往只有 Java 或 C 的三分之一到五分之一。它是一门解释型、动态类型的高级语言，写完保存即可运行，不需要编译。' },
        { t: 'ul', v: ['语法简洁：用缩进表示代码块，几乎没有多余的符号和类型声明。', '生态强大：标准库自带大量模块，第三方库覆盖数据分析、人工智能、Web、自动化等领域。', '跨平台：Windows、macOS、Linux 上同一份代码基本可以直接运行。', '应用广泛：数据分析、机器学习、网络爬虫、自动化运维、后端接口开发。'] },
        { t: 'h2', v: '安装 Python 与验证' },
        { t: 'p', v: '到 python.org 下载最新稳定版（如 Python 3.12）。Windows 安装时务必勾选 “Add python.exe to PATH”，否则命令行里找不到 python 命令。安装完成后打开命令行，输入 python --version 查看版本号，能显示 Python 3.x.x 就说明安装成功。' },
        { t: 'code', lang: 'python', label: 'hello.py', v: '# 第一个 Python 程序：hello.py\nprint("Hello, Python!")\n\nname = "小明"\nage = 18\nprint(f"{name} 今年 {age} 岁")\nprint("1 + 2 =", 1 + 2)' },
        { t: 'h2', v: '运行 Python 的三种方式' },
        { t: 'table', head: ['方式', '做法', '适用场景'], rows: [['交互模式', '命令行输入 python 回车，出现三个大于号的提示符后逐行输入代码', '快速测试一两行代码'], ['运行脚本文件', '把代码保存为 hello.py，在命令行执行 python hello.py', '正式编写程序'], ['IDE / 编辑器', 'PyCharm、VS Code 等，写好文件后点击运行按钮', '项目开发与调试']] },
        { t: 'p', v: '在交互模式下，每个表达式的结果会立即显示出来；而在脚本模式中，只有 print 的内容才会输出到屏幕。初学阶段建议以脚本文件为主，配合交互模式做小实验。' },
        { t: 'tip', v: '<b>小提示：</b>输入 python 后如果提示“不是内部或外部命令”，说明安装时没有勾选添加到 PATH。重新运行安装程序并勾选该选项，或手动把 Python 安装目录及其下的 Scripts 目录加入环境变量。' }
      ],
      quiz: [
        { q: 'Python 的代码块靠什么来划分层级？', options: ['缩进（空格或 Tab）', '大括号 {}', '分号 ;', 'begin 和 end 关键字'], answer: 0, explain: 'Python 用缩进表示代码块，同一缩进层级的语句属于同一块，缩进错误会直接抛出 IndentationError。' },
        { q: '要运行当前目录下的脚本文件 hello.py，正确的命令是？', options: ['run hello.py', 'python -c hello.py', 'python hello.py', 'compile hello.py'], answer: 2, explain: 'python 命令后跟脚本文件名即可运行；-c 后面跟的是一段代码字符串而不是文件名。' },
        { q: '关于 Python，下列说法正确的是？', options: ['Python 是编译型语言，必须先编译成 exe 文件', 'Python 3 中 print 是内置函数，调用时要加括号', 'Python 变量在使用前必须声明类型', 'Python 只能用于人工智能领域'], answer: 1, explain: 'Python 3 中 print() 是内置函数；Python 是解释型动态类型语言，变量赋值即创建，应用领域非常广泛。' }
      ]
    },
    {
      id: 'py2', title: '变量、数据类型与运算符', duration: '18 分钟',
      intro: '变量是存放数据的名字，Python 不需要提前声明类型，赋值时自动确定。本章介绍常用数据类型、类型转换、字符串格式化以及各类运算符。',
      content: [
        { t: 'h2', v: '变量与动态类型' },
        { t: 'p', v: 'Python 中变量不需要声明类型，第一次赋值时就创建了变量，之后还可以把不同类型的值再赋给同一个变量，这叫动态类型。变量名遵循标识符规则：由字母、数字、下划线组成，不能以数字开头，区分大小写，不能使用关键字。' },
        { t: 'code', lang: 'python', label: 'var.py', v: '# 变量赋值与动态类型\nname = "小明"        # 字符串 str\nage = 18             # 整数 int\nheight = 1.75        # 浮点数 float\nis_student = True    # 布尔 bool\n\nprint(name, age, height, is_student)\nage = "十八"          # 可以重新赋值为其他类型\nprint(age)\n\n# 多个变量同时赋值\na, b, c = 1, 2, 3\na, b = b, a          # 交换两个变量的值，不需要临时变量\nprint(a, b, c)' },
        { t: 'h2', v: '基本数据类型' },
        { t: 'table', head: ['类型', '说明', '示例'], rows: [['int', '整数，大小不限，可处理任意精度的大整数', '42、-7、0'], ['float', '浮点数，存在二进制精度误差', '3.14、1.5e3'], ['str', '字符串，用单引号或双引号包裹的一段文本', '"hello"、"Python"'], ['bool', '布尔值，只有 True 和 False 两个取值', 'True、False'], ['NoneType', '空值，表示“什么都没有”', 'None']] },
        { t: 'p', v: '可以用 type() 查看变量的类型，用 isinstance() 判断变量是否属于某个类型；需要转换类型时使用 int()、float()、str()、bool() 等内置函数。' },
        { t: 'code', lang: 'python', label: 'type.py', v: 'num_str = "100"\nnum = int(num_str)           # 字符串转整数：100\nprice = float("19.9")        # 字符串转浮点数：19.9\ntext = str(3.14)             # 数字转字符串："3.14"\nflag = bool(0)               # 0、空字符串、空列表等转布尔为 False\n\nprint(type(num))             # 输出 num 的类型：int\nprint(isinstance(num, int))  # True\nprint(10 / 4, 10 // 4, 10 % 4)   # 2.5  2  2' },
        { t: 'h2', v: '字符串与格式化输出' },
        { t: 'p', v: 'Python 提供多种字符串拼接与格式化方式，最推荐的是 f-string：在字符串前加 f，用花括号直接写变量或表达式，可读性最好。' },
        { t: 'code', lang: 'python', label: 'format.py', v: 'name = "小红"\nscore = 92.5\n\n# 1. f-string（推荐写法）\nprint(f"{name} 的成绩是 {score}")          # 小红 的成绩是 92.5\nprint(f"{score:.1f}")                       # 保留 1 位小数\nprint(f"{score:8.2f}")                      # 宽度 8，右对齐\n\n# 2. format 方法\nprint("{} 考了 {:.1f} 分".format(name, score))\n\n# 3. 字符串拼接与重复\nprint("Hi, " + name)\nprint("=" * 20)' },
        { t: 'ul', v: ['len(s)：求长度，len("Python") 的结果是 6', 's.upper() / s.lower()：转大写 / 转小写', 's.strip()：去掉首尾的空白字符', 's.split(",")：按分隔符切成列表', '",".join(lst)：把字符串列表拼接成一个字符串', 's.replace(a, b)：替换子串，返回新字符串，原字符串不变', 's.find(x) / s.count(x)：查找位置 / 统计出现次数'] },
        { t: 'h2', v: '运算符' },
        { t: 'table', head: ['类别', '运算符', '说明'], rows: [['算术', '+ - * / // % **', '// 是整除，** 是幂运算，2 ** 3 得 8'], ['比较', '== != > < >= <=', '结果是 True 或 False'], ['逻辑', 'and or not', '短路求值，and 遇假即停'], ['赋值', '= += -= *= //=', '复合赋值，如 a += 1 等价于 a = a + 1'], ['成员', 'in / not in', '判断元素是否在序列或字典中'], ['身份', 'is / is not', '判断是否为同一个对象']] },
        { t: 'tip', v: '<b>常见坑：</b>5 / 2 在 Python 3 中结果是 2.5（真除法），要得到整数商请用 5 // 2。另外，比较值是否相等用 ==，判断是否为同一个对象用 is，两者不要混用。' }
      ],
      quiz: [
        { q: '表达式 7 // 2 和 7 % 2 的结果分别是？', options: ['3.5 和 1', '3 和 1', '3 和 0', '4 和 1'], answer: 1, explain: '// 是整除，取商的整数部分 3；% 是取余数，7 除以 2 余 1。' },
        { q: '下列哪个变量名是合法的？', options: ['2num', 'my-name', 'class', '_score1'], answer: 3, explain: '变量名不能以数字开头、不能含减号、不能是关键字；_score1 以字母下划线开头，合法。' },
        { q: '要把字符串 "3.14" 变成浮点数，应使用？', options: ['int("3.14")', 'str(3.14)', 'bool("3.14")', 'float("3.14")'], answer: 3, explain: 'int() 只能转换整数字符串，对 "3.14" 会抛出 ValueError；float() 才能转成 3.14。' }
      ]
    },
    {
      id: 'py3', title: '流程控制与函数', duration: '20 分钟',
      intro: '程序不只是从上到下一行行执行：条件判断让程序会“选择”，循环让程序会“重复”，函数则把一段可复用的逻辑打包起来。',
      content: [
        { t: 'h2', v: '条件判断 if / elif / else' },
        { t: 'p', v: 'Python 用缩进表示代码块，if 后面跟条件表达式，以冒号结尾。条件成立时执行缩进的代码。elif 可以有多个，依次判断；else 处理所有条件都不满足的情况。' },
        { t: 'code', lang: 'python', label: 'score.py', v: 'score = 78\n\nif score >= 90:\n    level = "优秀"\nelif score >= 75:\n    level = "良好"\nelif score >= 60:\n    level = "及格"\nelse:\n    level = "不及格"\n\nprint("成绩等级：", level)\n\n# 单行写法（条件表达式）\nresult = "通过" if score >= 60 else "未通过"\nprint(result)' },
        { t: 'h2', v: '循环：for 与 while' },
        { t: 'p', v: 'for 循环用来遍历序列（列表、字符串、range 等），while 循环在条件为真时反复执行。range(n) 生成 0 到 n-1；range(1, 10, 2) 表示从 1 开始、步长为 2、不包含 10。' },
        { t: 'code', lang: 'python', label: 'loop.py', v: '# for 遍历\nfor i in range(1, 6):\n    print(i, end=" ")        # 1 2 3 4 5\nprint()\n\n# 计算 1 到 100 的和\ntotal = 0\nfor i in range(1, 101):\n    total += i\nprint("1~100 的和：", total)     # 5050\n\n# while 循环\nn = 5\nwhile n > 0:\n    print(n, end=" ")\n    n -= 1\nprint("发射！")' },
        { t: 'ul', v: ['break：立即跳出整个循环', 'continue：跳过本次循环剩下的语句，直接进入下一次迭代', 'pass：占位语句，什么也不做，用来保持语法完整', 'for ... else：循环正常结束（没有被 break 打断）时执行 else 块', '循环可以嵌套，但层数过多会明显降低可读性'] },
        { t: 'img', src: 'img/python/py-while-flow.png', alt: 'while 循环的执行流程：条件为真才进入循环体', cap: 'while 循环的执行流程：条件为真才进入循环体' },
        { t: 'h2', v: '函数的定义与调用' },
        { t: 'p', v: '用 def 关键字定义函数，函数体必须缩进。函数把一段逻辑封装起来，通过函数名加括号调用，可以避免重复代码，也让程序结构更清晰。' },
        { t: 'code', lang: 'python', label: 'func.py', v: 'def greet(name, greeting="你好"):\n    """打印问候语：name 是必选参数，greeting 是默认参数"""\n    return f"{greeting}，{name}！"\n\nprint(greet("小明"))                    # 你好，小明！\nprint(greet("小红", greeting="早上好"))   # 早上好，小红！\n\n# 返回多个值（本质是返回一个元组）\ndef min_max(nums):\n    return min(nums), max(nums)\n\nlo, hi = min_max([3, 1, 9, 4])\nprint(lo, hi)      # 1 9' },
        { t: 'table', head: ['参数类型', '写法', '说明'], rows: [['位置参数', 'def f(a, b)', '按顺序传入，最常用'], ['默认参数', 'def f(a, b=10)', '不传时使用默认值，必须放在位置参数后面'], ['关键字参数', 'f(a=1, b=2)', '按名字传参，顺序无关'], ['可变位置参数', 'def f(*args)', '接收任意多个位置参数，得到元组'], ['可变关键字参数', 'def f(**kwargs)', '接收任意多个关键字参数，得到字典']] },
        { t: 'img', src: 'img/python/py-define-function.png', alt: 'def 定义函数：函数名、参数、函数体', cap: 'def 定义函数：函数名、参数、函数体' },
        { t: 'img', src: 'img/python/py-factorial.png', alt: '递归函数 factorial：每次调用自己，直到 n == 1', cap: '递归函数 factorial：每次调用自己，直到 n == 1' },
        { t: 'h2', v: '变量作用域与 lambda' },
        { t: 'p', v: '函数内部定义的变量是局部变量，只在函数内有效；函数外定义的变量是全局变量。函数内要修改全局变量需要先用 global 声明。lambda 用于定义只有一行表达式的匿名函数。' },
        { t: 'code', lang: 'python', label: 'scope.py', v: 'count = 0\n\ndef add(n):\n    global count        # 声明使用全局变量\n    count += n\n\nadd(3)\nadd(5)\nprint(count)            # 8\n\n# lambda 匿名函数\nsquare = lambda x: x * x\nprint(square(6))        # 36\nnums = [5, 2, 9, 1]\nprint(sorted(nums, key=lambda x: -x))   # 降序：[9, 5, 2, 1]' },
        { t: 'tip', v: '<b>缩进规则：</b>同一个代码块必须保持相同缩进（推荐 4 个空格），不要混用 Tab 和空格，否则会报 IndentationError 或 TabError。这是 Python 新手最常见的语法错误。' }
      ],
      quiz: [
        { q: '在 for i in range(1, 5): 中，i 依次取到的值是？', options: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '1, 2, 3, 4', '0, 1, 2, 3, 4, 5'], answer: 2, explain: 'range(1, 5) 是左闭右开区间，包含 1 不包含 5，所以依次是 1、2、3、4。' },
        { q: '循环中遇到 continue 语句会怎样？', options: ['结束整个循环', '跳过本次循环剩余语句，进入下一次迭代', '程序报错退出', '重新从头开始循环'], answer: 1, explain: 'break 才是跳出整个循环，continue 只结束当前这一轮循环，继续下一次迭代。' },
        { q: '关于函数默认参数，下列说法正确的是？', options: ['默认参数必须写在所有位置参数前面', '一个函数最多只能有一个默认参数', '定义 def f(a, b=2) 后，调用 f(1) 时 b 取 2', '默认参数每次调用都会重新创建一个新对象'], answer: 2, explain: '默认参数必须放在位置参数后面，可以有多个；调用时未传参就取默认值。注意默认值若为列表等可变对象会在多次调用间共享，应写成 b=None。' }
      ]
    },
    {
      id: 'py4', title: '列表、元组、字典与集合', duration: '20 分钟',
      intro: 'Python 内置了四种常用的容器：列表、元组、字典和集合。它们分别适用于有序可变、有序不可变、键值映射和去重场景，是写程序时最常用的工具。',
      content: [
        { t: 'h2', v: '列表 list' },
        { t: 'p', v: '列表用方括号定义，元素可以是任意类型，支持增删改查。索引从 0 开始，负数索引表示从末尾倒数；切片 [start:stop:step] 是左闭右开区间，会返回一个新列表。' },
        { t: 'code', lang: 'python', label: 'list.py', v: 'fruits = ["苹果", "香蕉", "橘子"]\nprint(fruits[0], fruits[-1])     # 苹果 橘子\nprint(fruits[1:])                # ["香蕉", "橘子"]\n\nfruits.append("葡萄")            # 末尾追加\nfruits.insert(1, "草莓")          # 指定位置插入\nfruits.remove("香蕉")             # 删除指定元素\nlast = fruits.pop()              # 弹出并返回末尾元素\nfruits[0] = "红苹果"              # 修改元素\nprint(fruits, len(fruits))\n\nnums = [3, 1, 4, 1, 5]\nnums.sort()                      # 原地升序排序\nprint(nums, nums.index(4), nums.count(1))' },
        { t: 'table', head: ['方法', '作用'], rows: [['append(x)', '在末尾追加元素 x'], ['insert(i, x)', '在下标 i 处插入 x'], ['pop([i])', '删除并返回下标 i 的元素，默认最后一个'], ['remove(x)', '删除第一个值为 x 的元素'], ['sort() / reverse()', '原地排序 / 反转'], ['index(x) / count(x)', '查找下标 / 统计出现次数'], ['extend(iterable)', '把另一个序列的元素逐个追加进来']] },
        { t: 'h2', v: '元组 tuple' },
        { t: 'p', v: '元组用圆括号定义，一旦创建就不能修改，适合存放不会变化的一组数据，例如坐标、日期。单元素元组必须写成 (5,)，否则 (5) 只是一个整数。' },
        { t: 'code', lang: 'python', label: 'tuple.py', v: 'point = (3, 5)\nprint(point[0], point[1])        # 3 5\nx, y = point                     # 解包\nprint(x + y)                     # 8\n\nsingle = (5,)                    # 单元素元组，逗号不能少\nnot_tuple = (5)                  # 这只是整数 5\nprint(type(single), type(not_tuple))\n\n# 元组不可变，但其中存放的列表本身可以被修改\nrecord = (1, [2, 3])\nrecord[1].append(4)\nprint(record)                    # (1, [2, 3, 4])' },
        { t: 'h2', v: '字典 dict' },
        { t: 'p', v: '字典保存键值对，通过键快速查找值，键必须是不可变且唯一的（如字符串、数字、元组）。Python 3.7 起字典会保持插入顺序，查找和修改的平均复杂度都是 O(1)。' },
        { t: 'code', lang: 'python', label: 'dict.py', v: 'student = {"name": "小明", "age": 18, "score": 95}\n\nprint(student["name"])            # 小明\nprint(student.get("height", 0))   # 键不存在时返回默认值 0\nstudent["age"] = 19               # 修改已有键\nstudent["city"] = "北京"           # 新增键值对\n\nfor key, value in student.items():\n    print(key, ":", value)\n\nprint(student.keys())             # 所有键\nprint(student.values())           # 所有值\nprint("score" in student)         # True\nprint(student.pop("city"))        # 删除并返回对应的值' },
        { t: 'img', src: 'img/python/py-dict-example.png', alt: '字典由「键: 值」组成，通过键取值', cap: '字典由「键: 值」组成，通过键取值' },
        { t: 'h2', v: '集合 set' },
        { t: 'p', v: '集合是无序且不重复的元素集合，常用于去重和成员判断，也支持交集、并集、差集等运算。' },
        { t: 'code', lang: 'python', label: 'set.py', v: 'a = {1, 2, 3, 3}\nprint(a)                    # {1, 2, 3}，自动去重\nb = set([2, 3, 4, 5])\nprint(a & b)                # 交集 {2, 3}\nprint(a | b)                # 并集 {1, 2, 3, 4, 5}\nprint(a - b)                # 差集 {1}\nprint(a ^ b)                # 对称差集 {1, 4, 5}\n\n# 去重的经典写法\nwords = ["a", "b", "a", "c", "b"]\nprint(set(words))           # 去重后得到集合' },
        { t: 'ul', v: ['需要有序、可修改：用 list', '数据固定不变、希望更省内存或作为字典的键：用 tuple', '按键查找、描述对象属性：用 dict', '去重、判断元素是否存在：用 set', '遍历时不要同时删除列表元素，可以改用新列表，或倒序删除'] },
        { t: 'tip', v: '<b>常见坑：</b>空集合必须用 set() 创建，{} 创建的是空字典；集合元素必须可哈希，列表不能放进集合。另外 a = b = [] 这种写法会让两个变量指向同一个列表，修改其中一个另一个也会跟着变。' },
        { t: 'img', src: 'img/python/py-set-elements.png', alt: '集合中的元素不重复、无序', cap: '集合中的元素不重复、无序' },
        { t: 'img', src: 'img/python/py-set-intersection.png', alt: '交集：两个集合都有的元素', cap: '交集：两个集合都有的元素' }
      ],
      quiz: [
        { q: '下面哪个语句能创建一个空集合？', options: ['set()', '{}', '[]', '()'], answer: 0, explain: '{} 创建的是空字典，[] 是空列表，() 是空元组，只有 set() 才能创建空集合。' },
        { q: '已知 d = {"a": 1}，执行 d["b"] = 2 之后 d 是？', options: ['{"a": 1}', '{"b": 2}', '报错，因为键 b 不存在', '{"a": 1, "b": 2}'], answer: 3, explain: '给不存在的键赋值就是新增键值对，原键值对保留，所以 d 变成 {"a": 1, "b": 2}。' },
        { q: '下列哪种操作会修改原列表？', options: ['lst.append(5)', 'lst + [5]', 'lst[:]', 'sorted(lst)'], answer: 0, explain: 'append 是原地修改；+ 和切片都返回新列表，sorted 也返回新列表，原列表保持不变。' }
      ]
    },
    {
      id: 'py5', title: '模块、文件与异常处理', duration: '18 分钟',
      intro: '当代码越来越多，需要把它拆成模块来组织；程序运行时需要读写文件保存数据；而错误无法避免，需要用异常机制优雅地处理。',
      content: [
        { t: 'h2', v: '模块与导入' },
        { t: 'p', v: '一个 .py 文件就是一个模块。使用 import 导入标准库或自己写的模块，用 from ... import ... 导入其中的某个函数或变量。注意自己的模块名不要与标准库重名（如 math.py、random.py），否则会覆盖标准库导致奇怪的错误。' },
        { t: 'code', lang: 'python', label: 'use_module.py', v: 'import math\nfrom datetime import date\n\nprint(math.sqrt(16))         # 4.0\nprint(math.pi)               # 3.141592653589793\nprint(date.today())          # 今天的日期\n\n# 导入自己写的模块 mytool.py 里的函数（两个文件放在同一目录）\nfrom mytool import add\nprint(add(2, 3))             # 5' },
        { t: 'img', src: 'img/python/py-packages.png', alt: '包与子包：每个目录下都有一个 __init__.py', cap: '包与子包：每个目录下都有一个 __init__.py' },
        { t: 'h2', v: '__name__ 与模块测试' },
        { t: 'p', v: '每个模块都有 __name__ 变量：直接运行该文件时它等于字符串 "__main__"，被别的文件导入时它等于模块名。因此常用 if __name__ == "__main__": 来写测试代码，保证只在直接运行时执行。' },
        { t: 'code', lang: 'python', label: 'mytool.py', v: 'def add(a, b):\n    return a + b\n\nif __name__ == "__main__":\n    # 只有直接运行 python mytool.py 时才会执行\n    print(add(1, 2))' },
        { t: 'h2', v: '文件读写' },
        { t: 'table', head: ['模式', '含义'], rows: [['"r"', '只读，文件必须存在（默认模式）'], ['"w"', '写入，不存在则创建，存在则清空原有内容'], ['"a"', '追加写入，写到文件末尾'], ['"rb" / "wb"', '二进制读 / 写，用于图片、音频等文件'], ['"r+"', '读写，文件必须存在']] },
        { t: 'p', v: '推荐使用 with open(...) as f 的写法：代码块结束后会自动关闭文件，即使中间发生异常也不会泄露文件句柄。读写文本文件时建议显式指定 encoding="utf-8"，避免中文乱码。' },
        { t: 'code', lang: 'python', label: 'file_demo.py', v: '# 写入文件\nwith open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("第一行内容\\n")\n    f.write("第二行内容\\n")\n\n# 读取全部内容\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    content = f.read()\n    print(content)\n\n# 按行读取\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    for line in f:\n        print(line.strip())' },
        { t: 'h2', v: '异常处理 try / except' },
        { t: 'p', v: '程序出错时 Python 会抛出异常。用 try 包住可能出错的代码，用 except 捕获指定异常并处理，finally 中的代码无论是否出错都会执行。' },
        { t: 'code', lang: 'python', label: 'exception.py', v: 'try:\n    num = int(input("请输入一个整数："))\n    result = 100 / num\n    print("结果是", result)\nexcept ValueError:\n    print("输入的不是合法整数！")\nexcept ZeroDivisionError:\n    print("除数不能为 0！")\nexcept Exception as e:\n    print("发生了未知错误：", e)\nelse:\n    print("没有发生异常时执行")\nfinally:\n    print("无论如何都会执行")' },
        { t: 'ul', v: ['ValueError：值不合法，如 int("abc")', 'ZeroDivisionError：除数为 0', 'FileNotFoundError：打开的文件不存在', 'IndexError：列表下标越界', 'KeyError：字典中不存在该键', 'TypeError：类型不匹配，如 "1" + 1'] },
        { t: 'tip', v: '<b>良好习惯：</b>不要用裸的 except: 吞掉所有异常，这会掩盖真正的 bug；应捕获具体的异常类型。读写文件、网络连接等资源操作尽量用 with 语句管理，确保资源被正确释放。' }
      ],
      quiz: [
        { q: '打开文件时使用 with open(...) as f 的主要好处是？', options: ['读取速度更快', '可以省略文件编码设置', '离开代码块后会自动关闭文件', '只能读取不能写入'], answer: 2, explain: 'with 是上下文管理器，代码块结束时（包括异常退出）会自动调用 close 关闭文件。' },
        { q: '以 "w" 模式打开一个已存在的文件会怎样？', options: ['在文件末尾追加内容', '保留原内容并从开头覆盖写入', '清空原文件内容后再写入', '报错，因为文件已存在'], answer: 2, explain: '"w" 会先截断清空文件内容；想在末尾追加应使用 "a" 模式。' },
        { q: 'if __name__ == "__main__": 的作用是？', options: ['判断当前模块是否被直接运行', '判断文件是否存在', '定义一个名为 main 的函数', '强制程序立刻退出'], answer: 0, explain: '直接运行该文件时 __name__ 的值为 "__main__"，被其他文件导入时值为模块名，所以可以用来放测试代码。' }
      ]
    },
    {
      id: 'py6', title: '面向对象与常用标准库', duration: '20 分钟',
      intro: '面向对象把数据和行为封装成类，让大型程序更易维护。本章还会介绍 os、datetime、json、random 等高频标准库模块。',
      content: [
        { t: 'h2', v: '类与对象' },
        { t: 'p', v: '类是对一类事物的抽象，包含属性（数据）和方法（函数）。用 class 定义类，__init__ 是构造方法，创建对象时自动调用，self 代表当前实例本身。' },
        { t: 'code', lang: 'python', label: 'student.py', v: 'class Student:\n    school = "阳光中学"            # 类属性，所有实例共享\n\n    def __init__(self, name, score):\n        self.name = name           # 实例属性\n        self.score = score\n\n    def show(self):\n        print(f"{self.name} 来自 {self.school}，成绩 {self.score}")\n\n    def is_pass(self):\n        return self.score >= 60\n\ns1 = Student("小明", 85)\ns1.show()\nprint(s1.is_pass())                # True\nprint(Student.school)              # 阳光中学' },
        { t: 'h2', v: '封装、继承与多态' },
        { t: 'ul', v: ['封装：把属性和操作封装在对象内部，外部通过属性名或方法访问，不必了解内部细节', '继承：class Dog(Animal) 表示 Dog 继承 Animal，自动拥有父类的属性和方法', '多态：不同子类重写同名方法后，调用同一接口会表现出不同的行为', 'super().__init__(...) 用于在子类中调用父类的构造方法', 'Python 约定以单下划线开头的属性为“保护”成员，双下划线开头的为私有成员'] },
        { t: 'code', lang: 'python', label: 'inherit.py', v: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name} 汪汪叫"\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name} 喵喵叫"\n\nfor a in [Dog("旺财"), Cat("咪咪")]:\n    print(a.speak())' },
        { t: 'img', src: 'img/python/py-inheritance.png', alt: '子类继承父类，并可重写父类方法', cap: '子类继承父类，并可重写父类方法' },
        { t: 'h2', v: '魔术方法' },
        { t: 'p', v: '以双下划线开头和结尾的方法是 Python 的特殊方法（魔术方法），可以让对象支持内置操作。例如 __str__ 决定 print 对象时的显示内容，__len__ 支持 len()，__eq__ 支持 == 比较。' },
        { t: 'code', lang: 'python', label: 'magic.py', v: 'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\n    def __str__(self):\n        return f"《{self.title}》共 {self.pages} 页"\n\n    def __len__(self):\n        return self.pages\n\nb = Book("Python 入门", 320)\nprint(b)            # 《Python 入门》共 320 页\nprint(len(b))       # 320' },
        { t: 'h2', v: '常用标准库' },
        { t: 'table', head: ['模块', '常用功能'], rows: [['os', 'os.getcwd() 当前目录、os.listdir() 列目录、os.path.join() 拼路径、os.makedirs() 建目录'], ['sys', 'sys.argv 命令行参数、sys.exit() 退出程序、sys.path 模块搜索路径'], ['datetime', 'date.today() 今天日期、datetime.now() 当前时间、strftime() 格式化输出'], ['json', 'json.dumps() 转 JSON 字符串、json.loads() 解析字符串、json.dump()/load() 读写文件'], ['random', 'random.randint(a, b) 随机整数、random.choice() 随机选一个、random.shuffle() 打乱'], ['re', 're.findall() 查找全部、re.match() 从头匹配、re.sub() 替换'], ['collections', 'Counter 计数器、defaultdict 默认值字典、deque 双端队列']] },
        { t: 'code', lang: 'python', label: 'stdlib.py', v: 'import json, random, os\nfrom datetime import datetime\nfrom collections import Counter\n\n# json 序列化与反序列化\ndata = {"name": "小明", "skills": ["Python", "SQL"]}\ntext = json.dumps(data, ensure_ascii=False)\nprint(text)\nprint(json.loads(text)["skills"])       # ["Python", "SQL"]\n\n# 随机整数\nprint(random.randint(1, 10))             # 1~10 之间的随机整数\n\n# 日期时间格式化\nnow = datetime.now()\nprint(now.strftime("%Y-%m-%d %H:%M:%S"))\n\n# 计数\nprint(Counter("abracadabra").most_common(2))   # 出现最多的前两个字符' },
        { t: 'tip', v: '<b>学习建议：</b>标准库不用死记硬背，记住“有这样一个模块”即可，用的时候查官方文档。写代码前先想清楚需要什么功能，再去找对应的库，这是 Python 开发者的常用工作方式。' }
      ],
      quiz: [
        { q: '类中 __init__ 方法的作用是？', options: ['创建实例时自动调用，用来初始化属性', '定义类属性', '销毁对象时自动调用', '把对象转换成字符串'], answer: 0, explain: '__init__ 是构造方法，实例化对象时自动执行，常用于给 self 的属性赋初值。' },
        { q: 'class Dog(Animal) 这种写法表示？', options: ['Dog 是 Animal 的一个实例', 'Animal 继承自 Dog', 'Dog 和 Animal 没有任何关系', 'Dog 继承自 Animal'], answer: 3, explain: '类名后面括号里写父类名表示继承，Dog 会自动拥有 Animal 的属性和方法。' },
        { q: '把 Python 字典转换成 JSON 字符串，应使用？', options: ['json.loads()', 'json.dumps()', 'json.load()', 'str()'], answer: 1, explain: 'dumps 即 dump string，把对象转成字符串；loads 相反，把字符串解析回对象；load 和 dump 用于文件。' }
      ]
    }
  ]
};
