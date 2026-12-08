/* 课程装配：把三份课表合并成 COURSE */
(function () {
  const lessons = [].concat(window.LESSONS_A || [], window.LESSONS_B || [], window.LESSONS_C || []);
  const hw = window.HOMEWORK || {};
  const fill = window.FILL || {};
  const deep = window.DEEP || {};
  const demo = window.DEMO || {};
  const outline = window.OUTLINE || {};
  lessons.forEach((l) => {
    if (hw[l.id]) l.homework = hw[l.id];
    if (fill[l.id]) l.fill = fill[l.id];
    if (deep[l.id]) l.deep = deep[l.id];
    if (demo[l.id]) l.demo = demo[l.id];
    if (outline[l.id]) l.outline = outline[l.id];
  });

  window.COURSE = {
    lessons: lessons,
    stages: [
      { id: 1, name: "第 1 章 初识 C++ 程序", color: "#3b82f6", lessons: [1] },
      { id: 2, name: "第 2 章 数据类型与表达式", color: "#8b5cf6", lessons: [2, 3, 4] },
      { id: 3, name: "第 3 章 语句控制结构", color: "#ec4899", lessons: [5, 6] },
      { id: 4, name: "第 4 章 复合类型", color: "#f59e0b", lessons: [7, 8, 9, 10] },
      { id: 5, name: "第 5 章 函数", color: "#10b981", lessons: [11, 12] },
      { id: 6, name: "第 6 章 类", color: "#0ea5e9", lessons: [13, 14, 15] },
      { id: 7, name: "拓展（不在本课考试范围）", color: "#64748b", lessons: [16, 17, 18] }
    ],
    meta: {
      examLessons: 15,
      totalLessons: lessons.length,
      basis: "依据课程大纲（第 1~6 章）整理；练习题参考配套习题集",
      exam: "闭卷 40% + 平时 60%"
    }
  };
})();
