/* 第 7~12 课：第 4~5 章 */
(function () {
  function C(strings) {
    const raw = strings.raw[0];
    const lines = raw.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
    const ind = Math.min.apply(null, lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return lines.map((l) => l.slice(ind)).join("\n");
  }

  window.LESSONS_B = [
    {
      id: 7, stage: 4, minutes: 55, level: "重点",
      title: "引用与数组",
      lead: "第 4 章开篇。引用是 C++ 相对 C 最大的改动之一；数组是批量数据的起点——两者常一起考。",
      goals: ["会定义和使用引用，理解它与指针的区别", "掌握数组的定义、初始化、越界与遍历", "能写最值、排序、二维数组遍历"],
      sections: [
        {
          h: "引用：变量的别名",
          codeName: "ref.cpp",
          code: C`
            int a = 10;
            int &r = a;        // r 是 a 的别名，不是新变量
            r = 20;            // 改 r 就是改 a，a 也变 20

            const int &cr = 5; // const 引用可以绑定字面值（临时对象）
          `,
          ul: [
            "引用**必须初始化**，不能为空，也不能改绑到别的变量。",
            "访问引用不用 <code>*</code>，直接当变量用。",
            "引用作函数参数：函数里改的就是外面的变量（第 11 课细讲）。",
            "返回引用可以避免拷贝，但**不能返回局部变量的引用**（函数结束就没了）。",
          ],
          note: "对比：指针是变量，存地址，可为 nullptr、可改指向，用 <code>*</code> 访问；引用是别名，必须初始化、不能改绑，直接用。",
          noteType: "tip", noteIcon: "💡"
        },
        {
          h: "一维数组：定义、初始化、访问",
          codeName: "array1.cpp",
          code: C`
            int a[5] = {1, 2, 3, 4, 5};   // 下标 0~4
            int b[5] = {1, 2};            // 其余元素自动为 0：1 2 0 0 0
            int c[]  = {1, 2, 3};         // 长度由初始化列表推断为 3

            for (int i = 0; i < 5; i++)   // 遍历
                cout << a[i] << " ";
          `,
          note: "数组长度必须是**常量表达式**：<code>int n = 5; int a[n];</code> 在标准 C++ 里不合法（可用 const / constexpr）。且数组不能整体赋值或整体输入输出。",
          noteType: "warn", noteIcon: "⚠"
        },
        {
          h: "数组的经典算法：最值与排序",
          codeName: "sort.cpp",
          code: C`
            // 最值：初值取 a[0]，不能取 0
            int maxv = a[0], minv = a[0];
            for (int i = 1; i < n; i++) {
                if (a[i] > maxv) maxv = a[i];
                if (a[i] < minv) minv = a[i];
            }

            // 冒泡排序（小到大）
            for (int i = 0; i < n - 1; i++)
                for (int j = 0; j < n - 1 - i; j++)
                    if (a[j] > a[j + 1]) {
                        int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                    }

            // 选择排序（小到大）：每轮找最小值放到前面
            for (int i = 0; i < n - 1; i++) {
                int k = i;
                for (int j = i + 1; j < n; j++)
                    if (a[j] < a[k]) k = j;
                int t = a[i]; a[i] = a[k]; a[k] = t;
            }
          `,
          p: ["课程里还讲了「简单交换法」：每个位置都和后面所有元素比一遍，发现更小的就交换。三种排序考试都可能让你手写。"]
        },
        {
          h: "二维数组",
          codeName: "array2.cpp",
          code: C`
            int m[3][4] = {
                {1, 2, 3, 4},
                {5, 6, 7, 8},
                {9, 10, 11, 12}
            };

            for (int i = 0; i < 3; i++) {        // 行
                for (int j = 0; j < 4; j++)      // 列
                    cout << m[i][j] << " ";
                cout << endl;
            }
          `,
          note: "二维数组按**先行后列**存储。遍历、转置、求对角线都靠双层循环；外层管行、内层管列，换行放在内层循环外。"
        }
      ],
      mistakes: [
        "<b>数组越界</b>：合法下标 0~n-1，<code>a[n]</code> 会写坏别的内存，编译器不检查。",
        "<b>最值初值写 0</b>：数组全为负数时答案就错了。",
        "<b>把数组整体赋值</b>：<code>b = a;</code> 不合法，要逐元素复制。",
      ],
      exercises: [
        { title: "数组最值与平均", path: "第4章 上机", task: "输入 n 和 n 个数，输出最大值、最小值、平均值。", hint: "初值取 a[0]；平均值用 double。" },
        { title: "三种排序", path: "第4章 上机", task: "分别用冒泡、选择、简单交换法把 10 个数从小到大排序。", hint: "先写一个，对比三者的比较次数与交换次数。" },
        { title: "矩阵转置与鞍点", path: "第4章 习题", task: "输入 3×4 矩阵输出转置；再找鞍点（本行最大、本列最小）。", hint: "鞍点：先找每行最大值所在列，再验证它是否是那列的最小值。" },
      ]
    },

    {
      id: 8, stage: 4, minutes: 60, level: "难点",
      title: "指针与数组指针",
      lead: "第 4 章最难的一节，也是考试必考。&取地址、*解引用、const 位置、行指针与指针数组——逐个拿下。",
      goals: ["说清 &a、*p、指针的算术运算", "分清常量指针与指针常量", "分清 int (*p)[4] 与 int *p[4]"],
      sections: [
        {
          h: "指针的定义与使用",
          codeName: "ptr.cpp",
          code: C`
            int a = 10;
            int *p = &a;       // p 存放 a 的地址

            cout << a;         // 10
            cout << &a;        // a 的地址
            cout << p;         // 同一个地址
            cout << *p;        // 10，解引用：访问 p 指向的对象

            *p = 99;           // 等价于 a = 99
          `,
          ul: [
            "指针本身也是变量，占 4 字节（32 位）或 8 字节（64 位）。",
            "指针的类型决定「解引用时读几个字节」以及「+1 走多远」。",
            "未初始化的指针是**野指针**，解引用会崩溃；定义时就写 <code>int *p = nullptr;</code>。",
          ]
        },
        {
          h: "常量指针 vs 指针常量（必考）",
          codeName: "const_ptr.cpp",
          code: C`
            int a = 10, b = 20;

            const int *p1 = &a;   // 常量指针：*p1 不能改，但 p1 可以改指向
            // *p1 = 5;           // 错误
            p1 = &b;              // 正确

            int *const p2 = &a;   // 指针常量：p2 不能改指向，但 *p2 可以改
            *p2 = 5;              // 正确
            // p2 = &b;           // 错误

            const int *const p3 = &a;  // 两者都不能改
          `,
          note: "口诀：**const 在 * 左边，修饰值；在 * 右边，修饰指针本身。** 从右往左读：<code>int *const p</code> = p 是常量的指针。",
          noteType: "tip", noteIcon: "💡"
        },
        {
          h: "指针与数组：本质是同一套",
          codeName: "ptr_array.cpp",
          code: C`
            int a[5] = {10, 20, 30, 40, 50};
            int *p = a;            // 数组名就是首元素地址

            cout << p[2];          // 30
            cout << *(p + 2);      // 30，两种写法等价
            cout << *(a + 3);      // 40
          `,
          note: "<code>a[i]</code> 等价于 <code>*(a + i)</code>。<code>p + 1</code> 不是加 1 字节，而是加<b>一个元素</b>的字节数（int 加 4）。"
        },
        {
          h: "行指针与指针数组（最容易混）",
          codeName: "row_ptr.cpp",
          code: C`
            int arr[3][4] = {0};

            int (*p)[4] = arr;     // 行指针：p 指向「含 4 个 int 的一维数组」
            p[1][2] = 5;           // 访问第 1 行第 2 列

            int *q[4];             // 指针数组：q 是「4 个 int* 组成的数组」
            for (int i = 0; i < 4; i++) q[i] = &arr[0][i];

            cout << sizeof(p) << endl;   // 8，指针大小
            cout << sizeof(q) << endl;   // 32，4 个指针
          `,
          ul: [
            "<code>int (*p)[4]</code>：括号不能省，p 是一个指针，指向含 4 个元素的一维数组（行指针）。",
            "<code>int *p[4]</code>：p 是一个数组，里面有 4 个 int*（指针数组）。",
            "二维数组里：<code>a[i]</code> 是第 i 行第 0 列的地址，<code>*(a+i)</code> 与它等价。",
          ]
        }
      ],
      mistakes: [
        "<b>混淆 <code>const int *p</code> 与 <code>int *const p</code></b>，改错一个就全错。",
        "<b>把 <code>int (*p)[4]</code> 写成 <code>int *p[4]</code></b>：前者是行指针，后者是指针数组。",
        "<b>解引用野指针</b>，程序直接崩。",
      ],
      exercises: [
        { title: "用指针交换", path: "第4章 上机", task: "写 void swap(int *x, int *y)，在 main 里交换两个数。", hint: "交换的是 <code>*x</code> 和 <code>*y</code>，不是 x 和 y。" },
        { title: "指针遍历数组", path: "第4章 上机", task: "用指针（不写 a[i]）求数组最大值、以及它的下标。", hint: "<code>for (int *q = a; q &lt; a + n; q++)</code>，下标是 <code>q - a</code>。" },
        { title: "辨析大小", path: "第4章 习题", task: "判断：int a[5]; sizeof(a) 与 sizeof(&a[0]) 分别是多少？", hint: "64 位下分别是 20 和 8（数组 vs 指针）。" },
      ]
    },

    {
      id: 9, stage: 4, minutes: 50, level: "进阶",
      title: "枚举与结构体",
      lead: "第 4 章后半。枚举把「几个固定取值」起上名字；结构体让不同类型的数据打包成一个整体。",
      goals: ["会定义枚举并知道它本质是整数", "会定义结构体、访问成员、初始化", "会用结构体数组和结构体指针"],
      sections: [
        {
          h: "枚举类型 enum",
          codeName: "enum.cpp",
          code: C`
            enum Weekday { SUN, MON, TUE, WED, THU, FRI, SAT };
            // 默认 SUN=0, MON=1 ... SAT=6

            enum Color { RED = 1, GREEN = 2, BLUE = 4 };

            Weekday d = MON;
            cout << d << endl;          // 1，枚举本质是整数

            // d = 2;                    // 错误：int 不能隐式转成枚举
            d = static_cast<Weekday>(2); // 正确：必须显式转换
          `,
          note: "枚举元素是**常量**，不能赋值；枚举变量只能取列举出的值。考试常考「枚举元素的值从 0 开始依次加 1，可手动指定」。"
        },
        {
          h: "结构体：把不同类型打包",
          codeName: "struct.cpp",
          code: C`
            struct Student {
                int   num;
                char  name[20];
                char  sex;
                float score;
            };                          // 注意分号

            Student s1 = {1001, "张三", 'M', 90.5};   // 初始化
            s1.num = 1002;                            // 用 . 访问成员
            cout << s1.name << s1.score << endl;
          `,
          ul: [
            "结构体是**自定义数据类型**，声明类型时不分配内存，定义变量时才分配。",
            "成员可以是任意类型，包括另一个结构体。",
            "结构体变量可以整体赋值（<code>s2 = s1;</code>），但**不能整体输入输出**。",
          ]
        },
        {
          h: "结构体数组与结构体指针",
          codeName: "struct2.cpp",
          code: C`
            Student a[2] = {
                {1001, "张三", 'M', 90.5},
                {1002, "李四", 'F', 85.0}
            };

            for (int i = 0; i < 2; i++)
                cout << a[i].num << " " << a[i].name << endl;

            Student *p = &a[0];
            cout << p->num << endl;      // 等价于 (*p).num
            p++;                         // 指向下一个结构体
          `,
          note: "三种写法等价：<code>stu.num</code>、<code>(*p).num</code>、<code>p-&gt;num</code>。括号不能省：<code>*p.num</code> 会被理解成 <code>*(p.num)</code>。",
          noteType: "warn", noteIcon: "⚠"
        }
      ],
      mistakes: [
        "<b>结构体定义的末尾漏分号</b>：<code>};</code> 是必须的。",
        "<b>用 <code>p.num</code> 访问指针</b>，应该是 <code>p-&gt;num</code> 或 <code>(*p).num</code>。",
        "<b>以为枚举变量能直接赋整数</b>，必须 static_cast。",
      ],
      exercises: [
        { title: "学生成绩表", path: "第4章 上机", task: "定义学生结构体，输入 n 个学生，输出平均分、最高分学生的信息。", hint: "结构体数组 + 循环；比较时用 <code>a[i].score</code>。" },
        { title: "结构体排序", path: "第4章 上机", task: "按成绩从高到低排序结构体数组并输出。", hint: "交换时交换整个结构体：<code>Student t = a[i]; a[i] = a[j]; a[j] = t;</code>。" },
        { title: "枚举判断", path: "第4章 习题", task: "定义枚举表示星期，输入 1~7 输出对应星期名，非法输入提示。", hint: "用 switch，case 写 <code>MON:</code> 等枚举名。" },
      ]
    },

    {
      id: 10, stage: 4, minutes: 45, level: "进阶",
      title: "string 与 vector",
      lead: "第 4 章收尾。C++ 标准库给了两个「不用管长度」的容器：string 管字符串，vector 管数组。",
      goals: ["会用 string 的输入、拼接、长度、子串", "会用 vector 的增删、遍历、排序", "知道 C 风格字符串函数的用法"],
      sections: [
        {
          h: "string：变长字符串",
          codeName: "string.cpp",
          code: C`
            #include <string>

            string s = "hello";
            s = s + " world";            // 直接拼接
            cout << s.length() << endl;  // 11

            string a = "abcdef";
            cout << a[2] << endl;        // c
            cout << a.substr(1, 3) << endl;  // bcd
            cout << a.find("cd") << endl;    // 2，找不到返回 string::npos
          `,
          note: "<code>cin &gt;&gt; s</code> 遇到空格就停；读整行用 <code>getline(cin, s)</code>。两者混用时先 <code>cin.ignore()</code> 吃掉回车。",
          noteType: "warn", noteIcon: "⚠"
        },
        {
          h: "C 风格字符串函数",
          codeName: "cstring.cpp",
          code: C`
            #include <cstring>
            char s[] = "hello";          // 占 6 字节，末尾有 '\0'

            cout << strlen(s) << endl;   // 5，不数 '\0'
            cout << sizeof(s) << endl;   // 6，整个数组

            char t[20];
            strcpy(t, s);                // 复制
            strcat(t, "!");              // 拼接
            int r = strcmp(s, "hello");  // 0 表示相等
          `,
          note: "C 字符串不能用 <code>==</code> 比较、不能用 <code>=</code> 赋值，必须用 <code>strcmp</code> / <code>strcpy</code>。"
        },
        {
          h: "vector：变长数组",
          codeName: "vector.cpp",
          code: C`
            #include <vector>
            #include <algorithm>

            vector<int> v;               // 空
            v.push_back(30);             // 追加
            v.push_back(10);
            v.push_back(20);

            vector<int> w = {5, 2, 9};   // 列表初始化
            vector<int> x(5, 0);         // 5 个 0

            sort(v.begin(), v.end());    // 小到大
            sort(v.begin(), v.end(), greater<int>());   // 大到小

            for (int i = 0; i < (int)v.size(); i++) cout << v[i];   // 下标
            for (int e : v) cout << e;                              // 范围 for
          `,
          ul: [
            "<code>size()</code> 返回元素个数，<code>push_back</code> 尾部追加，<code>pop_back</code> 删除尾部。",
            "迭代器：<code>v.begin()</code> 指向第一个，<code>v.end()</code> 指向最后元素的**后一个**。",
            "<code>sort</code> 需要 <code>#include &lt;algorithm&gt;</code>。",
          ]
        }
      ],
      mistakes: [
        "<b>用 <code>==</code> 比较两个 C 字符串</b>，比的是地址。",
        "<b>忽略 <code>string::npos</code></b>：<code>find</code> 找不到时返回一个很大的无符号数，判断要写 <code>!= string::npos</code>。",
        "<b>vector 下标越界</b>：<code>v[i]</code> 不做检查，<code>v.at(i)</code> 才会抛异常。",
      ],
      exercises: [
        { title: "字符串统计", path: "第4章 上机", task: "输入一行，统计字母、数字、空格、其它字符个数。", hint: "getline 读整行，遍历每个字符用范围判断。" },
        { title: "回文串", path: "第4章 上机", task: "判断字符串是否回文（双指针）。", hint: "i 从头、j 从尾，相等就 i++、j--。" },
        { title: "vector 排序与去重", path: "第4章 上机", task: "读入若干整数存入 vector，排序后输出去重结果。", hint: "先 sort，再用一个循环把与前一个不同的元素输出。" },
      ]
    },

    {
      id: 11, stage: 5, minutes: 55, level: "重点",
      title: "函数与参数传递",
      lead: "第 5 章。函数是「给一段代码起名字」，而参数传递的三种方式，是本章的考试核心。",
      goals: ["会定义、声明、调用函数", "分清值传递、地址传递、引用传递", "知道数组作形参时的退化"],
      sections: [
        {
          h: "定义、声明与调用",
          codeName: "func.cpp",
          code: C`
            int add(int a, int b) { return a + b; }   // 定义

            int main() {
                cout << add(3, 4) << endl;            // 调用
                return 0;
            }
          `,
          ul: [
            "定义在调用之后时，需要在前面写**函数声明**：<code>int add(int, int);</code>",
            "<code>return</code> 只能返回一个值；返回类型为 <code>void</code> 时不返回值。",
            "函数不能嵌套定义，但可以嵌套调用。",
          ]
        },
        {
          h: "三种参数传递（重点）",
          codeName: "pass.cpp",
          code: C`
            void byValue(int a)      { a = 10; }   // 改副本，外面不变
            void byPointer(int *a)   { *a = 10; }  // 改指向的对象
            void byRef(int &a)       { a = 10; }   // 改原变量

            int main() {
                int x = 0;
                byValue(x);    cout << x;   // 0
                byPointer(&x); cout << x;   // 10
                byRef(x);      cout << x;   // 10
            }
          `,
          note: "记住一句话：**值传递改不了外面，地址传递和引用传递可以。** 数组作形参时，传的是首地址，函数里改数组元素会影响外面。",
          noteType: "warn", noteIcon: "⚠"
        },
        {
          h: "数组形参与 const 引用",
          codeName: "array_param.cpp",
          code: C`
            void printArray(int a[], int n) {        // 等价于 int *a
                for (int i = 0; i < n; i++) cout << a[i] << " ";
            }

            void printStr(const string &s) {          // 大对象用 const 引用，避免拷贝
                cout << s << endl;
            }
          `,
          p: ["数组形参里 <code>int a[]</code> 会退化成 <code>int *a</code>，所以 <code>sizeof(a)</code> 在函数里得到的不是数组大小，必须另外传长度 n。"]
        },
        {
          h: "递归",
          codeName: "recursion.cpp",
          code: C`
            int factorial(int n) {
                if (n <= 1) return 1;            // 出口
                return n * factorial(n - 1);     // 递推
            }

            int fib(int n) {
                if (n <= 2) return 1;
                return fib(n - 1) + fib(n - 2);  // 效率很低，n 大了会卡
            }
          `,
          p: ["递归必须写出口，否则无限调用导致栈溢出。递归写法简洁，但效率通常不如循环——斐波那契就是典型。"]
        }
      ],
      mistakes: [
        "<b>以为函数里改了形参外面就变了</b>（值传递）。",
        "<b>递归漏写出口</b>，程序崩溃。",
        "<b>在函数里用 sizeof 求数组长度</b>，得到的只是指针大小。",
      ],
      exercises: [
        { title: "判断素数函数", path: "第5章 上机", task: "写 bool isPrime(int n)，输出 2~200 的所有素数，每行 10 个。", hint: "试除到 √n，一旦整除立即 return false。" },
        { title: "三种 swap", path: "第5章 上机", task: "分别用值、指针、引用写交换函数，观察哪些能真正交换。", hint: "值传递版本交换的是副本，验证一下输出没变。" },
        { title: "递归求和与最大公约数", path: "第5章 上机", task: "写递归函数求 1+2+...+n 和 gcd(a,b)，与循环版本对比。", hint: "gcd 递推式：<code>gcd(a,b) = gcd(b, a%b)</code>，出口是 b==0。" },
      ]
    },

    {
      id: 12, stage: 5, minutes: 50, level: "进阶",
      title: "作用域、重载与函数指针",
      lead: "第 5 章后半。变量的生命期、函数的多种形态，以及一点「函数也能被指针指向」的进阶知识。",
      goals: ["分清局部、全局、静态局部变量", "会写重载函数和带默认参数的函数", "知道函数指针和多文件结构"],
      sections: [
        {
          h: "变量的作用域与存储期",
          codeName: "scope.cpp",
          code: C`
            int sum = 10;              // 全局变量，默认初始化为 0

            void f() {
                static int s = 0;      // 静态局部：只初始化一次，函数结束不销毁
                s++;
                cout << s << " ";
            }

            int main() {
                int sum = 1;           // 局部变量，屏蔽全局
                cout << sum << endl;   // 1
                cout << ::sum << endl; // 10，用作用域运算符访问全局
                f(); f(); f();         // 1 2 3
            }
          `,
          note: "全局变量和静态局部变量都**默认初始化为 0**，普通局部变量不初始化就是垃圾值。"
        },
        {
          h: "重载与默认参数",
          codeName: "overload.cpp",
          code: C`
            int    add(int a, int b)       { return a + b; }
            double add(double a, double b) { return a + b; }
            int    add(int a, int b, int c){ return a + b + c; }

            int mul(int a, int b = 2) { return a * b; }   // 默认参数
            // mul(3) = 6，mul(3, 4) = 12
          `,
          ul: [
            "重载要求**参数个数或类型不同**；只有返回值不同不算重载。",
            "默认参数必须**从右往左**连续给：<code>int f(int a = 1, int b)</code> 是错的。",
            "<code>inline</code> 建议编译器把函数展开，减少调用开销，只是建议。",
          ]
        },
        {
          h: "函数指针（了解）",
          codeName: "func_ptr.cpp",
          code: C`
            int add(int a, int b) { return a + b; }
            int sub(int a, int b) { return a - b; }

            int (*p)(int, int);      // p 是指向「两个 int 参数、返回 int」函数的指针
            p = add;
            cout << p(3, 4) << endl;   // 7

            p = sub;
            cout << p(3, 4) << endl;   // -1
          `,
          note: "口诀：<code>int (*p)(int,int)</code> 先看括号里的 <code>*p</code>，说明 p 是指针；外面是函数类型。和行指针一样，括号不能省。"
        },
        {
          h: "多文件与预处理（了解）",
          codeName: "multi.cpp",
          code: C`
            // a.h
            int add(int a, int b);

            // a.cpp
            #include "a.h"
            int add(int a, int b) { return a + b; }

            // main.cpp
            #include "a.h"
            int main() { return add(1, 2); }
          `,
          p: ["<code>#include &lt;...&gt;</code> 找系统目录，<code>#include \"...\"</code> 先找当前目录。实际工程用 Visual Studio 的「项目」管理多个 .cpp 文件。"]
        }
      ],
      mistakes: [
        "<b>默认参数从左边开始给</b>，编译报错。",
        "<b>重载只改返回值</b>，编译器认为是重定义。",
        "<b>静态局部变量当成每次重新初始化</b>：它只在第一次进入时初始化。",
      ],
      exercises: [
        { title: "重载求最大值", path: "第5章 上机", task: "写 myMax 的 int 版和 double 版，分别测试。", hint: "同名不同参；调用时编译器按实参类型挑。" },
        { title: "默认参数", path: "第5章 上机", task: "写 power(base, exp=2)，计算平方和立方。", hint: "<code>power(3)</code> 得 9，<code>power(3,3)</code> 得 27。" },
        { title: "静态变量计数", path: "第5章 习题", task: "写一个函数，每次调用返回「这是第几次被调用」。", hint: "static int cnt = 0; 然后 ++cnt 返回。" },
      ]
    },
  ];
})();
