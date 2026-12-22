/* ================= Rust 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.rust = {
  id: 'rust',
  name: 'Rust',
  badge: 'Rust',
  desc: '内存安全 + 极致性能的现代系统语言，连续多年被评为最受开发者喜爱的语言。',
  level: '进阶 / 有编程基础',
  chapters: [
    {
      id: 'rust1', title: 'Rust 简介与 Cargo', duration: '12 分钟',
      intro: 'Rust 由 Mozilla 研究院的格雷登·霍尔于 2010 年发起，2015 年发布 1.0。它通过“所有权”机制在编译期保证内存安全，不需要垃圾回收，性能可媲美 C/C++，被广泛用于系统软件、WebAssembly、区块链、嵌入式等领域。',
      content: [
        { t: 'h2', v: 'Rust 的三大特色' },
        { t: 'ul', v: ['内存安全：没有空指针、没有数据竞争，编译器帮你检查。', '零成本抽象：高级语法编译后不产生额外运行时开销。', '所有权系统：每个值有唯一所有者，离开作用域自动释放，无需手动 free 也没有 GC。'] },
        { t: 'h2', v: '第一个 Rust 程序' },
        { t: 'code', lang: 'rust', label: 'main.rs', v: 'fn main() {\n    println!("Hello, Rust!");\n}' },
        { t: 'ul', v: ['fn 定义函数，main 是程序入口。', 'println! 是一个宏（带感叹号），向控制台输出一行文字。', 'Rust 用大括号组织代码块，语句以分号结尾。'] },
        { t: 'h2', v: 'Cargo：包管理与构建工具' },
        { t: 'p', v: 'Cargo 是 Rust 的官方构建系统和包管理器，负责创建项目、编译、运行、测试、下载依赖。' },
        { t: 'code', lang: 'bash', label: '终端', v: 'cargo new hello_rust    # 创建新项目\ncd hello_rust\ncargo run                # 编译并运行\ncargo build --release    # 发布模式编译（优化）\ncargo check              # 只检查类型，不生成可执行文件' },
        { t: 'p', v: '项目结构：Cargo.toml 是项目配置文件，src/main.rs 是源码入口。' },
        { t: 'h2', v: '注释与输出' },
        { t: 'code', lang: 'rust', label: 'print.rs', v: '// 单行注释\n/* 多行注释 */\n\nfn main() {\n    let name = "小明";\n    let age = 18;\n    println!("你好，{}，今年 {} 岁", name, age);   // 占位符\n    println!("你好，{name}");                       // 直接嵌入变量\n    println!("{age} + 1 = {}", age + 1);\n    eprintln!("这是错误输出");                       // 输出到 stderr\n}' },
        { t: 'tip', v: '<b>学习建议：</b>Rust 对新手有一定门槛，但只要理解了“所有权”这一核心概念，后面的内容会顺利很多。建议边学边用 cargo run 敲代码验证。' }
      ],
      quiz: [
        { q: 'Rust 程序的入口函数是？', options: ['main()', 'start()', 'init()', 'fn main()'], answer: 3, explain: 'Rust 入口函数定义为 fn main()。' },
        { q: 'println! 后面的感叹号表示什么？', options: ['否定', '它是一个宏', '错误', '异步'], answer: 1, explain: '带 ! 的 println! 是宏调用，不是普通函数。' },
        { q: 'Rust 的官方包管理工具是？', options: ['npm', 'pip', 'Cargo', 'Maven'], answer: 2, explain: 'Cargo 负责创建项目、构建、测试和管理依赖。' },
        { q: 'Rust 保证内存安全的核心机制是？', options: ['垃圾回收器', '手动 free', '所有权系统', '虚拟机'], answer: 2, explain: 'Rust 通过所有权、借用和生命周期在编译期保证内存安全。' }
      ]
    },
    {
      id: 'rust2', title: '变量、不可变性与数据类型', duration: '15 分钟',
      intro: 'Rust 的变量默认是不可变的——这是它保证安全的设计之一。想修改必须显式加 mut 关键字。Rust 是静态类型语言，类型通常由编译器自动推导。',
      content: [
        { t: 'h2', v: '变量与 mut' },
        { t: 'code', lang: 'rust', label: 'var.rs', v: 'fn main() {\n    let x = 5;              // 不可变变量\n    // x = 6;               // 编译错误：cannot assign twice\n\n    let mut y = 10;         // 可变变量\n    y = 20;\n    println!("y = {y}");    // 20\n\n    let z: i32 = 100;       // 显式类型标注\n    let pi: f64 = 3.14159;\n\n    // 变量遮蔽（Shadowing）：可以用同名变量重新绑定\n    let x = x + 1;          // 新的 x，值为 6\n    let x = "现在 x 是字符串";\n    println!("{x}");\n}' },
        { t: 'p', v: '注意：Shadowing 不是修改原变量，而是创建了一个新的同名变量，可以改变类型，这是 Rust 特有的用法。' },
        { t: 'h2', v: '基本数据类型' },
        { t: 'table', head: ['类型', '说明', '示例'], rows: [['i32', '32 位有符号整数（默认）', 'let a: i32 = -10;'], ['u32', '32 位无符号整数', 'let b: u32 = 10;'], ['i64 / u64', '64 位整数', 'let c: i64 = 1_000_000;'], ['f64', '双精度浮点（默认）', 'let d = 3.14;'], ['bool', '布尔', 'let e = true;'], ['char', 'Unicode 字符（4 字节）', "let f = '中';"], ['&str / String', '字符串', 'let s = "hello";']] },
        { t: 'h2', v: '整数溢出与类型转换' },
        { t: 'code', lang: 'rust', label: 'types.rs', v: 'fn main() {\n    // 不同类型不能直接运算，必须显式转换\n    let a: i32 = 10;\n    let b: i64 = a as i64;        // 类型转换用 as\n    println!("{b}");\n\n    let f = 3.99;\n    let i = f as i32;             // 3，浮点转整数会截断\n    println!("{i}");\n\n    // 整数用下划线分隔便于阅读\n    let million = 1_000_000;\n    println!("{million}");\n}' },
        { t: 'warn', v: '<b>注意：</b>Rust 不会自动做隐式类型转换。i32 和 i64 相加必须先把其中一个 as 转换，否则直接编译报错。这避免了 C 语言中悄悄丢精度的问题。' },
        { t: 'h2', v: '常量 const' },
        { t: 'code', lang: 'rust', label: 'const.rs', v: 'const MAX_POINTS: u32 = 100_000;   // 必须标注类型，编译期求值\nconst PI: f64 = 3.14159;\n\nfn main() {\n    println!("最大值: {MAX_POINTS}");\n}' },
        { t: 'h2', v: '元组与数组' },
        { t: 'code', lang: 'rust', label: 'tuple.rs', v: 'fn main() {\n    // 元组：可以存不同类型，长度固定\n    let tup: (i32, f64, char) = (18, 1.75, \'A\');\n    let (age, height, grade) = tup;    // 解构\n    println!("{age} {height} {grade}");\n    println!("{}", tup.0);             // 用索引访问\n\n    // 数组：同一类型，长度固定\n    let arr = [1, 2, 3, 4, 5];\n    println!("{}", arr[0]);            // 1\n    println!("{}", arr.len());         // 5\n    let zeros = [0; 5];                // [0, 0, 0, 0, 0]\n}' },
        { t: 'tip', v: '<b>Rust 哲学：</b>默认不可变，需要修改必须显式声明 mut。这样编译器能帮你发现大量意外修改的问题，代码更安全、更易推理。' },
        { t: 'img', src: 'img/rust/rust-array-index.png', alt: '数组元素按索引 0..n-1 连续存放', cap: '数组元素按索引 0..n-1 连续存放' }
      ],
      quiz: [
        { q: 'Rust 中变量默认是？', options: ['可变的', '不可变的', '常量', '随机的'], answer: 1, explain: 'let 声明的变量默认不可变，加 mut 才能修改。' },
        { q: '要让变量可以重新赋值，需要加什么关键字？', options: ['var', 'mutable', 'mut', 'const'], answer: 2, explain: 'let mut x = 5; 声明可变变量。' },
        { q: 'Rust 中 i32 转为 i64 的正确写法是？', options: ['(i64) a', 'i64(a)', 'a as i64', 'a.to_i64()'], answer: 2, explain: 'Rust 用 as 关键字做显式类型转换。' },
        { q: 'let x = 5; let x = x + 1; 这种写法称为？', options: ['错误', '变量遮蔽（Shadowing）', '重载', '类型转换'], answer: 1, explain: '同名重新绑定称为遮蔽，会创建新变量。' }
      ]
    },
    {
      id: 'rust3', title: '函数与控制流', duration: '15 分钟',
      intro: 'Rust 的函数用 fn 定义，返回值是最后一个表达式的值（不加分号）。Rust 的 if、loop、while、for 都是表达式，可以直接赋值给变量，这是 Rust 非常优雅的设计。',
      content: [
        { t: 'h2', v: '函数定义' },
        { t: 'code', lang: 'rust', label: 'func.rs', v: 'fn main() {\n    let sum = add(3, 5);\n    println!("3 + 5 = {sum}");\n    greet("小明");\n}\n\nfn add(a: i32, b: i32) -> i32 {\n    a + b            // 最后一行表达式，不加分号，就是返回值\n}\n\nfn greet(name: &str) {\n    println!("你好，{name}");\n}\n\n// 提前返回用 return\nfn abs(n: i32) -> i32 {\n    if n < 0 {\n        return -n;\n    }\n    n\n}' },
        { t: 'warn', v: '<b>重要细节：</b>函数体最后一行如果加了分号，就变成语句而不是表达式，返回值会变成 ()（单元类型），导致编译错误。这是 Rust 新手最常踩的坑。' },
        { t: 'img', src: 'img/rust/rust-function-return.png', alt: '函数把最后一个表达式的值作为返回值', cap: '函数把最后一个表达式的值作为返回值' },
        { t: 'h2', v: 'if 表达式' },
        { t: 'code', lang: 'rust', label: 'if.rs', v: 'fn main() {\n    let score = 85;\n\n    if score >= 90 {\n        println!("优秀");\n    } else if score >= 60 {\n        println!("及格");\n    } else {\n        println!("不及格");\n    }\n\n    // if 是表达式，可以作为值\n    let level = if score >= 60 { "通过" } else { "不通过" };\n    println!("{level}");\n}' },
        { t: 'img', src: 'img/rust/rust-if-expr.png', alt: 'Rust 的 if 是表达式，可以产生值', cap: 'Rust 的 if 是表达式，可以产生值' },
        { t: 'h2', v: '循环：loop、while、for' },
        { t: 'code', lang: 'rust', label: 'loop.rs', v: 'fn main() {\n    // loop：无限循环，可用 break 带返回值\n    let mut count = 0;\n    let result = loop {\n        count += 1;\n        if count == 10 {\n            break count * 2;   // 返回 20\n        }\n    };\n    println!("result = {result}");\n\n    // while\n    let mut n = 3;\n    while n > 0 {\n        println!("{n}");\n        n -= 1;\n    }\n\n    // for 遍历范围\n    for i in 1..=5 {          // 1 到 5（含 5）\n        print!("{i} ");\n    }\n    println!();\n\n    for i in (1..5).rev() {   // 4 3 2 1\n        print!("{i} ");\n    }\n    println!();\n}' },
        { t: 'img', src: 'img/rust/rust-for-loop.png', alt: 'for 循环依次取出集合中的元素', cap: 'for 循环依次取出集合中的元素' },
        { t: 'h2', v: '遍历数组与 continue' },
        { t: 'code', lang: 'rust', label: 'for_arr.rs', v: 'fn main() {\n    let arr = [10, 20, 30, 40, 50];\n\n    for x in arr {            // 按值遍历（复制元素）\n        println!("{x}");\n    }\n\n    for i in 0..arr.len() {   // 按索引遍历\n        println!("arr[{i}] = {}", arr[i]);\n    }\n\n    for x in arr {\n        if x % 20 == 0 { continue; }   // 跳过\n        if x > 40 { break; }           // 停止\n        print!("{x} ");                // 10 30\n    }\n    println!();\n}' },
        { t: 'tip', v: '<b>Rust 特色：</b>Rust 没有 for(;;) 三段的 C 风格 for 循环，而是用 for i in 1..=5 这种范围遍历，更安全也更易读。' }
      ],
      quiz: [
        { q: 'Rust 函数返回值的写法是？', options: ['return 关键字必须使用', '最后一个表达式不加分号', '用 yield', '函数名后加 ->'], answer: 1, explain: '函数体最后一个表达式不加分号即作为返回值。' },
        { q: 'for i in 1..=5 会遍历哪些值？', options: ['1 2 3 4', '1 2 3 4 5', '0 1 2 3 4', '1 到 6'], answer: 1, explain: '..= 是包含结束值的范围，1..=5 包含 5。' },
        { q: 'loop 循环如何退出？', options: ['break', 'exit', 'return', 'stop'], answer: 0, explain: 'break 可以跳出 loop，并可携带返回值。' },
        { q: 'let level = if score >= 60 { "通过" } else { "不通过" }; 能编译通过是因为？', options: ['if 是表达式', 'Rust 有隐式转换', 'level 是可变变量', '字符串是基本类型'], answer: 0, explain: 'Rust 中 if 是表达式，会产生值，两个分支类型一致即可。' }
      ]
    },
    {
      id: 'rust4', title: '所有权：Rust 的核心', duration: '20 分钟',
      intro: '所有权（Ownership）是 Rust 最独特、最重要的概念。它让 Rust 无需垃圾回收就能保证内存安全。理解所有权，你就理解了 Rust 的灵魂。',
      content: [
        { t: 'h2', v: '所有权三规则' },
        { t: 'ul', v: ['每个值都有一个所有者（owner）。', '同一时刻只能有一个所有者。', '所有者离开作用域时，值被自动释放（调用 drop）。'] },
        { t: 'code', lang: 'rust', label: 'ownership.rs', v: 'fn main() {\n    let s1 = String::from("hello");   // s1 拥有这个字符串\n    let s2 = s1;                       // 所有权从 s1 转移给 s2\n\n    // println!("{s1}");               // 编译错误：s1 已经不再有效\n    println!("{s2}");                  // 正确\n}   // s2 离开作用域，字符串内存自动释放' },
        { t: 'h2', v: '移动（Move）与克隆（Clone）' },
        { t: 'code', lang: 'rust', label: 'move.rs', v: 'fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1.clone();        // 深拷贝，两个都有效\n    println!("s1 = {s1}, s2 = {s2}");\n\n    // 整数等简单类型实现了 Copy，赋值是复制，不会移动\n    let a = 5;\n    let b = a;\n    println!("a = {a}, b = {b}");   // 都有效\n}' },
        { t: 'p', v: '对于在栈上存储的简单类型（整数、浮点、布尔、字符、只含这些类型的元组），Rust 实现了 Copy trait，赋值时会自动复制，不会发生所有权转移。' },
        { t: 'img', src: 'img/rust/rust-string-memory.png', alt: 'String 由栈上的指针/长度/容量与堆上的字符数据组成', cap: 'String 由栈上的指针/长度/容量与堆上的字符数据组成' },
        { t: 'img', src: 'img/rust/rust-move.png', alt: '赋值发生移动后，原变量失效，避免重复释放', cap: '赋值发生移动后，原变量失效，避免重复释放' },
        { t: 'h2', v: '所有权与函数' },
        { t: 'code', lang: 'rust', label: 'func_own.rs', v: 'fn main() {\n    let s = String::from("hello");\n    takes_ownership(s);        // s 的所有权移入函数\n    // println!("{s}");        // 错误：s 已失效\n\n    let n = 5;\n    makes_copy(n);             // n 是 Copy 类型，不影响\n    println!("n = {n}");\n}\n\nfn takes_ownership(s: String) {\n    println!("{s}");\n}   // s 在这里被 drop\n\nfn makes_copy(n: i32) {\n    println!("{n}");\n}' },
        { t: 'h2', v: '返回值与所有权' },
        { t: 'code', lang: 'rust', label: 'return_own.rs', v: 'fn main() {\n    let s1 = give_ownership();     // 函数把所有权返回给 s1\n    let s2 = String::from("hello");\n    let s3 = take_and_give(s2);    // s2 的所有权移入，又被返回给 s3\n    println!("{s1} {s3}");\n}\n\nfn give_ownership() -> String {\n    String::from("hello")\n}\n\nfn take_and_give(s: String) -> String {\n    s\n}' },
        { t: 'tip', v: '<b>理解技巧：</b>把 String 想象成一本书，所有权就是“谁拿着这本书”。借给别人看（&s 借用）不会丢失所有权，但把书送人（直接传 s）后，自己手里就没有了。' }
      ],
      quiz: [
        { q: '关于所有权的规则，错误的是？', options: ['每个值都有所有者', '同一时刻可以有多个所有者', '所有者离开作用域值被释放', '所有权可以转移'], answer: 1, explain: '同一时刻只能有一个所有者。' },
        { q: 'let s1 = String::from("hi"); let s2 = s1; 之后？', options: ['s1 和 s2 都可用', 's1 不可再用，s2 可用', 's2 不可用', '编译警告但可运行'], answer: 1, explain: 's1 的所有权移动给了 s2，s1 失效。' },
        { q: '想保留 s1 并让 s2 拥有独立副本，应使用？', options: ['s1.clone()', 's1.copy()', 's1 as String', 's1.borrow()'], answer: 0, explain: 'clone() 深拷贝 String 数据。' },
        { q: '把 String 传给函数 takes_ownership(s) 后？', options: ['s 仍然可用', 's 的所有权被移入函数', 's 被复制', '编译错误'], answer: 1, explain: 'String 不是 Copy 类型，传参发生所有权移动。' }
      ]
    },
    {
      id: 'rust5', title: '引用与借用', duration: '18 分钟',
      intro: '如果每次调用函数都要转移所有权，代码会很麻烦。借用（Borrowing）允许我们使用值而不获取所有权，就像“借书看”。Rust 的借用检查器在编译期保证引用永远有效。',
      content: [
        { t: 'h2', v: '不可变引用 &' },
        { t: 'code', lang: 'rust', label: 'borrow.rs', v: 'fn main() {\n    let s = String::from("hello");\n    let len = calculate_length(&s);   // 借用，不转移所有权\n    println!("{s} 的长度是 {len}");    // s 仍然可用\n}\n\nfn calculate_length(s: &String) -> usize {\n    s.len()\n}   // s 是引用，离开作用域时不会 drop 原数据' },
        { t: 'h2', v: '可变引用 &mut' },
        { t: 'code', lang: 'rust', label: 'mut_borrow.rs', v: 'fn main() {\n    let mut s = String::from("hello");\n    change(&mut s);\n    println!("{s}");   // hello, world\n}\n\nfn change(s: &mut String) {\n    s.push_str(", world");\n}' },
        { t: 'h2', v: '借用规则' },
        { t: 'ul', v: ['同一时刻，要么只有一个可变引用，要么可以有多个不可变引用，两者不能同时存在。', '引用必须永远有效（不能引用已经被释放的数据）。'] },
        { t: 'code', lang: 'rust', label: 'rules.rs', v: 'fn main() {\n    let mut s = String::from("hello");\n\n    let r1 = &s;\n    let r2 = &s;\n    println!("{r1} {r2}");   // 多个不可变引用，OK\n\n    let r3 = &mut s;\n    r3.push_str(" world");\n    println!("{r3}");\n\n    // let r4 = &s;        // 编译错误：不能同时有可变和不可变引用\n    // let r5 = &mut s;    // 编译错误：不能有两个可变引用\n}' },
        { t: 'warn', v: '<b>为什么要这样限制？</b>可变引用具有独占性，防止数据竞争（多个地方同时改同一份数据）。这个规则在编译期检查，运行时零开销——这就是 Rust 内存安全的秘密。' },
        { t: 'h2', v: '悬垂引用' },
        { t: 'code', lang: 'rust', label: 'dangle.rs', v: '// 错误示例：返回局部变量的引用\n// fn dangle() -> &String {\n//     let s = String::from("hello");\n//     &s\n// }   // s 离开作用域被释放，引用就悬空了\n\n// 正确做法：直接返回 String 转移所有权\nfn no_dangle() -> String {\n    let s = String::from("hello");\n    s\n}' },
        { t: 'h2', v: '字符串切片 &str' },
        { t: 'code', lang: 'rust', label: 'slice.rs', v: 'fn main() {\n    let s = String::from("hello world");\n\n    let hello = &s[0..5];     // 切片，借用部分内容\n    let world = &s[6..11];\n    println!("{hello} {world}");\n\n    let whole = &s[..];       // 整个字符串\n    let first_word = &s[..5];\n    println!("{whole} | {first_word}");\n}\n\n// 函数参数用 &str 更通用，String 和 &str 都能传入\nfn first_word(s: &str) -> &str {\n    let bytes = s.as_bytes();\n    for (i, &b) in bytes.iter().enumerate() {\n        if b == b\' \' { return &s[..i]; }\n    }\n    s\n}' },
        { t: 'tip', v: '<b>实战建议：</b>函数参数优先用引用（&T / &str），避免所有权转移。需要修改就用 &mut T。需要拥有数据时才传值。' }
      ],
      quiz: [
        { q: '&s 表示对 s 的什么？', options: ['复制', '不可变引用', '可变引用', '销毁'], answer: 1, explain: '& 表示不可变引用（借用）。' },
        { q: '同一时刻可以有多个哪种引用？', options: ['多个可变引用', '多个不可变引用', '可变和不可变各一个', '任意多个可变引用'], answer: 1, explain: '可以有多个不可变引用，或者只有一个可变引用。' },
        { q: '下面哪段代码无法通过编译？', options: ['let r1 = &s; let r2 = &s;', 'let r = &mut s; r.push(\'a\');', 'let r1 = &s; let r2 = &mut s;', 'let s = String::from("a");'], answer: 2, explain: '不可变引用和可变引用不能同时存在。' },
        { q: '&str 是什么类型？', options: ['字符串字面量', '字符串切片引用', '字符数组', 'String 的别名'], answer: 1, explain: '&str 是字符串切片引用，是 String 的一部分的借用。' }
      ]
    },
    {
      id: 'rust6', title: '结构体与方法', duration: '16 分钟',
      intro: '结构体（struct）把不同类型的数据组合在一起。Rust 使用 impl 块为结构体定义方法，类似其他语言类的方法，但数据与行为分开定义。',
      content: [
        { t: 'h2', v: '定义结构体' },
        { t: 'code', lang: 'rust', label: 'struct.rs', v: 'struct Student {\n    name: String,\n    age: u32,\n    score: f64,\n}\n\nfn main() {\n    let s1 = Student {\n        name: String::from("小明"),\n        age: 18,\n        score: 92.5,\n    };\n\n    println!("{} {} {}", s1.name, s1.age, s1.score);\n\n    let mut s2 = Student {\n        name: String::from("小红"),\n        age: 19,\n        score: 88.0,\n    };\n    s2.age = 20;   // 需要 mut 才能修改字段\n}' },
        { t: 'h2', v: '结构体更新语法' },
        { t: 'code', lang: 'rust', label: 'update.rs', v: 'let s3 = Student {\n    name: String::from("小刚"),\n    ..s2          // 其余字段从 s2 复制\n};\n// 注意：s2 的 String 字段会被移动，s2 不再整体可用' },
        { t: 'h2', v: 'impl 方法与关联函数' },
        { t: 'code', lang: 'rust', label: 'impl.rs', v: 'impl Student {\n    // 关联函数：类似构造器，没有 self\n    fn new(name: &str, age: u32, score: f64) -> Student {\n        Student {\n            name: String::from(name),\n            age,\n            score,\n        }\n    }\n\n    // 方法：第一个参数是 &self\n    fn introduce(&self) {\n        println!("我叫{}，今年{}岁，成绩{}", self.name, self.age, self.score);\n    }\n\n    // 可变方法：可以修改字段\n    fn add_score(&mut self, bonus: f64) {\n        self.score += bonus;\n    }\n}\n\nfn main() {\n    let mut s = Student::new("小明", 18, 92.5);\n    s.introduce();\n    s.add_score(5.0);\n    s.introduce();\n}' },
        { t: 'h2', v: '元组结构体与单元结构体' },
        { t: 'code', lang: 'rust', label: 'tuple_struct.rs', v: 'struct Point(f64, f64);       // 元组结构体，字段没有名字\nlet p = Point(3.0, 4.0);\nprintln!("{}", p.0);\n\nstruct Unit;                  // 单元结构体，没有字段\nlet u = Unit;' },
        { t: 'h2', v: '派生 trait' },
        { t: 'code', lang: 'rust', label: 'derive.rs', v: '#[derive(Debug, Clone, PartialEq)]\nstruct Point {\n    x: i32,\n    y: i32,\n}\n\nfn main() {\n    let p1 = Point { x: 1, y: 2 };\n    let p2 = p1.clone();\n    println!("{:?}", p1);            // 用 Debug 打印\n    println!("{}", p1 == p2);        // true，PartialEq 比较\n}' },
        { t: 'tip', v: '<b>理解 impl：</b>Rust 把“数据定义”（struct）和“行为定义”（impl）分开写，一个 struct 可以有多个 impl 块，结构清晰。' }
      ],
      quiz: [
        { q: '为结构体定义方法使用什么关键字？', options: ['class', 'impl', 'method', 'func'], answer: 1, explain: 'impl 块用于为结构体实现方法。' },
        { q: '方法定义中的 &self 表示？', options: ['返回值', '当前结构体的不可变引用', '可变引用', '关联函数'], answer: 1, explain: '&self 是当前实例的不可变引用，&mut self 是可变引用。' },
        { q: '没有 self 参数的 impl 内函数称为？', options: ['静态方法', '关联函数', '析构函数', '构造器'], answer: 1, explain: '没有 self 的函数称为关联函数，常用作构造器，如 String::from。' },
        { q: '#[derive(Debug)] 的作用是？', options: ['自动实现 Debug trait，支持 {:?} 打印', '让结构体可变', '自动生成方法', '定义常量'], answer: 0, explain: 'derive 可以自动为结构体生成某些 trait 的实现。' }
      ]
    },
    {
      id: 'rust7', title: '枚举与模式匹配', duration: '18 分钟',
      intro: 'Rust 的枚举（enum）比其他语言强大得多：每个变体可以携带数据。配合 match 模式匹配，能优雅地处理各种情况，而编译器会强制你穷尽所有可能。',
      content: [
        { t: 'h2', v: '枚举定义' },
        { t: 'code', lang: 'rust', label: 'enum.rs', v: '#[derive(Debug)]\nenum Direction {\n    Up,\n    Down,\n    Left,\n    Right,\n}\n\nfn main() {\n    let d = Direction::Up;\n    println!("{:?}", d);\n}' },
        { t: 'h2', v: '带数据的枚举' },
        { t: 'code', lang: 'rust', label: 'enum_data.rs', v: '#[derive(Debug)]\nenum Message {\n    Quit,                        // 无数据\n    Move { x: i32, y: i32 },     // 结构体式数据\n    Write(String),               // 携带一个字符串\n    ChangeColor(u8, u8, u8),     // 携带多个值\n}' },
        { t: 'h2', v: 'match 模式匹配' },
        { t: 'code', lang: 'rust', label: 'match.rs', v: 'fn main() {\n    let d = Direction::Left;\n\n    let desc = match d {\n        Direction::Up => "向上",\n        Direction::Down => "向下",\n        Direction::Left => "向左",\n        Direction::Right => "向右",\n    };\n    println!("{desc}");\n\n    let msg = Message::Write(String::from("hello"));\n    match msg {\n        Message::Quit => println!("退出"),\n        Message::Move { x, y } => println!("移动到 ({x}, {y})"),\n        Message::Write(text) => println!("消息: {text}"),\n        Message::ChangeColor(r, g, b) => println!("颜色: {r},{g},{b}"),\n    }\n}' },
        { t: 'p', v: 'match 必须覆盖所有可能情况（穷尽性检查），否则编译报错。可以用 _ 通配符或 other 变量兜底。' },
        { t: 'h2', v: 'Option 与 Result' },
        { t: 'p', v: 'Rust 没有 null，用 Option<T> 表示“可能有值也可能没有”；用 Result<T, E> 表示“成功或失败”。这是 Rust 处理空值和错误的标准方式。' },
        { t: 'code', lang: 'rust', label: 'option.rs', v: 'fn main() {\n    let some_num: Option<i32> = Some(5);\n    let no_num: Option<i32> = None;\n\n    println!("{:?}", some_num);   // Some(5)\n\n    // 方式一：match\n    match some_num {\n        Some(n) => println!("数字是 {n}"),\n        None => println!("没有数字"),\n    }\n\n    // 方式二：if let 简化\n    if let Some(n) = no_num {\n        println!("{n}");\n    } else {\n        println!("是 None");\n    }\n\n    // 方式三：unwrap_or 提供默认值\n    let v = no_num.unwrap_or(0);\n    println!("v = {v}");   // 0\n}' },
        { t: 'code', lang: 'rust', label: 'result.rs', v: 'fn divide(a: f64, b: f64) -> Result<f64, String> {\n    if b == 0.0 {\n        Err(String::from("除数不能为 0"))\n    } else {\n        Ok(a / b)\n    }\n}\n\nfn main() {\n    match divide(10.0, 2.0) {\n        Ok(v) => println!("结果: {v}"),\n        Err(e) => println!("错误: {e}"),\n    }\n\n    // ? 运算符：遇到 Err 直接返回\n    // let r = divide(10.0, 0.0)?;\n}' },
        { t: 'tip', v: '<b>Rust 的哲学：</b>用类型系统消灭空指针和未处理错误。Option 和 Result 强制你在编译期就考虑“没有值”和“出错”的情况，而不是等运行时崩溃。' }
      ],
      quiz: [
        { q: 'match 表达式必须满足什么要求？', options: ['至少写 2 个分支', '穷尽所有可能情况', '必须有 _ 分支', '只能匹配整数'], answer: 1, explain: 'match 必须覆盖所有可能情况，否则编译错误。' },
        { q: 'Rust 中用哪个类型表示“可能没有值”？', options: ['null', 'Option<T>', 'Maybe', 'None 类型'], answer: 1, explain: 'Rust 没有 null，用 Option<T> 的 Some/None 表示。' },
        { q: 'Result<T, E> 的两个变体是？', options: ['Some / None', 'Ok / Err', 'True / False', 'Yes / No'], answer: 1, explain: 'Result 有 Ok(T) 和 Err(E) 两个变体。' },
        { q: 'if let Some(n) = x { ... } 的作用是？', options: ['判断 x 是否为 Some，是则解构出 n', '创建 Some', '把 x 转成 Option', '抛出异常'], answer: 0, explain: 'if let 是 match 的简写，匹配成功时执行代码块。' }
      ]
    },
    {
      id: 'rust8', title: 'Vec、String 与 HashMap', duration: '16 分钟',
      intro: 'Rust 标准库提供了丰富的集合类型：Vec<T> 是动态数组，String 是可变字符串，HashMap<K,V> 是哈希字典。它们都自动管理内存，用起来安全又方便。',
      content: [
        { t: 'h2', v: 'Vec 动态数组' },
        { t: 'code', lang: 'rust', label: 'vec.rs', v: 'fn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    v.push(30);\n\n    let v2 = vec![1, 2, 3, 4, 5];    // 宏创建\n    println!("{}", v2.len());          // 5\n    println!("{}", v2[0]);             // 1\n\n    let third = &v2[2];\n    println!("{third}");\n\n    for x in &v {\n        println!("{x}");\n    }\n\n    v.pop();                           // 移除末尾\n    v.remove(0);                       // 移除索引 0\n    println!("{:?}", v);               // [20]\n}' },
        { t: 'warn', v: '<b>越界处理：</b>v[100] 会直接 panic 崩溃；而 v.get(100) 返回 Option&lt;&amp;T&gt;，安全地返回 None。不确定下标是否有效时，用 get。' },
        { t: 'h2', v: 'String 字符串' },
        { t: 'code', lang: 'rust', label: 'string.rs', v: 'fn main() {\n    let mut s = String::from("Hello");\n    s.push_str(", Rust");        // 追加字符串\n    s.push(\'!\');                  // 追加字符\n    println!("{s}");              // Hello, Rust!\n\n    let s2 = String::from("abc");\n    let s3 = String::from("def");\n    let s4 = format!("{s2}-{s3}");   // 格式化拼接\n    println!("{s4}");                // abc-def\n\n    println!("{}", s.len());          // 12（字节数）\n    println!("{}", s.to_uppercase()); // HELLO, RUST!\n    println!("{}", s.contains("Rust"));  // true\n    println!("{}", s.replace("Hello", "Hi"));\n}' },
        { t: 'h2', v: 'HashMap 哈希表' },
        { t: 'code', lang: 'rust', label: 'hashmap.rs', v: 'use std::collections::HashMap;\n\nfn main() {\n    let mut scores: HashMap<String, i32> = HashMap::new();\n    scores.insert(String::from("小明"), 90);\n    scores.insert(String::from("小红"), 95);\n\n    // 读取：get 返回 Option\n    let name = String::from("小明");\n    if let Some(score) = scores.get(&name) {\n        println!("{name}: {score}");\n    }\n\n    // entry API：不存在则插入，存在则修改\n    scores.entry(String::from("小明")).or_insert(0);\n    *scores.entry(String::from("小刚")).or_insert(0) += 10;\n\n    for (k, v) in &scores {\n        println!("{k} => {v}");\n    }\n\n    scores.remove("小红");\n}' },
        { t: 'table', head: ['类型', '用途', '常用方法'], rows: [['Vec<T>', '动态数组', 'push, pop, len, get, iter'], ['String', '可变字符串', 'push_str, push, len, replace, contains'], ['HashMap<K,V>', '键值对字典', 'insert, get, remove, entry, contains_key'], ['HashSet<T>', '不重复集合', 'insert, contains, remove']] },
        { t: 'tip', v: '<b>借用与迭代：</b>for x in &v 遍历借用；for x in &mut v 可变借用（可修改元素）；for x in v 会消耗 v（所有权移入循环）。' }
      ],
      quiz: [
        { q: '向 Vec 末尾添加元素的方法是？', options: ['add()', 'push()', 'append()', 'insert()'], answer: 1, explain: 'Vec::push 在末尾添加元素。' },
        { q: 'HashMap 的 get 方法返回什么？', options: ['直接返回值', 'Option<&V>', 'bool', 'Vec<V>'], answer: 1, explain: 'get 返回 Option<&V>，不存在时返回 None。' },
        { q: '遍历 Vec 但不获取所有权，应写？', options: ['for x in v', 'for x in &v', 'for x in v.clone()', 'for x in *v'], answer: 1, explain: '&v 是借用，不转移所有权。' },
        { q: 'v.get(100) 与 v[100] 的区别是？', options: ['没有区别', 'get 返回 Option，越界返回 None；索引越界会 panic', 'v[100] 返回 None', 'get 会 panic'], answer: 1, explain: 'get 是安全访问，返回 Option；[] 越界直接 panic。' }
      ]
    },
    {
      id: 'rust9', title: '错误处理与泛型 Trait', duration: '16 分钟',
      intro: 'Rust 把错误分为“可恢复错误”（Result）和“不可恢复错误”（panic）。同时，泛型和 trait 让代码既通用又类型安全，类似其他语言的接口和模板。',
      content: [
        { t: 'h2', v: 'panic 与不可恢复错误' },
        { t: 'code', lang: 'rust', label: 'panic.rs', v: 'fn main() {\n    // panic! 宏会让程序立即终止并打印错误信息\n    // panic!("程序崩溃了");\n\n    let v = vec![1, 2, 3];\n    // v[10];   // 越界访问会 panic\n\n    // 有些错误应该 panic：程序处于不可能继续的非法状态\n}' },
        { t: 'h2', v: 'Result 与 ? 运算符' },
        { t: 'code', lang: 'rust', label: 'result.rs', v: 'use std::fs::File;\nuse std::io::{self, Read};\n\nfn read_file(path: &str) -> Result<String, io::Error> {\n    let mut file = File::open(path)?;   // ? 遇到错误直接返回 Err\n    let mut content = String::new();\n    file.read_to_string(&mut content)?;\n    Ok(content)\n}\n\nfn main() {\n    match read_file("hello.txt") {\n        Ok(text) => println!("内容: {text}"),\n        Err(e) => println!("读取失败: {e}"),\n    }\n}' },
        { t: 'p', v: '? 运算符是错误处理的语法糖：如果结果是 Ok(v)，就取出 v 继续执行；如果是 Err(e)，就提前返回 Err(e)。函数返回类型必须是 Result 才能使用 ?。' },
        { t: 'h2', v: '泛型' },
        { t: 'code', lang: 'rust', label: 'generic.rs', v: 'fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {\n    let mut largest = list[0];\n    for &item in list {\n        if item > largest {\n            largest = item;\n        }\n    }\n    largest\n}\n\nfn main() {\n    let numbers = vec![34, 50, 25, 100, 65];\n    println!("最大: {}", largest(&numbers));\n\n    let chars = vec![\'y\', \'m\', \'a\', \'q\'];\n    println!("最大: {}", largest(&chars));\n}' },
        { t: 'h2', v: 'Trait：定义共享行为' },
        { t: 'code', lang: 'rust', label: 'trait.rs', v: 'trait Speak {\n    fn speak(&self) -> String;\n\n    fn greet(&self) {                      // 默认实现\n        println!("{}", self.speak());\n    }\n}\n\nstruct Dog;\nstruct Cat;\n\nimpl Speak for Dog {\n    fn speak(&self) -> String {\n        String::from("汪汪")\n    }\n}\n\nimpl Speak for Cat {\n    fn speak(&self) -> String {\n        String::from("喵喵")\n    }\n}\n\nfn make_speak(animal: &impl Speak) {\n    animal.greet();\n}\n\nfn main() {\n    let d = Dog;\n    let c = Cat;\n    make_speak(&d);   // 汪汪\n    make_speak(&c);   // 喵喵\n}' },
        { t: 'h2', v: '泛型 + Trait 约束' },
        { t: 'code', lang: 'rust', label: 'bound.rs', v: '// 以下两种写法等价\nfn notify<T: Speak>(item: &T) {\n    item.greet();\n}\n\nfn notify2(item: &impl Speak) {\n    item.greet();\n}' },
        { t: 'tip', v: '<b>设计思想：</b>Trait 就像接口，定义“能做什么”；泛型让函数适用于所有实现了该 trait 的类型。编译期单态化，运行时零开销。' }
      ],
      quiz: [
        { q: '? 运算符遇到 Err 时会怎样？', options: ['panic', '返回 Err 给调用者', '忽略错误继续执行', '返回 None'], answer: 1, explain: '? 在 Err 时提前返回错误，在 Ok 时取出值。' },
        { q: 'Rust 中定义共享行为（类似接口）的关键字是？', options: ['interface', 'trait', 'protocol', 'abstract'], answer: 1, explain: 'trait 用于定义共享行为。' },
        { q: '泛型函数 fn largest<T: PartialOrd>(list: &[T]) 中 T: PartialOrd 表示？', options: ['T 是整数', 'T 必须实现 PartialOrd trait', 'T 只能是数组', 'T 是返回值'], answer: 1, explain: 'T: PartialOrd 是 trait 约束，要求 T 可比较。' },
        { q: '以下哪种情况适合使用 panic!？', options: ['用户输入格式错误', '文件不存在', '程序出现无法继续的非法状态', '网络超时'], answer: 2, explain: '可恢复的错误用 Result，不可恢复的非法状态才 panic。' }
      ]
    },
    {
      id: 'rust10', title: '迭代器与闭包', duration: '16 分钟',
      intro: 'Rust 的迭代器是“零成本抽象”的代表：用链式调用写出优雅的集合处理代码，编译后性能与手写循环相当。闭包则是可以捕获环境的匿名函数。',
      content: [
        { t: 'h2', v: '闭包 Closure' },
        { t: 'code', lang: 'rust', label: 'closure.rs', v: 'fn main() {\n    // 简单闭包\n    let add = |a: i32, b: i32| a + b;\n    println!("{}", add(3, 5));   // 8\n\n    // 捕获外部变量\n    let factor = 10;\n    let multiply = |x: i32| x * factor;\n    println!("{}", multiply(5));  // 50\n\n    // 可变捕获\n    let mut count = 0;\n    let mut increment = || {\n        count += 1;\n    };\n    increment();\n    increment();\n    println!("count = {count}");   // 2\n}' },
        { t: 'img', src: 'img/rust/rust-closure.png', alt: '闭包可以捕获并使用外部的变量', cap: '闭包可以捕获并使用外部的变量' },
        { t: 'h2', v: '迭代器基础' },
        { t: 'code', lang: 'rust', label: 'iter.rs', v: 'fn main() {\n    let v = vec![1, 2, 3, 4, 5];\n\n    let iter = v.iter();          // 不可变借用迭代\n    for x in iter {\n        println!("{x}");\n    }\n\n    let mut v2 = vec![1, 2, 3];\n    for x in v2.iter_mut() {      // 可变借用\n        *x *= 2;\n    }\n    println!("{:?}", v2);         // [2, 4, 6]\n\n    let v3 = vec![1, 2, 3];\n    for x in v3.into_iter() {     // 获取所有权（消费）\n        println!("{x}");\n    }\n}' },
        { t: 'h2', v: '迭代器适配器' },
        { t: 'code', lang: 'rust', label: 'adapter.rs', v: 'fn main() {\n    let v = vec![1, 2, 3, 4, 5, 6];\n\n    // 链式操作：筛选 → 映射 → 收集\n    let squares: Vec<i32> = v.iter()\n        .filter(|&&x| x % 2 == 0)    // 保留偶数\n        .map(|&x| x * x)             // 平方\n        .collect();                  // 收集为 Vec\n    println!("{:?}", squares);       // [4, 16, 36]\n\n    // 其他常用适配器\n    let sum: i32 = v.iter().sum();          // 21\n    let max = v.iter().max();               // Some(&6)\n    let count = v.iter().filter(|&&x| x > 3).count();  // 3\n    let doubled: Vec<i32> = v.iter().map(|&x| x * 2).collect();\n    let rev: Vec<i32> = v.iter().rev().cloned().collect();\n    let take3: Vec<i32> = v.iter().take(3).cloned().collect();\n    println!("sum={sum}, max={max:?}, count={count}");\n    println!("{:?} {:?} {:?}", doubled, rev, take3);\n}' },
        { t: 'table', head: ['适配器', '作用'], rows: [['map(f)', '映射每个元素'], ['filter(p)', '按条件筛选'], ['enumerate()', '带下标迭代'], ['zip(other)', '合并两个迭代器'], ['rev()', '反转'], ['take(n) / skip(n)', '取前 n 个 / 跳过前 n 个'], ['chain(other)', '连接两个迭代器'], ['sum() / count()', '求和 / 计数（消费）'], ['collect()', '收集为集合（消费）'], ['fold(init, f)', '归约（消费）']] },
        { t: 'h2', v: '迭代器 vs 循环' },
        { t: 'code', lang: 'rust', label: 'compare.rs', v: '// 传统循环写法\nlet mut sum = 0;\nfor x in &v {\n    if x % 2 == 0 {\n        sum += x * x;\n    }\n}\n\n// 迭代器写法：声明式，更易读，性能相同\nlet sum2: i32 = v.iter()\n    .filter(|&&x| x % 2 == 0)\n    .map(|&x| x * x)\n    .sum();' },
        { t: 'tip', v: '<b>学习建议：</b>学完 Rust 基础后，推荐动手写几个小项目：命令行待办清单、猜数字游戏、简单的文本处理工具，再进一步学习并发、异步、宏和 Web 后端（如 axum/actix-web）。' }
      ],
      quiz: [
        { q: 'Rust 中闭包的写法是？', options: ['function(x) {}', '|x| x + 1', 'def x: x + 1', 'lambda x: x + 1'], answer: 1, explain: 'Rust 用竖线 |参数| 表达式 定义闭包。' },
        { q: '迭代器 filter 方法的作用是？', options: ['转换每个元素', '保留满足条件的元素', '求和', '排序'], answer: 1, explain: 'filter 接收返回 bool 的闭包，保留为 true 的元素。' },
        { q: '迭代器链末尾的 collect() 的作用是？', options: ['开始迭代', '把结果收集为集合', '求和', '排序'], answer: 1, explain: 'collect 是消费型适配器，把迭代结果收集成 Vec、HashMap 等。' },
        { q: 'v.iter() 与 v.into_iter() 的区别是？', options: ['没有区别', 'iter 借用元素，into_iter 获取所有权', 'iter 只能用于数组', 'into_iter 返回引用'], answer: 1, explain: 'iter 迭代引用，into_iter 消费集合，取得元素所有权。' }
      ]
    }
  ]
};
