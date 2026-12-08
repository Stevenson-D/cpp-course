/* 例题精讲：out 为程序实际输出 */
(function () {
  function C(strings) {
    const raw = strings.raw[0];
    const lines = raw.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
    const ind = Math.min.apply(null, lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return lines.map((l) => l.slice(ind)).join("\n");
  }

  window.DEMO = {
    1: [{
      title: "根据半径和高求圆柱体体积",
      problem: "已知半径 6、高 12，求圆柱体体积（π 取 3.14）。",
      steps: ["三个量都用 double 定义，避免整数除法把小数丢掉", "用 cin 读入半径和高", "套公式 V = πr²h，再输出"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            double r, h;
            cin >> r >> h;
            cout << 3.14 * r * r * h << endl;
            return 0;
        }
      `,
      out: "输入 6 12 → 输出 1356.48",
      tip: "如果 r、h 定义成 int，输入 6.5 只会读到 6——类型选错，结果就错，而且不报错。"
    }],

    2: [{
      title: "整数除法、类型转换与字符的整数本质",
      problem: "有一个 int a = 5、double b = a / 2.0、char c = 'A'，分别输出 a/2、b、c+1 和 sizeof(c)。",
      steps: ["a/2 是整数除法，得 2", "a/2.0 有一边是 double，得 2.5", "c+1 把字符当整数算，'A' 是 65，加 1 得 66", "sizeof(char) 是 1 字节"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            int a = 5;
            double b = a / 2.0;
            char c = 'A';
            cout << a / 2 << " " << b << " " << c + 1 << " " << sizeof(c) << endl;
            return 0;
        }
      `,
      out: "2 2.5 66 1",
      tip: "c+1 输出的是 66 而不是 'B'，因为字符参与算术运算时会自动转成整数。想输出字符要写 char(c+1)。"
    }],

    3: [{
      title: "表达式求值：赋值表达式的值",
      problem: "int a=1,b=5,c=2,d=6; 执行 a=(b=4)+(c=6); 之后四个变量各是多少？",
      steps: ["括号先算：b=4，整个括号的值就是 4", "同理 c=6，括号的值是 6", "相加得 10，赋给 a", "赋值表达式的结果就是左侧的新值，所以 a 是 10"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            int a = 1, b = 5, c = 2, d = 6;
            a = (b = 4) + (c = 6);
            cout << a << " " << b << " " << c << " " << d << endl;
            return 0;
        }
      `,
      out: "10 4 6 6",
      tip: "赋值运算符右结合、优先级很低。d 全程没被碰过，所以还是 6——考试常拿「没变的那个变量」设陷阱。"
    }],

    4: [{
      title: "混合类型表达式到底等于多少",
      problem: "求 10.0f + 1/2*(2.5+7.5)*4，以及 (double)(7/2) 和 7/2.0。",
      steps: ["1/2 两边都是整数，结果是 0", "0 乘以后面那一坨仍然是 0", "10.0f + 0 = 10", "(double)(7/2) 先算整数除法得 3，再转 double；7/2.0 直接是 3.5"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            double r = 10.0f + 1 / 2 * (2.5 + 7.5) * 4;
            cout << r << " " << (double)(7 / 2) << " " << 7 / 2.0 << endl;
            return 0;
        }
      `,
      out: "10 3 3.5",
      tip: "括号的位置决定一切：想得到 3.5 要写 (double)7/2，不能写 (double)(7/2)。"
    }],

    5: [{
      title: "成绩等级：if 链的顺序",
      problem: "输入 85 分，按 90/80/60 输出 A/B/C/D。",
      steps: ["从最高档开始判断", "90 不成立 → 80 成立 → 输出 B 并跳出整条链", "后面的分支不再执行"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            int score = 85;
            if (score >= 90)      cout << "A" << endl;
            else if (score >= 80) cout << "B" << endl;
            else if (score >= 60) cout << "C" << endl;
            else                  cout << "D" << endl;
            return 0;
        }
      `,
      out: "B",
      tip: "如果把 >=60 写到最前面，85 会先命中 C——顺序一换，答案全错。"
    }],

    6: [{
      title: "循环 + 拆位：水仙花数",
      problem: "输出所有三位水仙花数（各位数字的立方和等于本身）。",
      steps: ["n 从 100 循环到 999", "百位 n/100、十位 n/10%10、个位 n%10", "判断三个立方的和是否等于 n"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            for (int n = 100; n <= 999; n++) {
                int a = n / 100, b = n / 10 % 10, c = n % 10;
                if (a * a * a + b * b * b + c * c * c == n) cout << n << " ";
            }
            cout << endl;
            return 0;
        }
      `,
      out: "153 370 371 407",
      tip: "拆位公式要背：百位 /100，十位 /10%10，个位 %10。换成四位数就是 /1000、/100%10、/10%10、%10。"
    }],

    7: [{
      title: "数组 + 冒泡排序",
      problem: "把 {5, 2, 9, 1, 7} 从小到大排序后输出。",
      steps: ["外层控制轮数，内层从头比到未排好的位置", "前一个比后一个大就交换", "每轮结束，最大的数就沉到最右边"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            int a[5] = {5, 2, 9, 1, 7};
            for (int i = 0; i < 4; i++)
                for (int j = 0; j < 4 - i; j++)
                    if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
            for (int i = 0; i < 5; i++) cout << a[i] << " ";
            cout << endl;
            return 0;
        }
      `,
      out: "1 2 5 7 9",
      tip: "内层循环写 n-1-i，别写 n-1——已经排好的尾部不需要再比，写错虽然结果对，但边界容易越界。"
    }],

    8: [{
      title: "指针改值 + 行指针访问二维数组",
      problem: "用指针把 a 改成 10，并用行指针取出二维数组第 3 行第 2 列的值。",
      steps: ["int *p = &a; 然后 *p = 10，等价于 a = 10", "int (*row)[2] = arr; row[i][j] 就是 arr[i][j]", "row[2][1] 是 6"],
      code: C`
        #include <iostream>
        using namespace std;
        int main() {
            int a = 1, b = 2;
            int *p = &a;
            *p = 10;
            int arr[3][2] = {{1, 2}, {3, 4}, {5, 6}};
            int (*row)[2] = arr;
            cout << a << " " << b << " " << row[2][1] << endl;
            return 0;
        }
      `,
      out: "10 2 6",
      tip: "int (*row)[2] 的括号不能省：省了就变成「2 个指针组成的数组」，类型完全不同。"
    }],

    9: [{
      title: "结构体数组按成绩排序",
      problem: "三个学生 {张三 90, 李四 85, 王五 95}，按成绩从高到低输出。",
      steps: ["定义 struct Student，用数组存三个学生", "比较时比 a[j].score", "交换时整体交换结构体变量"],
      code: C`
        #include <iostream>
        #include <string>
        using namespace std;
        struct Student { string name; int score; };
        int main() {
            Student a[3] = {{"张三", 90}, {"李四", 85}, {"王五", 95}};
            for (int i = 0; i < 2; i++)
                for (int j = 0; j < 2 - i; j++)
                    if (a[j].score < a[j + 1].score) { Student t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
            for (int i = 0; i < 3; i++) cout << a[i].name << ":" << a[i].score << " ";
            cout << endl;
            return 0;
        }
      `,
      out: "王五:95 张三:90 李四:85",
      tip: "交换结构体时用 Student t 整体赋值即可，不需要一个成员一个成员地拷。"
    }],

    10: [{
      title: "字符串统计：字母、数字、空格",
      problem: "统计 \"Hello World 123\" 中字母、数字、空格各多少个。",
      steps: ["用 string 存字符串", "范围 for 逐个取字符", "按字符区间分别计数"],
      code: C`
        #include <iostream>
        #include <string>
        using namespace std;
        int main() {
            string s = "Hello World 123";
            int letter = 0, digit = 0, space = 0;
            for (char c : s) {
                if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) letter++;
                else if (c >= '0' && c <= '9') digit++;
                else if (c == ' ') space++;
            }
            cout << letter << " " << digit << " " << space << endl;
            return 0;
        }
      `,
      out: "10 3 2",
      tip: "判断字母要同时覆盖大小写；用 isalpha/isdigit 也可以，但要 include <cctype>。"
    }],

    11: [{
      title: "值传递 vs 引用传递",
      problem: "两个函数分别用值传递和引用传递把参数改成 100，看外面的变量变不变。",
      steps: ["byValue 改的是副本，a 不变", "byRef 的 x 是 b 的别名，改 x 就是改 b", "输出 1 100"],
      code: C`
        #include <iostream>
        using namespace std;
        void byValue(int x)   { x = 100; }
        void byRef(int &x)    { x = 100; }
        int main() {
            int a = 1, b = 1;
            byValue(a);
            byRef(b);
            cout << a << " " << b << endl;
            return 0;
        }
      `,
      out: "1 100",
      tip: "这是第 5 章最核心的对比。考试问「哪个函数能改实参」，答案永远是用引用或指针的那个。"
    }],

    12: [{
      title: "静态局部变量：只初始化一次",
      problem: "调用三次 counter()，每次返回「这是第几次调用」。",
      steps: ["static int n = 0; 只在第一次进入时初始化", "之后每次调用都沿用上次的值，++n 后返回", "依次得到 1、2、3"],
      code: C`
        #include <iostream>
        using namespace std;
        int counter() { static int n = 0; return ++n; }
        int main() {
            int a = counter();
            int b = counter();
            int c = counter();
            cout << a << " " << b << " " << c << endl;
            return 0;
        }
      `,
      out: "1 2 3",
      tip: "别把三次调用写进同一个 cout 表达式：函数参数的求值顺序不确定，可能输出 3 2 1。分开写才是确定的。"
    }],

    13: [{
      title: "类的设计：封装 + const 成员函数",
      problem: "设计 Rectangle 类，长宽非法（≤0）时设为 1，求面积和周长。",
      steps: ["数据成员放 private", "构造函数里做合法性检查", "area/perimeter 不修改对象，加 const"],
      code: C`
        #include <iostream>
        using namespace std;
        class Rectangle {
            double w, h;
        public:
            Rectangle(double w, double h) : w(w > 0 ? w : 1), h(h > 0 ? h : 1) {}
            double area() const { return w * h; }
            double perimeter() const { return 2 * (w + h); }
        };
        int main() {
            Rectangle r(3, 4);
            cout << r.area() << " " << r.perimeter() << endl;
            return 0;
        }
      `,
      out: "12 14",
      tip: "构造函数参数与成员同名时，用初始化列表 : w(w) 最简洁；函数体里赋值必须写 this->w = w。"
    }],

    14: [{
      title: "构造与析构的顺序",
      problem: "Circle 里有一个 Point 成员，创建对象时输出顺序是什么？",
      steps: ["先构造成员 Point，输出 P", "再构造 Circle 自己，输出 C", "析构时反过来：先 c 后 p"],
      code: C`
        #include <iostream>
        using namespace std;
        class Point {
        public:
            Point()  { cout << "P"; }
            ~Point() { cout << "p"; }
        };
        class Circle {
            Point c;
        public:
            Circle()  { cout << "C"; }
            ~Circle() { cout << "c"; }
        };
        int main() { Circle x; cout << endl; return 0; }
      `,
      out: "PCcp",
      tip: "记法：构造像盖楼（地基→上层），析构像拆楼（上层→地基）。组合、继承都服从这个顺序。"
    }],

    15: [{
      title: "运算符重载：让类支持 + 和 <<",
      problem: "复数 1+2i 加 3+4i，直接 cout << a + b 输出 4+6i。",
      steps: ["重载 + 为成员函数，返回新对象", "重载 << 为友元函数，因为左操作数是 ostream", "返回 os 引用，才能连写"],
      code: C`
        #include <iostream>
        using namespace std;
        class Complex {
            double re, im;
        public:
            Complex(double r = 0, double i = 0) : re(r), im(i) {}
            Complex operator+(const Complex &o) const { return Complex(re + o.re, im + o.im); }
            friend ostream &operator<<(ostream &os, const Complex &c) { return os << c.re << "+" << c.im << "i"; }
        };
        int main() {
            Complex a(1, 2), b(3, 4);
            cout << a + b << endl;
            return 0;
        }
      `,
      out: "4+6i",
      tip: "operator+ 不要修改自己（所以加 const、返回新对象）；operator<< 返回 ostream& 是为了支持 cout << a << b。"
    }],
  };
})();
