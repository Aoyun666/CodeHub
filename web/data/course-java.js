/* ================= Java 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.java = {
  id: 'java',
  name: 'Java',
  badge: 'Java',
  desc: '一次编写，到处运行。企业级后端、Android 开发与大数据领域的常青树，生态极其成熟。',
  level: '零基础 → 进阶',
  chapters: [
    {
      id: 'java1', title: 'Java 简介与第一个程序', duration: '12 分钟',
      intro: 'Java 由詹姆斯·高斯林于 1995 年在 Sun 公司发布，后来被 Oracle 收购。它以“一次编写，到处运行”（Write Once, Run Anywhere）闻名：源代码编译成字节码，在任何安装了 JVM 的平台上都能运行。',
      content: [
        { t: 'h2', v: 'Java 的特点' },
        { t: 'ul', v: ['跨平台：字节码 + JVM，与操作系统无关。', '纯面向对象：除了基本类型，一切皆是对象。', '自动垃圾回收：GC 自动管理内存，不用手动 free。', '生态庞大：Spring、Android、Hadoop、Kafka 都基于 Java。'] },
        { t: 'h2', v: '第一个 Java 程序' },
        { t: 'code', lang: 'java', label: 'HelloWorld.java', v: 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}' },
        { t: 'ul', v: ['public class HelloWorld：类名必须与文件名完全一致（大小写敏感）。', 'public static void main(String[] args)：程序入口方法，写法固定。', 'System.out.println：向控制台输出一行文字。', '每条语句必须以英文分号 ; 结尾。'] },
        { t: 'h2', v: '编译与运行' },
        { t: 'code', lang: 'bash', label: '终端', v: 'javac HelloWorld.java    # 编译，生成 HelloWorld.class 字节码\njava HelloWorld           # 运行（注意不加 .class 后缀）' },
        { t: 'h2', v: 'JVM、JRE 与 JDK' },
        { t: 'table', head: ['名称', '含义'], rows: [['JVM', 'Java 虚拟机，执行字节码'], ['JRE', 'JVM + 核心类库，运行 Java 程序所需'], ['JDK', 'JRE + 编译器 javac + 开发工具，开发所需']] },
        { t: 'h2', v: '注释与命名规范' },
        { t: 'code', lang: 'java', label: 'Comment.java', v: '// 单行注释\n/* 多行注释 */\n/** JavaDoc 文档注释 */\n\n// 命名规范：\n// 类名：大驼峰 StudentInfo\n// 方法/变量：小驼峰 studentName\n// 常量：全大写下划线 MAX_SIZE' },
        { t: 'tip', v: '<b>常见错误：</b>文件名与 public 类名不一致、中文标点、大小写错误（System 不是 system）、漏写分号。遇到编译报错先检查这几项。' }
      ],
      quiz: [
        { q: 'Java 程序入口方法的正确写法是？', options: ['public static void main(String[] args)', 'public void main()', 'static main()', 'void Main(String[] args)'], answer: 0, explain: 'main 方法签名固定为 public static void main(String[] args)。' },
        { q: '编译 Java 源文件使用的命令是？', options: ['java', 'javac', 'jrun', 'javaclass'], answer: 1, explain: 'javac 编译源码生成 .class 字节码，java 命令运行。' },
        { q: 'public 类的类名必须与什么一致？', options: ['包名', '文件名', '方法名', '变量名'], answer: 1, explain: 'public 类的类名必须与 .java 文件名完全相同。' },
        { q: 'Java 实现跨平台的核心是？', options: ['JDK', 'JVM', 'javac', '编译器优化'], answer: 1, explain: '字节码在 JVM 上运行，JVM 屏蔽了不同操作系统的差异。' }
      ]
    },
    {
      id: 'java2', title: '变量、数据类型与运算符', duration: '14 分钟',
      intro: 'Java 是强类型语言，所有变量必须先声明类型。Java 有 8 种基本数据类型，其余都是引用类型（对象）。',
      content: [
        { t: 'h2', v: '8 种基本数据类型' },
        { t: 'table', head: ['类型', '大小', '范围/说明', '示例'], rows: [['byte', '1 字节', '-128 ~ 127', 'byte b = 100;'], ['short', '2 字节', '-32768 ~ 32767', 'short s = 1000;'], ['int', '4 字节', '约 ±21 亿（默认整数）', 'int n = 10;'], ['long', '8 字节', '约 ±9.2×10¹⁸', 'long big = 10L;'], ['float', '4 字节', '单精度浮点', 'float f = 3.14f;'], ['double', '8 字节', '双精度浮点（默认小数）', 'double d = 3.14;'], ['char', '2 字节', '单个字符（Unicode）', "char c = 'A';"], ['boolean', '—', 'true / false', 'boolean ok = true;']] },
        { t: 'warn', v: '<b>注意：</b>float 字面量必须加 f 后缀（如 3.14f），long 建议加大写 L（如 100L）。小数默认是 double。' },
        { t: 'h2', v: '变量与常量' },
        { t: 'code', lang: 'java', label: 'Var.java', v: 'int age = 18;\ndouble height = 1.75;\nString name = "小明";       // String 是引用类型\nfinal double PI = 3.14159;  // 常量，不可修改\n\n// Java 10+ 支持 var 局部变量类型推断\nvar count = 10;             // 推断为 int\nvar price = 9.99;           // 推断为 double' },
        { t: 'h2', v: '类型转换' },
        { t: 'code', lang: 'java', label: 'Cast.java', v: 'int a = 10;\ndouble b = a;          // 自动类型转换（小 → 大）\n\nint c = (int) 3.99;    // 强制转换，结果为 3\n\nString s = "123";\nint n = Integer.parseInt(s);   // 字符串转整数\nString str = String.valueOf(456);  // 整数转字符串\nint n2 = Integer.valueOf("789");   // 返回 Integer 对象' },
        { t: 'h2', v: '运算符' },
        { t: 'code', lang: 'java', label: 'Op.java', v: 'int a = 10, b = 3;\nSystem.out.println(a + b);     // 13\nSystem.out.println(a / b);     // 3（整数除法）\nSystem.out.println(a % b);     // 1\nSystem.out.println(a > b && b > 0);   // true\n\nint x = 5;\nx += 3;        // 8\nint y = x++;   // 先取值再自增\nint z = ++x;   // 先自增再取值' },
        { t: 'h2', v: '字符串拼接与格式化' },
        { t: 'code', lang: 'java', label: 'Str.java', v: 'String name = "小明";\nint age = 18;\nSystem.out.println("你好，" + name + "，今年" + age + "岁");\nSystem.out.printf("你好，%s，今年 %d 岁%n", name, age);\nString msg = String.format("身高 %.2f 米", 1.756);   // 保留两位小数' },
        { t: 'tip', v: '<b>细节：</b>Java 的 char 占 2 字节，使用 Unicode 编码，可以存中文：char c = \'中\';。这是和 C 语言 char（1 字节）的重要区别。' }
      ],
      quiz: [
        { q: 'Java 中 float 类型字面量的正确写法是？', options: ['3.14', '3.14f', '3.14d', '3.14l'], answer: 1, explain: '小数默认是 double，float 必须加 f 后缀。' },
        { q: '以下哪个不是 Java 的基本数据类型？', options: ['int', 'boolean', 'String', 'char'], answer: 2, explain: 'String 是引用类型（类），不是基本类型。' },
        { q: 'int c = (int) 3.99; 则 c 的值是？', options: ['4', '3', '3.99', '编译错误'], answer: 1, explain: '强制类型转换截断小数部分。' },
        { q: '把字符串 "123" 转为 int，正确的方法是？', options: ['(int)"123"', 'Integer.parseInt("123")', 'int("123")', '"123".toInt()'], answer: 1, explain: '使用 Integer.parseInt 方法。' }
      ]
    },
    {
      id: 'java3', title: '流程控制语句', duration: '15 分钟',
      intro: '条件分支与循环是所有语言的基础，Java 的写法和 C 语言几乎一致，另外增加了增强 for 循环（for-each）方便遍历数组和集合。',
      content: [
        { t: 'h2', v: 'if-else 与 switch' },
        { t: 'code', lang: 'java', label: 'If.java', v: 'int score = 85;\nif (score >= 90) {\n    System.out.println("优秀");\n} else if (score >= 60) {\n    System.out.println("及格");\n} else {\n    System.out.println("不及格");\n}\n\nint day = 3;\nswitch (day) {\n    case 1:\n        System.out.println("周一");\n        break;\n    case 2:\n        System.out.println("周二");\n        break;\n    default:\n        System.out.println("其他");\n}' },
        { t: 'p', v: 'Java 14+ 还支持更简洁的 switch 表达式：' },
        { t: 'code', lang: 'java', label: 'SwitchNew.java', v: 'String name = switch (day) {\n    case 1 -> "周一";\n    case 2 -> "周二";\n    default -> "其他";\n};\n// 不需要 break，也不会穿透' },
        { t: 'img', src: 'img/java/java-if-else.png', alt: 'if-else 的分支走向', cap: 'if-else 的分支走向' },
        { t: 'h2', v: '循环' },
        { t: 'code', lang: 'java', label: 'Loop.java', v: '// for\nfor (int i = 1; i <= 5; i++) {\n    System.out.print(i + " ");\n}\nSystem.out.println();\n\n// 增强 for（for-each）\nint[] nums = {10, 20, 30};\nfor (int n : nums) {\n    System.out.println(n);\n}\n\n// while\nint n = 3;\nwhile (n > 0) {\n    System.out.println(n);\n    n--;\n}\n\n// do-while：至少执行一次\ndo {\n    System.out.println("执行一次");\n} while (false);' },
        { t: 'img', src: 'img/java/java-while-loop.png', alt: 'while 循环：先判断条件，再执行循环体', cap: 'while 循环：先判断条件，再执行循环体' },
        { t: 'h2', v: 'break 与 continue' },
        { t: 'code', lang: 'java', label: 'BC.java', v: 'for (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) continue;   // 跳过偶数\n    if (i > 7) break;           // 超过 7 停止\n    System.out.print(i + " ");  // 1 3 5 7\n}' },
        { t: 'h2', v: '嵌套循环：打印星号三角形' },
        { t: 'code', lang: 'java', label: 'Star.java', v: 'int rows = 5;\nfor (int i = 1; i <= rows; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print("* ");\n    }\n    System.out.println();\n}\n// 输出：\n// *\n// * *\n// * * *\n// * * * *\n// * * * * *' },
        { t: 'tip', v: '<b>小技巧：</b>遍历数组或集合时优先使用增强 for，既简洁又不容易越界；需要下标时才用普通 for。' }
      ],
      quiz: [
        { q: '增强 for 循环 for (int n : nums) 的作用是？', options: ['按索引遍历', '依次取出数组中的每个元素', '遍历无限次', '只遍历第一个元素'], answer: 1, explain: '增强 for 依次把每个元素赋给变量 n。' },
        { q: 'switch 的 case 后不写 break 会发生什么？', options: ['编译错误', '继续执行下一个 case（穿透）', '自动跳出', '跳过该 case'], answer: 1, explain: 'Java 传统 switch 会发生穿透，直到遇到 break。' },
        { q: 'do-while 循环的特点是？', options: ['可能一次都不执行', '至少执行一次', '必须写 break', '不能嵌套'], answer: 1, explain: 'do-while 先执行循环体再判断条件，至少执行一次。' },
        { q: 'switch 表达式 case 1 -> "周一" 的写法中？', options: ['必须写 break', '不需要 break 且不会穿透', '只能用于 int', '不能有 default'], answer: 1, explain: 'Java 14+ 的箭头语法自动结束分支，不会穿透。' }
      ]
    },
    {
      id: 'java4', title: '数组', duration: '14 分钟',
      intro: '数组是固定长度的同类型数据集合。Java 的数组是对象，有 length 属性，且下标越界会抛出异常，比 C 语言更安全。',
      content: [
        { t: 'h2', v: '一维数组' },
        { t: 'code', lang: 'java', label: 'Array.java', v: 'int[] scores = {90, 85, 78, 92, 88};       // 静态初始化\nint[] nums = new int[5];                   // 动态初始化，默认值 0\nString[] names = new String[3];            // 默认值 null\n\nSystem.out.println(scores.length);         // 5\nSystem.out.println(scores[0]);             // 90\nscores[1] = 100;                           // 修改元素\n\nint sum = 0;\nfor (int s : scores) {\n    sum += s;\n}\nSystem.out.println("平均分: " + (double) sum / scores.length);' },
        { t: 'warn', v: '<b>越界异常：</b>访问 scores[5] 会抛出 ArrayIndexOutOfBoundsException。数组下标范围是 0 到 length - 1。' },
        { t: 'h2', v: '二维数组' },
        { t: 'code', lang: 'java', label: 'Matrix.java', v: 'int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nSystem.out.println(matrix[1][2]);   // 6\nSystem.out.println(matrix.length);      // 3（行数）\nSystem.out.println(matrix[0].length);   // 3（列数）\n\nfor (int i = 0; i < matrix.length; i++) {\n    for (int j = 0; j < matrix[i].length; j++) {\n        System.out.print(matrix[i][j] + " ");\n    }\n    System.out.println();\n}' },
        { t: 'h2', v: '数组常用工具：Arrays 类' },
        { t: 'code', lang: 'java', label: 'ArraysUtil.java', v: 'import java.util.Arrays;\n\nint[] arr = {5, 2, 8, 1, 9};\n\nArrays.sort(arr);                    // 排序：1 2 5 8 9\nSystem.out.println(Arrays.toString(arr));  // 打印数组\nint idx = Arrays.binarySearch(arr, 5);     // 二分查找，需先排序\nint[] copy = Arrays.copyOf(arr, 3);        // 复制前 3 个元素\nArrays.fill(arr, 0);                       // 全部填充为 0\nSystem.out.println(Arrays.equals(arr, copy));  // 比较内容' },
        { t: 'h2', v: '数组遍历与求最值' },
        { t: 'code', lang: 'java', label: 'Max.java', v: 'int[] arr = {12, 45, 7, 89, 23};\nint max = arr[0];\nint min = arr[0];\nfor (int n : arr) {\n    if (n > max) max = n;\n    if (n < min) min = n;\n}\nSystem.out.println("最大值: " + max + ", 最小值: " + min);' },
        { t: 'tip', v: '<b>对比 C：</b>Java 数组长度用 .length（属性，不加括号），而字符串长度用 .length()（方法，有括号）。别写混了。' }
      ],
      quiz: [
        { q: '获取数组长度的正确写法是？', options: ['arr.length()', 'arr.length', 'arr.size()', 'arr.count'], answer: 1, explain: '数组的 length 是属性，不加括号；String 的 length() 是方法。' },
        { q: '访问 int[] a = new int[3] 的 a[3] 会怎样？', options: ['返回 0', '返回 null', '抛出数组越界异常', '自动扩容'], answer: 2, explain: '下标范围是 0~2，访问 3 会抛出 ArrayIndexOutOfBoundsException。' },
        { q: '对数组排序应使用哪个方法？', options: ['Arrays.sort(arr)', 'arr.sort()', 'sort(arr)', 'Arrays.order(arr)'], answer: 0, explain: 'java.util.Arrays.sort 可以对数组排序。' },
        { q: 'int[] nums = new int[5]; 其中 nums[0] 的默认值是？', options: ['null', '0', '随机值', '编译错误'], answer: 1, explain: '整型数组元素默认初始化为 0。' }
      ]
    },
    {
      id: 'java5', title: '方法与类', duration: '18 分钟',
      intro: 'Java 的代码全部写在类中。方法是类的行为，对象是类的实例。这一章我们学习如何定义类、创建对象，以及 Java 特有的构造方法、this、static 等概念。',
      content: [
        { t: 'h2', v: '方法的定义与重载' },
        { t: 'code', lang: 'java', label: 'Method.java', v: 'public class Method {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    static double add(double a, double b) {   // 方法重载\n        return a + b;\n    }\n\n    static void greet(String name) {\n        System.out.println("你好，" + name);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(3, 5));       // 8\n        System.out.println(add(1.5, 2.5));   // 4.0\n        greet("小明");\n    }\n}' },
        { t: 'img', src: 'img/java/java-method-call.png', alt: '方法调用：参数传入，方法体执行', cap: '方法调用：参数传入，方法体执行' },
        { t: 'img', src: 'img/java/java-method-return.png', alt: '方法把返回值交回调用处', cap: '方法把返回值交回调用处' },
        { t: 'h2', v: '类的定义与对象创建' },
        { t: 'code', lang: 'java', label: 'Student.java', v: 'class Student {\n    // 成员变量\n    String name;\n    int age;\n\n    // 成员方法\n    void introduce() {\n        System.out.println("我叫" + name + "，今年" + age + "岁");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();   // 创建对象\n        s.name = "小明";\n        s.age = 18;\n        s.introduce();\n    }\n}' },
        { t: 'h2', v: '构造方法与 this' },
        { t: 'code', lang: 'java', label: 'Ctor.java', v: 'class Person {\n    private String name;\n    private int age;\n\n    // 构造方法：与类同名，没有返回值\n    public Person(String name, int age) {\n        this.name = name;   // this 区分成员变量与参数\n        this.age = age;\n    }\n\n    public Person() {\n        this("未知", 0);     // 调用另一个构造方法\n    }\n\n    public void say() {\n        System.out.println(this.name + " " + this.age);\n    }\n}' },
        { t: 'h2', v: '封装：private 与 getter/setter' },
        { t: 'code', lang: 'java', label: 'Encaps.java', v: 'class Account {\n    private double balance;   // 私有，外部不能直接访问\n\n    public double getBalance() {\n        return balance;\n    }\n\n    public void deposit(double amount) {\n        if (amount > 0) {\n            balance += amount;\n        }\n    }\n}' },
        { t: 'h2', v: 'static 与 final' },
        { t: 'code', lang: 'java', label: 'Static.java', v: 'class Counter {\n    static int count = 0;   // 所有对象共享\n    final String brand = "Java";  // 常量，不可修改\n\n    Counter() {\n        count++;\n    }\n}\n\nSystem.out.println(Counter.count);   // 通过类名访问静态变量' },
        { t: 'tip', v: '<b>重要概念：</b>Java 中参数传递只有值传递。传递对象时，传的是对象引用的副本，所以方法内可以通过引用修改对象内容，但不能让外部变量指向新对象。' }
      ],
      quiz: [
        { q: '构造方法的特点是？', options: ['与类同名且没有返回值', '必须返回 void', '必须带参数', '只能用 private 修饰'], answer: 0, explain: '构造方法名与类名相同，且不能写返回值类型。' },
        { q: 'this 关键字的作用是？', options: ['引用当前对象', '引用父类', '引用静态成员', '创建对象'], answer: 0, explain: 'this 代表当前对象的引用。' },
        { q: '方法重载要求什么不同？', options: ['返回值类型', '参数列表', '方法名', '访问修饰符'], answer: 1, explain: '重载只看参数列表（个数、类型、顺序）不同。' },
        { q: '关于 Java 中的类，下列说法正确的是？', options: ['一个类可以继承多个类', '类可以同时实现多个接口', '类不能包含方法', '类不能被实例化'], answer: 1, explain: 'Java 类只能单继承，但可以实现多个接口。' },
        { q: 'static 变量属于谁？', options: ['每个对象各一份', '类本身，所有对象共享', '只能在 main 中使用', '每个方法各一份'], answer: 1, explain: 'static 变量属于类，所有实例共享同一份。' }
      ]
    },
    {
      id: 'java6', title: '继承、多态与抽象类', duration: '18 分钟',
      intro: '继承是面向对象三大特性之一。Java 通过 extends 实现单继承，通过接口实现多实现。多态让同一方法调用在不同对象上产生不同行为。',
      content: [
        { t: 'h2', v: '继承 extends' },
        { t: 'code', lang: 'java', label: 'Inherit.java', v: 'class Animal {\n    protected String name;\n\n    public Animal(String name) {\n        this.name = name;\n    }\n\n    public void speak() {\n        System.out.println(name + " 发出声音");\n    }\n}\n\nclass Dog extends Animal {\n    public Dog(String name) {\n        super(name);   // 调用父类构造方法\n    }\n\n    @Override\n    public void speak() {\n        System.out.println(name + " 汪汪叫");\n    }\n}' },
        { t: 'img', src: 'img/java/java-inheritance.png', alt: '子类通过 extends 继承父类并扩展自己的成员', cap: '子类通过 extends 继承父类并扩展自己的成员' },
        { t: 'h2', v: '多态' },
        { t: 'code', lang: 'java', label: 'Poly.java', v: 'Animal a = new Dog("旺财");   // 父类引用指向子类对象\na.speak();                     // 旺财 汪汪叫\n\n// 多态的好处：统一管理不同子类\nAnimal[] animals = { new Dog("旺财"), new Cat("咪咪") };\nfor (Animal an : animals) {\n    an.speak();\n}' },
        { t: 'img', src: 'img/java/java-polymorphism.png', alt: '父类引用指向子类对象，运行时才决定调用哪个实现', cap: '父类引用指向子类对象，运行时才决定调用哪个实现' },
        { t: 'h2', v: '抽象类 abstract' },
        { t: 'code', lang: 'java', label: 'Abstract.java', v: 'abstract class Shape {\n    public abstract double area();   // 抽象方法，子类必须实现\n\n    public void show() {\n        System.out.printf("面积: %.2f%n", area());\n    }\n}\n\nclass Circle extends Shape {\n    private double r;\n\n    public Circle(double r) { this.r = r; }\n\n    @Override\n    public double area() {\n        return Math.PI * r * r;\n    }\n}' },
        { t: 'h2', v: '接口 interface' },
        { t: 'code', lang: 'java', label: 'Interface.java', v: 'interface Flyable {\n    void fly();                      // 接口方法默认 public abstract\n}\n\ninterface Swimmable {\n    void swim();\n}\n\nclass Duck extends Animal implements Flyable, Swimmable {\n    public Duck(String name) { super(name); }\n\n    @Override\n    public void fly() { System.out.println(name + " 在飞"); }\n\n    @Override\n    public void swim() { System.out.println(name + " 在游泳"); }\n}' },
        { t: 'table', head: ['关键字', '作用'], rows: [['extends', '继承类'], ['implements', '实现接口'], ['super', '访问父类成员/构造方法'], ['@Override', '标注重写，编译检查'], ['final', '类不可继承 / 方法不可重写'], ['abstract', '抽象类或抽象方法']] },
        { t: 'tip', v: '<b>设计原则：</b>Java 类只能单继承，但接口可以多实现。编程时优先面向接口，方法参数尽量声明为接口类型。' }
      ],
      quiz: [
        { q: 'Java 中一个类可以继承几个类？', options: ['1 个', '2 个', '任意多个', '0 个'], answer: 0, explain: 'Java 只支持单继承，但可以实现多个接口。' },
        { q: '子类调用父类构造方法使用什么关键字？', options: ['this', 'super', 'parent', 'base'], answer: 1, explain: 'super(...) 调用父类构造方法。' },
        { q: '抽象类能否被直接实例化？', options: ['能', '不能', '只有无参构造时能', '取决于访问修饰符'], answer: 1, explain: '抽象类不能 new，只能被子类继承。' },
        { q: '实现接口使用的关键字是？', options: ['extends', 'implements', 'interface', 'uses'], answer: 1, explain: '类通过 implements 实现接口。' }
      ]
    },
    {
      id: 'java7', title: '常用类：String 与包装类', duration: '16 分钟',
      intro: 'Java 的 String 是不可变对象，拥有大量实用方法。基本类型也有对应的包装类，让它们可以参与面向对象操作。',
      content: [
        { t: 'h2', v: 'String 的不可变性' },
        { t: 'p', v: 'String 对象一旦创建，内容就不能修改。所谓“修改”其实是创建了新对象。频繁拼接字符串时应使用 StringBuilder。' },
        { t: 'code', lang: 'java', label: 'StringDemo.java', v: 'String s = "Hello";\ns = s + " Java";       // 实际上是新对象\n\nStringBuilder sb = new StringBuilder();\nsb.append("Hello");\nsb.append(" Java");\nsb.insert(0, ">> ");\nString result = sb.toString();   // 适合循环中大量拼接' },
        { t: 'img', src: 'img/java/java-string-pool.png', alt: '字符串常量池：str1 与 str2 都指向堆中常量池里同一个 Scaler 对象', cap: '字符串常量池：str1 与 str2 都指向堆中常量池里同一个 Scaler 对象' },
        { t: 'h2', v: 'String 常用方法' },
        { t: 'code', lang: 'java', label: 'StringMethods.java', v: 'String s = "Hello, Java";\n\ns.length()              // 11，长度\ns.charAt(0)             // \'H\'，取字符\ns.toUpperCase()         // "HELLO, JAVA"\ns.toLowerCase()         // "hello, java"\ns.substring(7)          // "Java"\ns.substring(0, 5)       // "Hello"\ns.indexOf("Java")       // 7，找不到返回 -1\ns.contains("Java")      // true\ns.replace("Java", "C++")// "Hello, C++"\ns.split(", ")           // ["Hello", "Java"]\ns.trim()                // 去掉首尾空格\ns.isEmpty()             // 是否为空\ns.equals("Hello")       // 比较内容（不要用 ==）\ns.equalsIgnoreCase("HELLO, JAVA")  // 忽略大小写比较' },
        { t: 'warn', v: '<b>经典陷阱：</b>比较字符串内容必须用 equals()，不能用 ==。== 比较的是引用地址，两个内容相同但不同对象的字符串用 == 会得到 false。' },
        { t: 'h2', v: '包装类与自动装箱' },
        { t: 'code', lang: 'java', label: 'Wrapper.java', v: 'int a = 10;\nInteger b = a;          // 自动装箱：int → Integer\nint c = b;              // 自动拆箱：Integer → int\n\nInteger.parseInt("123");     // 字符串 → int\nInteger.valueOf("456");      // 字符串 → Integer\nInteger.MAX_VALUE;           // 2147483647\nInteger.MIN_VALUE;           // -2147483648\n\nDouble.parseDouble("3.14");\nString.valueOf(100);          // int → String' },
        { t: 'h2', v: 'Math 与 Random' },
        { t: 'code', lang: 'java', label: 'MathDemo.java', v: 'Math.abs(-5);        // 5\nMath.max(3, 7);      // 7\nMath.min(3, 7);      // 3\nMath.pow(2, 10);     // 1024.0\nMath.sqrt(16);       // 4.0\nMath.round(3.6);     // 4\n\nRandom r = new Random();\nint n = r.nextInt(100);        // 0 ~ 99 随机整数\nint m = r.nextInt(10) + 1;     // 1 ~ 10' },
        { t: 'tip', v: '<b>StringBuilder vs String：</b>循环拼接 10000 次字符串时，StringBuilder 的速度可能是 String 的几百倍。记住：频繁修改字符串，用 StringBuilder。' }
      ],
      quiz: [
        { q: '比较两个字符串内容是否相等，应使用？', options: ['==', 'equals()', 'compare()', 'same()'], answer: 1, explain: '== 比较引用地址，equals 比较内容。' },
        { q: '获取字符串长度的方法是？', options: ['length', 'length()', 'size()', 'count()'], answer: 1, explain: 'String 用 length() 方法（有括号）。' },
        { q: '频繁拼接字符串时，推荐使用？', options: ['String +', 'StringBuilder', 'char[]', 'String.join'], answer: 1, explain: 'StringBuilder 可变且高效，避免创建大量临时 String 对象。' },
        { q: 'Integer b = 10; int c = b; 这个过程涉及？', options: ['自动装箱与拆箱', '强制类型转换', '字符串解析', '没有特殊机制'], answer: 0, explain: 'int 到 Integer 是自动装箱，Integer 到 int 是自动拆箱。' }
      ]
    },
    {
      id: 'java8', title: '集合框架：List、Set、Map', duration: '18 分钟',
      intro: 'Java 集合框架提供了一整套用来存储和操作数据的容器。最常用的有 List（有序可重复）、Set（无序不重复）、Map（键值对）。',
      content: [
        { t: 'h2', v: 'List：ArrayList 与 LinkedList' },
        { t: 'code', lang: 'java', label: 'ListDemo.java', v: 'import java.util.*;\n\nList<String> list = new ArrayList<>();\nlist.add("苹果");\nlist.add("香蕉");\nlist.add("橙子");\nlist.add(1, "葡萄");            // 在索引 1 插入\n\nSystem.out.println(list.get(0));     // 苹果\nSystem.out.println(list.size());     // 4\nSystem.out.println(list.contains("香蕉"));  // true\nlist.remove("香蕉");                  // 按值删除\nlist.remove(0);                       // 按索引删除\n\nfor (String s : list) {\n    System.out.println(s);\n}\n\nCollections.sort(list);              // 排序\nlist.forEach(System.out::println);   // 方法引用遍历' },
        { t: 'img', src: 'img/java/java-collection-tree.png', alt: 'Java 集合框架：Collection 与 Map 两大体系', cap: 'Java 集合框架：Collection 与 Map 两大体系' },
        { t: 'h2', v: 'Set：HashSet' },
        { t: 'code', lang: 'java', label: 'SetDemo.java', v: 'Set<String> set = new HashSet<>();\nset.add("A");\nset.add("B");\nset.add("A");                // 重复，添加失败\n\nSystem.out.println(set.size());     // 2\nSystem.out.println(set.contains("B"));  // true\nset.remove("A");\n\n// TreeSet 会自动排序\nSet<Integer> sorted = new TreeSet<>(Arrays.asList(3, 1, 2));\nSystem.out.println(sorted);   // [1, 2, 3]' },
        { t: 'h2', v: 'Map：HashMap' },
        { t: 'code', lang: 'java', label: 'MapDemo.java', v: 'Map<String, Integer> scores = new HashMap<>();\nscores.put("小明", 90);\nscores.put("小红", 95);\nscores.put("小刚", 88);\n\nSystem.out.println(scores.get("小明"));       // 90\nSystem.out.println(scores.getOrDefault("小美", 0));  // 0\nSystem.out.println(scores.containsKey("小红"));     // true\nscores.remove("小刚");\n\n// 遍历键值对\nfor (Map.Entry<String, Integer> e : scores.entrySet()) {\n    System.out.println(e.getKey() + ": " + e.getValue());\n}\n\nscores.forEach((k, v) -> System.out.println(k + "=" + v));' },
        { t: 'h2', v: '集合的互相转换' },
        { t: 'code', lang: 'java', label: 'Convert.java', v: 'String[] arr = {"a", "b", "c"};\nList<String> list = Arrays.asList(arr);       // 数组转 List\nList<String> list2 = new ArrayList<>(List.of("x", "y"));\n\nString[] back = list.toArray(new String[0]);  // List 转数组\n\nSet<String> set = new HashSet<>(list);        // List 转 Set（去重）' },
        { t: 'table', head: ['接口', '特点', '实现类'], rows: [['List', '有序、可重复、按索引访问', 'ArrayList（查快）、LinkedList（增删快）'], ['Set', '无序、不重复', 'HashSet（最快）、TreeSet（排序）'], ['Map', '键值对，键不重复', 'HashMap（最快）、TreeMap（按 key 排序）']] },
        { t: 'tip', v: '<b>泛型集合：</b>List&lt;String&gt; 中的 &lt;String&gt; 是泛型，限制集合只能存字符串，取出来时不用强转，编译期就能发现类型错误。' }
      ],
      quiz: [
        { q: 'List 中按索引获取元素的方法是？', options: ['get(i)', 'at(i)', 'fetch(i)', 'index(i)'], answer: 0, explain: 'List.get(index) 返回指定位置的元素。' },
        { q: 'Set 的主要特点是？', options: ['有序可重复', '不重复', '只能用数字', '不能遍历'], answer: 1, explain: 'Set 不允许重复元素。' },
        { q: 'Map 中存放的是？', options: ['单个元素', '键值对', '只存键', '只存值'], answer: 1, explain: 'Map 存储 key-value 映射关系。' },
        { q: 'HashMap 中判断是否包含某个键的方法是？', options: ['has()', 'containsKey()', 'exists()', 'find()'], answer: 1, explain: 'containsKey(key) 判断键是否存在。' }
      ]
    },
    {
      id: 'java9', title: '异常处理', duration: '14 分钟',
      intro: 'Java 的异常体系非常完善：所有异常都是 Throwable 的子类，分为 Error（错误）和 Exception（异常）。通过 try-catch 可以优雅地处理错误。',
      content: [
        { t: 'h2', v: '异常体系' },
        { t: 'ul', v: ['Throwable：所有异常/错误的顶层类。', 'Error：JVM 层面的严重错误（如 OutOfMemoryError），程序一般无法处理。', 'Exception：程序可以处理的异常。又分为受检异常（编译期强制处理，如 IOException）和非受检异常（RuntimeException 及其子类，如 NullPointerException）。'] },
        { t: 'img', src: 'img/java/java-exception-tree.png', alt: 'Throwable 下分 Error 与 Exception，Exception 再分受检与非受检', cap: 'Throwable 下分 Error 与 Exception，Exception 再分受检与非受检' },
        { t: 'h2', v: 'try-catch-finally' },
        { t: 'code', lang: 'java', label: 'TryCatch.java', v: 'try {\n    int[] arr = {1, 2, 3};\n    System.out.println(arr[5]);      // 越界\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println("数组越界: " + e.getMessage());\n} catch (Exception e) {\n    System.out.println("其他异常: " + e.getMessage());\n} finally {\n    System.out.println("总会执行");\n}' },
        { t: 'h2', v: '常见异常类型' },
        { t: 'table', head: ['异常', '触发场景'], rows: [['NullPointerException', '访问 null 对象的成员'], ['ArrayIndexOutOfBoundsException', '数组下标越界'], ['NumberFormatException', '字符串转数字失败'], ['ArithmeticException', '除以 0'], ['ClassCastException', '类型转换错误'], ['IOException', '输入输出失败']] },
        { t: 'h2', v: '抛出异常 throw 与 throws' },
        { t: 'code', lang: 'java', label: 'ThrowDemo.java', v: 'static double divide(double a, double b) {\n    if (b == 0) {\n        throw new IllegalArgumentException("除数不能为 0");\n    }\n    return a / b;\n}\n\n// 受检异常需要在方法上声明 throws\nstatic String readFile(String path) throws IOException {\n    BufferedReader br = new BufferedReader(new FileReader(path));\n    return br.readLine();\n}' },
        { t: 'h2', v: 'try-with-resources' },
        { t: 'code', lang: 'java', label: 'TryWith.java', v: 'try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {\n    String line = br.readLine();\n    System.out.println(line);\n} catch (IOException e) {\n    System.out.println("读取失败: " + e.getMessage());\n}\n// 离开 try 后 br 会自动关闭' },
        { t: 'tip', v: '<b>最佳实践：</b>捕获具体异常而不是笼统的 Exception；不要吞掉异常（catch 后什么都不做）；能用 try-with-resources 就不用 finally 手动关闭资源。' }
      ],
      quiz: [
        { q: 'Java 中所有异常和错误的顶层父类是？', options: ['Exception', 'Throwable', 'Error', 'RuntimeException'], answer: 1, explain: 'Throwable 是 Exception 和 Error 的共同父类。' },
        { q: '访问 null 对象的成员会抛出什么异常？', options: ['NullPointerException', 'ArrayIndexOutOfBoundsException', 'IOException', 'ClassCastException'], answer: 0, explain: '空指针异常是 Java 最常见的运行时异常。' },
        { q: 'finally 块的特点是？', options: ['只在出错时执行', '只在成功时执行', '无论是否发生异常都会执行', '不会执行'], answer: 2, explain: 'finally 总是执行，常用于释放资源。' },
        { q: 'try-with-resources 的好处是？', options: ['自动关闭资源', '自动捕获所有异常', '提高运行速度', '不需要 catch'], answer: 0, explain: 'try 括号内的资源会在结束后自动关闭。' }
      ]
    },
    {
      id: 'java10', title: 'Lambda 与 Stream 流', duration: '16 分钟',
      intro: 'Java 8 引入的 Lambda 表达式和 Stream 流彻底改变了集合的操作方式：用声明式、链式的方式对数据进行筛选、映射、排序和聚合。',
      content: [
        { t: 'h2', v: 'Lambda 表达式' },
        { t: 'code', lang: 'java', label: 'LambdaDemo.java', v: '// 传统匿名内部类\nRunnable r1 = new Runnable() {\n    public void run() {\n        System.out.println("Hello");\n    }\n};\n\n// Lambda 写法\nRunnable r2 = () -> System.out.println("Hello");\n\n// 带参数的 lambda\nComparator<String> cmp = (a, b) -> a.compareTo(b);\nList<String> names = new ArrayList<>(List.of("Tom", "Jerry", "Anna"));\nnames.sort((a, b) -> a.length() - b.length());\n\n// 方法引用\nnames.forEach(System.out::println);' },
        { t: 'h2', v: '函数式接口' },
        { t: 'code', lang: 'java', label: 'Functional.java', v: 'Function<Integer, Integer> square = x -> x * x;\nSystem.out.println(square.apply(5));      // 25\n\nPredicate<Integer> isEven = x -> x % 2 == 0;\nSystem.out.println(isEven.test(6));       // true\n\nConsumer<String> print = s -> System.out.println(s);\nprint.accept("你好");\n\nSupplier<Double> random = () -> Math.random();\nSystem.out.println(random.get());' },
        { t: 'h2', v: 'Stream 流' },
        { t: 'code', lang: 'java', label: 'StreamDemo.java', v: 'import java.util.*;\nimport java.util.stream.*;\n\nList<Integer> nums = List.of(5, 2, 8, 1, 9, 3, 7);\n\n// 筛选、映射、排序、收集\nList<Integer> result = nums.stream()\n        .filter(n -> n % 2 == 1)     // 保留奇数\n        .map(n -> n * n)             // 平方\n        .sorted((a, b) -> b - a)     // 降序\n        .collect(Collectors.toList());\n\nSystem.out.println(result);   // [81, 49, 25, 9, 1]\n\nlong count = nums.stream().filter(n -> n > 4).count();\nint sum = nums.stream().mapToInt(Integer::intValue).sum();\nint max = nums.stream().max(Integer::compare).get();\nboolean anyBig = nums.stream().anyMatch(n -> n > 8);' },
        { t: 'h2', v: '常见 Stream 操作' },
        { t: 'table', head: ['操作', '作用'], rows: [['filter(p)', '按条件筛选'], ['map(f)', '映射转换'], ['sorted()', '排序'], ['distinct()', '去重'], ['limit(n)', '取前 n 个'], ['skip(n)', '跳过前 n 个'], ['count()', '计数'], ['collect(...)', '收集为 List/Set/Map'], ['reduce(...)', '归约聚合'], ['forEach(...)', '遍历']] },
        { t: 'code', lang: 'java', label: 'StreamCollect.java', v: 'List<String> words = List.of("apple", "banana", "cherry", "avocado");\n\n// 按首字母分组\nMap<Character, List<String>> grouped = words.stream()\n        .collect(Collectors.groupingBy(w -> w.charAt(0)));\n\n// 拼接成字符串\nString joined = words.stream()\n        .collect(Collectors.joining(", ", "[", "]"));\n// [apple, banana, cherry, avocado]' },
        { t: 'tip', v: '<b>Stream 思想：</b>像流水线一样处理数据——先 filter 筛选，再 map 转换，最后 collect 收集。代码读起来就是业务逻辑本身，清晰又优雅。' }
      ],
      quiz: [
        { q: 'Lambda 表达式 (a, b) -> a + b 表示什么？', options: ['一个类', '一个匿名函数', '一个变量', '一个数组'], answer: 1, explain: 'Lambda 是匿名函数的简洁写法。' },
        { q: 'Stream 中筛选元素的方法是？', options: ['filter', 'select', 'where', 'choose'], answer: 0, explain: 'filter 接收 Predicate 条件，保留满足条件的元素。' },
        { q: 'nums.stream().map(n -> n * 2) 的作用是？', options: ['筛选偶数', '把每个元素乘以 2', '求和', '排序'], answer: 1, explain: 'map 把每个元素映射转换。' },
        { q: 'Stream 流操作结束后，要把结果收集回 List 应使用？', options: ['toList()', 'collect(Collectors.toList())', 'getList()', 'asList()'], answer: 1, explain: 'collect(Collectors.toList()) 将流收集为 List。' }
      ]
    }
  ]
};
