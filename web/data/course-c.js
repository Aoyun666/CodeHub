/* ================= C 语言课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.c = {
  id: 'c',
  name: 'C 语言',
  badge: 'C',
  desc: '万物之源。从变量、循环到指针与内存，打牢编程最底层的基本功。',
  level: '零基础 → 进阶',
  chapters: [
    {
      id: 'c1', title: '认识 C 语言与第一个程序', duration: '12 分钟',
      intro: 'C 语言诞生于 1972 年，由丹尼斯·里奇在贝尔实验室开发。它兼顾了高级语言的可读性与底层操作能力，操作系统、编译器、嵌入式设备几乎都离不开 C。',
      content: [
        { t: 'h2', v: '为什么学 C 语言' },
        { t: 'p', v: '很多语言（C++、Java、C#、Go、Rust）都直接或间接受到 C 的影响。学懂 C 之后，你会真正理解“变量在内存里是怎么放的”“函数调用发生了什么”“指针到底是什么”。' },
        { t: 'ul', v: ['运行效率高：编译后直接变成机器码，几乎无额外开销。', '贴近硬件：可以直接操作内存地址，适合驱动、嵌入式、操作系统。', '语言简洁：关键字只有三十多个，语法规则不多。', '可移植：同一份源码在不同平台重新编译即可运行。'] },
        { t: 'h2', v: '从源码到可执行文件' },
        { t: 'p', v: 'C 是编译型语言，源文件（.c）需要经过四个阶段才能变成可执行程序：' },
        { t: 'table', head: ['阶段', '作用', '产物'], rows: [['预处理', '展开 #include、替换宏', '.i 文件'], ['编译', '把 C 代码翻译成汇编', '.s 文件'], ['汇编', '把汇编翻译成机器指令', '.o 目标文件'], ['链接', '把库函数和多个目标文件合并', '可执行文件 .exe / a.out']] },
        { t: 'h2', v: '第一个 C 程序' },
        { t: 'code', lang: 'c', label: 'hello.c', v: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, World!\\n");\n    return 0;\n}' },
        { t: 'ul', v: ['#include <stdio.h>：引入标准输入输出头文件，printf 就在里面。', 'int main(void)：程序入口，每个 C 程序有且只有一个 main 函数。', 'printf：向屏幕输出文本，\\n 表示换行。', 'return 0：告诉操作系统程序正常结束。'] },
        { t: 'h2', v: '编译与运行' },
        { t: 'p', v: '最常用的是 GCC 编译器。在命令行中输入：' },
        { t: 'code', lang: 'bash', label: '终端', v: 'gcc hello.c -o hello   # 编译，生成可执行文件 hello\n./hello                 # Linux / macOS 运行\nhello.exe               # Windows 运行' },
        { t: 'tip', v: '<b>小提示：</b>每个语句以英文分号 ; 结尾，代码中的括号、引号、分号都必须是英文半角符号，中文标点是初学者最常见的报错原因。' }
      ],
      quiz: [
        { q: 'C 语言程序从哪里开始执行？', options: ['第一行代码', 'main 函数', '#include 行', '任意函数'], answer: 1, explain: 'main 函数是 C 程序的入口，操作系统从 main 开始执行。' },
        { q: 'printf 函数定义在哪个头文件中？', options: ['<stdlib.h>', '<string.h>', '<stdio.h>', '<math.h>'], answer: 2, explain: 'stdio 即 standard input/output，printf、scanf 都在其中声明。' },
        { q: '把 C 源码翻译成机器码的过程，正确的顺序是？', options: ['编译 → 预处理 → 链接', '预处理 → 编译 → 汇编 → 链接', '链接 → 编译 → 汇编', '汇编 → 预处理 → 编译'], answer: 1, explain: '标准流程为：预处理 → 编译 → 汇编 → 链接。' },
        { q: '下面哪个语句用于输出换行？', options: ['printf("Hello");', 'printf("Hello\\t");', 'printf("Hello\\n");', 'printf("Hello\\r");'], answer: 2, explain: '\\n 是换行符，\\t 是制表符。' }
      ]
    },
    {
      id: 'c2', title: '变量、数据类型与常量', duration: '15 分钟',
      intro: '程序处理数据，而数据需要放在变量里。C 语言是强类型语言：每个变量必须先声明类型，类型决定了它占多少内存、能存什么值。',
      content: [
        { t: 'h2', v: '基本数据类型' },
        { t: 'table', head: ['类型', '含义', '常见大小', '示例'], rows: [['int', '整型', '4 字节', 'int age = 18;'], ['char', '字符型', '1 字节', "char c = 'A';"], ['float', '单精度浮点', '4 字节', 'float f = 3.14f;'], ['double', '双精度浮点', '8 字节', 'double d = 3.14159;'], ['void', '无类型', '—', 'void func(void);']] },
        { t: 'p', v: '还可以用 short、long、unsigned 修饰整型，例如 unsigned int 表示无符号整数（只存非负数，范围翻倍）。用 sizeof 运算符可以查看类型占用的字节数：' },
        { t: 'code', lang: 'c', label: 'sizeof.c', v: '#include <stdio.h>\n\nint main(void) {\n    printf("int: %zu 字节\\n", sizeof(int));\n    printf("double: %zu 字节\\n", sizeof(double));\n    printf("char: %zu 字节\\n", sizeof(char));\n    return 0;\n}' },
        { t: 'h2', v: '变量命名规则' },
        { t: 'ul', v: ['只能由字母、数字、下划线组成，且不能以数字开头。', '区分大小写：age 和 Age 是两个不同的变量。', '不能使用关键字（如 int、return、for）。', '推荐使用有意义的英文名，如 studentCount，而不是 a、b、c。'] },
        { t: 'h2', v: '格式化输出 printf' },
        { t: 'p', v: 'printf 使用格式占位符输出不同类型的数据：' },
        { t: 'code', lang: 'c', label: 'printf.c', v: '#include <stdio.h>\n\nint main(void) {\n    int age = 18;\n    double height = 1.75;\n    char grade = \'A\';\n\n    printf("年龄: %d\\n", age);          // %d 整数\n    printf("身高: %.2f 米\\n", height);   // %f 浮点，.2 保留两位\n    printf("等级: %c\\n", grade);         // %c 单个字符\n    printf("姓名: %s\\n", "小明");        // %s 字符串\n    return 0;\n}' },
        { t: 'h2', v: '常量' },
        { t: 'p', v: '程序运行中不能改变的值叫常量。常见写法有两种：' },
        { t: 'code', lang: 'c', label: 'const.c', v: '#define PI 3.14159        // 宏常量（预处理阶段直接替换）\n\nint main(void) {\n    const int MAX = 100;     // const 常量，不可修改\n    // MAX = 200;            // 错误：只读变量\n    return 0;\n}' },
        { t: 'warn', v: '<b>注意：</b>整型除以整型结果仍是整型，5 / 2 的结果是 2 而不是 2.5。要得到小数，至少有一个操作数是浮点数：5.0 / 2。' }
      ],
      quiz: [
        { q: '以下哪个变量名是合法的？', options: ['2name', 'int', 'user_age', 'my-name'], answer: 2, explain: '变量名不能以数字开头、不能是关键字、不能含减号，user_age 合法。' },
        { q: '要输出 double 类型并保留两位小数，应使用？', options: ['%d', '%c', '%.2f', '%s'], answer: 2, explain: '%f 输出浮点数，.2 表示保留两位小数。' },
        { q: '在常见 32/64 位平台上，sizeof(int) 通常是多少？', options: ['1', '2', '4', '8'], answer: 2, explain: 'int 通常占 4 字节，char 为 1 字节，double 为 8 字节。' },
        { q: '表达式 5 / 2 的值是多少？', options: ['2.5', '2', '3', '2.0'], answer: 1, explain: '两个整数相除，结果仍是整数，小数部分被截断，所以是 2。' }
      ]
    },
    {
      id: 'c3', title: '运算符与表达式', duration: '15 分钟',
      intro: '运算符是程序做计算的工具。C 语言的运算符非常丰富，从加减乘除到位运算，掌握它们是写出正确逻辑的前提。',
      content: [
        { t: 'h2', v: '算术运算符' },
        { t: 'table', head: ['运算符', '含义', '示例', '结果'], rows: [['+', '加', '7 + 3', '10'], ['-', '减', '7 - 3', '4'], ['*', '乘', '7 * 3', '21'], ['/', '除', '7 / 2', '3（整数除法）'], ['%', '取余', '7 % 3', '1']] },
        { t: 'h2', v: '自增与自减' },
        { t: 'p', v: '++ 让变量加 1，-- 让变量减 1。前置与后置在表达式中的结果不同：' },
        { t: 'code', lang: 'c', label: 'inc.c', v: 'int a = 5, b = 5;\nint x = a++;   // 先取值再自增：x = 5，a = 6\nint y = ++b;   // 先自增再取值：b = 6，y = 6' },
        { t: 'h2', v: '关系与逻辑运算符' },
        { t: 'p', v: '关系运算符用于比较，结果是 1（真）或 0（假）：==、!=、>、<、>=、<=。逻辑运算符用于组合条件：&&（与）、||（或）、!（非）。' },
        { t: 'code', lang: 'c', label: 'logic.c', v: 'int age = 20;\nint score = 85;\n\nif (age >= 18 && score >= 60) {\n    printf("成年且及格\\n");\n}\nif (age < 18 || score < 60) {\n    printf("需要努力\\n");\n}' },
        { t: 'warn', v: '<b>经典坑：</b>判断相等用 ==，赋值用 =。if (a = 5) 会把 5 赋给 a，并且条件永远为真！这是新手最常犯的错误之一。' },
        { t: 'h2', v: '赋值与复合赋值' },
        { t: 'code', lang: 'c', label: 'assign.c', v: 'int n = 10;\nn += 5;   // 等价于 n = n + 5;   n 变成 15\nn -= 3;   // n = 12\nn *= 2;   // n = 24\nn /= 4;   // n = 6\nn %= 4;   // n = 2' },
        { t: 'h2', v: '位运算符（了解）' },
        { t: 'p', v: '位运算直接操作二进制位：& 按位与、| 按位或、^ 按位异或、~ 取反、<< 左移、>> 右移。左移一位相当于乘以 2：1 << 3 的结果是 8。' },
        { t: 'h2', v: '运算符优先级' },
        { t: 'p', v: '大致顺序：括号 > 单目运算符 > 算术 > 移位 > 关系 > 相等 > 位运算 > 逻辑 > 赋值。记不住时，加括号是最稳妥的做法。' }
      ],
      quiz: [
        { q: '表达式 17 % 5 的值是？', options: ['3', '2', '3.4', '0'], answer: 1, explain: '17 除以 5 商 3 余 2，% 取余数。' },
        { q: '执行 int a = 3; int b = a++; 后，b 的值是？', options: ['3', '4', '2', '未定义'], answer: 0, explain: 'a++ 后置自增，先把原值 3 赋给 b，然后 a 变成 4。' },
        { q: '判断变量 x 等于 10，正确的写法是？', options: ['if (x = 10)', 'if (x == 10)', 'if (x === 10)', 'if (x eq 10)'], answer: 1, explain: 'C 语言中用 == 比较相等，= 是赋值。' },
        { q: '1 << 4 的结果是？', options: ['4', '8', '16', '32'], answer: 2, explain: '左移 4 位相当于 1 × 2⁴ = 16。' }
      ]
    },
    {
      id: 'c4', title: '条件分支：if 与 switch', duration: '14 分钟',
      intro: '程序需要根据不同情况做出不同选择，这就需要分支语句。C 语言提供 if/else 和 switch 两种结构。',
      content: [
        { t: 'h2', v: 'if 语句' },
        { t: 'code', lang: 'c', label: 'if.c', v: '#include <stdio.h>\n\nint main(void) {\n    int score = 78;\n\n    if (score >= 90) {\n        printf("优秀\\n");\n    } else if (score >= 75) {\n        printf("良好\\n");\n    } else if (score >= 60) {\n        printf("及格\\n");\n    } else {\n        printf("不及格\\n");\n    }\n    return 0;\n}' },
        { t: 'p', v: 'if 依次判断条件，一旦某个条件成立，执行对应代码块，其余分支不再判断。else if 可以写多个，else 处理所有都不满足的情况。' },
        { t: 'h2', v: '三目运算符' },
        { t: 'p', v: '条件 ? 表达式1 : 表达式2 —— 条件为真取表达式1，否则取表达式2。' },
        { t: 'code', lang: 'c', label: 'ternary.c', v: 'int a = 8, b = 5;\nint max = (a > b) ? a : b;   // max = 8\nprintf("较大值: %d\\n", max);' },
        { t: 'h2', v: 'switch 语句' },
        { t: 'p', v: '当需要根据一个整型或字符型变量的多个具体取值来分支时，switch 比一串 else if 更清晰：' },
        { t: 'code', lang: 'c', label: 'switch.c', v: '#include <stdio.h>\n\nint main(void) {\n    int day = 3;\n    switch (day) {\n        case 1: printf("星期一\\n"); break;\n        case 2: printf("星期二\\n"); break;\n        case 3: printf("星期三\\n"); break;\n        default: printf("其他\\n"); break;\n    }\n    return 0;\n}' },
        { t: 'warn', v: '<b>注意 break：</b>switch 的每个 case 执行完如果没有 break，会继续“穿透”执行下一个 case 的代码，直到遇到 break 或 switch 结束。这是 switch 最常见的陷阱。' },
        { t: 'h2', v: '嵌套分支' },
        { t: 'p', v: 'if 里面可以再写 if。嵌套过深会影响可读性，建议用 else if 拉平，或把逻辑拆成函数。' }
      ],
      quiz: [
        { q: 'switch 语句中，如果某个 case 末尾忘记写 break 会发生什么？', options: ['编译错误', '自动跳出 switch', '继续执行下一个 case 的代码', '程序结束'], answer: 2, explain: '这叫 case 穿透，会一直往下执行，直到遇到 break 或 switch 结束。' },
        { q: 'int x = 5; int y = x > 3 ? 10 : 20; 则 y 的值是？', options: ['5', '10', '20', '3'], answer: 1, explain: 'x > 3 为真，取冒号前的 10。' },
        { q: '以下哪个数据类型不能直接作为 switch 的判断条件？', options: ['int', 'char', 'double', 'enum'], answer: 2, explain: 'switch 的条件必须是整型（包括 char、enum），不能是浮点数。' },
        { q: 'if 语句的条件表达式为 0 时表示？', options: ['真', '假', '随机', '编译错误'], answer: 1, explain: 'C 语言中 0 为假，非 0 为真。' }
      ]
    },
    {
      id: 'c5', title: '循环结构：for、while、do-while', duration: '16 分钟',
      intro: '让计算机重复做同一件事，是编程最强大的能力之一。循环可以帮我们求和、遍历数组、打印图案，甚至解决复杂的数学问题。',
      content: [
        { t: 'h2', v: 'for 循环' },
        { t: 'p', v: 'for 循环适合“已知循环次数”的场景，结构为：for (初始化; 条件; 更新)。' },
        { t: 'code', lang: 'c', label: 'for.c', v: '#include <stdio.h>\n\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 100; i++) {\n        sum += i;\n    }\n    printf("1 到 100 的和: %d\\n", sum);  // 5050\n    return 0;\n}' },
        { t: 'p', v: '执行顺序：先执行初始化（只一次），再判断条件；条件为真则执行循环体，然后执行更新语句，再回到条件判断。' },
        { t: 'h2', v: 'while 循环' },
        { t: 'p', v: 'while 适合“不知道要循环多少次，只知道循环条件”的场景：' },
        { t: 'code', lang: 'c', label: 'while.c', v: 'int n = 12345;\nint count = 0;\nwhile (n > 0) {\n    n /= 10;\n    count++;\n}\nprintf("这个数有 %d 位\\n", count);  // 5 位' },
        { t: 'h2', v: 'do-while 循环' },
        { t: 'p', v: 'do-while 先执行一次循环体，再判断条件，因此循环体至少执行一次。' },
        { t: 'code', lang: 'c', label: 'do_while.c', v: 'int n = 0;\ndo {\n    printf("至少执行一次\\n");\n    n++;\n} while (n < 0);   // 条件一开始就是假，但仍然执行了一次' },
        { t: 'h2', v: 'break 与 continue' },
        { t: 'ul', v: ['break：立刻跳出当前循环。', 'continue：跳过本次循环剩余语句，直接进入下一次循环。'] },
        { t: 'code', lang: 'c', label: 'break.c', v: 'for (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) continue;   // 跳过偶数\n    if (i > 7) break;           // 超过 7 就停止\n    printf("%d ", i);           // 输出 1 3 5 7\n}' },
        { t: 'img', src: 'img/c/c-break-loop.png', alt: 'break 在 while / do-while / for 三种循环中的跳出位置', cap: 'break 在 while / do-while / for 三种循环中的跳出位置' },
        { t: 'h2', v: '嵌套循环：打印九九乘法表' },
        { t: 'code', lang: 'c', label: 'table9x9.c', v: '#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 9; i++) {\n        for (int j = 1; j <= i; j++) {\n            printf("%d*%d=%-2d ", j, i, i * j);\n        }\n        printf("\\n");\n    }\n    return 0;\n}' },
        { t: 'warn', v: '<b>死循环：</b>如果循环条件永远为真（例如忘记 i++），程序会一直卡在循环里。写循环时一定检查：初始值、结束条件、更新语句是否齐全。' }
      ],
      quiz: [
        { q: 'for (int i = 0; i < 5; i++) 循环体一共执行多少次？', options: ['4', '5', '6', '无限次'], answer: 1, explain: 'i 取 0、1、2、3、4，共 5 次。' },
        { q: 'do-while 与 while 的核心区别是？', options: ['没有区别', 'do-while 至少执行一次循环体', 'while 至少执行一次', 'do-while 不能写条件'], answer: 1, explain: 'do-while 先执行再判断，循环体至少执行一次。' },
        { q: 'continue 语句的作用是？', options: ['结束整个循环', '跳过本次循环，进入下一次', '结束程序', '重新开始循环'], answer: 1, explain: 'continue 只跳过当前这一次循环的剩余语句。' },
        { q: '下面代码输出什么？for (int i = 1; i <= 5; i++) { if (i == 3) break; printf("%d", i); }', options: ['123', '12345', '12', '1245'], answer: 2, explain: 'i 为 3 时 break 跳出循环，只输出 1 和 2。' }
      ]
    },
    {
      id: 'c6', title: '数组与字符串', duration: '18 分钟',
      intro: '数组让我们用一组连续的内存来存放多个相同类型的数据。字符串在 C 语言中本质上就是字符数组，这是 C 语言非常独特的设计。',
      content: [
        { t: 'h2', v: '一维数组' },
        { t: 'p', v: '数组必须先声明长度，下标从 0 开始。' },
        { t: 'code', lang: 'c', label: 'array.c', v: '#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {90, 85, 78, 92, 88};\n    int sum = 0;\n\n    for (int i = 0; i < 5; i++) {\n        sum += scores[i];\n    }\n    printf("平均分: %.1f\\n", sum / 5.0);\n    return 0;\n}' },
        { t: 'warn', v: '<b>越界危险：</b>C 语言不会检查数组下标是否越界。访问 scores[5] 或 scores[-1] 不会报错，但会读写到不属于数组的内存，可能导致程序崩溃或数据被破坏。' },
        { t: 'img', src: 'img/c/c-array-memory.png', alt: '数组在内存中是一段连续空间，下标从 0 开始', cap: '数组在内存中是一段连续空间，下标从 0 开始' },
        { t: 'h2', v: '二维数组' },
        { t: 'code', lang: 'c', label: 'matrix.c', v: 'int matrix[3][3] = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nprintf("%d\\n", matrix[1][2]);   // 6' },
        { t: 'h2', v: '字符数组与字符串' },
        { t: 'p', v: 'C 语言没有专门的字符串类型，字符串用字符数组存储，并以字符 \'\\0\'（空字符）结尾作为结束标志。' },
        { t: 'code', lang: 'c', label: 'string.c', v: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[20] = "Hello";       // 实际占 6 个字节：Hello + \\0\n    char copy[20];\n\n    printf("长度: %zu\\n", strlen(name));   // 5\n    strcpy(copy, name);                    // 复制字符串\n    strcat(copy, " C");                    // 拼接\n    printf("%s\\n", copy);                 // Hello C\n    printf("比较: %d\\n", strcmp("abc", "abd")); // 负数\n    return 0;\n}' },
        { t: 'table', head: ['函数', '作用'], rows: [['strlen(s)', '求字符串长度（不含 \\0）'], ['strcpy(dst, src)', '复制字符串'], ['strcat(dst, src)', '拼接字符串'], ['strcmp(a, b)', '比较字符串，相等返回 0'], ['strncmp(a, b, n)', '比较前 n 个字符']] },
        { t: 'tip', v: '<b>小技巧：</b>char s[] = "abc"; 的长度是 4（含结尾的 \\0）；而 char s[] = {\'a\', \'b\', \'c\'}; 只是普通字符数组，没有结尾的 \\0，不能当字符串用。' }
      ],
      quiz: [
        { q: 'int a[5] 中，最后一个元素的下标是？', options: ['5', '4', '6', '0'], answer: 1, explain: '下标从 0 开始，所以 5 个元素的下标是 0~4。' },
        { q: 'char s[] = "abc"; 则 sizeof(s) 的值是？', options: ['3', '4', '5', '不确定'], answer: 1, explain: '字符串末尾还有一个隐含的 \\0，共 4 字节。' },
        { q: 'strcmp("apple", "banana") 的返回值是？', options: ['0', '正数', '负数', '1'], answer: 2, explain: '\'a\' 的 ASCII 码小于 \'b\'，所以返回负数。' },
        { q: '访问数组越界会发生什么？', options: ['一定编译报错', '一定运行时立即报错', '不会自动检查，可能破坏内存', '自动扩展数组'], answer: 2, explain: 'C 语言不做边界检查，越界属于未定义行为。' }
      ]
    },
    {
      id: 'c7', title: '函数与递归', duration: '16 分钟',
      intro: '函数把一段可复用的逻辑封装起来，让程序结构清晰、易于维护。递归则是一种“函数自己调用自己”的特殊技巧。',
      content: [
        { t: 'h2', v: '函数的定义与调用' },
        { t: 'code', lang: 'c', label: 'func.c', v: '#include <stdio.h>\n\n// 函数声明（告诉编译器有这么一个函数）\nint add(int a, int b);\n\nint main(void) {\n    int result = add(3, 5);\n    printf("3 + 5 = %d\\n", result);\n    return 0;\n}\n\n// 函数定义\nint add(int a, int b) {\n    return a + b;\n}' },
        { t: 'ul', v: ['返回值类型：函数返回的数据类型，不返回则写 void。', '函数名：遵循变量命名规则。', '参数列表：调用时传入的数据，多个参数用逗号分隔。', '函数体：花括号里的具体逻辑。'] },
        { t: 'img', src: 'img/c/c-function-flow.png', alt: '函数调用：主函数调用、被调函数执行、return 返回', cap: '函数调用：主函数调用、被调函数执行、return 返回' },
        { t: 'h2', v: '值传递' },
        { t: 'p', v: 'C 语言函数参数默认是值传递：函数内部拿到的是实参的副本，修改形参不会影响外面的变量。想让函数修改外部变量，需要传指针。' },
        { t: 'code', lang: 'c', label: 'swap.c', v: 'void swap(int *a, int *b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\nint main(void) {\n    int x = 1, y = 2;\n    swap(&x, &y);   // 传入地址，才能真正交换\n    printf("x=%d, y=%d\\n", x, y);   // x=2, y=1\n    return 0;\n}' },
        { t: 'img', src: 'img/c/c-pass-arguments.png', alt: '实参把值复制给形参，函数内修改形参不影响实参', cap: '实参把值复制给形参，函数内修改形参不影响实参' },
        { t: 'img', src: 'img/c/c-return-value.png', alt: '函数通过 return 把结果交回调用处', cap: '函数通过 return 把结果交回调用处' },
        { t: 'h2', v: '递归' },
        { t: 'p', v: '递归函数必须有两个要素：「递归出口」（什么时候停止）和「递推关系」（如何把问题缩小）。' },
        { t: 'code', lang: 'c', label: 'fact.c', v: '#include <stdio.h>\n\nlong factorial(int n) {\n    if (n <= 1) return 1;        // 递归出口\n    return n * factorial(n - 1); // 递推关系\n}\n\nint main(void) {\n    printf("5! = %ld\\n", factorial(5));   // 120\n    return 0;\n}' },
        { t: 'p', v: '经典递归案例：斐波那契数列 f(n) = f(n-1) + f(n-2)，f(1)=f(2)=1。' },
        { t: 'warn', v: '<b>注意：</b>递归如果缺少出口或层数太深，会导致栈溢出（Stack Overflow）。能用循环简单解决的场景，优先考虑循环。' },
        { t: 'h2', v: '变量的作用域' },
        { t: 'ul', v: ['局部变量：在函数或代码块内部定义，只在该范围内有效。', '全局变量：在函数外定义，整个程序可见（不推荐滥用）。', 'static 局部变量：只初始化一次，生命周期贯穿整个程序。'] }
      ],
      quiz: [
        { q: '递归函数必须包含什么，否则会无限递归？', options: ['循环', '递归出口（终止条件）', '全局变量', '指针参数'], answer: 1, explain: '没有终止条件，递归会无限进行直到栈溢出。' },
        { q: 'C 语言中，普通参数传递方式是？', options: ['引用传递', '地址传递', '值传递', '指针传递'], answer: 2, explain: 'C 语言默认是值传递，函数得到的是实参的副本。' },
        { q: 'factorial(4) 的递归返回值是？', options: ['12', '16', '24', '4'], answer: 2, explain: '4! = 4 × 3 × 2 × 1 = 24。' },
        { q: '函数不需要返回值时，返回值类型应写为？', options: ['int', 'null', 'void', '空着不写'], answer: 2, explain: 'void 表示无返回值。' }
      ]
    },
    {
      id: 'c8', title: '指针基础', duration: '20 分钟',
      intro: '指针是 C 语言的灵魂，也是初学者最头疼的部分。理解指针，你就真正理解了内存：变量住在内存的某个地址里，指针就是存放这个地址的变量。',
      content: [
        { t: 'h2', v: '地址与指针变量' },
        { t: 'p', v: '每个变量都占用一块内存，这块内存有编号，称为地址。用 & 取地址，用 * 通过地址访问数据。' },
        { t: 'code', lang: 'c', label: 'pointer.c', v: '#include <stdio.h>\n\nint main(void) {\n    int a = 42;\n    int *p = &a;        // p 保存了 a 的地址\n\n    printf("a 的值: %d\\n", a);       // 42\n    printf("a 的地址: %p\\n", (void *)&a);\n    printf("p 指向的值: %d\\n", *p);   // 42，*p 就是 a\n\n    *p = 100;           // 通过指针修改 a\n    printf("现在 a = %d\\n", a);      // 100\n    return 0;\n}' },
        { t: 'ul', v: ['& 取地址运算符：&a 得到 a 的地址。', '* 解引用运算符：*p 得到 p 所指向地址上的值。', 'int *p：声明一个指向 int 的指针变量。'] },
        { t: 'h2', v: '指针与数组' },
        { t: 'p', v: '数组名在大多数表达式中会自动转换为指向第一个元素的指针，因此可以用指针遍历数组：' },
        { t: 'code', lang: 'c', label: 'ptr_array.c', v: 'int arr[4] = {10, 20, 30, 40};\nint *p = arr;        // 等价于 &arr[0]\n\nfor (int i = 0; i < 4; i++) {\n    printf("%d ", *(p + i));   // 10 20 30 40\n}\n// p + 1 表示向后移动一个 int 的大小（4 字节），不是 1 字节' },
        { t: 'h2', v: '指针的指针与空指针' },
        { t: 'code', lang: 'c', label: 'ptr2.c', v: 'int a = 5;\nint *p = &a;\nint **pp = &p;      // 二级指针，指向指针的指针\nprintf("%d\\n", **pp);   // 5\n\nint *q = NULL;      // 空指针：暂时不指向任何地方\nif (q != NULL) {\n    printf("%d\\n", *q);  // 使用前必须判空\n}' },
        { t: 'h2', v: 'const 与指针' },
        { t: 'code', lang: 'c', label: 'const_ptr.c', v: 'int x = 1, y = 2;\nconst int *p1 = &x;  // 不能通过 p1 改值，但 p1 可以改指向\nint *const p2 = &x;  // p2 不能改指向，但可以改值\nconst int *const p3 = &x; // 都不能改' },
        { t: 'tip', v: '<b>核心口诀：</b>指针就是地址。* 在声明时表示“这是一个指针”，在表达式中表示“取这个地址里的值”。分清这两种用法，指针就懂了一半。' }
      ],
      quiz: [
        { q: '如果 int a = 10; int *p = &a; 那么 *p 的值是？', options: ['a 的地址', '10', 'p 的地址', '编译错误'], answer: 1, explain: '*p 解引用，得到 p 所指向的变量 a 的值 10。' },
        { q: '取变量 a 的地址，应使用？', options: ['*a', '&a', '#a', '@a'], answer: 1, explain: '& 是取地址运算符。' },
        { q: '数组名 arr 在表达式中通常表示？', options: ['整个数组的副本', '指向首元素的指针', '数组长度', '最后一个元素'], answer: 1, explain: '数组名会退化为指向第一个元素的指针。' },
        { q: '使用指针前如果不确定它指向哪里，应该怎么做？', options: ['直接解引用', '赋值为 NULL 并判空', '随便指向一个地址', '把它转成 int'], answer: 1, explain: '未初始化的野指针解引用是危险行为，应初始化为 NULL 并在使用前判空。' }
      ]
    },
    {
      id: 'c9', title: '结构体、枚举与联合体', duration: '16 分钟',
      intro: '现实世界的数据往往不是单一类型，比如一个学生有姓名、年龄、成绩。结构体允许我们把不同类型的数据组合成一个整体，是 C 语言组织复杂数据的基础。',
      content: [
        { t: 'h2', v: '结构体 struct' },
        { t: 'code', lang: 'c', label: 'struct.c', v: '#include <stdio.h>\n#include <string.h>\n\nstruct Student {\n    char name[20];\n    int age;\n    double score;\n};\n\nint main(void) {\n    struct Student s1;\n    strcpy(s1.name, "小明");\n    s1.age = 18;\n    s1.score = 92.5;\n\n    printf("%s %d %.1f\\n", s1.name, s1.age, s1.score);\n    return 0;\n}' },
        { t: 'p', v: '结构体变量用 . 访问成员；结构体指针用 -> 访问成员：' },
        { t: 'code', lang: 'c', label: 'struct_ptr.c', v: 'struct Student *p = &s1;\nprintf("%s\\n", p->name);   // 等价于 (*p).name' },
        { t: 'h2', v: 'typedef 简化类型名' },
        { t: 'code', lang: 'c', label: 'typedef.c', v: 'typedef struct {\n    char name[20];\n    int age;\n} Student;\n\nStudent s = {"小红", 19};   // 不需要再写 struct' },
        { t: 'h2', v: '结构体数组' },
        { t: 'code', lang: 'c', label: 'struct_arr.c', v: 'Student class[3] = {\n    {"小明", 18, 90.5},\n    {"小红", 19, 88.0},\n    {"小刚", 18, 76.5}\n};\nfor (int i = 0; i < 3; i++) {\n    printf("%s: %.1f\\n", class[i].name, class[i].score);\n}' },
        { t: 'h2', v: '枚举 enum' },
        { t: 'p', v: '枚举用于定义一组有名字的整数常量，让代码更可读：' },
        { t: 'code', lang: 'c', label: 'enum.c', v: 'enum Weekday { MON, TUE, WED, THU, FRI, SAT, SUN };\n// MON = 0, TUE = 1, ... 默认从 0 开始递增\n\nenum Weekday today = WED;\nif (today == WED) {\n    printf("今天星期三\\n");\n}' },
        { t: 'h2', v: '联合体 union（了解）' },
        { t: 'p', v: '联合体的所有成员共享同一块内存，大小等于最大成员的大小，同一时刻只能有效使用一个成员。常用于节省内存或底层数据转换。' },
        { t: 'code', lang: 'c', label: 'union.c', v: 'union Data {\n    int i;\n    float f;\n    char str[20];\n};   // sizeof(union Data) = 20' }
      ],
      quiz: [
        { q: '访问结构体指针 p 的成员 age，正确写法是？', options: ['p.age', 'p->age', 'p[age]', '*p.age'], answer: 1, explain: '结构体指针使用 -> 访问成员，等价于 (*p).age。' },
        { q: 'enum Color { RED, GREEN, BLUE }; 则 BLUE 的值是？', options: ['0', '1', '2', '3'], answer: 2, explain: '枚举默认从 0 开始递增：RED=0，GREEN=1，BLUE=2。' },
        { q: '关于 union 的说法正确的是？', options: ['所有成员同时有效', '所有成员共享同一块内存', '大小等于所有成员之和', '不能包含数组'], answer: 1, explain: '联合体成员共享内存，大小由最大成员决定。' },
        { q: 'typedef 的作用是？', options: ['定义新变量', '给类型起别名', '创建函数', '分配内存'], answer: 1, explain: 'typedef 用于为已有类型起一个更简洁的别名。' }
      ]
    },
    {
      id: 'c10', title: '动态内存与文件操作', duration: '18 分钟',
      intro: '前面用的数组大小在编译时就固定了。实际开发中，我们常常需要在程序运行时根据需要申请内存——这就是动态内存分配。同时，把数据保存到文件里，程序才能持久化地保存结果。',
      content: [
        { t: 'h2', v: 'malloc 与 free' },
        { t: 'p', v: 'stdlib.h 提供了 malloc、calloc、realloc 和 free 四个函数。malloc 从堆上申请指定字节数的内存，返回首地址；用完必须 free 归还。' },
        { t: 'code', lang: 'c', label: 'malloc.c', v: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 5;\n    int *arr = (int *)malloc(n * sizeof(int));\n    if (arr == NULL) {\n        printf("内存分配失败\\n");\n        return 1;\n    }\n\n    for (int i = 0; i < n; i++) arr[i] = i * i;\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n\n    free(arr);      // 释放内存\n    arr = NULL;     // 避免野指针\n    return 0;\n}' },
        { t: 'table', head: ['函数', '作用'], rows: [['malloc(size)', '申请 size 字节，内容未初始化'], ['calloc(n, size)', '申请 n 个元素并清零'], ['realloc(p, size)', '调整已分配内存的大小'], ['free(p)', '释放 p 指向的内存']] },
        { t: 'warn', v: '<b>两大内存错误：</b>① 内存泄漏——申请了内存忘记 free，程序运行越久占用越多；② 悬空指针——free 之后继续使用该指针，属于未定义行为。' },
        { t: 'h2', v: '文件操作的基本步骤' },
        { t: 'p', v: 'C 语言通过 FILE 指针操作文件，流程为：打开 → 读写 → 关闭。' },
        { t: 'code', lang: 'c', label: 'file_write.c', v: '#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("data.txt", "w");\n    if (fp == NULL) {\n        printf("打开文件失败\\n");\n        return 1;\n    }\n    fprintf(fp, "Hello File\\n");\n    fprintf(fp, "%d\\n", 123);\n    fclose(fp);\n    return 0;\n}' },
        { t: 'code', lang: 'c', label: 'file_read.c', v: '#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("data.txt", "r");\n    if (fp == NULL) return 1;\n\n    char line[100];\n    while (fgets(line, sizeof(line), fp) != NULL) {\n        printf("%s", line);\n    }\n    fclose(fp);\n    return 0;\n}' },
        { t: 'table', head: ['模式', '含义'], rows: [['"r"', '只读，文件必须存在'], ['"w"', '只写，不存在则创建，存在则清空'], ['"a"', '追加，在文件末尾写入'], ['"r+"', '读写，文件必须存在'], ['"rb"/"wb"', '二进制模式读写']] },
        { t: 'tip', v: '<b>学习建议：</b>学完 C 语言后，建议亲手写几个小项目巩固：学生成绩管理系统（结构体 + 数组 + 文件）、简易计算器、猜数字游戏、链表实现。动手写比看十遍教程更有效。' }
      ],
      quiz: [
        { q: 'malloc 申请的内存位于哪个区域？', options: ['栈区', '堆区', '静态区', '代码区'], answer: 1, explain: 'malloc 从堆上分配内存，需要手动 free。' },
        { q: '以 "w" 模式打开一个已存在的文件会怎样？', options: ['保留原内容继续写', '清空原内容', '打开失败', '只能读取'], answer: 1, explain: '"w" 模式会清空文件原有内容后从头写入。' },
        { q: '动态内存使用完毕后，正确的做法是？', options: ['不用管，系统自动回收', 'free 后将指针置为 NULL', 'free 两次', '用 delete 释放'], answer: 1, explain: 'free 后把指针置 NULL 可避免悬空指针和重复释放。' },
        { q: 'calloc 与 malloc 的区别是？', options: ['calloc 更快', 'calloc 会把申请的内存清零', 'malloc 只能申请一个字节', '没有区别'], answer: 1, explain: 'calloc 按元素个数申请，并将内存初始化为 0。' }
      ]
    }
  ]
};
