/* 课后习题清单：题号与《C++程序设计（基于 C++11 标准）》配套习题集一致；
   "自拟" 表示按本课知识点补充的同类练习。 */
(function () {
  window.HOMEWORK = {
    1: {
      chapter: "第 1 章 初识 C++ 程序",
      items: [
        { no: "1.5", type: "编程", title: "仿照代码清单 1.2，输入半径计算圆的面积", lv: 2, hint: "面积 = 3.14 × r × r；输入 6.5 应输出 132.665。" },
        { no: "自拟", type: "简答", title: "源程序、目标程序、可执行程序分别是什么？开发要经过哪四步？", lv: 1, hint: "编辑 → 编译(.obj) → 连接(.exe) → 运行。" },
        { no: "自拟", type: "编程", title: "输出个人信息卡（姓名、专业、年龄、一句话）", lv: 1, hint: "四个 cout，每个以 endl 结尾。" },
        { no: "自拟", type: "编程", title: "输入半径和高，求圆柱体体积", lv: 2, hint: "3.14 × r² × h，注意变量用 double。" },
        { no: "自拟", type: "改错", title: "给出三段有错误的 hello 程序，指出并改正", lv: 2, hint: "常见三类：中文标点、漏分号、忘 include。" },
      ]
    },
    2: {
      chapter: "第 2 章 基本数据类型和表达式（前半）",
      items: [
        { no: "2.1", type: "简答", title: "C++ 有哪几种基本数据类型？确定类型有什么作用？", lv: 1, hint: "从存储大小、取值范围、可做的操作三方面答。" },
        { no: "2.2", type: "简答", title: "对象的作用域和生命期分别指什么？", lv: 2, hint: "作用域看名字的可见范围；生命期看内存何时分配与释放。" },
        { no: "2.3", type: "简答", title: "表达式由什么组成？影响表达式求值的因素有哪些？", lv: 1, hint: "运算符、操作数；优先级、结合性、求值次序。" },
        { no: "2.4", type: "简答", title: "什么是左值和右值？", lv: 2, hint: "能不能取地址（&）是判据；左值可写，右值只读。" },
        { no: "自拟", type: "编程", title: "用 sizeof 输出 char/short/int/long long/float/double 的大小", lv: 1, hint: "sizeof 在编译期求值，不会真的运行表达式。" },
        { no: "自拟", type: "判断", title: "0123、0x1A、3.14f、'A'、\"A\" 分别是什么类型、占几字节？", lv: 2, hint: "'A' 占 1 字节，\"A\" 占 2 字节（含 '\\0'）。" },
      ]
    },
    3: {
      chapter: "第 2 章 基本数据类型和表达式（后半）",
      items: [
        { no: "2.5", type: "简答", title: "什么情况下会进行类型转换？转换方式有哪几种？", lv: 2, hint: "混合运算、赋值、函数传参；隐式与显式（强制转换）。" },
        { no: "自拟", type: "求值", title: "设 a=1,b=5,c=2,d=6，求 a+b>c+d 与 a=(b=4)+(c=6)", lv: 2, hint: "关系运算先算，赋值最后；注意赋值表达式的结果是左侧的值。" },
        { no: "自拟", type: "求值", title: "i=(j=3, j+=6, 5+6) 之后 i、j 各是多少？", lv: 2, hint: "逗号从左到右，取最后一个表达式的值。" },
        { no: "自拟", type: "求值", title: "a||(b=5)||(c=3) 执行后 b、c 的值", lv: 2, hint: "短路：左边为真，右边不执行。" },
        { no: "自拟", type: "求值", title: "3&5、3|5、3^5、~5、5<<1 的结果", lv: 2, hint: "先转二进制再按位算，~5 = -6。" },
        { no: "自拟", type: "简答", title: "从低到高写出常见运算符的优先级顺序", lv: 3, hint: "逗号 < 赋值 < || < && < 关系 < 算术 < ! 。" },
      ]
    },
    4: {
      chapter: "第 2 章 基本数据类型和表达式（综合）",
      items: [
        { no: "自拟", type: "求值", title: "计算 10.0f + 1/2*(2.5+7.5)*4，并说明每一步的类型", lv: 2, hint: "关键在 1/2 是整数除法，得 0，整项为 0。" },
        { no: "自拟", type: "改错", title: "int a=5,b=2; double r=a/b; 为什么得不到 2.5？改两种写法", lv: 1, hint: "(double)a/b 或 a*1.0/b。" },
        { no: "自拟", type: "简答", title: "什么是溢出？int 存 13! 会怎样？怎么避免？", lv: 2, hint: "改用 long long 或 double；注意有符号溢出实际是未定义行为。" },
        { no: "自拟", type: "编程", title: "输入三门课成绩，输出平均分（保留 2 位小数）", lv: 1, hint: "(a+b+c)/3.0 加 fixed + setprecision(2)。" },
        { no: "自拟", type: "判断", title: "判断：double d = (double)(7/2); 的结果是 3.5", lv: 2, hint: "错，先算整数除法得 3，再转成 3.0。" },
      ]
    },
    5: {
      chapter: "第 3 章 语句控制结构（分支）",
      items: [
        { no: "3.1", type: "简答", title: "什么是语句块？", lv: 1, hint: "花括号括起来的语句序列，构成一个作用域。" },
        { no: "3.2", type: "简答", title: "嵌套 if 中悬垂 else 的匹配原则是什么？", lv: 2, hint: "最近匹配：else 属于离它最近、尚未配对的 if。" },
        { no: "3.4", type: "改错", title: "给出若干语句片段，判断是否存在语法或语义错误并改正", lv: 3, hint: "重点看：if 后多分号、switch 用浮点、赋值当比较。" },
        { no: "自拟", type: "编程", title: "判断闰年（能被 4 整除且不能被 100 整除，或能被 400 整除）", lv: 2, hint: "注意括号，逻辑或的两边各是一个完整条件。" },
        { no: "自拟", type: "编程", title: "按 90/80/70/60 分段输出成绩等级，非法输入报错", lv: 2, hint: "条件从严格到宽松，先判 0~100 合法性。" },
        { no: "自拟", type: "编程", title: "输入两个数与运算符，用 switch 实现简易计算器", lv: 2, hint: "除法要判 b == 0；default 处理非法运算符。" },
      ]
    },
    6: {
      chapter: "第 3 章 语句控制结构（循环）",
      items: [
        { no: "3.3", type: "简答", title: "continue 和 break 的相同点与不同点", lv: 2, hint: "都终止当前操作；break 跳出整个循环/switch，continue 只结束本次。" },
        { no: "3.13", type: "编程", title: "用迭代法 x=(x+a/x)/2 求 a 的平方根，误差小于 1e-5", lv: 3, hint: "从 x0=a 开始；比较差值要取绝对值，输出保留 5 位。" },
        { no: "3.14", type: "编程", title: "用 arctan 级数求 π 的近似值，精度 1e-6", lv: 3, hint: "x=1 时 arctan(1)=π/4；每项分子乘 -x²，分母加 2。" },
        { no: "自拟", type: "编程", title: "输出所有三位水仙花数", lv: 2, hint: "百位 n/100，十位 n/10%10，个位 n%10。" },
        { no: "自拟", type: "编程", title: "输出 2~n 之间所有素数并求和", lv: 2, hint: "试除到 √n，用 bool 标志位。" },
        { no: "自拟", type: "编程", title: "百钱买百鸡（公鸡 5、母鸡 3、小鸡 1 元 3 只）", lv: 3, hint: "三重循环 + 两个条件，注意小鸡数量是 3 的倍数。" },
      ]
    },
    7: {
      chapter: "第 4 章 复合类型（引用与数组）",
      items: [
        { no: "4.1", type: "简答", title: "简述指针与引用的区别，引用可以用常指针实现吗？", lv: 3, hint: "别名 vs 实体、能否为空、能否改绑、sizeof 的含义不同。" },
        { no: "4.2", type: "简答", title: "左值引用和右值引用有什么区别？举例说明", lv: 3, hint: "左值引用绑左值；const 左值引用可绑右值；右值引用绑右值（std::move）。" },
        { no: "自拟", type: "编程", title: "数组求最大值、最小值、平均值", lv: 2, hint: "最值初值取 a[0]，别用 0。" },
        { no: "自拟", type: "编程", title: "用冒泡/选择/简单交换三种方法排序 10 个数", lv: 2, hint: "比较三者循环边界与交换次数。" },
        { no: "自拟", type: "编程", title: "二维数组转置并求主对角线之和", lv: 2, hint: "转置 t[j][i]=m[i][j]；对角线是 m[i][i]。" },
        { no: "自拟", type: "判断", title: "int a[5]; sizeof(a) 与 sizeof(&a[0]) 在 64 位下各是多少？", lv: 2, hint: "20 和 8：一个是数组，一个是指针。" },
      ]
    },
    8: {
      chapter: "第 4 章 复合类型（指针）",
      items: [
        { no: "4.3", type: "编程", title: "用对象 a 给出六种定义：整型、指针、二级指针、数组、指针数组、数组指针", lv: 3, hint: "分别是 int a; int *a; int **a; int a[10]; int *a[10]; int (*a)[10];" },
        { no: "4.4", type: "简答", title: "auto 与 decltype 有什么区别？各推导出什么类型", lv: 3, hint: "auto 无法推导引用、会丢 const；decltype 保留引用与 const。" },
        { no: "自拟", type: "编程", title: "用指针写 swap，交换两个整数", lv: 2, hint: "交换 *x 与 *y，不是交换指针本身。" },
        { no: "自拟", type: "判断", title: "const int *p 与 int *const p，分别什么不能改？", lv: 2, hint: "左值右指：const 在 * 左边管值，右边管指针。" },
        { no: "自拟", type: "编程", title: "用行指针 int (*p)[4] 遍历二维数组", lv: 3, hint: "p[i][j] 等价于 *(*(p+i)+j)。" },
      ]
    },
    9: {
      chapter: "第 4 章 复合类型（枚举与结构体）",
      items: [
        { no: "自拟", type: "编程", title: "定义学生结构体，输入 n 人，输出平均分与最高分学生", lv: 2, hint: "结构体数组 + 循环；比较用 a[i].score。" },
        { no: "自拟", type: "编程", title: "按成绩对结构体数组排序后输出", lv: 2, hint: "交换时整体交换结构体变量。" },
        { no: "自拟", type: "编程", title: "用枚举表示星期，输入 1~7 输出名称", lv: 1, hint: "switch + case MON: 等枚举名。" },
        { no: "自拟", type: "简答", title: "结构体变量能否整体赋值？能否整体输入输出？", lv: 2, hint: "可以整体赋值，不能整体 cin/cout。" },
      ]
    },
    10: {
      chapter: "第 4 章 复合类型（string 与 vector）",
      items: [
        { no: "自拟", type: "编程", title: "统计一行字符串中字母、数字、空格、其它字符的个数", lv: 2, hint: "getline 读整行，遍历字符用范围判断。" },
        { no: "自拟", type: "编程", title: "判断字符串是否回文（双指针）", lv: 2, hint: "i 从头、j 从尾，相等就向中间靠。" },
        { no: "自拟", type: "编程", title: "读入若干整数存入 vector，排序后去重输出", lv: 2, hint: "先 sort，再跳过与前一个相同的元素。" },
        { no: "自拟", type: "简答", title: "string 与 char 数组有什么区别？各适合什么场景", lv: 2, hint: "长度可变、自动管理、可直接比较拼接。" },
      ]
    },
    11: {
      chapter: "第 5 章 函数（基础与参数）",
      items: [
        { no: "5.6", type: "判断", title: "四个 swap 版本（值、指针、引用）哪些能真正交换", lv: 3, hint: "只有指针版和引用版有效；值传递改的是副本。" },
        { no: "5.7", type: "选择", title: "已知 int f(int,int=0,double=0.0)，哪个函数能与它重载", lv: 2, hint: "看参数个数/类型是否不同；返回值不同不算重载。" },
        { no: "自拟", type: "编程", title: "写 isPrime 函数，输出 2~200 的素数（每行 10 个）", lv: 2, hint: "函数内试除到 √n，主函数负责计数换行。" },
        { no: "自拟", type: "编程", title: "写 gcd 与 lcm 函数", lv: 2, hint: "辗转相除；lcm = a/gcd*b，先除后乘。" },
        { no: "自拟", type: "简答", title: "值传递、地址传递、引用传递有什么区别", lv: 2, hint: "能否修改实参、是否发生拷贝。" },
      ]
    },
    12: {
      chapter: "第 5 章 函数（作用域、重载与递归）",
      items: [
        { no: "5.8", type: "读程序", title: "给出含局部变量、全局变量与内层作用域的程序，写出输出", lv: 2, hint: "由内向外找名字；:: 访问全局。" },
        { no: "5.19", type: "编程", title: "打印 0~9 这 10 个数字的全排列（递归）", lv: 3, hint: "用一个 bool 数组标记已用数字，递归填位置后回溯。" },
        { no: "自拟", type: "编程", title: "用静态局部变量统计函数被调用的次数", lv: 2, hint: "static int cnt = 0; 只初始化一次。" },
        { no: "自拟", type: "编程", title: "写 power(base, exp=2)，支持默认参数", lv: 1, hint: "默认参数从右往左给。" },
        { no: "自拟", type: "简答", title: "局部变量、全局变量、静态局部变量的初始值分别是什么", lv: 2, hint: "后两者默认 0，普通局部是垃圾值。" },
      ]
    },
    13: {
      chapter: "第 6 章 类（定义、this、友元）",
      items: [
        { no: "6.1", type: "简答", title: "什么是类？它包含哪些要素？", lv: 1, hint: "抽象与封装；数据成员 + 成员函数。" },
        { no: "6.3", type: "编程", title: "定义两个类 X 和 Y：X 含指向 Y 的指针，Y 含 X 类型的对象", lv: 3, hint: "需要前向声明 class X; 再定义 Y。" },
        { no: "自拟", type: "编程", title: "设计 Rectangle 类：私有长宽、面积周长、非法参数处理", lv: 2, hint: "构造函数里检查，成员函数加 const。" },
        { no: "自拟", type: "编程", title: "定义 Point 类，用友元函数求两点距离", lv: 3, hint: "friend 声明在类内，定义在类外。" },
        { no: "自拟", type: "简答", title: "this 指针是什么？const 成员函数有什么限制", lv: 2, hint: "this 是指向当前对象的指针常量；const 函数不能改成员。" },
      ]
    },
    14: {
      chapter: "第 6 章 类（构造、析构与拷贝）",
      items: [
        { no: "6.2", type: "简答", title: "构造函数和析构函数在语法和功能上有什么特点与不同", lv: 2, hint: "同名/无返回值/可重载 vs 唯一/无参/自动调用；顺序相反。" },
        { no: "6.5", type: "编程", title: "编写 Person 类：默认构造、拷贝构造、重载赋值运算符", lv: 3, hint: "拷贝构造参数必须是 const Person&；赋值要判断自赋值并返回 *this。" },
        { no: "自拟", type: "编程", title: "定义含对象成员的类，打印构造/析构顺序", lv: 2, hint: "构造：成员先于自己；析构相反。" },
        { no: "自拟", type: "简答", title: "为什么 const 成员和引用成员必须用初始化列表", lv: 2, hint: "它们在函数体执行前就必须有初值，函数体里只能赋值不能初始化。" },
      ]
    },
    15: {
      chapter: "第 6 章 类（静态成员与运算符重载）",
      items: [
        { no: "6.4", type: "设计", title: "从 Book、Date、Employee、Vehicle 中选一个，设计数据成员与构造函数", lv: 2, hint: "开放性设计题，说清每个成员的用途与初始化方式。" },
        { no: "自拟", type: "编程", title: "实现 Complex 类，重载 +、==、<<", lv: 3, hint: "<< 写成友元并返回 ostream&，才能连写。" },
        { no: "自拟", type: "编程", title: "用静态成员统计当前存活的 Widget 对象个数", lv: 2, hint: "构造 ++、析构 --；类外定义 int Widget::total = 0;" },
        { no: "自拟", type: "简答", title: "哪些运算符不能重载？重载有哪些限制", lv: 1, hint: ". :: ?: sizeof .*；不能改优先级、结合性、操作数个数。" },
      ]
    },
    16: {
      chapter: "拓展 · 第 9 章 继承与多态（了解）",
      items: [
        { no: "自拟", type: "编程", title: "Student 基类 + Graduate 派生类，重写 print", lv: 2, hint: "派生类 print 里先调 Student::print()。" },
        { no: "自拟", type: "编程", title: "Shape 抽象类，Circle/Rectangle 实现 area()", lv: 2, hint: "纯虚函数 = 0，基类指针遍历。" },
        { no: "自拟", type: "实验", title: "对比有/无 virtual 时基类指针调用的输出", lv: 2, hint: "没有 virtual 是静态绑定，调用基类版本。" },
      ]
    },
    17: {
      chapter: "拓展 · 第 9 章 继承与多态（了解）",
      items: [
        { no: "自拟", type: "实验", title: "对比虚析构与非虚析构时 delete 基类指针的输出", lv: 2, hint: "非虚析构只析构基类部分。" },
        { no: "自拟", type: "编程", title: "用基类指针数组存放 Dog/Cat，遍历调用 speak", lv: 2, hint: "三条件：继承、重写、基类指针/引用。" },
      ]
    },
    18: {
      chapter: "拓展 · 第 10 章 简单输入输出（了解）",
      items: [
        { no: "自拟", type: "编程", title: "把学生成绩写入文件，再读出求平均分", lv: 2, hint: "ofstream/ifstream；打开后先 if (!f) 检查。" },
        { no: "自拟", type: "编程", title: "统计文件的行数、单词数、字符数", lv: 2, hint: "getline 逐行，遍历字符找空格。" },
      ]
    }
  };
})();
