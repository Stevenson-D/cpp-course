/* 第 1~6 课：第 1~3 章（依据课程 PPT 大纲） */
(function () {
  function C(strings) {
    const raw = strings.raw[0];
    const lines = raw.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
    const ind = Math.min.apply(null, lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return lines.map((l) => l.slice(ind)).join("\n");
  }

  window.LESSONS_A = [
    {
      id: 1, stage: 1, minutes: 40, level: "入门",
      title: "初识 C++ 程序",
      lead: "第 1 章。先把「写代码 → 编译 → 连接 → 运行」这条路走通，再认识程序的基本组成。",
      goals: ["说清源程序、目标程序、可执行程序的关系", "能独立写出并运行一个 C++ 程序", "记住注释、命名空间、cout / cin 的写法"],
      sections: [
        {
          h: "从源代码到可执行程序",
          p: ["C++ 是编译型语言，你写的 .cpp 计算机看不懂，必须经过翻译。课程里把这个过程分成四步："],
          ol: [
            "**编辑**：写源程序，保存为 .cpp（头文件是 .h）",
            "**编译**：编译器检查语法，生成目标文件 .obj",
            "**连接**：链接器把目标文件和库拼成可执行文件 .exe",
            "**运行**：执行 .exe，看到输出",
          ],
          note: "考试里问「下列程序的输出结果」，考的就是你能否在大脑中模拟第 4 步：语句按什么顺序执行、变量变成了什么。",
          noteType: "tip", noteIcon: "💡"
        },
        {
          h: "第一个程序，逐行看",
          codeName: "hello.cpp",
          code: C`
            #include <iostream>     // 包含输入输出头文件
            using namespace std;    // 使用标准命名空间

            int main()              // 主函数：程序从这开始，也在这结束
            {
                cout << "Hello world!" << endl;   // 输出并换行
                return 0;           // 返回 0，表示正常结束
            }
          `,
          ul: [
            "<code>#include</code> 是预处理命令，把输入输出库的内容包含进来；没有它 <code>cout</code> 不能用。",
            "<code>using namespace std;</code> 之后可以直接写 <code>cout</code>；不写这句就得写 <code>std::cout</code>。",
            "<code>main</code> 是唯一入口，返回值类型必须是 <code>int</code>，习惯返回 0。",
            "每条语句以**分号**结尾；函数体用一对花括号包起来。",
            "注释两种：<code>//</code> 单行，<code>/* ... */</code> 多行。",
          ],
          note: "函数由四部分组成：返回值类型、函数名、形参列表、函数体。<code>int main()</code> 里 <code>int</code> 是返回值类型，<code>()</code> 是空的形参列表。",
          noteType: "good", noteIcon: "✓"
        },
        {
          h: "输入输出与变量初体验",
          codeName: "cin_cout.cpp",
          code: C`
            #include <iostream>
            using namespace std;

            int main()
            {
                double radius, height, volume;
                cout << "请输入半径和高: ";
                cin >> radius >> height;          // 从键盘读入两个数
                volume = 3.14 * radius * radius * height;
                cout << "体积是 " << volume << endl;
                return 0;
            }
          `,
          note: "记法：<code>&lt;&lt;</code> 朝外（程序→屏幕），<code>&gt;&gt;</code> 朝里（键盘→程序）。多个值可以连着写，用空格或回车隔开。"
        },
        {
          h: "顺带记住：数制与编码",
          p: ["第 1 章还会考几个死记硬背的点，混个眼熟即可："],
          ul: [
            "1 字节 = 8 位；1KB = 1024B，1MB = 1024KB，1GB = 1024MB。",
            "二进制逢二进一；八进制 3 位一组、十六进制 4 位一组，可互相快速转换。",
            "十进制整数转二进制用「除 2 取余，逆序排列」。",
            "机器数有原码、反码、补码；**负数的补码 = 反码末位加 1**，计算机内部用补码存储。",
            "内存按字节编号，每个字节的编号叫**地址**；指针存的就是地址。",
          ]
        }
      ],
      mistakes: [
        "<b>中文标点。</b><code>；</code>、<code>“ ”</code>、<code>（）</code> 编译器不认，报 C2018 / C3872。",
        "<b>漏分号或花括号不配对</b>：报错行往往指向「发现问题的位置」，要往上一行看。",
        "<b>把 <code>main</code> 写成 <code>Main</code> / <code>mian</code></b>，或者忘了 <code>#include &lt;iostream&gt;</code>。",
      ],
      exercises: [
        { title: "输出个人信息", path: "第1章 上机", task: "输出四行：姓名、专业、年龄、一句话，每行用 endl 换行。", hint: "四个 <code>cout &lt;&lt; ... &lt;&lt; endl;</code>，文字外面用英文双引号。" },
        { title: "圆柱体体积", path: "第1章 上机", task: "输入底面半径和高，输出圆柱体体积（3.14 × r² × h）。", hint: "用 double 存三个量；半径和高用 <code>cin &gt;&gt; r &gt;&gt; h;</code> 一次读入。" },
        { title: "两数之和与平均值", path: "第1章 上机", task: "输入两个整数，输出和与平均值（平均值保留小数）。", hint: "平均值要写成 <code>(a + b) / 2.0</code>，否则整数除法会丢掉小数。" },
      ]
    },

    {
      id: 2, stage: 2, minutes: 50, level: "入门",
      title: "基本数据类型与常量变量",
      lead: "第 2 章前半。程序里的一切都是数据：先认识数据的类型、写法，再谈怎么运算。",
      goals: ["记住 7 种基本类型和 sizeof 的用途", "会写整型、实型、字符、字符串、转义字符常量", "知道 const 与 auto 的作用"],
      sections: [
        {
          h: "关键字、标识符与基本类型",
          p: ["C++ 的标识符（变量名、函数名）只能用字母、数字、下划线，不能以数字开头，不能是关键字，**区分大小写**。"],
          ul: [
            "<code>bool</code>（1 字节，true/false）、<code>char</code>（1）、<code>short</code>（2）、<code>int</code>（4）、<code>long long</code>（8）",
            "<code>float</code>（4，约 7 位有效数字）、<code>double</code>（8，约 15 位有效数字）",
            "用 <code>sizeof</code> 可以测类型或变量占多少字节：<code>sizeof(int)</code> 是 4。",
          ],
          codeName: "types.cpp",
          code: C`
            cout << sizeof(char)      << endl;   // 1
            cout << sizeof(int)       << endl;   // 4
            cout << sizeof(double)    << endl;   // 8
            cout << sizeof(long long) << endl;   // 8
            cout << sizeof('a')       << endl;   // 1  （C++ 里字符常量是 char 类型）
          `,
          note: "经典陷阱：C 语言里 <code>sizeof('a')</code> 是 4，C++ 里是 1。这门课考 C++，答案是 1。",
          noteType: "warn", noteIcon: "⚠"
        },
        {
          h: "常量的各种写法",
          codeName: "literal.cpp",
          code: C`
            123        // 十进制
            0123       // 八进制，以 0 开头
            0x1A       // 十六进制，以 0x 开头
            3.14       // 实型（默认 double）
            3.14f      // float 类型
            'A'        // 字符常量，单引号
            "ABC"      // 字符串常量，双引号，末尾自动加 '\0'
            true       // 布尔常量

            '\n'       // 换行      '\t' 制表符
            '\\'       // 反斜杠     '\'' 单引号
          `,
          p: ["转义字符是考试常客：<code>'\\n'</code> 是一个字符，不是两个。字符串 <code>\"ABC\"</code> 占 4 个字节（A、B、C、<code>'\\0'</code>）。"]
        },
        {
          h: "变量的定义、初始化与 const",
          codeName: "var.cpp",
          code: C`
            int    age = 18;          // 定义时给初值
            double h = 1.75;
            char   g = 'A';
            bool   ok = true;

            const int N = 100;        // 常量：定义后不能修改
            // N = 200;               // 错误：const 对象不能赋值

            auto x = 3.14;            // auto 让编译器推导类型：double
            auto y = 10;              // int
          `,
          note: "变量定义后未初始化，值是不确定的（垃圾值）。考试里常考「局部变量未初始化直接用」，答案是结果不确定。"
        }
      ],
      mistakes: [
        "<b>字符用双引号</b>：<code>\"A\"</code> 是字符串（占 2 字节），<code>'A'</code> 才是字符。",
        "<b>八进制误写</b>：<code>int a = 010;</code> 的值是 8，不是 10。",
        "<b>把 const 当变量改</b>：编译直接报错。",
      ],
      exercises: [
        { title: "输出各类型大小", path: "第2章 上机", task: "用 sizeof 输出 char、short、int、long long、float、double 的大小。", hint: "每个 <code>cout &lt;&lt; sizeof(int) &lt;&lt; endl;</code>，注意 sizeof 的计算发生在编译期。" },
        { title: "转义字符练习", path: "第2章 上机", task: "用一行输出：姓名<Tab>年龄，并在两行之间换行；再输出一个反斜杠。", hint: "<code>'\\t'</code> 是制表符，<code>\"\\\\\"</code> 才能输出一个反斜杠。" },
        { title: "长方体体积与表面积", path: "第2章 习题", task: "输入长、宽、高，输出体积和表面积（习题集第 2 章原题）。例如 1 2 3 → 体积 6，表面积 22。", hint: "体积 = l×w×h；表面积 = 2×(l×w + l×h + w×h)。三个量都用 double。" },
        { title: "常量与 auto", path: "第2章 上机", task: "定义 const double PI = 3.14159，用 auto 定义 r = 2.0，输出圆面积。", hint: "<code>auto r = 2.0;</code> 推导为 double；面积 = PI * r * r。" },
      ]
    },

    {
      id: 3, stage: 2, minutes: 55, level: "入门",
      title: "运算符与表达式",
      lead: "第 2 章后半。考试最爱在这里出「表达式求值」：优先级、结合性、短路求值，一个都不能错。",
      goals: ["会算算术、赋值、关系、逻辑、条件、逗号表达式", "记住 && 和 || 的短路规则", "搞清 i++ 与 ++i 的区别"],
      sections: [
        {
          h: "算术运算：/ 和 % 是重点",
          codeName: "arith.cpp",
          code: C`
            int a = 7, b = 2;
            cout << a / b << endl;      // 3   整数除法，小数被舍弃
            cout << a % b << endl;      // 1   求余，只能用于整数
            1 / 2                        // 0，不是 0.5
            -7 % 3                       // -1，余数符号跟被除数
            7 % -3                       // 1
          `,
          note: "混合类型运算时**向宽度大的类型转换**：<code>int → unsigned → long → float → double</code>。所以 <code>7 / 2.0</code> 得 3.5。"
        },
        {
          h: "赋值、自增自减",
          codeName: "assign.cpp",
          code: C`
            int i = 2;
            i = i + 6;      // 8
            i += 3;         // 11，等价于 i = i + 3
            i = 5;
            cout << i++;    // 5，先取值再加，i 变 6
            cout << ++i;    // 7，先加再取值
          `,
          note: "赋值运算符**右结合**：<code>i = j = 5</code> 先把 5 赋给 j，再把 j=5 的结果赋给 i。赋值表达式的结果是左侧变量的值。"
        },
        {
          h: "关系、逻辑与短路求值",
          codeName: "logic.cpp",
          code: C`
            int a = 0, b = 0, c = 0;
            bool r = a || (b = 5) || (c = 3);
            // a 为假 → 计算 b=5，结果为真 → 后面的 c=3 不再执行
            // 结果：r = true，b = 5，c = 0
          `,
          ul: [
            "<code>&amp;&amp;</code>：左边为假，右边**不算**；<code>||</code>：左边为真，右边**不算**。",
            "关系运算的结果是 bool 类型（真/假），输出时显示为 1 或 0，可以直接当条件用。",
            "优先级：<code>!</code> &gt; 算术 &gt; 关系 &gt; <code>&amp;&amp;</code> &gt; <code>||</code> &gt; 赋值。",
          ],
          note: "考试经典：<code>a || (b = 5) || (c = 3)</code> 求 b、c。答案是 b=5，c=0——因为短路，第三个根本没执行。"
        },
        {
          h: "条件、逗号、sizeof 与位运算",
          codeName: "misc.cpp",
          code: C`
            int a = 4, b = 5;
            int max = a > b ? a : b;      // 条件运算符，唯一的三目运算符

            int i, j;
            i = (j = 3, j += 6, 5 + 6);   // 逗号：从左到右，取最后一个
            // i = 11, j = 9

            sizeof(int)                    // 4
            3 & 5                          // 1
            3 | 5                          // 7
            3 ^ 5                          // 6
            ~5                             // -6
            5 << 1                         // 10
          `,
          p: ["逗号运算符优先级最低，结果是**最后一个表达式的值**。<code>x = a, b, c;</code> 只把 a 赋给 x。"],
          note: "位运算是整数的二进制运算，考试通常只考 <code>&amp;</code>、<code>|</code>、<code>^</code>、<code>~</code>、移位的基本结果。"
        }
      ],
      mistakes: [
        "<b>把 <code>=</code> 写成条件</b>：<code>if (x = 5)</code> 恒为真，且会改掉 x。",
        "<b>混淆 <code>&amp;</code> 与 <code>&amp;&amp;</code></b>：<code>3 &amp; 5</code> 是 1，<code>3 &amp;&amp; 5</code> 是 true。",
        "<b>以为 <code>i++ + i++</code> 有确定答案</b>：同一条表达式里多次修改同一变量是未定义行为，考试不考，但要知道。",
      ],
      exercises: [
        { title: "表达式求值", path: "第2章 习题", task: "设 a=1,b=5,c=2,d=6，求：(1) a+b>c+d (2) a=(b=4)+(c=6) (3) a+=c=b*a (4) d=(a++)-(++b)+c--", hint: "按优先级从低到高拆，边算边把变量的新值记在纸上。答案见课程 PPT 综合练习。" },
        { title: "秒数换算", path: "第2章 上机", task: "输入总秒数，输出几时几分几秒。3723 → 1 时 2 分 3 秒。", hint: "时 = t/3600，分 = t%3600/60，秒 = t%60。" },
        { title: "温度转换", path: "第2章 上机", task: "输入华氏温度 F，输出摄氏温度 C = 5 × (F − 32) / 9，保留 2 位小数。", hint: "写成 <code>5.0 * (f - 32) / 9</code>，否则 <code>5/9</code> 先算成 0。" },
      ]
    },

    {
      id: 4, stage: 2, minutes: 45, level: "入门",
      title: "类型转换与表达式综合",
      lead: "第 2 章收尾。隐式转换、强制转换、溢出，都是选择题的高频考点。",
      goals: ["说清隐式转换的方向和截断规则", "会用 (类型) 和 static_cast 强制转换", "能识别溢出和精度丢失"],
      sections: [
        {
          h: "隐式转换：小类型自动变大类型",
          codeName: "implicit.cpp",
          code: C`
            int    i = 5;
            double d = i;        // 5.0，安全

            double x = 3.99;
            int    y = x;        // 3，截断，不是四舍五入

            char c = 'a';
            int  n = c;          // 97，字符本质是编码
            cout << c + 1;       // 98，输出的是整数
          `,
          note: "混合运算统一转成「最宽」的类型再算：<code>int → unsigned → long → float → double</code>。结果是那个宽类型。"
        },
        {
          h: "强制类型转换",
          codeName: "cast.cpp",
          code: C`
            int a = 7, b = 2;
            cout << (double)a / b << endl;          // 3.5
            cout << static_cast<double>(a) / b << endl;  // 3.5，C++ 推荐写法

            double pi = 3.14159;
            cout << (int)pi << endl;                // 3
          `,
          p: ["<code>(double)a / b</code> 只把 a 转成 double，再做浮点除法。<code>(double)(a / b)</code> 是先算整数除法再转换，结果是 3.0——括号位置决定成败。"]
        },
        {
          h: "溢出与精度",
          codeName: "overflow.cpp",
          code: C`
            int big = 2147483647;      // int 的最大值
            cout << big + 1 << endl;   // 常见编译器上回绕为 -2147483648（有符号溢出严格说是未定义行为）

            float f = 1.23456789f;     // float 只有约 7 位有效数字
            cout << f << endl;         // 1.23457，后面丢了
          `,
          note: "判断「结果是否正确」的题目里，只要看到大数相乘、阶乘、斐波那契，就要想到 int 溢出，改用 <code>long long</code> 或 <code>double</code>。（严格说有符号溢出属于未定义行为，这里展示的是常见编译器上的回绕结果，考试按回绕作答。）"
        }
      ],
      mistakes: [
        "<b>把 <code>(double)(a/b)</code> 当成浮点除法</b>，实际先做了整数除法。",
        "<b>以为赋值会自动四舍五入</b>：<code>int y = 3.99;</code> 得 3。",
        "<b>用 int 存阶乘</b>：13! 就溢出了。",
      ],
      exercises: [
        { title: "混合运算求值", path: "第2章 习题", task: "计算 10.0f + 1/2*(2.5+7.5)*4 并解释每一步的类型。", hint: "关键在 <code>1/2</code> 是整数除法得 0，所以整项为 0，结果 10。" },
        { title: "成绩平均分", path: "第2章 上机", task: "输入三门课成绩（整数），输出平均分保留 2 位小数。", hint: "<code>(a+b+c)/3.0</code>，别写 <code>/3</code>。" },
        { title: "找错误", path: "第2章 习题", task: "指出并改正：int a=5, b=2; double r = a / b;", hint: "两种改法：<code>(double)a/b</code> 或 <code>a*1.0/b</code>。" },
      ]
    },

    {
      id: 5, stage: 3, minutes: 50, level: "入门",
      title: "分支结构 if 与 switch",
      lead: "第 3 章前半。程序第一次拥有判断力，而判断的顺序，往往比语法更重要。",
      goals: ["会写 if / else if / else 多分支", "会用 switch 并正确使用 break", "避开 if 链顺序与悬空 else 的坑"],
      sections: [
        {
          h: "if 语句的三种形态",
          codeName: "if.cpp",
          code: C`
            int score;
            cin >> score;

            if (score >= 60) {            // 单分支
                cout << "及格" << endl;
            }

            if (score >= 90) {            // 双分支
                cout << "优秀" << endl;
            } else {
                cout << "继续努力" << endl;
            }

            if (score >= 90) {            // 多分支：从上往下，命中即跳出
                cout << "A";
            } else if (score >= 80) {
                cout << "B";
            } else if (score >= 60) {
                cout << "C";
            } else {
                cout << "D";
            }
          `,
          note: "多分支的条件必须从**严格**写到**宽松**。先写 <code>score &gt;= 60</code> 再写 <code>&gt;= 90</code>，95 分永远只会输出 C。"
        },
        {
          h: "嵌套与悬空 else",
          codeName: "nested.cpp",
          code: C`
            if (a > 0)
                if (b > 0)
                    cout << "都为正";
                else                 // 这个 else 属于内层 if！
                    cout << "a>0 但 b<=0";
          `,
          note: "else 总是和**最近的、未配对的 if** 结合。拿不准就加大括号，别靠缩进。"
        },
        {
          h: "switch：等值判断",
          codeName: "switch.cpp",
          code: C`
            switch (grade) {
                case 'A':
                    cout << "90~100"; break;
                case 'B':
                    cout << "80~89";  break;
                case 'C':
                case 'D':                 // 共用一段代码
                    cout << "60~79";  break;
                default:
                    cout << "输入错误"; break;
            }
          `,
          ul: [
            "<code>case</code> 后必须是常量，不能是变量或范围。",
            "漏写 <code>break</code> 会「穿透」到下一个 case 继续执行。",
            "<code>switch</code> 只能用于整型、字符、枚举，**不能用于 double 和字符串**。",
            "<code>default</code> 可以放在任意位置。",
          ]
        }
      ],
      mistakes: [
        "<b>if 条件后面多加分号</b>：<code>if (x &gt; 0);</code> 让 if 的语句体变成空语句。",
        "<b>把 <code>==</code> 写成 <code>=</code></b>：编译通过但逻辑全错。",
        "<b>switch 漏 break</b>：程序不报错，输出会多出几行。",
      ],
      exercises: [
        { title: "判断闰年", path: "第3章 上机", task: "输入年份，判断是否闰年。2000 是，1900 不是，2024 是。", hint: "<code>(y % 4 == 0 &amp;&amp; y % 100 != 0) || y % 400 == 0</code>。" },
        { title: "成绩等级", path: "第3章 上机", task: "分段输出等级，超出 0~100 报错。", hint: "先用 if 判非法范围，再写等级链。" },
        { title: "简易计算器", path: "第3章 上机", task: "输入两个数与一个运算符（+ - * /），输出结果；除数为 0 时提示。", hint: "用 switch 判断运算符；除法要判断 <code>b == 0</code>。" },
        { title: "工资与税率（switch 分档）", path: "第3章 习题", task: "输入工资，按 1000 元一档分档，分别对应 0%、10%、15%、20%、25% 的扣税比例，输出税后工资（保留 2 位小数）。", hint: "<code>int grade = (int)s / 1000;</code> 再 switch。写完后想一个问题：如果题目要求的是「超出部分才按比例扣」，代码要怎么改？这两种理解在边界上结果不同。" },
      ]
    },

    {
      id: 6, stage: 3, minutes: 55, level: "入门",
      title: "循环结构与穷举迭代",
      lead: "第 3 章后半。三种循环 + break/continue，最后用「穷举」和「迭代」两个经典套路收尾。",
      goals: ["会用 while / do-while / for 并说清区别", "能写嵌套循环", "掌握穷举法和迭代法（辗转相除、斐波那契）"],
      sections: [
        {
          h: "三种循环",
          codeName: "loop.cpp",
          code: C`
            int sum = 0;
            for (int i = 1; i <= 5; i++) sum += i;     // 次数明确用 for

            int n = 12345, cnt = 0;
            while (n > 0) { n /= 10; cnt++; }          // 次数不定用 while

            int k = 100;
            do {
                cout << k << " ";
                k++;
            } while (k < 3);                            // 至少执行一次
          `,
          note: "<code>do-while</code> 结尾有分号，且条件在**执行之后**判断，所以循环体至少跑一次。"
        },
        {
          h: "嵌套循环与 break / continue",
          codeName: "nested.cpp",
          code: C`
            for (int i = 1; i <= 3; i++) {        // 外层：行
                for (int j = 1; j <= i; j++) {    // 内层：列
                    cout << "*";
                }
                cout << endl;
            }
            // *
            // **
            // ***

            for (int i = 1; i <= 10; i++) {
                if (i % 2 == 0) continue;   // 跳过本次，进入下一轮
                if (i > 7) break;           // 结束整个循环
                cout << i << " ";
            }
          `,
          p: ["<code>break</code> 只跳出**最内层**循环；想跳出两层，常用一个标志变量或直接 return。"]
        },
        {
          h: "穷举法：把所有可能试一遍",
          codeName: "exhaustive.cpp",
          code: C`
            // 百钱买百鸡：公鸡 5 元、母鸡 3 元、小鸡 1 元 3 只，100 元买 100 只
            for (int x = 0; x <= 20; x++)            // 公鸡最多 20 只
                for (int y = 0; y <= 33; y++)        // 母鸡最多 33 只
                    for (int z = 0; z <= 100; z += 3) {   // 小鸡 3 只一组
                        if (x + y + z == 100 && 5 * x + 3 * y + z / 3 == 100)
                            cout << x << " " << y << " " << z << endl;
                    }
          `,
          note: "穷举的关键是<b>确定每个变量的范围</b>，范围写大了会超时，写小了漏解。"
        },
        {
          h: "迭代法：用旧值推新值",
          codeName: "iterate.cpp",
          code: C`
            // 辗转相除法求最大公约数
            int a, b;
            cin >> a >> b;
            while (b != 0) {
                int t = a % b;
                a = b;
                b = t;
            }
            cout << "gcd = " << a << endl;

            // 斐波那契：后一项等于前两项之和
            long long f1 = 1, f2 = 1;
            for (int i = 3; i <= 20; i++) {
                long long f3 = f1 + f2;
                f1 = f2; f2 = f3;
            }
          `,
          p: ["迭代法就是「不断用上一次的结果算出下一次」，注意初值和更新顺序。"]
        }
      ],
      mistakes: [
        "<b>死循环</b>：条件永远成立，比如 <code>for (int i = 0; i &lt; 10; i--)</code>。",
        "<b>for 后多加分号</b>，循环体变成空语句。",
        "<b>循环变量作用域</b>：<code>for (int i = ...)</code> 结束后 i 就没了，后面再用会报未声明。",
      ],
      exercises: [
        { title: "求和与奇偶个数", path: "第3章 上机", task: "输入 n，统计 1~n 的和、奇数个数、偶数个数。", hint: "一个循环里同时累加三个量。" },
        { title: "判断素数", path: "第3章 上机", task: "输入大于 1 的整数判断素数，并输出 2~100 的所有素数。", hint: "试除到 √n 即可；用一个 bool 标志位记录是否被整除。" },
        { title: "水仙花数", path: "第3章 上机", task: "输出所有三位水仙花数（各位立方和等于本身，如 153）。", hint: "百位 <code>n/100</code>，十位 <code>n/10%10</code>，个位 <code>n%10</code>。" },
        { title: "迭代法求平方根", path: "第3章 习题 3.13", task: "用牛顿迭代 x=(x+a/x)/2 求 a 的平方根，误差小于 1e-5 时停止，保留 5 位小数输出。", hint: "从 x0=a 开始反复迭代，直到 |x1-x0| < 1e-5；比较差值要加绝对值。" },
        { title: "用 arctan 级数求 π", path: "第3章 习题 3.14", task: "arctan(1)=π/4，用 x − x³/3 + x⁵/5 − … 累加，直到当前项绝对值小于 1e-6，输出 4×和。", hint: "每项分子乘 -x²，分母每次加 2；用 do-while，条件写 |项| ≥ 1e-6。" },
      ]
    },
  ];
})();
