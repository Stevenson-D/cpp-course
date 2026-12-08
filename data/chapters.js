/* 分章小测：每章 5 题，学完一章立刻测 */
(function () {
  window.CHAPTERS = {
    1: [
      { q: "C++ 源程序经过编译后生成的文件是（ ）", options: ["可执行文件 .exe", "目标文件 .obj", "头文件 .h", "工程文件 .sln"], answer: 1, why: "编译生成 .obj，再由链接器生成 .exe。" },
      { q: "一个 C++ 程序有且只有一个（ ）", options: ["头文件", "main 函数", "return 语句", "cout"], answer: 1, why: "main 是唯一入口，程序从它开始、到它结束。" },
      { q: "<code>using namespace std;</code> 的作用是（ ）", options: ["包含头文件", "定义命名空间", "省去写 std:: 前缀", "声明变量"], answer: 2, why: "它把 std 里的名字引入当前作用域，cout 可直接用。" },
      { q: "输出换行并刷新缓冲区，应使用（ ）", options: ["\\n", "endl", "\\t", "flush"], answer: 1, why: "endl 会换行并刷新；'\\n' 只换行不主动刷新。" },
      { q: "下列注释写法正确的是（ ）", options: ["// 单行注释", "/* 注释 */ 可以跨行", "两种都对", "只有 /* */ 对"], answer: 2, why: "// 单行、/* */ 多行都是合法注释。" }
    ],
    2: [
      { q: "在常见 64 位平台，<code>int</code> 占（ ）字节", options: ["1", "2", "4", "8"], answer: 2, why: "int 通常 4 字节，double 8 字节。" },
      { q: "以 0 开头的整数常量 012 表示（ ）", options: ["十进制 12", "八进制 12（十进制 10）", "十六进制 12", "非法"], answer: 1, why: "0 开头是八进制，012 等于十进制 10。" },
      { q: "<code>sizeof('a')</code> 的值是（ ）", options: ["1", "2", "4", "8"], answer: 0, why: "C++ 中字符常量是 char 类型，sizeof 为 1。" },
      { q: "字符串 <code>\"ABC\"</code> 占（ ）字节", options: ["3", "4", "5", "6"], answer: 1, why: "A、B、C 加一个结束符 '\\0'，共 4 字节。" },
      { q: "关于 const，正确的是（ ）", options: ["定义后可以修改", "必须初始化", "只能修饰 int", "不能用于参数"], answer: 1, why: "const 对象定义时必须初始化，之后只读。" }
    ],
    3: [
      { q: "<code>7 / 2</code> 的值是（ ）", options: ["3.5", "3", "4", "编译错误"], answer: 1, why: "整数除法丢弃小数部分。" },
      { q: "<code>-7 % 3</code> 的值是（ ）", options: ["1", "-1", "2", "-2"], answer: 1, why: "余数符号跟随被除数。" },
      { q: "<code>int i=5; cout&lt;&lt;i++;</code> 输出（ ）", options: ["5", "6", "4", "不确定"], answer: 0, why: "后置自增先取值再自增。" },
      { q: "<code>a || (b=5) || (c=3)</code>，a 为 0，则 b、c 为（ ）", options: ["5, 3", "5, 0", "0, 3", "0, 0"], answer: 1, why: "短路：b=5 后表达式为真，c=3 不执行。" },
      { q: "<code>3 &amp; 5</code> 的值是（ ）", options: ["1", "7", "6", "8"], answer: 0, why: "011 & 101 = 001，即 1。" }
    ],
    4: [
      { q: "引用在定义时必须（ ）", options: ["赋初值/初始化", "用 new 分配", "声明为 const", "是全局的"], answer: 0, why: "引用必须初始化，且不能改绑。" },
      { q: "<code>int a[5];</code> 的合法下标是（ ）", options: ["1~5", "0~5", "0~4", "1~4"], answer: 2, why: "下标从 0 开始，到 n-1。" },
      { q: "<code>int (*p)[4]</code> 中 p 是（ ）", options: ["指针数组", "行指针", "函数指针", "二级指针"], answer: 1, why: "它指向含 4 个 int 的一维数组，+1 跨一行。" },
      { q: "结构体指针 p 访问成员 num 的写法是（ ）", options: ["p.num", "*p.num", "p->num", "p&num"], answer: 2, why: "p->num 等价于 (*p).num。" },
      { q: "<code>string s=\"abc\";</code> 求长度用（ ）", options: ["strlen(s)", "s.length()", "sizeof(s)", "s.len()"], answer: 1, why: "string 用 length() 或 size()。" }
    ],
    5: [
      { q: "值传递时，函数内修改参数（ ）", options: ["会改变实参", "不会改变实参", "只改变指针", "编译错误"], answer: 1, why: "值传递操作的是副本。" },
      { q: "想让函数修改实参，可用（ ）", options: ["值传递", "引用或地址传递", "const 引用", "返回值"], answer: 1, why: "引用传递、地址（指针）传递都能改到原变量。" },
      { q: "数组作形参 <code>int a[]</code> 等价于（ ）", options: ["int a", "int *a", "int &a", "int a[10]"], answer: 1, why: "数组会退化为指针，需另传长度。" },
      { q: "递归函数必须有（ ）", options: ["返回值", "出口（终止条件）", "全局变量", "循环"], answer: 1, why: "没有出口会无限递归，导致栈溢出。" },
      { q: "函数默认参数必须（ ）", options: ["从左往右给", "从右往左连续给", "全部给", "随意"], answer: 1, why: "默认参数从右向左连续指定。" }
    ],
    6: [
      { q: "class 中成员的默认访问权限是（ ）", options: ["public", "private", "protected", "friend"], answer: 1, why: "class 默认 private；struct 默认 public。" },
      { q: "构造函数的特点是（ ）", options: ["有返回值", "与类同名且无返回值", "只能有一个", "必须显式调用"], answer: 1, why: "构造函数与类同名、无返回值，可重载。" },
      { q: "拷贝构造函数的参数必须是（ ）", options: ["类名", "类名 &", "类名 *", "void"], answer: 1, why: "必须是引用；通常写 const 类名 &。" },
      { q: "静态成员变量必须在（ ）定义", options: ["类内", "类外", "构造函数内", "main 内"], answer: 1, why: "类内声明、类外定义，否则链接错误。" },
      { q: "不能重载的运算符是（ ）", options: ["+", "==", "<<", "?:"], answer: 3, why: ". :: ?: sizeof .* 不能重载。" }
    ]
  };
})();
