/* 学习工具数据：运行指南 / 报错表 / 自测 / 模拟卷 / 速查表 */
(function () {
  window.EXTRA = {
    run: {
      steps: [
        { t: "打开课程文件夹", d: "进入 cpp-learn 目录。所有 .cpp 示例、练习都在这里，按章节分好了。" },
        { t: "把 .cpp 拖到 run.cmd 上", d: "松手即可。脚本会自动调用本机编译器，编译并运行，结束后窗口会停住让你看结果。" },
        { t: "看第一条错误", d: "编译失败时，只看最上面的第一条 error，后面的多半是连锁反应。改完重新拖一次。" },
        { t: "用 VS 也可以", d: "课程 PPT 用的是 Visual Studio：新建空项目 → 添加 .cpp → F7 编译 / Ctrl+F5 运行 / F9 断点 / F10 单步。" },
      ]
    },

    errors: {
      compile: [
        { msg: 'error C2143: 语法错误: 缺少";"(在"return"的前面)', cause: "上一行末尾漏了分号。", fix: "跳到报错行，检查**上一行**末尾补 `;`。" },
        { msg: 'error C3688: 文本后缀"；"无效', cause: "用了中文分号 `；`。", fix: "切英文输入法，改成半角 `;`。" },
        { msg: "error C3873 / C3872: 不允许将此字符作为标识符...", cause: "用了中文引号 `“ ”` 或中文括号。", fix: "全部换成英文的半角符号。" },
        { msg: 'error C2065: "num": 未声明的标识符', cause: "变量没定义就用了，或者名字拼错、大小写不一致。", fix: "检查是否漏了定义，或 `Num` / `num` 写混。" },
        { msg: 'error C2039: "cout": 不是 "std" 的成员', cause: "忘了 `#include <iostream>` 或 `using namespace std;`，也可能是把 cout 拼成了 cut。", fix: "补头文件与命名空间，检查拼写。" },
        { msg: "error C2106: '=': 左操作数必须为左值", cause: "把比较写成了赋值，如 `if (5 = x)`，或对表达式赋值。", fix: "比较用 `==`。" },
        { msg: 'error C2374: "a": 重定义；多次初始化', cause: "同一作用域里定义了两次同名变量。", fix: "删掉重复定义，改成赋值。" },
        { msg: "error C2652: “A”: 非法的复制构造函数: 第一个参数不应是“A”", cause: "拷贝构造函数的参数按值传递，会无限递归。", fix: "改成 `A(const A &rhs)`。" },
        { msg: 'error LNK2019: 无法解析的外部符号 "public: static int B::n"', cause: "静态成员只在类内声明，忘了类外定义。", fix: "在类外写 `int B::n = 0;`（这是链接错误，不是语法错误）。" },
        { msg: "error C2563 / C2568 / C2059（连着报一串）", cause: "括号不配对，通常是少了一个 `)` 或 `}`。", fix: "从报错行往上找，用编辑器的括号高亮配对检查。" },
      ],
      runtime: [
        { sym: "结果是一个很奇怪的大数", cause: "变量没初始化就用了，读到内存里的垃圾值。", fix: "定义时一律给初值：`int x = 0;`。" },
        { sym: "结果比预期小很多", cause: "整数除法截断了小数，例如 `5/2` 得 2。", fix: "至少一边写成 double：`5/2.0` 或 `(double)5/2`。" },
        { sym: "程序卡住不动", cause: "死循环：循环条件永远成立。", fix: "检查循环变量的更新方向和边界。" },
        { sym: "程序崩溃或输出乱跳", cause: "数组下标越界，或解引用了野指针。", fix: "下标范围是 0~n-1；指针定义时初始化为 nullptr。" },
        { sym: "输入后程序直接结束", cause: "cin 读失败（例如让读 int 却输入了字母）。", fix: "检查输入格式；必要时用 `cin.clear()` 清状态。" },
        { sym: "循环少跑/多跑一次", cause: "边界写错：`<` 与 `<=` 混用。", fix: "在纸上模拟 i 的取值序列。" },
      ]
    },

    quiz: [
      {
        q: "表达式 <code>3 / 2</code> 的值是？",
        code: "cout << 3 / 2;",
        options: ["1.5", "1", "2", "编译错误"],
        answer: 1,
        why: "整数除以整数，结果仍是整数，小数部分被直接舍弃，3/2 得 1。"
      },
      {
        q: "<code>sizeof('a')</code> 的值是？",
        options: ["1", "2", "4", "8"],
        answer: 0,
        why: "C++ 中字符常量 'a' 的类型是 char，sizeof 为 1。（C 语言里是 4，这是两者的区别。）"
      },
      {
        q: "<code>int a = 010;</code> 之后，a 的值是？",
        options: ["10", "8", "16", "0"],
        answer: 1,
        why: "以 0 开头是八进制，010 等于十进制的 8。十六进制才用 0x 开头。"
      },
      {
        q: "下面程序输出什么？",
        code: "int i, j;\ni = (j = 3, j += 6, 5 + 6);\ncout << i << \" \" << j;",
        options: ["11 9", "11 3", "5 9", "6 9"],
        answer: 0,
        why: "逗号表达式从左到右依次计算，取最后一个的值：j 先变 3，再加 6 变 9，最后一个 5+6=11 赋给 i。"
      },
      {
        q: "下面程序输出 b、c 的值是？",
        code: "int a = 0, b = 0, c = 0;\na || (b = 5) || (c = 3);\ncout << b << \" \" << c;",
        options: ["5 3", "5 0", "0 3", "0 0"],
        answer: 1,
        why: "短路求值：a 为假 → 计算 b=5，结果为真 → 后面的 c=3 不再执行，所以 b=5、c=0。"
      },
      {
        q: "下面程序输出什么？",
        code: "int i = 5;\ncout << i++;",
        options: ["5", "6", "4", "编译错误"],
        answer: 0,
        why: "i++ 是后置自增：先取 i 的旧值 5 参与输出，然后 i 才变成 6。"
      },
      {
        q: "下面程序输出什么？",
        code: "int x = 2;\nswitch (x) {\n  case 1: cout << \"A\";\n  case 2: cout << \"B\";\n  case 3: cout << \"C\"; break;\n  default: cout << \"D\";\n}",
        options: ["B", "BC", "ABC", "C"],
        answer: 1,
        why: "case 2 执行完没有 break，会穿透到 case 3 继续输出 C，直到遇到 break。"
      },
      {
        q: "下列变量名合法的是？",
        options: ["2sum", "sum-1", "_sum1", "double"],
        answer: 2,
        why: "A 以数字开头；B 含减号；D 是关键字。只有 _sum1 合法。"
      },
      {
        q: "循环体执行几次？",
        code: "for (int i = 1; i < 5; i += 2) { /* ... */ }",
        options: ["1 次", "2 次", "3 次", "4 次"],
        answer: 1,
        why: "i 取 1、3，共 2 次；下一次 i = 5 不满足 i < 5，循环结束。"
      },
      {
        q: "关于引用，说法正确的是？",
        options: ["引用可以不初始化", "引用可以为空", "引用一旦绑定不能改绑", "引用必须用 * 访问"],
        answer: 2,
        why: "引用必须初始化、不能为空、不能改绑，访问时直接当变量用，不需要 *。"
      },
      {
        q: "<code>int a[5];</code> 的合法下标范围是？",
        options: ["1~5", "0~5", "0~4", "1~4"],
        answer: 2,
        why: "数组下标从 0 开始，长度为 5 时合法下标是 0、1、2、3、4。a[5] 已经越界。"
      },
      {
        q: "下面代码哪个写法能得到 3.5？",
        options: ["double d = 7 / 2;", "double d = 7 / 2.0;", "int d = 7 / 2.0;", "double d = (double)(7 / 2);"],
        answer: 1,
        why: "B 中有一边是 double，做的是浮点除法。A 先整数除法得 3；D 先算出 3 再转换，仍是 3.0。"
      }
    ],

    exam: [
      {
        title: "一、选择题",
        desc: "每题 3 分，共 30 分",
        items: [
          {
            q: "表达式 <code>3 / 2 * 2.0</code> 的值是（ ）",
            options: ["3.0", "2.0", "1.5", "1"],
            ans: "B", why: "先算 3/2 = 1（整数除法），再乘 2.0 得 2.0。"
          },
          {
            q: "设有 <code>int a = 5; int *p = &a;</code>，则 <code>*p + 1</code> 的值是（ ）",
            options: ["6", "a 的地址加 1", "5", "编译错误"],
            ans: "A", why: "*p 就是 a 的值 5，加 1 得 6。"
          },
          {
            q: "下列不能重载的运算符是（ ）",
            options: ["+", "==", "<<", "?:"],
            ans: "D", why: ". 、.* 、:: 、?: 、sizeof 不能重载。"
          },
          {
            q: "关于 <code>const int *p</code> 与 <code>int *const p</code>，正确的是（ ）",
            options: ["两者完全一样", "前者不能改 *p，后者不能改 p 的指向", "前者不能改指向，后者不能改 *p", "都不能使用"],
            ans: "B", why: "const 在 * 左边修饰「指向的值」，在 * 右边修饰「指针本身」。"
          },
          {
            q: "以下关于构造函数的说法，错误的是（ ）",
            options: ["构造函数名与类名相同", "构造函数可以重载", "构造函数有返回值类型", "构造函数在创建对象时自动调用"],
            ans: "C", why: "构造函数没有返回值类型，连 void 都不能写。"
          },
          {
            q: "拷贝构造函数的参数通常写成（ ）",
            options: ["类名 对象名", "类名 &对象名", "const 类名 &对象名", "const 类名 对象名"],
            ans: "C", why: "必须是引用，否则无限递归；加 const 才能接收常对象。"
          },
          {
            q: "类中静态成员变量的特点是（ ）",
            options: ["每个对象各有一份", "所有对象共享一份", "只能由构造函数访问", "不能初始化"],
            ans: "B", why: "静态成员属于类，所有对象共享，必须在类外定义。"
          },
          {
            q: "下面哪个循环至少执行一次？（ ）",
            options: ["for", "while", "do-while", "以上都不是"],
            ans: "C", why: "do-while 先执行循环体，再判断条件。"
          },
          {
            q: "结构体变量 <code>s</code> 的指针为 <code>p</code>，访问成员 <code>num</code> 的正确写法是（ ）",
            options: ["p.num", "*p.num", "p->num", "p&num"],
            ans: "C", why: "p->num 等价于 (*p).num；p.num 是对象访问，*p.num 优先级错误。"
          },
          {
            q: "函数 <code>void f(int a) { a = 10; }</code> 调用 <code>f(x)</code> 后，x 的值（ ）",
            options: ["变成 10", "不变", "不确定", "编译错误"],
            ans: "B", why: "值传递改的是副本，实参不变。"
          }
        ]
      },
      {
        title: "二、读程序写结果",
        desc: "每题 6 分，共 30 分",
        items: [
          {
            q: "写出输出结果：",
            code: "int s = 0;\nfor (int i = 1; i <= 4; i++) {\n    if (i == 2) continue;\n    s += i;\n}\ncout << s;",
            ans: "8", why: "i 为 1、3、4 时累加，跳过 2：1 + 3 + 4 = 8。"
          },
          {
            q: "写出输出结果：",
            code: "void f(int *p) { *p = *p * 2; }\nint main() {\n    int a = 3;\n    f(&a);\n    cout << a;\n}",
            ans: "6", why: "传地址，函数里改的是 a 本身。"
          },
          {
            q: "写出输出结果：",
            code: "int a[5] = {1, 2, 3};\nint *p = a;\ncout << *(p + 2) << p[0];",
            ans: "31", why: "*(p+2) 是 a[2] = 3，p[0] 是 1，输出连在一起是 31。"
          },
          {
            q: "写出输出结果：",
            code: "class Point {\npublic:\n    Point()  { cout << \"P\"; }\n    ~Point() { cout << \"p\"; }\n};\nclass Circle {\n    Point c;\npublic:\n    Circle()  { cout << \"C\"; }\n    ~Circle() { cout << \"c\"; }\n};\nint main() { Circle x; }",
            ans: "PCcp", why: "构造：先成员 Point（P），再 Circle（C）；析构顺序相反：先 Circle（c），再 Point（p）。"
          },
          {
            q: "写出输出结果：",
            code: "class C {\npublic:\n    static int n;\n    C() { n++; }\n};\nint C::n = 0;\nint main() {\n    C a, b;\n    { C c; }\n    cout << C::n;\n}",
            ans: "3", why: "创建了 3 个对象，n 加 3 次；类没有自定义析构，析构时 n 不会减少。"
          }
        ]
      },
      {
        title: "三、改错题",
        desc: "每题 10 分，共 20 分。指出错误并改正",
        items: [
          {
            q: "下面的函数想交换两个数，但运行后没有效果。",
            code: "void swap(int x, int y) {\n    int t = x;\n    x = y;\n    y = t;\n}",
            ans: "问题：值传递，函数改的是副本。",
            why: "改为引用：<code>void swap(int &x, int &y)</code>；或改为指针：<code>void swap(int *x, int *y)</code> 并交换 <code>*x</code>、<code>*y</code>。",
            ansCode: "void swap(int &x, int &y) {\n    int t = x;\n    x = y;\n    y = t;\n}"
          },
          {
            q: "下面的程序想统计 1~10 中偶数的个数，但编译报错。",
            code: "int count = 0;\nfor (int i = 1; i <= 10; i++);\n{\n    if (i % 2 == 0) count++;\n}",
            ans: "问题：for 后面多了分号，循环体变成空语句；而且 i 的作用域只在 for 里，块中根本不存在 i。",
            why: "去掉分号，并把大括号作为循环体：<code>for (int i = 1; i &lt;= 10; i++) { if (i % 2 == 0) count++; }</code>",
            ansCode: "int count = 0;\nfor (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) count++;\n}"
          }
        ]
      },
      {
        title: "四、编程题",
        desc: "每题 10 分，共 20 分",
        items: [
          {
            q: "输入整数 n（n ≥ 2），输出 2~n 之间所有素数的个数以及它们的和。例如输入 10，素数有 2 3 5 7，输出 <code>个数=4, 和=17</code>。",
            ans: "参考实现见下方代码。",
            why: "外层遍历 2~n，内层试除到 √i；用一个 bool 标记是否被整除。",
            ansCode: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int cnt = 0, sum = 0;\n    for (int i = 2; i <= n; i++) {\n        bool prime = true;\n        for (int j = 2; j * j <= i; j++)\n            if (i % j == 0) { prime = false; break; }\n        if (prime) { cnt++; sum += i; }\n    }\n    cout << \"个数=\" << cnt << \", 和=\" << sum << endl;\n    return 0;\n}"
          },
          {
            q: "设计类 Rectangle：私有成员宽高；构造函数保证宽高大于 0（否则设为 1）；成员函数 area()、perimeter()；在 main 中创建对象并输出。",
            ans: "参考实现见下方代码。",
            why: "构造函数里做检查；两个成员函数都应该加 const。",
            ansCode: "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\n    double w, h;\npublic:\n    Rectangle(double w, double h) {\n        this->w = (w > 0) ? w : 1;\n        this->h = (h > 0) ? h : 1;\n    }\n    double area() const      { return w * h; }\n    double perimeter() const { return 2 * (w + h); }\n};\n\nint main() {\n    Rectangle r(3, 4);\n    cout << \"面积=\" << r.area() << \", 周长=\" << r.perimeter() << endl;\n    return 0;\n}"
          }
        ]
      }
    ],

    cheatsheet: [      {
        title: "一、基础与数制",
        rows: [
          ["程序开发四步", "编辑 → 编译（.obj）→ 连接（.exe）→ 运行"],
          ["单位换算", "1 字节 = 8 位；1KB = 1024B；1MB = 1024KB"],
          ["进制", "0 开头八进制，0x 开头十六进制；十进制转二进制「除 2 取余，逆序」"],
          ["补码", "正数补码 = 原码；负数补码 = 反码末位加 1"],
          ["命名空间", "using namespace std; 之后可直接写 cout / cin"],
        ]
      },
      {
        title: "二、数据类型与常量",
        rows: [
          ["基本类型大小", "bool 1、char 1、short 2、int 4、long long 8、float 4、double 8"],
          ["字符常量", "'A' 单引号，占 1 字节；\"A\" 是字符串，占 2 字节"],
          ["转义字符", "'\\n' 换行、'\\t' 制表、'\\\\' 反斜杠、'\\0' 结束符"],
          ["const", "定义后不可修改；const 引用可绑定字面值"],
          ["auto / decltype", "auto 由初值推导类型；decltype 只推导不计算"],
        ]
      },
      {
        title: "三、运算符与表达式",
        rows: [
          ["整数除法", "7/2 = 3；要小数至少一边是 double"],
          ["求余", "只能用于整数；符号跟被除数：−7%3 = −1"],
          ["自增", "i++ 先用后加；++i 先加后用"],
          ["短路", "a || b：a 真则 b 不执行；a && b：a 假则 b 不执行"],
          ["逗号", "从左到右，值为最后一个表达式；优先级最低"],
          ["条件运算符", "唯一三目，右结合：a > b ? a : b"],
          ["优先级", "! > 算术 > 关系 > && > || > ?: > 赋值 > 逗号"],
        ]
      },
      {
        title: "四、语句控制",
        rows: [
          ["if 链", "条件从严格到宽松，命中即跳出"],
          ["switch", "只能整型/字符/枚举；case 后是常量；漏 break 会穿透"],
          ["三种循环", "for 次数明确；while 条件驱动；do-while 至少一次"],
          ["break / continue", "跳出整个循环 / 跳过本次"],
          ["穷举", "确定每个变量的范围，把所有可能试一遍"],
          ["迭代", "用旧值推新值：辗转相除、斐波那契"],
        ]
      },
      {
        title: "五、复合类型",
        rows: [
          ["引用", "别名，必须初始化、不能改绑；const 引用可绑字面值"],
          ["数组", "下标 0~n−1；长度须为常量；不能整体赋值"],
          ["二维数组", "按行存储；a[i][j]，外层行内层列"],
          ["指针", "&a 取地址，*p 解引用；a[i] ≡ *(a+i)"],
          ["常量指针/指针常量", "const int *p 值不可改；int *const p 指向不可改"],
          ["行指针", "int (*p)[4] 是行指针；int *p[4] 是指针数组"],
          ["结构体", "struct 定义末尾有分号；成员用 . 访问，指针用 ->"],
          ["string / vector", "变长、可直接赋值比较拼接；size()、push_back、sort"],
        ]
      },
      {
        title: "六、函数",
        rows: [
          ["三种传参", "值（改副本）、地址（改对象）、引用（改原变量）"],
          ["数组形参", "退化为指针，sizeof 不再是数组大小"],
          ["默认参数", "必须从右往左连续给"],
          ["重载", "参数个数或类型不同；返回值不同不算重载"],
          ["递归", "必须有出口，否则栈溢出"],
          ["作用域", "局部屏蔽全局；全局和静态局部默认初始化为 0；:: 访问全局"],
        ]
      },
      {
        title: "七、类",
        rows: [
          ["类定义", "class 名 { public: ... private: ... }; 末尾分号"],
          ["this", "指向当前对象的指针常量，用于区分同名参数"],
          ["const 成员函数", "不能修改成员；const 对象只能调 const 函数"],
          ["友元", "不是成员，可访问 private；单向、不传递、破坏封装"],
          ["构造/析构", "构造可重载、无返回值；析构只能一个；const/引用成员必须用初始化列表"],
          ["拷贝构造", "参数必须是 const 类名 &；否则无限递归（C2652）"],
          ["组合", "构造先成员后自己，析构相反"],
          ["静态成员", "类共享一份，类外定义：int 类名::变量 = 0;"],
          ["运算符重载", "不能重载 . :: ?: sizeof；<< 一般写成友元，返回 ostream&"],
        ]
      },
      {
        title: "八、考前最后五句",
        rows: [
          ["①", "编译错误只看第一条，从报错行的上一行找。"],
          ["②", "读程序题用纸一行行推，把变量新值写下来。"],
          ["③", "看到除法先问：是不是整数除法？"],
          ["④", "看到指针先问：const 在 * 的哪边？"],
          ["⑤", "编程题先能编译能跑，框架摆好就有步骤分。"],
        ]
      }
    ]
  };
})();
