/* ================= C++ 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.cpp = {
  id: 'cpp',
  name: 'C++',
  badge: 'C++',
  desc: '在 C 的基础上加入面向对象、泛型与 STL，是现代游戏、引擎、高性能软件的主力语言。',
  level: '零基础 → 进阶',
  chapters: [
    {
      id: 'cpp1', title: 'C++ 简介与开发环境', duration: '12 分钟',
      intro: 'C++ 由本贾尼·斯特劳斯特卢普于 1983 年在 C 语言基础上扩展而来，既保留了 C 的高效，又加入了类、模板、异常等现代特性。今天它广泛用于游戏引擎、浏览器内核、金融交易、嵌入式与人工智能底层库。',
      content: [
        { t: 'h2', v: 'C++ 与 C 的关系' },
        { t: 'p', v: 'C++ 几乎兼容 C 语言的全部语法（C++ 是 C 的超集），同时增加了面向对象、泛型编程、异常处理、命名空间等能力。你可以把 C++ 理解为“更强的 C”。' },
        { t: 'h2', v: '第一个 C++ 程序' },
        { t: 'code', lang: 'cpp', label: 'hello.cpp', v: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, C++!" << std::endl;\n    return 0;\n}' },
        { t: 'ul', v: ['#include <iostream>：C++ 的输入输出流头文件。', 'std::cout：标准输出流对象，用 << 把数据“送入”屏幕。', 'std::endl：输出换行并刷新缓冲区，也可以用 "\\n"。', 'std:: 是标准库的命名空间前缀。'] },
        { t: 'h2', v: 'using namespace std' },
        { t: 'p', v: '每次都写 std:: 比较繁琐，初学者可以在文件开头加一行 using namespace std;，之后就可以直接写 cout、cin。大型项目中不推荐这样做，容易造成名字冲突。' },
        { t: 'code', lang: 'cpp', label: 'using.cpp', v: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello" << endl;\n    return 0;\n}' },
        { t: 'h2', v: '编译运行' },
        { t: 'code', lang: 'bash', label: '终端', v: 'g++ hello.cpp -o hello\n./hello' },
        { t: 'tip', v: '<b>学习建议：</b>C++ 的语法细节比 C 多，但核心思想是“用类来组织数据与行为，用模板来复用代码”。先掌握 C 语言基础，再学 C++ 会轻松很多。' }
      ],
      quiz: [
        { q: 'C++ 中输出数据通常使用哪个对象？', options: ['printf', 'cout', 'print', 'echo'], answer: 1, explain: 'std::cout 是 C++ 标准输出流对象。' },
        { q: 'C++ 的头文件 <iostream> 提供什么功能？', options: ['数学函数', '输入输出流', '字符串处理', '文件操作'], answer: 1, explain: 'iostream 即 input/output stream，提供 cin、cout 等。' },
        { q: '下列哪个符号用于向 cout 输出数据？', options: ['>>', '<<', '->', '::'], answer: 1, explain: '<< 是流插入运算符，cout << data 表示输出。' },
        { q: 'C++ 程序入口函数是？', options: ['start()', 'main()', 'init()', 'run()'], answer: 1, explain: '和 C 一样，main 是 C++ 程序的入口。' }
      ]
    },
    {
      id: 'cpp2', title: '变量、输入输出与命名空间', duration: '14 分钟',
      intro: 'C++ 的变量、数据类型和 C 基本一致，但输入输出方式更加安全方便：cin 会自动按变量类型解析输入，不需要像 scanf 那样写格式符。',
      content: [
        { t: 'h2', v: 'cin 与 cout' },
        { t: 'code', lang: 'cpp', label: 'io.cpp', v: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    int age;\n    cout << "请输入姓名和年龄: ";\n    cin >> name >> age;\n    cout << "你好，" << name << "，你今年 " << age << " 岁" << endl;\n    return 0;\n}' },
        { t: 'p', v: 'cin >> 会自动跳过空白字符，并把输入转换为目标变量的类型。多个变量可以连续输入。' },
        { t: 'h2', v: '基本数据类型' },
        { t: 'table', head: ['类型', '说明', '示例'], rows: [['int', '整型', 'int n = 10;'], ['double', '双精度浮点', 'double pi = 3.14159;'], ['char', '字符', "char c = 'A';"], ['bool', '布尔', 'bool ok = true;'], ['string', '字符串', 'string s = "abc";'], ['long long', '64 位整数', 'long long big = 1e18;']] },
        { t: 'h2', v: 'bool 与常量' },
        { t: 'p', v: 'C++ 有真正的布尔类型 bool，取值为 true 或 false。常量可以用 const 或 constexpr（编译期常量）。' },
        { t: 'code', lang: 'cpp', label: 'const.cpp', v: 'const double PI = 3.14159;\nconstexpr int MAX = 100;     // 编译期就能确定\nbool isOk = true;\nbool isBad = false;' },
        { t: 'h2', v: '命名空间 namespace' },
        { t: 'p', v: '命名空间用于把一组名字封装起来，避免不同库之间的命名冲突。' },
        { t: 'code', lang: 'cpp', label: 'ns.cpp', v: 'namespace Math {\n    const double PI = 3.14159;\n    int add(int a, int b) { return a + b; }\n}\n\nint main() {\n    std::cout << Math::PI << std::endl;\n    std::cout << Math::add(2, 3) << std::endl;\n    return 0;\n}' },
        { t: 'h2', v: 'auto 类型推导' },
        { t: 'p', v: 'C++11 引入 auto，让编译器根据初始值自动推导变量类型，适合类型名很长的场景：' },
        { t: 'code', lang: 'cpp', label: 'auto.cpp', v: 'auto x = 10;          // int\nauto y = 3.14;        // double\nauto s = "hello";     // const char*' },
        { t: 'tip', v: '<b>小提示：</b>C++ 的 string 比 C 的字符数组好用得多：可以直接用 + 拼接、用 .size() 取长度、用 == 比较，不用再操心 \\0 和越界。' }
      ],
      quiz: [
        { q: '从键盘读取一个整数到变量 n，正确写法是？', options: ['cin >> n;', 'cin << n;', 'cout >> n;', 'scanf(n);'], answer: 0, explain: 'cin 配合 >> 运算符读取输入。' },
        { q: 'C++ 中表示真假的类型是？', options: ['int', 'bool', 'boolean', 'bit'], answer: 1, explain: 'C++ 原生布尔类型为 bool，取值 true/false。' },
        { q: 'std::cout << "a" << "b" 的输出是？', options: ['a b', 'ab', 'a\\nb', '编译错误'], answer: 1, explain: '连续输出两个字符串，中间没有空格，结果是 ab。' },
        { q: 'auto x = 3.14; 则 x 的类型是？', options: ['int', 'float', 'double', 'string'], answer: 2, explain: '浮点字面量 3.14 默认是 double 类型。' }
      ]
    },
    {
      id: 'cpp3', title: '引用与函数重载', duration: '15 分钟',
      intro: '引用是 C++ 相比 C 新增的重要特性，它给变量起了一个“别名”。函数重载则允许同名函数根据参数不同执行不同逻辑，让接口更自然。',
      content: [
        { t: 'h2', v: '引用 &' },
        { t: 'p', v: '引用是变量的别名，必须在声明时初始化，且一旦绑定就不能再改绑。' },
        { t: 'code', lang: 'cpp', label: 'ref.cpp', v: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10;\n    int &r = a;      // r 是 a 的引用（别名）\n    r = 20;\n    cout << a << endl;   // 20，改 r 就是改 a\n    return 0;\n}' },
        { t: 'h2', v: '引用传参' },
        { t: 'p', v: '用引用作为函数参数，函数内部可以直接修改实参，而且不用像指针那样写 * 和解引用，语法更清爽：' },
        { t: 'code', lang: 'cpp', label: 'swap.cpp', v: 'void swap(int &a, int &b) {\n    int t = a;\n    a = b;\n    b = t;\n}\n\nint main() {\n    int x = 1, y = 2;\n    swap(x, y);\n    cout << x << " " << y << endl;   // 2 1\n    return 0;\n}' },
        { t: 'p', v: '如果不想让函数修改实参，又不想复制一份数据（大对象复制很慢），可以用 const 引用：void print(const string &s)。' },
        { t: 'img', src: 'img/cpp/cpp-function-parameters.png', alt: '函数参数：实参按位置依次传给形参', cap: '函数参数：实参按位置依次传给形参' },
        { t: 'h2', v: '函数重载' },
        { t: 'p', v: 'C++ 允许同一作用域内定义多个同名函数，只要参数列表不同（个数或类型不同）：' },
        { t: 'code', lang: 'cpp', label: 'overload.cpp', v: 'int add(int a, int b) { return a + b; }\ndouble add(double a, double b) { return a + b; }\nstring add(string a, string b) { return a + b; }\n\nint main() {\n    cout << add(1, 2) << endl;             // 3\n    cout << add(1.5, 2.5) << endl;         // 4\n    cout << add("Hi, ", "C++") << endl;    // Hi, C++\n    return 0;\n}' },
        { t: 'warn', v: '<b>注意：</b>函数重载只看参数列表，返回值类型不同不能构成重载。例如 int f(int) 和 double f(int) 不能共存。' },
        { t: 'img', src: 'img/cpp/cpp-function-return.png', alt: '函数返回值沿调用链返回', cap: '函数返回值沿调用链返回' },
        { t: 'h2', v: '默认参数' },
        { t: 'code', lang: 'cpp', label: 'default.cpp', v: 'int power(int base, int exp = 2) {\n    int r = 1;\n    for (int i = 0; i < exp; i++) r *= base;\n    return r;\n}\npower(5);      // 25\npower(5, 3);   // 125' },
        { t: 'tip', v: '<b>口诀：</b>引用就是别名，指针就是地址。C++ 中优先使用引用传参，需要重新指向或处理空值时才用指针。' }
      ],
      quiz: [
        { q: 'int a = 5; int &r = a; r = 8; 则 a 的值是？', options: ['5', '8', '0', '编译错误'], answer: 1, explain: 'r 是 a 的引用，修改 r 就是修改 a。' },
        { q: '以下哪组函数可以构成重载？', options: ['int f(int a) 和 double f(int a)', 'int f(int a) 和 int f(double a)', 'int f(int a) 和 int f(int a)', 'void f() 和 int f()'], answer: 1, explain: '重载要求参数列表不同，返回值类型不同不算。' },
        { q: '引用在声明时必须？', options: ['赋值为 NULL', '初始化绑定一个变量', '用 new 分配', '声明为 static'], answer: 1, explain: '引用必须在定义时初始化，且之后不能改绑。' },
        { q: '使用 const 引用作为参数的好处是？', options: ['可以修改实参', '避免复制大对象且防止误改', '自动分配内存', '提高运行速度到无限'], answer: 1, explain: 'const 引用既避免拷贝开销，又保证函数不修改实参。' }
      ]
    },
    {
      id: 'cpp4', title: '类与对象：面向对象入门', duration: '20 分钟',
      intro: '类是 C++ 的核心。它把“数据”和“操作数据的函数”打包在一起，描述一类事物的属性和行为。用类创建出来的具体实例就叫对象。',
      content: [
        { t: 'h2', v: '定义一个类' },
        { t: 'code', lang: 'cpp', label: 'class.cpp', v: '#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Student {\npublic:\n    string name;\n    int age;\n\n    void introduce() {\n        cout << "我叫" << name << "，今年" << age << "岁" << endl;\n    }\n};\n\nint main() {\n    Student s1;\n    s1.name = "小明";\n    s1.age = 18;\n    s1.introduce();\n    return 0;\n}' },
        { t: 'img', src: 'img/cpp/cpp-class-example.png', alt: '用 class 把数据与操作封装成一个类', cap: '用 class 把数据与操作封装成一个类' },
        { t: 'h2', v: '访问控制：public / private / protected' },
        { t: 'table', head: ['修饰符', '含义'], rows: [['public', '公有，类外部可以直接访问'], ['private', '私有，只有类内部可以访问（默认）'], ['protected', '受保护，类内部和子类可以访问']] },
        { t: 'p', v: '良好的设计通常把数据设为 private，通过 public 的成员函数来读写，这叫封装。' },
        { t: 'h2', v: '构造函数与析构函数' },
        { t: 'p', v: '构造函数在创建对象时自动调用，用于初始化；析构函数在对象销毁时自动调用，用于释放资源。构造函数名与类名相同，没有返回值。' },
        { t: 'code', lang: 'cpp', label: 'ctor.cpp', v: 'class Point {\nprivate:\n    int x, y;\npublic:\n    Point(int x0, int y0) {   // 构造函数\n        x = x0; y = y0;\n        cout << "创建点 (" << x << "," << y << ")" << endl;\n    }\n    ~Point() {                 // 析构函数\n        cout << "销毁点" << endl;\n    }\n    int getX() const { return x; }\n};\n\nint main() {\n    Point p(3, 4);\n    cout << p.getX() << endl;\n    return 0;\n}' },
        { t: 'h2', v: 'this 指针' },
        { t: 'p', v: 'this 指向当前对象本身。当成员变量和参数同名时，用 this-> 区分：' },
        { t: 'code', lang: 'cpp', label: 'this.cpp', v: 'class Person {\n    string name;\npublic:\n    void setName(string name) {\n        this->name = name;   // 左边的 name 是成员变量\n    }\n};' },
        { t: 'h2', v: '静态成员' },
        { t: 'p', v: '用 static 修饰的成员属于整个类，所有对象共享一份。静态成员变量需要在类外定义。' },
        { t: 'code', lang: 'cpp', label: 'static.cpp', v: 'class Counter {\npublic:\n    static int count;\n    Counter() { count++; }\n};\nint Counter::count = 0;   // 类外初始化\n\nint main() {\n    Counter a, b, c;\n    cout << Counter::count << endl;   // 3\n    return 0;\n}' },
        { t: 'tip', v: '<b>理解面向对象：</b>类就像一张设计图纸，对象是按图纸造出来的房子。图纸只有一张，房子可以有很多栋，每栋房子有自己的数据。' }
      ],
      quiz: [
        { q: '类的默认访问权限是？', options: ['public', 'private', 'protected', 'friend'], answer: 1, explain: 'class 默认是 private，struct 默认是 public。' },
        { q: '构造函数的主要作用是？', options: ['销毁对象', '创建对象时初始化数据', '复制对象', '重载运算符'], answer: 1, explain: '构造函数在对象创建时自动调用，用于初始化成员。' },
        { q: '析构函数的写法是？', options: ['与类名同名', '~类名', 'delete 类名', 'void destroy()'], answer: 1, explain: '析构函数名为 ~类名，无参数无返回值。' },
        { q: '静态成员变量的特点是？', options: ['每个对象各有一份', '所有对象共享一份', '不能被访问', '必须用 new 创建'], answer: 1, explain: 'static 成员属于类本身，被所有对象共享。' }
      ]
    },
    {
      id: 'cpp5', title: '继承与多态', duration: '20 分钟',
      intro: '继承让子类复用父类的代码并扩展新功能；多态让同一个接口在不同对象上表现出不同的行为。这两个特性是面向对象编程的支柱。',
      content: [
        { t: 'h2', v: '继承' },
        { t: 'code', lang: 'cpp', label: 'inherit.cpp', v: '#include <iostream>\nusing namespace std;\n\nclass Animal {\npublic:\n    void eat() { cout << "吃东西" << endl; }\n};\n\nclass Dog : public Animal {\npublic:\n    void bark() { cout << "汪汪叫" << endl; }\n};\n\nint main() {\n    Dog d;\n    d.eat();    // 继承自父类\n    d.bark();   // 子类自己的方法\n    return 0;\n}' },
        { t: 'p', v: '继承方式有 public、protected、private 三种，最常用的是 public 继承。' },
        { t: 'img', src: 'img/cpp/cpp-inheritance.png', alt: '派生类继承基类，共享基类的成员', cap: '派生类继承基类，共享基类的成员' },
        { t: 'h2', v: '虚函数与多态' },
        { t: 'p', v: '在父类函数前加 virtual 关键字，子类重写该函数后，通过父类指针或引用调用时会根据实际对象类型执行对应版本——这就是运行时多态。' },
        { t: 'code', lang: 'cpp', label: 'virtual.cpp', v: '#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() { return 0; }   // 虚函数\n    virtual ~Shape() {}                    // 虚析构函数\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double r) : r(r) {}\n    double area() override { return 3.14159 * r * r; }\n};\n\nclass Rect : public Shape {\n    double w, h;\npublic:\n    Rect(double w, double h) : w(w), h(h) {}\n    double area() override { return w * h; }\n};\n\nint main() {\n    Shape *s1 = new Circle(2);\n    Shape *s2 = new Rect(3, 4);\n    cout << s1->area() << endl;   // 12.5664\n    cout << s2->area() << endl;   // 12\n    delete s1;\n    delete s2;\n    return 0;\n}' },
        { t: 'warn', v: '<b>易错点：</b>父类指针指向子类对象时，如果父类函数不加 virtual，调用的永远是父类版本。这就是为什么需要虚函数。' },
        { t: 'img', src: 'img/cpp/cpp-virtual-function.png', alt: '通过基类指针调用虚函数，实际执行派生类版本', cap: '通过基类指针调用虚函数，实际执行派生类版本' },
        { t: 'h2', v: '纯虚函数与抽象类' },
        { t: 'code', lang: 'cpp', label: 'abstract.cpp', v: 'class Animal {\npublic:\n    virtual void speak() = 0;   // 纯虚函数，没有实现\n};   // 含纯虚函数的类叫抽象类，不能直接创建对象' },
        { t: 'h2', v: 'override 与 final' },
        { t: 'ul', v: ['override：明确告诉编译器这个函数是重写父类的，写错函数签名会编译报错。', 'final：禁止子类继续重写该函数，或禁止类被继承。'] },
        { t: 'tip', v: '<b>设计原则：</b>优先使用组合而不是继承。继承表达“is-a”（狗是动物），组合表达“has-a”（汽车有发动机）。' }
      ],
      quiz: [
        { q: '实现运行时多态需要什么关键字？', options: ['static', 'virtual', 'const', 'inline'], answer: 1, explain: '在父类函数前加 virtual，子类重写后即可实现多态。' },
        { q: '抽象类的特征是？', options: ['至少有一个纯虚函数', '不能被继承', '所有函数都是静态的', '没有构造函数'], answer: 0, explain: '包含纯虚函数的类称为抽象类，不能实例化。' },
        { q: '下列哪种继承方式最常见？', options: ['private 继承', 'protected 继承', 'public 继承', 'friend 继承'], answer: 2, explain: 'public 继承保持父类的访问权限，是最常用的方式。' },
        { q: 'Dog 继承 Animal，Animal *p = new Dog(); p->eat(); 若 eat 不是虚函数，调用的是？', options: ['Dog::eat', 'Animal::eat', '编译错误', '随机结果'], answer: 1, explain: '非虚函数根据指针的静态类型决定调用，调用 Animal::eat。' }
      ]
    },
    {
      id: 'cpp6', title: 'STL：vector 与 string', duration: '18 分钟',
      intro: 'STL（标准模板库）是 C++ 最强大的武器之一。它提供了现成的容器和算法，让你不用从零造轮子。最常用的两个容器就是 vector（动态数组）和 string（字符串）。',
      content: [
        { t: 'h2', v: 'vector：动态数组' },
        { t: 'p', v: 'vector 可以自动扩容，比 C 的数组安全方便得多。' },
        { t: 'code', lang: 'cpp', label: 'vector.cpp', v: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {10, 20, 30};\n\n    nums.push_back(40);              // 尾部添加\n    cout << nums.size() << endl;     // 4\n    cout << nums[0] << endl;         // 10\n    cout << nums.at(2) << endl;      // 30，带越界检查\n\n    for (int x : nums) {             // 范围 for 循环\n        cout << x << " ";\n    }\n    cout << endl;\n\n    nums.pop_back();                 // 删除末尾\n    return 0;\n}' },
        { t: 'table', head: ['成员函数', '作用'], rows: [['push_back(x)', '末尾添加元素'], ['pop_back()', '删除末尾元素'], ['size()', '元素个数'], ['empty()', '是否为空'], ['clear()', '清空'], ['at(i)', '访问第 i 个元素（带越界检查）'], ['front() / back()', '首元素 / 尾元素']] },
        { t: 'h2', v: 'vector 排序' },
        { t: 'code', lang: 'cpp', label: 'sort.cpp', v: '#include <algorithm>\n#include <vector>\n\nvector<int> v = {5, 2, 8, 1};\nsort(v.begin(), v.end());              // 升序：1 2 5 8\nsort(v.rbegin(), v.rend());            // 降序：8 5 2 1' },
        { t: 'h2', v: 'string 常用操作' },
        { t: 'code', lang: 'cpp', label: 'string.cpp', v: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = "Hello";\n    s += " C++";                    // 拼接\n    cout << s.size() << endl;       // 9\n    cout << s.substr(0, 5) << endl; // Hello\n    cout << s.find("C++") << endl;  // 6\n    s.append("!");                  // 末尾追加\n    cout << s << endl;              // Hello C++!\n\n    for (char c : s) {\n        cout << c << " ";\n    }\n    return 0;\n}' },
        { t: 'h2', v: '二维 vector' },
        { t: 'code', lang: 'cpp', label: 'vector2d.cpp', v: 'vector<vector<int>> grid(3, vector<int>(4, 0));\ngrid[1][2] = 5;\ncout << grid[1][2] << endl;   // 5' },
        { t: 'tip', v: '<b>最佳实践：</b>日常编程中能用 vector 就不用原生数组，能用 string 就不用 char[]。它们更安全、更省心，性能也足够好。' }
      ],
      quiz: [
        { q: '向 vector 末尾添加元素的函数是？', options: ['add()', 'push_back()', 'append()', 'insert()'], answer: 1, explain: 'push_back 在末尾追加元素。' },
        { q: 'vector<int> v = {3, 1, 2}; sort(v.begin(), v.end()); 后 v 是？', options: ['3 1 2', '1 2 3', '3 2 1', '2 1 3'], answer: 1, explain: 'sort 默认升序排列。' },
        { q: '获取 string 长度的正确方法是？', options: ['s.length', 's.size()', 'len(s)', 's.count()'], answer: 1, explain: 'string 用 size() 或 length() 成员函数取长度。' },
        { q: 'vector 的 at(i) 与 v[i] 的区别是？', options: ['没有区别', 'at(i) 会进行越界检查', 'v[i] 更快且更安全', 'at(i) 只能读取'], answer: 1, explain: 'at(i) 越界会抛出异常，[] 不做检查。' }
      ]
    },
    {
      id: 'cpp7', title: 'STL：map、set 与算法', duration: '16 分钟',
      intro: '除了 vector，STL 还提供了关联容器 map、set，以及丰富的算法函数。掌握它们能让你的代码量减少一半。',
      content: [
        { t: 'h2', v: 'map：键值对字典' },
        { t: 'code', lang: 'cpp', label: 'map.cpp', v: '#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n    map<string, int> scores;\n    scores["小明"] = 90;\n    scores["小红"] = 95;\n    scores["小刚"] = 88;\n\n    for (auto &p : scores) {\n        cout << p.first << ": " << p.second << endl;\n    }\n\n    cout << scores.count("小明") << endl;   // 1，存在\n    scores.erase("小刚");                    // 删除\n    return 0;\n}' },
        { t: 'p', v: 'map 会按照 key 自动排序（红黑树实现），查找、插入、删除都是 O(log n)。如果不需要排序且追求更快，可以用 unordered_map（哈希表）。' },
        { t: 'img', src: 'img/cpp/cpp-map.png', alt: 'map 中每个键对应一个值，按键有序存放', cap: 'map 中每个键对应一个值，按键有序存放' },
        { t: 'h2', v: 'set：不重复集合' },
        { t: 'code', lang: 'cpp', label: 'set.cpp', v: '#include <set>\n\nset<int> s = {3, 1, 2, 3, 1};\ncout << s.size() << endl;   // 3，自动去重\ns.insert(5);\ns.erase(2);\nfor (int x : s) cout << x << " ";   // 1 3 5，自动升序' },
        { t: 'h2', v: '常用算法' },
        { t: 'code', lang: 'cpp', label: 'algo.cpp', v: '#include <algorithm>\n#include <vector>\n#include <numeric>\n\nvector<int> v = {3, 1, 4, 1, 5};\n\nsort(v.begin(), v.end());                    // 排序\nreverse(v.begin(), v.end());                 // 反转\nint mx = *max_element(v.begin(), v.end());   // 最大值\nint mn = *min_element(v.begin(), v.end());   // 最小值\nint sum = accumulate(v.begin(), v.end(), 0); // 求和\nint cnt = count(v.begin(), v.end(), 1);      // 统计 1 出现次数\nbool has = binary_search(v.begin(), v.end(), 4); // 二分查找（需先排序）' },
        { t: 'h2', v: 'pair 与迭代器' },
        { t: 'code', lang: 'cpp', label: 'iter.cpp', v: 'vector<int> v = {1, 2, 3};\nfor (vector<int>::iterator it = v.begin(); it != v.end(); ++it) {\n    cout << *it << " ";\n}\n// C++11 之后更常用范围 for：\nfor (int x : v) cout << x << " ";' },
        { t: 'tip', v: '<b>选择容器：</b>需要按下标访问用 vector；需要按键查找用 map/unordered_map；需要去重和排序用 set；数据量大且频繁查找考虑 unordered_map。' }
      ],
      quiz: [
        { q: 'map 中存储的是？', options: ['单个值', '键值对', '只有键', '数组'], answer: 1, explain: 'map 存储 key-value 键值对，通过键查找值。' },
        { q: 'set<int> s = {1, 2, 2, 3}; s.size() 的值是？', options: ['4', '3', '2', '1'], answer: 1, explain: 'set 自动去重，包含 1、2、3 共 3 个元素。' },
        { q: '对 vector 使用 binary_search 前必须先做什么？', options: ['清空', '排序', '反转', '复制'], answer: 1, explain: '二分查找要求序列有序，所以要先排序。' },
        { q: 'unordered_map 与 map 相比，主要优势是？', options: ['自动排序', '查找更快（平均 O(1)）', '占用内存更小', '能存重复键'], answer: 1, explain: 'unordered_map 基于哈希表，平均查找 O(1)，但不保证顺序。' }
      ]
    },
    {
      id: 'cpp8', title: '模板与泛型编程', duration: '16 分钟',
      intro: '模板让你写一份代码，就能适配多种类型。STL 里的 vector<int>、vector<string> 之所以能“万能”，靠的就是模板。',
      content: [
        { t: 'h2', v: '函数模板' },
        { t: 'code', lang: 'cpp', label: 'template.cpp', v: '#include <iostream>\nusing namespace std;\n\ntemplate <typename T>\nT maxValue(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    cout << maxValue(3, 7) << endl;         // 7\n    cout << maxValue(2.5, 1.8) << endl;     // 2.5\n    cout << maxValue(string("a"), string("b")) << endl;  // b\n    return 0;\n}' },
        { t: 'p', v: 'T 是一个占位类型，调用时编译器根据实参自动推导出具体类型，这个过程叫模板实例化。' },
        { t: 'h2', v: '类模板' },
        { t: 'code', lang: 'cpp', label: 'classtemplate.cpp', v: 'template <typename T>\nclass Box {\nprivate:\n    T value;\npublic:\n    Box(T v) : value(v) {}\n    T get() const { return value; }\n    void set(T v) { value = v; }\n};\n\nint main() {\n    Box<int> b1(10);\n    Box<string> b2("hello");\n    cout << b1.get() << " " << b2.get() << endl;\n    return 0;\n}' },
        { t: 'h2', v: '多个模板参数' },
        { t: 'code', lang: 'cpp', label: 'pair_t.cpp', v: 'template <typename K, typename V>\nclass Pair {\npublic:\n    K key;\n    V value;\n    Pair(K k, V v) : key(k), value(v) {}\n};\n\nPair<string, int> p("age", 18);' },
        { t: 'h2', v: '模板特化（了解）' },
        { t: 'p', v: '当某个特定类型需要特殊处理时，可以为它单独写一个版本，称为模板特化。STL 中大量使用这一技术。' },
        { t: 'code', lang: 'cpp', label: 'spec.cpp', v: 'template <typename T>\nstring typeName() { return "unknown"; }\n\ntemplate <>\nstring typeName<int>() { return "int"; }\n\ntemplate <>\nstring typeName<string>() { return "string"; }' },
        { t: 'tip', v: '<b>核心思想：</b>模板 = 把“类型”也变成参数。写一次逻辑，适用于所有类型，编译期完成实例化，运行期零开销。' }
      ],
      quiz: [
        { q: '模板的关键字是？', options: ['class 或 typename', 'generic', 'type', 'define'], answer: 0, explain: 'template <typename T> 或 template <class T> 都可以。' },
        { q: '模板的主要作用是？', options: ['提高运行时速度', '让同一份代码适用于多种类型', '减少内存', '替代函数'], answer: 1, explain: '模板实现泛型编程，一份代码适配多种类型。' },
        { q: 'Box<int> b(5); 中 Box 是？', options: ['普通类', '类模板', '函数', '命名空间'], answer: 1, explain: 'Box 是类模板，Box<int> 是实例化后的具体类。' },
        { q: '函数模板的类型参数 T 是如何确定的？', options: ['运行时确定', '编译器根据实参自动推导', '用户手动输入', '随机确定'], answer: 1, explain: '编译器根据调用时传入的实参类型推导 T。' }
      ]
    },
    {
      id: 'cpp9', title: '异常处理与智能指针', duration: '16 分钟',
      intro: '程序难免出错。C++ 用 try-catch 来优雅地处理异常；智能指针则让动态内存管理变得安全，不再需要手动 delete。',
      content: [
        { t: 'h2', v: '异常处理 try-catch' },
        { t: 'code', lang: 'cpp', label: 'try.cpp', v: '#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\ndouble divide(double a, double b) {\n    if (b == 0) {\n        throw runtime_error("除数不能为 0");\n    }\n    return a / b;\n}\n\nint main() {\n    try {\n        cout << divide(10, 2) << endl;   // 5\n        cout << divide(10, 0) << endl;   // 抛出异常\n    } catch (const exception &e) {\n        cout << "捕获异常: " << e.what() << endl;\n    }\n    cout << "程序继续运行" << endl;\n    return 0;\n}' },
        { t: 'ul', v: ['throw：抛出一个异常对象。', 'try：包裹可能抛出异常的代码。', 'catch：捕获并处理异常，可以写多个 catch 匹配不同类型。'] },
        { t: 'img', src: 'img/cpp/cpp-try-catch.png', alt: 'try 抛出异常，由匹配的 catch 捕获处理', cap: 'try 抛出异常，由匹配的 catch 捕获处理' },
        { t: 'h2', v: '智能指针' },
        { t: 'p', v: '传统 new/delete 容易忘记释放或重复释放。C++11 提供了智能指针，离开作用域时自动释放内存。' },
        { t: 'code', lang: 'cpp', label: 'smartptr.cpp', v: '#include <memory>\n#include <iostream>\nusing namespace std;\n\nint main() {\n    unique_ptr<int> p1 = make_unique<int>(42);   // 独占所有权\n    cout << *p1 << endl;\n\n    shared_ptr<int> p2 = make_shared<int>(100);  // 共享所有权\n    shared_ptr<int> p3 = p2;                      // 引用计数 +1\n    cout << p2.use_count() << endl;               // 2\n\n    // 离开作用域自动释放，无需 delete\n    return 0;\n}' },
        { t: 'table', head: ['智能指针', '特点'], rows: [['unique_ptr', '独占所有权，不能复制，只能移动'], ['shared_ptr', '共享所有权，引用计数归零时释放'], ['weak_ptr', '弱引用，不增加计数，配合 shared_ptr 解决循环引用']] },
        { t: 'warn', v: '<b>最佳实践：</b>现代 C++ 中应尽量避免裸 new/delete，优先使用 make_unique / make_shared。需要“拥有对象”就用智能指针，只是“借用对象”就用引用或裸指针。' }
      ],
      quiz: [
        { q: '抛出异常使用的关键字是？', options: ['throw', 'raise', 'error', 'panic'], answer: 0, explain: 'C++ 用 throw 抛出异常。' },
        { q: 'unique_ptr 的特点是？', options: ['可以被多个指针共享', '独占所有权，不可复制', '需要手动 delete', '不能指向 int'], answer: 1, explain: 'unique_ptr 独占管理对象，不能复制，只能通过 move 转移。' },
        { q: 'shared_ptr 在什么时候释放对象？', options: ['程序结束时', '引用计数变为 0 时', '手动 delete 时', '离开 if 语句时'], answer: 1, explain: 'shared_ptr 通过引用计数管理，最后一个持有者销毁时释放对象。' },
        { q: 'catch 块的作用是？', options: ['抛出异常', '捕获并处理异常', '终止程序', '忽略错误'], answer: 1, explain: 'catch 用于捕获 try 块中抛出的异常并进行处理。' }
      ]
    },
    {
      id: 'cpp10', title: 'Lambda 表达式与文件操作', duration: '16 分钟',
      intro: 'Lambda 表达式让我们可以在代码里就地定义匿名函数，配合 STL 算法使用非常方便。最后我们学习如何用 C++ 读写文件。',
      content: [
        { t: 'h2', v: 'Lambda 表达式' },
        { t: 'p', v: '语法：[捕获列表](参数列表) -> 返回类型 { 函数体 }。返回类型通常可以省略，由编译器推导。' },
        { t: 'code', lang: 'cpp', label: 'lambda.cpp', v: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 最简单的 lambda\n    auto add = [](int a, int b) { return a + b; };\n    cout << add(2, 3) << endl;   // 5\n\n    // 捕获外部变量\n    int factor = 10;\n    auto mul = [factor](int x) { return x * factor; };\n    cout << mul(5) << endl;      // 50\n\n    // 配合 sort 自定义排序规则\n    vector<int> v = {3, 1, 4, 1, 5};\n    sort(v.begin(), v.end(), [](int a, int b) {\n        return a > b;   // 降序\n    });\n    for (int x : v) cout << x << " ";   // 5 4 3 1 1\n    return 0;\n}' },
        { t: 'table', head: ['捕获方式', '含义'], rows: [['[x]', '按值捕获 x'], ['[&x]', '按引用捕获 x'], ['[=]', '按值捕获所有用到的外部变量'], ['[&]', '按引用捕获所有用到的外部变量']] },
        { t: 'h2', v: '文件读写' },
        { t: 'code', lang: 'cpp', label: 'file.cpp', v: '#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // 写文件\n    ofstream out("data.txt");\n    out << "Hello File" << endl;\n    out << 123 << endl;\n    out.close();\n\n    // 读文件\n    ifstream in("data.txt");\n    string line;\n    while (getline(in, line)) {\n        cout << line << endl;\n    }\n    in.close();\n    return 0;\n}' },
        { t: 'p', v: 'ofstream 用于写文件，ifstream 用于读文件，fstream 可读可写。用法和 cout/cin 几乎一样，用 << 写入，用 >> 或 getline 读取。' },
        { t: 'tip', v: '<b>学习路线：</b>学完这些内容后，可以尝试用 C++ 写一个通讯录管理程序（类 + vector + 文件）、贪吃蛇小游戏（控制台）或者简单的计算器。' },
        { t: 'img', src: 'img/cpp/cpp-file-append.png', alt: '用文件流把内容追加写入文本文件', cap: '用文件流把内容追加写入文本文件' }
      ],
      quiz: [
        { q: 'lambda 表达式中 [&] 表示？', options: ['按值捕获', '按引用捕获所有用到的外部变量', '不捕获任何变量', '只捕获 this'], answer: 1, explain: '[&] 按引用捕获所有用到的外部变量。' },
        { q: 'C++ 中用于读取文件的类是？', options: ['ofstream', 'ifstream', 'file', 'FileReader'], answer: 1, explain: 'ifstream 是输入文件流，用于读取文件。' },
        { q: 'auto f = [](int x){ return x * 2; }; f(4) 的结果是？', options: ['4', '6', '8', '编译错误'], answer: 2, explain: 'lambda 返回 4 * 2 = 8。' },
        { q: '使用 sort 时自定义比较函数，返回 true 表示？', options: ['a 应排在 b 前面', 'a 和 b 相等', 'b 应排在 a 前面', '交换 a 和 b'], answer: 0, explain: '比较函数返回 true 表示 a 排在 b 之前。' }
      ]
    }
  ]
};
