/* 第 13~18 课：第 6 章 + 拓展 */
(function () {
  function C(strings) {
    const raw = strings.raw[0];
    const lines = raw.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
    const ind = Math.min.apply(null, lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return lines.map((l) => l.slice(ind)).join("\n");
  }

  window.LESSONS_C = [
    {
      id: 13, stage: 6, minutes: 55, level: "重点",
      title: "类的定义、this 与友元",
      lead: "第 6 章开篇。类把「数据」和「操作」打包，并用访问控制保护内部数据——这是面向对象的起点。",
      goals: ["会定义类、创建对象、调用成员函数", "理解 public / private / protected 的作用", "会用 this 指针、const 成员函数与友元"],
      sections: [
        {
          h: "定义类与对象",
          codeName: "class.cpp",
          code: C`
            class Fraction {
            private:                  // 私有：类外不能直接访问（默认就是 private）
                int m_num;
                int m_den;

            public:                   // 公有：对外的接口
                void set(int a, int b) { m_num = a; m_den = b; }
                double value() const { return (double)m_num / m_den; }
            };

            int main() {
                Fraction f;           // 定义对象
                f.set(1, 2);          // 用 . 访问公有成员
                cout << f.value();    // 0.5
            }
          `,
          ul: [
            "类是**自定义数据类型**，对象是它的实例；类定义末尾的分号不能丢。",
            "成员函数可以在类内定义（默认内联），也可以在类外定义：<code>double Fraction::value() const { ... }</code>。",
            "<code>private</code> 成员只能由本类成员函数访问，<code>protected</code> 还允许派生类访问（第 16 课）。",
          ]
        },
        {
          h: "this 指针与 const 成员函数",
          codeName: "this.cpp",
          code: C`
            class Counter {
                int value = 0;
            public:
                void add(int value) {
                    this->value += value;   // this 指向当前对象，用来区分同名
                }
                int get() const { return value; }   // const：承诺不修改对象
            };
          `,
          p: [
            "每个非静态成员函数都隐含一个 <code>this</code> 指针，指向调用它的对象。",
            "<code>const</code> 成员函数里不能修改成员变量；const 对象只能调用 const 成员函数。",
          ],
          note: "<code>this</code> 是一个**指针常量**（<code>Fraction *const</code>），本身不能改指向。"
        },
        {
          h: "友元：给外部函数开一扇门",
          codeName: "friend.cpp",
          code: C`
            class Point {
                double m_x, m_y;
            public:
                Point(double x = 0, double y = 0) : m_x(x), m_y(y) {}
                friend double dist(const Point &a, const Point &b);   // 友元函数
            };

            double dist(const Point &a, const Point &b) {
                double dx = a.m_x - b.m_x;    // 可以直接访问 private
                double dy = a.m_y - b.m_y;
                return sqrt(dx * dx + dy * dy);
            }
          `,
          ul: [
            "友元**不是成员**，不受访问控制限制，可以访问 private 成员。",
            "友元关系**单向**（A 是 B 的友元，B 不一定是 A 的友元），且**不能传递**。",
            "友元破坏封装，能不用就不用；运算符重载 <code>&lt;&lt;</code> 是它最常见的用途。",
          ]
        }
      ],
      mistakes: [
        "<b>类定义末尾漏分号</b>：<code>};</code> 必须写。",
        "<b>在类外直接访问 private 成员</b>，编译报错。",
        "<b>const 成员函数里改成员变量</b>，编译报错。",
      ],
      exercises: [
        { title: "设计矩形类", path: "第6章 上机", task: "私有成员长宽，公有函数求面积、周长、输出；长宽非法时给提示。", hint: "setter 里做检查；area() 和 perimeter() 都加 const。" },
        { title: "银行账户类", path: "第6章 上机", task: "私有余额，提供存钱、取钱（不能透支）、查询余额。", hint: "取钱时判断 <code>money &gt; balance</code>；所有只读函数加 const。" },
        { title: "友元求距离", path: "第6章 上机", task: "定义 Point 类，用友元函数求两点距离。", hint: "<code>friend double dist(const Point&amp;, const Point&amp;);</code> 声明放类内，定义放类外。" },
      ]
    },

    {
      id: 14, stage: 6, minutes: 60, level: "重点",
      title: "构造、析构与拷贝构造",
      lead: "第 6 章核心。对象什么时候创建、怎么初始化、什么时候销毁——构造函数和析构函数说了算。",
      goals: ["会写构造函数、初始化列表、析构函数", "理解拷贝构造函数的调用时机和参数为什么必须是引用", "知道对象成员（类的组合）的构造顺序"],
      sections: [
        {
          h: "构造函数与初始化列表",
          codeName: "ctor.cpp",
          code: C`
            class Fraction {
                int m_num, m_den;
            public:
                Fraction() : m_num(0), m_den(1) {}          // 默认构造
                Fraction(int a, int b) : m_num(a), m_den(b) {}  // 带参构造
                ~Fraction() { }                             // 析构函数
            };

            Fraction a;        // 调用默认构造
            Fraction b(1, 2);  // 调用带参构造
          `,
          ul: [
            "构造函数名与类名相同、**没有返回值**，创建对象时自动调用，可以重载。",
            "析构函数名是 <code>~类名</code>，无参数、无返回值，对象销毁时自动调用，**只能有一个**。",
            "成员初始化顺序由**声明顺序**决定，与初始化列表的书写顺序无关。",
          ],
          note: "const 成员和引用成员**必须**用初始化列表：<code>Foo(int &i) : m_ref(i), m_con(i) {}</code>，在函数体里赋值是非法的。",
          noteType: "warn", noteIcon: "⚠"
        },
        {
          h: "拷贝构造函数",
          codeName: "copy.cpp",
          code: C`
            class Fraction {
                int m_num, m_den;
            public:
                Fraction(int a = 0, int b = 1) : m_num(a), m_den(b) {}
                Fraction(const Fraction &rhs)          // 参数必须是引用！
                    : m_num(rhs.m_num), m_den(rhs.m_den) { }
            };

            Fraction a(1, 2);
            Fraction b(a);          // 调用拷贝构造
            Fraction c = a;         // 也是拷贝构造（复制初始化）
          `,
          note: "拷贝构造的参数写成 <code>Fraction rhs</code>（传值）会无限递归，编译器直接报 <b>C2652</b>：非法的复制构造函数。必须写 <code>const Fraction &amp;rhs</code>。",
          noteType: "warn", noteIcon: "⚠"
        },
        {
          h: "explicit 与 = delete",
          codeName: "explicit.cpp",
          code: C`
            class Fraction {
            public:
                explicit Fraction(int a = 0, int b = 1) { }   // 禁止隐式转换
                Fraction(const Fraction &) = delete;           // 禁止复制
            };

            // Fraction f = 7;    // 错误：explicit 阻止了 int -> Fraction
            Fraction g(7);        // 正确：显式构造
          `,
          p: ["<code>explicit</code> 阻止「用一个参数悄悄构造对象」，避免意外的隐式转换；<code>= delete</code> 可以彻底禁用某个函数。"]
        },
        {
          h: "类的组合：成员是另一个类的对象",
          codeName: "compose.cpp",
          code: C`
            class Point { public: Point(double x = 0, double y = 0); };
            class Circle {
                Point m_center;      // 对象成员
                double m_r;
            public:
                Circle(double r, Point p) : m_center(p), m_r(r) { }
            };
          `,
          note: "构造顺序：**先构造对象成员**（按声明顺序），再执行本类构造函数体；析构顺序完全相反。这是考试的高频顺序题。",
          noteType: "tip", noteIcon: "💡"
        }
      ],
      mistakes: [
        "<b>拷贝构造参数传值</b>，导致无限递归（C2652）。",
        "<b>以为初始化列表按书写顺序执行</b>：实际按成员声明顺序。",
        "<b>忘了 const 成员必须用初始化列表</b>，在函数体里赋值报错。",
      ],
      exercises: [
        { title: "日期类", path: "第6章 上机", task: "写 Date 类：年月日，构造函数检查合法性，提供 isLeapYear、print。", hint: "构造函数里做范围检查；闰年判断复用第 3 课逻辑。" },
        { title: "学生类与析构顺序", path: "第6章 上机", task: "定义含两个对象成员的类，在构造/析构里各打印一句话，观察输出顺序。", hint: "构造：成员先、自己后；析构：自己先、成员后。" },
        { title: "拷贝构造验证", path: "第6章 上机", task: "在拷贝构造里打印一句话，分别用 Fraction b(a) 和 Fraction c = a 创建对象，看各调用几次。", hint: "两种写法都调用拷贝构造；返回值优化会减少调用次数。" },
      ]
    },

    {
      id: 15, stage: 6, minutes: 60, level: "难点",
      title: "静态成员与运算符重载",
      lead: "第 6 章收尾。静态成员属于类而不是对象；运算符重载让你的类也能用 +、==、<<。",
      goals: ["会声明、定义、使用静态成员", "掌握运算符重载的规则与两种形式", "能写出重载 << 与 == 的例子"],
      sections: [
        {
          h: "静态成员",
          codeName: "static.cpp",
          code: C`
            class Student {
                static int count;          // 声明
            public:
                Student()  { count++; }
                ~Student() { count--; }
                static int getCount() { return count; }   // 静态成员函数
            };

            int Student::count = 0;        // 类外定义并初始化，必须有

            int main() {
                Student a, b;
                cout << Student::getCount();   // 2，用类名访问
            }
          `,
          ul: [
            "静态成员变量**属于类**，所有对象共享一份，必须在类外定义。",
            "静态成员函数没有 <code>this</code>，不能访问非静态成员，只能访问静态成员。",
            "访问方式：<code>类名::成员</code>，也可以用对象名访问。",
          ],
          note: "忘了类外定义会报 <b>LNK2019：无法解析的外部符号</b>——这是链接错误，不是编译错误。（C++17 起可用 <code>inline static</code> 在类内直接定义，本课程仍按传统写法讲。）",
          noteType: "warn", noteIcon: "⚠"
        },
        {
          h: "运算符重载的规则",
          codeName: "rules.cpp",
          code: C`
            // 不能重载：.  .*  ::  ?:  sizeof
            // 只能重载已有运算符，不能创造新符号；
            // 不能改变优先级、结合性和操作数个数；
            // 操作数中至少有一个是自定义类型。
          `,
          p: ["两种形式：重载为**成员函数**（左边是对象）或**友元函数**（两边都能是参数）。同一种运算符不能两种形式同时存在。"]
        },
        {
          h: "重载 +、== 与 <<",
          codeName: "overload.cpp",
          code: C`
            class Complex {
                double re, im;
            public:
                Complex(double r = 0, double i = 0) : re(r), im(i) {}

                Complex operator+(const Complex &o) const {   // 成员形式
                    return Complex(re + o.re, im + o.im);
                }

                bool operator==(const Complex &o) const {
                    return re == o.re && im == o.im;
                }

                friend ostream &operator<<(ostream &os, const Complex &c);  // 友元形式
            };

            ostream &operator<<(ostream &os, const Complex &c) {
                os << c.re << "+" << c.im << "i";
                return os;                    // 返回 os 才能连写
            }
          `,
          note: "<code>&lt;&lt;</code> 必须重载为友元或全局函数，因为左操作数是 <code>ostream</code>，不能是自定义类。",
          noteType: "tip", noteIcon: "💡"
        },
        {
          h: "成员指针（了解）",
          codeName: "member_ptr.cpp",
          code: C`
            class S { public: int x; void f() {} };

            int S::*p = &S::x;        // 数据成员指针
            void (S::*q)() = &S::f;   // 成员函数指针

            S s;
            s.*p = 10;                // 通过对象使用
            (s.*q)();
          `,
          p: ["成员指针保存的是「成员在类内的偏移」，必须配合对象或对象指针使用。考试一般只考能不能写对定义形式。"]
        }
      ],
      mistakes: [
        "<b>静态成员只在类内声明、忘了类外定义</b>，链接失败。",
        "<b>重载 << 时返回 void</b>，导致不能连写 <code>cout &lt;&lt; a &lt;&lt; b</code>。",
        "<b>把 <code>operator+</code> 写成修改自己</b>：<code>a + b</code> 不应该改变 a。",
      ],
      exercises: [
        { title: "复数类", path: "第6章 上机", task: "实现 Complex，重载 +、==、<<，测试输出。", hint: "<code>operator+</code> 返回新对象；<code>&lt;&lt;</code> 写成友元并返回 os。" },
        { title: "分数类", path: "第6章 上机", task: "实现 Fraction：重载 +，结果要约分；重载 << 输出 a/b。", hint: "加法：<code>(a*d + c*b) / (b*d)</code>，再除以 gcd 约分。" },
        { title: "静态计数器", path: "第6章 上机", task: "用静态成员统计当前存活的 Widget 对象个数，并验证构造/析构。", hint: "构造 ++、析构 --；类外定义 <code>int Widget::total = 0;</code>。" },
      ]
    },

    {
      id: 16, stage: 7, minutes: 45, level: "拓展",
      title: "继承与派生（拓展）",
      lead: "本节不在本课考试范围内（第 6 章只讲到类），但它是面向对象的下一个台阶，学有余力再看。",
      goals: ["会写 class 派生类 : public 基类", "知道构造/析构顺序", "分清 public / protected / private 继承"],
      sections: [
        {
          h: "基本语法",
          codeName: "inherit.cpp",
          code: C`
            class Animal {
            protected:
                string name;
            public:
                Animal(string n) : name(n) { cout << "Animal 构造" << endl; }
                ~Animal() { cout << "Animal 析构" << endl; }
                void eat() { cout << name << " 吃东西" << endl; }
            };

            class Dog : public Animal {      // 公有继承
            public:
                Dog(string n) : Animal(n) { cout << "Dog 构造" << endl; }
                ~Dog() { cout << "Dog 析构" << endl; }
                void bark() { cout << name << " 汪汪" << endl; }
            };
          `,
          ul: [
            "构造顺序：**基类 → 成员 → 派生类自己**；析构顺序完全相反。",
            "派生类构造函数必须调用基类构造函数（写在初始化列表里）。",
            "public 继承最常见；继承方式只会让权限变严，不会变宽。",
          ]
        }
      ],
      mistakes: ["忘了在派生类构造函数里初始化基类，导致基类没有合适默认构造时报错。"],
      exercises: [
        { title: "学生与研究生", path: "拓展练习", task: "Student 基类有姓名成绩，Graduate 派生增加导师，重写 print。", hint: "派生类 print 里先调 <code>Student::print()</code>。" },
        { title: "形状继承", path: "拓展练习", task: "Shape 基类，派生 Circle 和 Rectangle，各自实现 area。", hint: "protected 成员在派生类里可以直接用。" },
        { title: "观察构造顺序", path: "拓展练习", task: "在基类和派生类构造/析构里打印，运行看顺序。", hint: "先基类后派生；析构反过来。" },
      ]
    },

    {
      id: 17, stage: 7, minutes: 45, level: "拓展",
      title: "多态与虚函数（拓展）",
      lead: "本节同样不在本次考试范围，但「基类指针调用派生类函数」是 C++ 最核心的思想，值得提前看一眼。",
      goals: ["理解虚函数与动态绑定", "会写抽象类（纯虚函数）", "知道虚析构函数的必要性"],
      sections: [
        {
          h: "虚函数",
          codeName: "poly.cpp",
          code: C`
            class Animal {
            public:
                virtual void speak() { cout << "动物叫" << endl; }
                virtual ~Animal() {}          // 虚析构
            };

            class Dog : public Animal {
            public:
                void speak() override { cout << "汪汪" << endl; }
            };

            int main() {
                Animal *p = new Dog();
                p->speak();    // 汪汪：运行时按真实类型调用
                delete p;
            }
          `,
          ul: [
            "多态三条件：有继承、派生类重写虚函数、通过**基类指针或引用**调用。",
            "纯虚函数 <code>virtual void f() = 0;</code> 使类成为抽象类，不能实例化。",
            "基类析构函数要写 virtual，否则 <code>delete</code> 基类指针只析构基类部分。",
          ]
        }
      ],
      mistakes: ["基类析构忘了 virtual，派生类资源泄漏。"],
      exercises: [
        { title: "动物园", path: "拓展练习", task: "Animal 纯虚 speak，Dog/Cat 实现，基类指针数组遍历。", hint: "去掉 virtual 再跑一次，观察输出变化。" },
        { title: "形状面积统计", path: "拓展练习", task: "抽象类 Shape，用指针数组求总面积。", hint: "每个派生类实现 area()。" },
        { title: "虚析构实验", path: "拓展练习", task: "对比虚析构与非虚析构时 delete 基类指针的输出。", hint: "非虚析构只输出基类析构。" },
      ]
    },

    {
      id: 18, stage: 7, minutes: 45, level: "拓展",
      title: "文件读写（拓展）",
      lead: "本节不在考试范围，但课程设计、大作业一定会用到。",
      goals: ["会用 ofstream 写文件、ifstream 读文件", "知道覆盖与追加的区别", "能处理「打开失败」"],
      sections: [
        {
          h: "写文件与读文件",
          codeName: "file.cpp",
          code: C`
            #include <fstream>

            ofstream fout("data.txt");        // 不存在则创建，存在则清空
            if (!fout) { cout << "打开失败"; return 1; }
            fout << "hello" << " " << 42 << "\n";
            fout.close();

            ifstream fin("data.txt");
            string line;
            while (getline(fin, line)) {     // 读到文件末尾自动结束
                cout << line << endl;
            }
            fin.close();
          `,
          p: ["追加写入用 <code>ofstream fout(\"data.txt\", ios::app);</code>。读数值可以直接 <code>fin &gt;&gt; x</code>，读失败时循环自动结束。"]
        }
      ],
      mistakes: ["忘记检查 <code>if (!fin)</code>，文件不存在时程序行为异常。", "读写混用时忘了 close。"],
      exercises: [
        { title: "成绩存盘", path: "拓展练习", task: "把学生姓名成绩写入文件，再读出来求平均分。", hint: "写：<code>fout &lt;&lt; name &lt;&lt; \" \" &lt;&lt; score &lt;&lt; \"\\n\";</code>" },
        { title: "文本统计", path: "拓展练习", task: "统计文件的行数、单词数、字符数。", hint: "getline 逐行，遍历字符数空格。" },
        { title: "简易学生管理", path: "拓展练习", task: "菜单 + 添加 + 显示 + 保存到文件，重启后数据还在。", hint: "vector 存内存，退出时整体写回文件。" },
      ]
    },
  ];
})();
