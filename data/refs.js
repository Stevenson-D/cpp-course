/* 参考文献与应用网址
   规则：本站每引入一份外部资料、一个第三方接口或工具，都要在这里登记一条，
   写清「名称 / 出处或版本 / 用在哪 / 链接」。新增条目前后按分组追加，不要删旧条目。 */
window.REFS = [
  {
    title: "课程与教材（内容依据）",
    note: "章节划分、考点权重、题目类型与课后习题编号，均以下面材料为准。",
    items: [
      {
        name: "课程讲义 PPT《计算机高级语言程序设计（C/C++）》第 1~6 章",
        meta: "课程内部资料 · 非公开出版物",
        use: "章节顺序、考点分布、题型与成绩构成",
        url: ""
      },
      {
        name: "李长河 等.《C++ 程序设计（基于 C++11 标准）》",
        meta: "北京：电子工业出版社，2018 · ISBN 978-7-121-34352-0",
        use: "课后习题题号（如 3.13、5.19）、知识点编排顺序",
        url: "https://www.phei.cn/module/goods/wssd_content.jsp?bookid=52723"
      },
      {
        name: "课程配套习题集与作业要求",
        meta: "课程内部资料",
        use: "各章练习清单的题型与题量",
        url: ""
      }
    ]
  },
  {
    title: "语言标准与官方文档",
    note: "讲解语法、标准库行为与编译器差异时的查证来源。",
    items: [
      {
        name: "ISO/IEC 14882:2020（C++20 标准）",
        meta: "国际标准化组织 · 标准正文付费发行",
        use: "语法与语义的最终依据",
        url: "https://isocpp.org/std/the-standard"
      },
      {
        name: "cppreference（中文）",
        meta: "社区维护的标准库参考",
        use: "标准库函数、容器、迭代器的行为与复杂度",
        url: "https://zh.cppreference.com/w/cpp"
      },
      {
        name: "Microsoft Learn · C++ 文档",
        meta: "微软官方文档",
        use: "编译器的实现细节、报错代码含义",
        url: "https://learn.microsoft.com/zh-cn/cpp/"
      },
      {
        name: "C++ Core Guidelines",
        meta: "Bjarne Stroustrup、Herb Sutter 维护",
        use: "「再深入一点」里涉及编码规范的建议",
        url: "https://isocpp.github.io/CppCoreGuidelines/"
      }
    ]
  },
  {
    title: "本站使用的开放接口与服务",
    note: "站点是纯静态页面，下面这些是它唯一会联网的对象；除「AI 问答 → 在线」外都不影响正常使用。",
    items: [
      {
        name: "GitHub Pages",
        meta: "GitHub · 静态托管",
        use: "网站本体与全部页面文件的托管",
        url: "https://docs.github.com/zh/pages"
      },
      {
        name: "GitHub REST API",
        meta: "GitHub · 公开只读接口",
        use: "读取公开留言列表（留言板功能，当前版本未开放）",
        url: "https://docs.github.com/zh/rest"
      },
      {
        name: "Web3Forms",
        meta: "第三方表单转发服务 · 免费额度 250 条/月",
        use: "匿名留言投递到作者邮箱（下一版启用）",
        url: "https://web3forms.com"
      },
      {
        name: "Abacus",
        meta: "第三方计数服务 · 只保存整数计数",
        use: "访问次数与各课阅读量的匿名统计",
        url: "https://abacus.jasoncameron.dev"
      },
      {
        name: "DeepSeek 开放平台",
        meta: "深度求索 · 需自备 API Key",
        use: "「AI 问答 → 在线」模式的回答生成",
        url: "https://platform.deepseek.com"
      }
    ]
  },
  {
    title: "代码核对方式",
    note: "示例代码不是抄来的，是逐段编译运行过才放进来的。",
    items: [
      {
        name: "Microsoft Visual Studio（MSVC 编译器）",
        meta: "微软 · 本地编译环境",
        use: "全部示例代码与例题输出的实际编译运行核对",
        url: "https://visualstudio.microsoft.com/zh-hans/"
      }
    ]
  }
];
