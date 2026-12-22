/* ================= C# 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.csharp = {
  id: 'csharp',
  name: 'C#',
  badge: 'C#',
  desc: '微软推出的现代面向对象语言，语法优雅，生态强大，广泛用于桌面软件、游戏（Unity）与后端开发。',
  level: '零基础 → 进阶',
  chapters: [
    {
      id: 'cs1', title: 'C# 简介与第一个程序', duration: '12 分钟',
      intro: 'C#（读作 C Sharp）由微软在 2000 年推出，运行在 .NET 平台上。它吸收了 Java 和 C++ 的优点，语法现代、内存安全，是开发 Windows 应用、Unity 游戏和 ASP.NET 网站的主力语言。',
      content: [
        { t: 'h2', v: 'C# 的特点' },
        { t: 'ul', v: ['完全面向对象：一切皆对象，连基本类型也有方法。', '自动内存管理：垃圾回收器（GC）自动释放不再使用的内存。', '类型安全：编译期严格检查类型，减少运行时错误。', '跨平台：.NET Core / .NET 5+ 可在 Windows、Linux、macOS 上运行。'] },
        { t: 'h2', v: '第一个 C# 程序' },
        { t: 'code', lang: 'csharp', label: 'Program.cs', v: 'using System;\n\nnamespace HelloApp\n{\n    class Program\n    {\n        static void Main(string[] args)\n        {\n            Console.WriteLine("Hello, C#!");\n            Console.ReadLine();\n        }\n    }\n}' },
        { t: 'ul', v: ['using System;：引入 System 命名空间，Console 类就在其中。', 'namespace：命名空间，用来组织代码、避免命名冲突。', 'class Program：类，C# 代码都写在类里。', 'static void Main：程序入口方法。', 'Console.WriteLine：向控制台输出一行文字。'] },
        { t: 'h2', v: '现代 C# 的简化写法' },
        { t: 'p', v: '从 C# 9 开始支持顶级语句，小脚本可以省略 Main 方法：' },
        { t: 'code', lang: 'csharp', label: 'Program.cs', v: 'Console.WriteLine("Hello, C#!");' },
        { t: 'h2', v: '编译与运行' },
        { t: 'code', lang: 'bash', label: '终端', v: 'dotnet new console -n HelloApp\ncd HelloApp\ndotnet run' },
        { t: 'tip', v: '<b>小知识：</b>C# 的 Console.WriteLine 输出后会自动换行，而 Console.Write 不换行。这两个方法会贯穿你的整个学习过程。' }
      ],
      quiz: [
        { q: 'C# 程序的入口方法是？', options: ['Start()', 'Main()', 'Run()', 'Init()'], answer: 1, explain: 'C# 程序从 static void Main 方法开始执行。' },
        { q: '向控制台输出一行文字并换行，应使用？', options: ['Console.Write', 'Console.WriteLine', 'print', 'printf'], answer: 1, explain: 'WriteLine 输出后自动换行。' },
        { q: 'C# 运行在哪个平台上？', options: ['JVM', '.NET', 'CLR only on Linux', 'Python 解释器'], answer: 1, explain: 'C# 编译为 IL 中间语言，运行在 .NET 运行时上。' },
        { q: 'using System; 的作用是？', options: ['定义变量', '引入命名空间', '创建类', '启动程序'], answer: 1, explain: 'using 指令引入命名空间，方便直接使用其中的类型。' }
      ]
    },
    {
      id: 'cs2', title: '变量、数据类型与类型转换', duration: '14 分钟',
      intro: 'C# 是强类型语言，每个变量都有明确的类型。它的类型系统比 C 更严格，也提供了更丰富的内置类型。',
      content: [
        { t: 'h2', v: '常用数据类型' },
        { t: 'table', head: ['类型', '说明', '示例'], rows: [['int', '32 位整数', 'int a = 10;'], ['long', '64 位整数', 'long big = 100L;'], ['double', '双精度浮点', 'double d = 3.14;'], ['decimal', '高精度小数（金额）', 'decimal money = 9.99m;'], ['bool', '布尔', 'bool ok = true;'], ['char', '字符', "char c = 'A';"], ['string', '字符串', 'string s = "你好";']] },
        { t: 'p', v: 'C# 中 decimal 类型专为财务计算设计，能避免浮点误差，处理金额时优先使用。' },
        { t: 'h2', v: 'var 类型推断' },
        { t: 'code', lang: 'csharp', label: 'var.cs', v: 'var name = "小明";     // 推断为 string\nvar age = 18;           // 推断为 int\nvar price = 9.99m;      // 推断为 decimal' },
        { t: 'h2', v: '隐式与显式转换' },
        { t: 'code', lang: 'csharp', label: 'cast.cs', v: 'int a = 10;\ndouble b = a;            // 隐式转换：小范围 → 大范围，安全\n\nint c = (int)3.99;       // 显式转换：结果为 3（截断小数）\nstring s = "123";\nint n = int.Parse(s);    // 字符串转整数\nint n2 = Convert.ToInt32("456");\n\nbool ok = int.TryParse("abc", out int result);  // 安全转换，失败返回 false' },
        { t: 'warn', v: '<b>注意：</b>Convert.ToInt32 遇到 "abc" 会抛异常，而 TryParse 不会。处理用户输入时优先使用 TryParse，避免程序崩溃。' },
        { t: 'h2', v: '字符串插值' },
        { t: 'code', lang: 'csharp', label: 'interp.cs', v: 'string name = "小明";\nint age = 18;\nConsole.WriteLine($"你好，{name}，你今年 {age} 岁");\nConsole.WriteLine($"明年你 {age + 1} 岁");' },
        { t: 'h2', v: '常量与只读' },
        { t: 'code', lang: 'csharp', label: 'const.cs', v: 'const double PI = 3.14159;   // 编译期常量\nreadonly int max = 100;        // 只读字段，可在构造函数中赋值' }
      ],
      quiz: [
        { q: 'C# 中处理金额最适合使用哪种类型？', options: ['float', 'double', 'decimal', 'int'], answer: 2, explain: 'decimal 是 128 位高精度十进制类型，适合财务计算。' },
        { q: 'int c = (int)3.99; 则 c 的值是？', options: ['4', '3', '3.99', '编译错误'], answer: 1, explain: '显式转换会截断小数部分，结果为 3。' },
        { q: 'var 关键字的作用是？', options: ['声明动态类型', '让编译器推断类型', '声明常量', '创建对象'], answer: 1, explain: 'var 只是让编译器根据初始值推断静态类型，并不是动态类型。' },
        { q: '把字符串安全地转换为整数且不抛异常，应使用？', options: ['int.Parse', 'Convert.ToInt32', 'int.TryParse', 'ToString'], answer: 2, explain: 'TryParse 返回 bool 表示是否成功，不会抛出异常。' }
      ]
    },
    {
      id: 'cs3', title: '运算符与流程控制', duration: '15 分钟',
      intro: 'C# 的运算符和 C/C++ 基本一致，流程控制语句也类似，但 C# 增加了一些更现代的语法糖，比如 foreach 和 switch 模式匹配。',
      content: [
        { t: 'h2', v: '运算符速览' },
        { t: 'code', lang: 'csharp', label: 'op.cs', v: 'int a = 10, b = 3;\nConsole.WriteLine(a + b);   // 13\nConsole.WriteLine(a / b);   // 3（整数除法）\nConsole.WriteLine(a % b);   // 1\nConsole.WriteLine(a > b && b > 0);  // True\n\nbool isAdult = age >= 18;\nstring msg = isAdult ? "成年" : "未成年";   // 三元运算符' },
        { t: 'h2', v: 'if-else' },
        { t: 'code', lang: 'csharp', label: 'if.cs', v: 'int score = 85;\nif (score >= 90)\n{\n    Console.WriteLine("优秀");\n}\nelse if (score >= 60)\n{\n    Console.WriteLine("及格");\n}\nelse\n{\n    Console.WriteLine("不及格");\n}' },
        { t: 'img', src: 'img/csharp/cs-if-else.png', alt: '条件成立与不成立时分别走 if 与 else 分支', cap: '条件成立与不成立时分别走 if 与 else 分支' },
        { t: 'h2', v: 'switch 与模式匹配' },
        { t: 'code', lang: 'csharp', label: 'switch.cs', v: 'int day = 3;\nswitch (day)\n{\n    case 1:\n        Console.WriteLine("周一");\n        break;\n    case 2:\n        Console.WriteLine("周二");\n        break;\n    default:\n        Console.WriteLine("其他");\n        break;\n}\n\n// 现代 C# 的 switch 表达式\nstring level = day switch\n{\n    1 => "周一",\n    2 => "周二",\n    _ => "其他"\n};\nConsole.WriteLine(level);   // 其他' },
        { t: 'p', v: 'C# 的 switch 不允许像 C 那样“穿透”，每个 case 必须用 break 结束（除非 case 为空）。这从语法上避免了忘记 break 的坑。' },
        { t: 'h2', v: '循环：for、while、do-while、foreach' },
        { t: 'code', lang: 'csharp', label: 'loop.cs', v: '// for 循环\nfor (int i = 1; i <= 5; i++)\n{\n    Console.Write(i + " ");\n}\nConsole.WriteLine();\n\n// foreach 遍历数组/集合\nstring[] fruits = { "苹果", "香蕉", "橙子" };\nforeach (string f in fruits)\n{\n    Console.WriteLine(f);\n}\n\n// while\nint n = 3;\nwhile (n > 0)\n{\n    Console.WriteLine(n);\n    n--;\n}' },
        { t: 'h2', v: 'break 与 continue' },
        { t: 'code', lang: 'csharp', label: 'bc.cs', v: 'for (int i = 1; i <= 10; i++)\n{\n    if (i % 2 == 0) continue;   // 跳过偶数\n    if (i > 7) break;           // 超过 7 结束循环\n    Console.Write(i + " ");     // 1 3 5 7\n}' },
        { t: 'tip', v: '<b>foreach 的优势：</b>遍历数组或集合时，foreach 不需要关心下标，代码更简洁，也不容易写出越界错误。' },
        { t: 'img', src: 'img/csharp/cs-break.png', alt: 'break 直接跳出整个循环', cap: 'break 直接跳出整个循环' },
        { t: 'img', src: 'img/csharp/cs-continue.png', alt: 'continue 跳过本轮剩余语句，进入下一轮', cap: 'continue 跳过本轮剩余语句，进入下一轮' }
      ],
      quiz: [
        { q: 'C# 中 7 / 2 的结果是？', options: ['3.5', '3', '4', '编译错误'], answer: 1, explain: '两个 int 相除，结果仍是 int，小数被截断。' },
        { q: 'C# 的 switch 中 case 后忘记写 break 会怎样？', options: ['继续执行下一个 case', '编译错误', '自动跳出', '运行时崩溃'], answer: 1, explain: 'C# 禁止 case 穿透（除非 case 为空），会编译报错。' },
        { q: '遍历数组最简洁的循环是？', options: ['for', 'while', 'foreach', 'do-while'], answer: 2, explain: 'foreach 直接遍历每个元素，无需下标。' },
        { q: 'string msg = ok ? "是" : "否"; 使用了什么运算符？', options: ['逻辑运算符', '三元（条件）运算符', '赋值运算符', '位运算符'], answer: 1, explain: '条件 ? 值1 : 值2 是三元运算符。' }
      ]
    },
    {
      id: 'cs4', title: '数组与集合', duration: '16 分钟',
      intro: '数组用来存一组固定长度的同类型数据；而 List、Dictionary 等集合则可以动态增长，是实际开发中使用最多的数据结构。',
      content: [
        { t: 'h2', v: '数组' },
        { t: 'code', lang: 'csharp', label: 'array.cs', v: 'int[] scores = { 90, 85, 78, 92, 88 };\nConsole.WriteLine(scores.Length);    // 5\nConsole.WriteLine(scores[0]);       // 90\n\nint[] empty = new int[5];           // 5 个元素，默认值 0\nstring[] names = new string[3];     // 默认 null\n\n// 二维数组\nint[,] matrix = { { 1, 2 }, { 3, 4 } };\nConsole.WriteLine(matrix[1, 0]);    // 3' },
        { t: 'img', src: 'img/csharp/cs-2d-array-index.png', alt: '二维数组用 [行, 列] 两个下标定位元素', cap: '二维数组用 [行, 列] 两个下标定位元素' },
        { t: 'h2', v: 'List<T> 动态列表' },
        { t: 'code', lang: 'csharp', label: 'list.cs', v: 'using System.Collections.Generic;\n\nList<int> nums = new List<int> { 10, 20, 30 };\nnums.Add(40);              // 添加\nnums.Insert(0, 5);         // 在索引 0 插入\nnums.Remove(20);           // 删除值 20\nnums.RemoveAt(0);          // 按索引删除\nConsole.WriteLine(nums.Count);    // 3\nConsole.WriteLine(nums.Contains(30));  // True\n\nforeach (int n in nums) Console.WriteLine(n);' },
        { t: 'table', head: ['方法/属性', '作用'], rows: [['Add(x)', '末尾添加'], ['Insert(i, x)', '在索引 i 插入'], ['Remove(x)', '删除第一个匹配值'], ['RemoveAt(i)', '删除索引 i 处元素'], ['Contains(x)', '是否包含'], ['Count', '元素个数'], ['Clear()', '清空'], ['Sort()', '排序']] },
        { t: 'h2', v: 'Dictionary<K, V> 字典' },
        { t: 'code', lang: 'csharp', label: 'dict.cs', v: 'Dictionary<string, int> ages = new Dictionary<string, int>();\nages["小明"] = 18;\nages["小红"] = 19;\n\nConsole.WriteLine(ages["小明"]);     // 18\nif (ages.ContainsKey("小刚"))\n{\n    Console.WriteLine(ages["小刚"]);\n}\n\nforeach (KeyValuePair<string, int> kv in ages)\n{\n    Console.WriteLine($"{kv.Key}: {kv.Value}");\n}' },
        { t: 'h2', v: 'HashSet<T> 集合' },
        { t: 'code', lang: 'csharp', label: 'hashset.cs', v: 'HashSet<int> set = new HashSet<int> { 1, 2, 2, 3 };\nConsole.WriteLine(set.Count);   // 3，自动去重\nset.Add(2);                     // 已存在，返回 false\nConsole.WriteLine(set.Contains(3));  // True' },
        { t: 'tip', v: '<b>选择建议：</b>长度固定用数组；需要频繁增删用 List；按 key 查 value 用 Dictionary；需要去重用 HashSet。' }
      ],
      quiz: [
        { q: '获取数组长度的属性是？', options: ['Count', 'Length', 'Size', 'len()'], answer: 1, explain: '数组用 Length，List 用 Count。' },
        { q: 'List<int> 中删除索引为 2 的元素，应使用？', options: ['Remove(2)', 'RemoveAt(2)', 'Delete(2)', 'Pop(2)'], answer: 1, explain: 'RemoveAt 按索引删除，Remove 按值删除。' },
        { q: 'Dictionary 中存储的是？', options: ['单个值', '键值对', '只有键', '只有值'], answer: 1, explain: 'Dictionary<K,V> 存储键值对，通过键快速查找值。' },
        { q: 'HashSet<int> { 1, 2, 2, 3 } 的 Count 是？', options: ['4', '3', '2', '1'], answer: 1, explain: 'HashSet 自动去重，包含 1、2、3 共 3 个元素。' }
      ]
    },
    {
      id: 'cs5', title: '方法与参数', duration: '14 分钟',
      intro: '方法（Method）是 C# 中组织代码的基本单位，相当于 C 语言的函数。C# 的方法支持 ref、out、params、可选参数等多种参数修饰符，非常灵活。',
      content: [
        { t: 'h2', v: '定义与调用方法' },
        { t: 'code', lang: 'csharp', label: 'method.cs', v: 'class Program\n{\n    static int Add(int a, int b)\n    {\n        return a + b;\n    }\n\n    static void Greet(string name)\n    {\n        Console.WriteLine($"你好，{name}");\n    }\n\n    static void Main()\n    {\n        int sum = Add(3, 5);\n        Console.WriteLine(sum);   // 8\n        Greet("小明");\n    }\n}' },
        { t: 'h2', v: 'ref 与 out 参数' },
        { t: 'code', lang: 'csharp', label: 'refout.cs', v: '// ref：传入前必须初始化，方法内可修改\nstatic void Double(ref int x)\n{\n    x *= 2;\n}\n\n// out：方法内必须赋值，适合返回多个结果\nstatic bool TryDivide(int a, int b, out int result)\n{\n    if (b == 0)\n    {\n        result = 0;\n        return false;\n    }\n    result = a / b;\n    return true;\n}\n\nint n = 5;\nDouble(ref n);          // n 变成 10\nif (TryDivide(10, 2, out int q))\n    Console.WriteLine(q);   // 5' },
        { t: 'h2', v: 'params 可变参数' },
        { t: 'code', lang: 'csharp', label: 'params.cs', v: 'static int Sum(params int[] nums)\n{\n    int total = 0;\n    foreach (int n in nums) total += n;\n    return total;\n}\n\nConsole.WriteLine(Sum(1, 2, 3));          // 6\nConsole.WriteLine(Sum(1, 2, 3, 4, 5));    // 15' },
        { t: 'h2', v: '可选参数与命名参数' },
        { t: 'code', lang: 'csharp', label: 'optional.cs', v: 'static void PrintInfo(string name, int age = 18, string city = "北京")\n{\n    Console.WriteLine($"{name}, {age}, {city}");\n}\n\nPrintInfo("小明");                    // 小明, 18, 北京\nPrintInfo("小红", 20);                // 小红, 20, 北京\nPrintInfo("小刚", city: "上海");       // 小刚, 18, 上海（命名参数）' },
        { t: 'h2', v: '方法重载' },
        { t: 'code', lang: 'csharp', label: 'overload.cs', v: 'static int Add(int a, int b) => a + b;\nstatic double Add(double a, double b) => a + b;\nstatic string Add(string a, string b) => a + b;\n// => 是表达式体写法，等价于 { return ...; }' },
        { t: 'tip', v: '<b>out 的妙用：</b>.NET 中大量 TryXxx 方法（如 int.TryParse、dict.TryGetValue）都使用 out 参数返回结果，配合 if 判断非常优雅。' }
      ],
      quiz: [
        { q: 'ref 参数与普通参数的区别是？', options: ['没有区别', 'ref 允许方法修改实参', 'ref 只能传字符串', 'ref 不需要初始化'], answer: 1, explain: 'ref 传递引用，方法内修改会影响实参。' },
        { q: 'out 参数在方法内部必须？', options: ['可以不赋值', '必须赋值后才能返回', '只能读', '声明为 const'], answer: 1, explain: 'out 参数在方法返回前必须被赋值。' },
        { q: 'params int[] nums 的作用是？', options: ['只接受一个整数', '接受任意数量的 int 参数', '返回数组', '限制参数数量'], answer: 1, explain: 'params 让方法可以接受可变数量的参数。' },
        { q: 'static int Add(int a, int b) => a + b; 中 => 表示？', options: ['lambda', '表达式体成员', '条件运算', '比较'], answer: 1, explain: '=> 用于表达式体方法，等价于 return a + b;' }
      ]
    },
    {
      id: 'cs6', title: '面向对象：类与对象', duration: '18 分钟',
      intro: 'C# 是纯面向对象语言。类是对象的模板，封装了数据（字段/属性）和行为（方法）。掌握类，就掌握了 C# 的灵魂。',
      content: [
        { t: 'h2', v: '定义类' },
        { t: 'code', lang: 'csharp', label: 'class.cs', v: 'class Student\n{\n    // 字段\n    public string Name;\n    public int Age;\n\n    // 方法\n    public void Introduce()\n    {\n        Console.WriteLine($"我叫{Name}，今年{Age}岁");\n    }\n}\n\n// 使用\nStudent s = new Student();\ns.Name = "小明";\ns.Age = 18;\ns.Introduce();' },
        { t: 'h2', v: '属性 Property' },
        { t: 'p', v: 'C# 的属性是对字段的封装，可以控制读写权限，并加入验证逻辑：' },
        { t: 'code', lang: 'csharp', label: 'property.cs', v: 'class Person\n{\n    private int age;\n\n    public string Name { get; set; }   // 自动属性\n\n    public int Age\n    {\n        get { return age; }\n        set\n        {\n            if (value >= 0 && value <= 150)\n                age = value;\n            else\n                throw new ArgumentException("年龄不合法");\n        }\n    }\n}\n\nPerson p = new Person();\np.Name = "小明";\np.Age = 18;' },
        { t: 'h2', v: '构造函数' },
        { t: 'code', lang: 'csharp', label: 'ctor.cs', v: 'class Point\n{\n    public int X { get; }\n    public int Y { get; }\n\n    public Point(int x, int y)\n    {\n        X = x;\n        Y = y;\n    }\n\n    public Point() : this(0, 0) { }   // 无参构造调用有参构造\n}\n\nPoint p1 = new Point(3, 4);\nPoint p2 = new Point();' },
        { t: 'h2', v: '访问修饰符' },
        { t: 'table', head: ['修饰符', '可见范围'], rows: [['public', '任何地方可访问'], ['private', '仅类内部（默认）'], ['protected', '类内部及派生类'], ['internal', '同一程序集内'], ['protected internal', 'protected + internal']] },
        { t: 'h2', v: '静态成员' },
        { t: 'code', lang: 'csharp', label: 'static.cs', v: 'class MathUtil\n{\n    public static double PI = 3.14159;\n\n    public static double CircleArea(double r)\n    {\n        return PI * r * r;\n    }\n}\n\ndouble area = MathUtil.CircleArea(2);   // 直接通过类名调用' },
        { t: 'tip', v: '<b>最佳实践：</b>字段尽量设为 private，通过属性暴露。属性名用大驼峰（Name、Age），私有字段常用小驼峰或 _ 开头（_name）。' }
      ],
      quiz: [
        { q: '创建对象使用的关键字是？', options: ['new', 'create', 'alloc', 'malloc'], answer: 0, explain: 'C# 用 new 创建对象实例。' },
        { q: '自动属性 public string Name { get; set; } 的作用是？', options: ['定义方法', '定义可读写的属性', '定义常量', '定义命名空间'], answer: 1, explain: '自动属性由编译器生成隐藏的私有字段，提供读写访问。' },
        { q: '类的默认访问修饰符是？', options: ['public', 'private', 'internal', 'protected'], answer: 2, explain: 'C# 中类成员的默认修饰符是 private，顶级类的默认是 internal。' },
        { q: '静态方法应该怎样调用？', options: ['通过对象实例调用', '通过类名调用', '通过命名空间调用', '不能调用'], answer: 1, explain: '静态成员属于类本身，用类名.成员名 调用。' }
      ]
    },
    {
      id: 'cs7', title: '继承、接口与多态', duration: '18 分钟',
      intro: '继承让类之间形成“is-a”关系，接口定义“能做什么”的契约，多态让同一接口在不同对象上表现出不同行为。',
      content: [
        { t: 'h2', v: '继承' },
        { t: 'code', lang: 'csharp', label: 'inherit.cs', v: 'class Animal\n{\n    public virtual void Speak()\n    {\n        Console.WriteLine("动物发出声音");\n    }\n}\n\nclass Dog : Animal\n{\n    public override void Speak()\n    {\n        Console.WriteLine("汪汪汪");\n    }\n}\n\nDog d = new Dog();\nd.Speak();   // 汪汪汪' },
        { t: 'p', v: 'C# 用 : 表示继承。父类方法需要 virtual 才能被子类 override；子类也可以用 base 关键字调用父类成员。' },
        { t: 'h2', v: '多态' },
        { t: 'code', lang: 'csharp', label: 'poly.cs', v: 'Animal a = new Dog();   // 父类引用指向子类对象\na.Speak();               // 汪汪汪（运行时决定）\n\nList<Animal> animals = new List<Animal>\n{\n    new Dog(),\n    new Cat()\n};\nforeach (Animal an in animals)\n{\n    an.Speak();   // 各自执行自己的版本\n}' },
        { t: 'h2', v: '抽象类与抽象方法' },
        { t: 'code', lang: 'csharp', label: 'abstract.cs', v: 'abstract class Shape\n{\n    public abstract double Area();   // 没有实现，子类必须重写\n\n    public virtual void Show()\n    {\n        Console.WriteLine($"面积: {Area():F2}");\n    }\n}\n\nclass Circle : Shape\n{\n    public double R { get; set; }\n    public override double Area() => Math.PI * R * R;\n}' },
        { t: 'h2', v: '接口 interface' },
        { t: 'p', v: '接口只定义“能做什么”，不关心“怎么做”。一个类可以实现多个接口，弥补了 C# 单继承的限制。' },
        { t: 'code', lang: 'csharp', label: 'interface.cs', v: 'interface IFlyable\n{\n    void Fly();\n}\n\ninterface ISwimmable\n{\n    void Swim();\n}\n\nclass Duck : Animal, IFlyable, ISwimmable\n{\n    public void Fly() => Console.WriteLine("鸭子会飞");\n    public void Swim() => Console.WriteLine("鸭子会游泳");\n    public override void Speak() => Console.WriteLine("嘎嘎嘎");\n}' },
        { t: 'table', head: ['概念', '说明'], rows: [['virtual', '父类允许子类重写'], ['override', '子类重写父类虚方法'], ['abstract', '抽象成员，必须被子类实现'], ['sealed', '禁止继续继承或重写'], ['base', '访问父类成员']] },
        { t: 'tip', v: '<b>设计原则：</b>面向接口编程。方法参数尽量用接口类型，而不是具体类，这样代码更灵活、更易扩展。' }
      ],
      quiz: [
        { q: 'C# 中表示继承的符号是？', options: ['extends', ':', '->', 'implements'], answer: 1, explain: 'C# 使用冒号 : 表示继承或实现接口。' },
        { q: '子类重写父类虚方法需要用什么关键字？', options: ['virtual', 'override', 'new', 'abstract'], answer: 1, explain: '父类用 virtual，子类用 override。' },
        { q: '一个类可以实现几个接口？', options: ['只能 1 个', '最多 2 个', '任意多个', '不能实现'], answer: 2, explain: 'C# 类只能继承一个类，但可以实现多个接口。' },
        { q: '抽象方法的特点是？', options: ['有方法体', '只有声明没有实现，子类必须重写', '只能用 static 修饰', '不能被子类访问'], answer: 1, explain: '抽象方法没有实现，必须在非抽象子类中 override。' }
      ]
    },
    {
      id: 'cs8', title: '泛型与 LINQ', duration: '18 分钟',
      intro: '泛型让代码可以复用不同的类型，同时保持类型安全。LINQ（语言集成查询）则让你用类似 SQL 的方式操作集合，是 C# 最受欢迎的特性之一。',
      content: [
        { t: 'h2', v: '泛型方法' },
        { t: 'code', lang: 'csharp', label: 'generic.cs', v: 'static T Max<T>(T a, T b) where T : IComparable<T>\n{\n    return a.CompareTo(b) >= 0 ? a : b;\n}\n\nConsole.WriteLine(Max(3, 7));          // 7\nConsole.WriteLine(Max("a", "b"));      // b\nConsole.WriteLine(Max(2.5, 1.8));      // 2.5' },
        { t: 'h2', v: '泛型类' },
        { t: 'code', lang: 'csharp', label: 'box.cs', v: 'class Box<T>\n{\n    public T Value { get; set; }\n    public Box(T value) { Value = value; }\n}\n\nBox<int> b1 = new Box<int>(10);\nBox<string> b2 = new Box<string>("hello");\nConsole.WriteLine(b1.Value);   // 10' },
        { t: 'h2', v: 'LINQ 入门' },
        { t: 'p', v: 'LINQ 让查询集合像写 SQL 一样直观，需要 using System.Linq;（控制台项目默认已引入）。' },
        { t: 'code', lang: 'csharp', label: 'linq.cs', v: 'using System.Linq;\n\nList<int> nums = new List<int> { 5, 2, 8, 1, 9, 3, 7 };\n\nvar even = nums.Where(n => n % 2 == 0);          // 筛选：2 8\nvar squared = nums.Select(n => n * n);           // 映射：平方\nvar sorted = nums.OrderBy(n => n);               // 升序\nvar desc = nums.OrderByDescending(n => n);       // 降序\nvar top3 = nums.OrderByDescending(n => n).Take(3);  // 前 3 大\n\nConsole.WriteLine(nums.Max());     // 9\nConsole.WriteLine(nums.Min());     // 1\nConsole.WriteLine(nums.Sum());     // 35\nConsole.WriteLine(nums.Count(n => n > 4));  // 4\nConsole.WriteLine(nums.Any(n => n > 8));    // True\nConsole.WriteLine(nums.All(n => n > 0));    // True' },
        { t: 'h2', v: '对象集合的 LINQ' },
        { t: 'code', lang: 'csharp', label: 'linq2.cs', v: 'class Student\n{\n    public string Name { get; set; }\n    public int Score { get; set; }\n}\n\nList<Student> list = new List<Student>\n{\n    new Student { Name = "小明", Score = 90 },\n    new Student { Name = "小红", Score = 85 },\n    new Student { Name = "小刚", Score = 70 }\n};\n\nvar passed = list.Where(s => s.Score >= 80)\n                 .OrderByDescending(s => s.Score)\n                 .Select(s => s.Name)\n                 .ToList();\n\nforeach (string name in passed)\n    Console.WriteLine(name);   // 小明 小红' },
        { t: 'table', head: ['方法', '作用'], rows: [['Where', '筛选'], ['Select', '映射/投影'], ['OrderBy / OrderByDescending', '排序'], ['First / FirstOrDefault', '取第一个'], ['Any / All', '是否存在 / 是否全部满足'], ['Count', '计数'], ['Sum / Max / Min / Average', '聚合计算'], ['ToList / ToArray', '转为列表/数组'], ['GroupBy', '分组']] },
        { t: 'tip', v: '<b>LINQ 思想：</b>Where → Select → OrderBy 就像一条流水线，数据依次经过筛选、转换、排序。链式调用读起来几乎就是自然语言。' }
      ],
      quiz: [
        { q: 'LINQ 中筛选集合使用哪个方法？', options: ['Select', 'Where', 'OrderBy', 'Filter'], answer: 1, explain: 'Where 按条件筛选元素。' },
        { q: 'nums.Select(n => n * 2) 的作用是？', options: ['筛选偶数', '把每个元素乘以 2', '求和', '排序'], answer: 1, explain: 'Select 对每个元素做映射转换。' },
        { q: '判断集合中是否存在满足条件的元素，应使用？', options: ['All', 'Any', 'Count', 'Where'], answer: 1, explain: 'Any 判断是否至少有一个元素满足条件。' },
        { q: '泛型的主要好处是？', options: ['代码复用且类型安全', '运行速度变慢', '不需要类型检查', '只能用于 int'], answer: 0, explain: '泛型用一份代码适配多种类型，且编译期保持类型安全。' }
      ]
    },
    {
      id: 'cs9', title: '异常处理', duration: '12 分钟',
      intro: '程序运行中难免出现意外：文件不存在、网络断开、输入格式错误……C# 使用 try-catch-finally 来捕获并处理异常，让程序优雅地应对错误。',
      content: [
        { t: 'h2', v: 'try-catch-finally' },
        { t: 'code', lang: 'csharp', label: 'try.cs', v: 'try\n{\n    Console.Write("请输入一个整数: ");\n    int n = int.Parse(Console.ReadLine());\n    Console.WriteLine(100 / n);\n}\ncatch (FormatException ex)\n{\n    Console.WriteLine("输入格式错误: " + ex.Message);\n}\ncatch (DivideByZeroException)\n{\n    Console.WriteLine("除数不能为 0");\n}\ncatch (Exception ex)\n{\n    Console.WriteLine("发生未知错误: " + ex.Message);\n}\nfinally\n{\n    Console.WriteLine("无论是否出错都会执行");\n}' },
        { t: 'table', head: ['常见异常类型', '触发场景'], rows: [['FormatException', '格式不正确（如把 "abc" 转 int）'], ['DivideByZeroException', '整数除以 0'], ['NullReferenceException', '访问 null 对象的成员'], ['IndexOutOfRangeException', '数组下标越界'], ['ArgumentException', '方法参数不合法'], ['FileNotFoundException', '文件不存在']] },
        { t: 'img', src: 'img/csharp/cs-exception-hierarchy.png', alt: 'C# 异常继承层次：Exception 下分 SystemException 与 ApplicationException', cap: 'C# 异常继承层次：Exception 下分 SystemException 与 ApplicationException' },
        { t: 'img', src: 'img/csharp/cs-finally.png', alt: '无论是否抛异常，finally 块都会执行', cap: '无论是否抛异常，finally 块都会执行' },
        { t: 'h2', v: '抛出异常 throw' },
        { t: 'code', lang: 'csharp', label: 'throw.cs', v: 'static double Divide(double a, double b)\n{\n    if (b == 0)\n        throw new DivideByZeroException("除数不能为 0");\n    return a / b;\n}\n\ntry\n{\n    Console.WriteLine(Divide(10, 0));\n}\ncatch (DivideByZeroException ex)\n{\n    Console.WriteLine(ex.Message);\n}' },
        { t: 'h2', v: '自定义异常' },
        { t: 'code', lang: 'csharp', label: 'custom.cs', v: 'class InvalidScoreException : Exception\n{\n    public InvalidScoreException(string message) : base(message) { }\n}\n\nstatic void SetScore(int score)\n{\n    if (score < 0 || score > 100)\n        throw new InvalidScoreException($"成绩 {score} 不合法");\n}' },
        { t: 'h2', v: 'using 语句与资源释放' },
        { t: 'code', lang: 'csharp', label: 'using.cs', v: 'using (StreamWriter writer = new StreamWriter("test.txt"))\n{\n    writer.WriteLine("Hello");\n}   // 离开大括号自动关闭文件，即使发生异常\n\n// 现代写法\nusing var reader = new StreamReader("test.txt");\nstring line = reader.ReadLine();' },
        { t: 'tip', v: '<b>最佳实践：</b>不要用 catch (Exception) 吞掉所有异常而不处理。捕获你能处理的异常，其余让它们向上抛出；finally 或 using 用于释放资源。' }
      ],
      quiz: [
        { q: '无论是否发生异常都会执行的代码块是？', options: ['try', 'catch', 'finally', 'throw'], answer: 2, explain: 'finally 块总会执行，常用于释放资源。' },
        { q: '访问 null 对象的成员会抛出什么异常？', options: ['FormatException', 'NullReferenceException', 'ArgumentException', 'IOException'], answer: 1, explain: '空引用异常 NullReferenceException。' },
        { q: '抛出异常使用的关键字是？', options: ['raise', 'throw', 'error', 'panic'], answer: 1, explain: 'C# 使用 throw 抛出异常。' },
        { q: 'using 语句的主要作用是？', options: ['引入命名空间', '自动释放资源', '定义类', '抛出异常'], answer: 1, explain: 'using 语句确保对象离开作用域时自动调用 Dispose 释放资源。' }
      ]
    },
    {
      id: 'cs10', title: '委托、事件与 Lambda', duration: '16 分钟',
      intro: '委托（Delegate）是 C# 中“方法的类型”，可以像变量一样传递方法。它是事件、LINQ 和回调机制的基础，也是 C# 最具特色的功能之一。',
      content: [
        { t: 'h2', v: '委托 Delegate' },
        { t: 'code', lang: 'csharp', label: 'delegate.cs', v: '// 定义一个委托类型：接收两个 int，返回 int\ndelegate int Calculator(int a, int b);\n\nstatic int Add(int a, int b) => a + b;\nstatic int Multiply(int a, int b) => a * b;\n\n// 使用\nCalculator calc = Add;\nConsole.WriteLine(calc(3, 5));   // 8\ncalc = Multiply;\nConsole.WriteLine(calc(3, 5));   // 15' },
        { t: 'h2', v: '内置委托：Action 与 Func' },
        { t: 'code', lang: 'csharp', label: 'actionfunc.cs', v: '// Action：无返回值\nAction<string> say = msg => Console.WriteLine(msg);\nsay("你好");\n\n// Func：有返回值，最后一个类型参数是返回类型\nFunc<int, int, int> add = (a, b) => a + b;\nConsole.WriteLine(add(3, 4));   // 7\n\nFunc<int, bool> isEven = n => n % 2 == 0;\nConsole.WriteLine(isEven(6));   // True' },
        { t: 'h2', v: 'Lambda 表达式' },
        { t: 'code', lang: 'csharp', label: 'lambda.cs', v: '// 表达式 lambda\nFunc<int, int> square = x => x * x;\n\n// 语句 lambda\nFunc<int, int, int> max = (a, b) =>\n{\n    return a > b ? a : b;\n};\n\nList<int> nums = new List<int> { 1, 2, 3, 4, 5 };\nvar evens = nums.Where(n => n % 2 == 0);' },
        { t: 'h2', v: '事件 Event' },
        { t: 'p', v: '事件是基于委托的发布-订阅机制。发布者触发事件，订阅者收到通知并执行相应代码。' },
        { t: 'code', lang: 'csharp', label: 'event.cs', v: 'class Button\n{\n    public event Action Click;   // 定义事件\n\n    public void Press()\n    {\n        Click?.Invoke();         // 触发事件（判空）\n    }\n}\n\nButton btn = new Button();\nbtn.Click += () => Console.WriteLine("按钮被点击了！");\nbtn.Press();   // 输出：按钮被点击了！' },
        { t: 'h2', v: '多播委托' },
        { t: 'code', lang: 'csharp', label: 'multicast.cs', v: 'Action act = () => Console.WriteLine("A");\nact += () => Console.WriteLine("B");\nact += () => Console.WriteLine("C");\nact();   // 依次输出 A B C\nact -= ...;   // 可以移除' },
        { t: 'tip', v: '<b>理解委托：</b>委托就像“方法的容器”。把方法装进去，就可以当作参数传递、存入列表、稍后调用。事件是委托的一种受限用法，只允许 += 和 -=。' }
      ],
      quiz: [
        { q: 'Func<int, string> 表示什么？', options: ['无参数无返回值', '接收 int 返回 string 的方法', '接收 string 返回 int', '返回 int 的数组'], answer: 1, explain: 'Func 的最后一个类型参数是返回值类型。' },
        { q: 'Action 委托的特点是？', options: ['有返回值', '没有返回值', '只能有一个参数', '只能用于事件'], answer: 1, explain: 'Action 表示无返回值的方法。' },
        { q: '事件订阅使用哪个运算符？', options: ['=', '+=', '=>', '=='], answer: 1, explain: '用 += 订阅事件，用 -= 取消订阅。' },
        { q: 'x => x * 2 是什么表达式？', options: ['三元表达式', 'Lambda 表达式', '条件表达式', '查询表达式'], answer: 1, explain: '=> 是 lambda 运算符，定义匿名函数。' }
      ]
    }
  ]
};
