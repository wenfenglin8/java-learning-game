"use client"
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";


function Icon({ symbol, className = "", label }) {
  return (
    <span role={label ? "img" : "presentation"} aria-label={label} className={`inline-flex items-center justify-center leading-none ${className}`}>
      {symbol}
    </span>
  );
}

const icons = {
  check: "✅",
  lock: "🔒",
  star: "⭐",
  trophy: "🏆",
  sword: "⚔️",
  brain: "🧠",
  code: "💻",
  flame: "🔥",
  gift: "🎁",
  play: "▶️",
  sparkles: "✨",
  heart: "❤️",
  skull: "💀",
  shield: "🛡️",
  coin: "🪙",
  lightning: "⚡",
  monster: "👾",
  book: "📘",
  goblin: "👺",
  wolf: "🐺",
  dragon: "🐉",
  knight: "🛡️",
  titan: "🗿",
  village: "🏘️",
  forest: "🌲",
  mountain: "⛰️",
  castle: "🏰",
  kingdom: "👑",
};

const mapIcons = {
  1: icons.village,
  2: icons.forest,
  3: icons.mountain,
  4: icons.castle,
  5: icons.kingdom,
};

const questionBank = {
  1: [
    {
      id: "cast-01",
      type: "choice",
      title: "整数除法陷阱",
      prompt: "int a = 5; int b = 2; double c = a / b; c 的值是多少？",
      options: ["2", "2.0", "2.5", "编译错误"],
      answer: "2.0",
      hint: "a / b 先做整数除法，结果是 2，然后再赋值给 double。",
      explanation: "在 Java 中，两个 int 相除仍然得到 int，所以 5 / 2 得到 2；赋值给 double 后变成 2.0。",
      damage: 18,
    },
    {
      id: "cast-02",
      type: "choice",
      title: "double 强制转换",
      prompt: "int a = 5; int b = 2; double c = (double)a / b; c 的值是多少？",
      options: ["2", "2.0", "2.5", "3"],
      answer: "2.5",
      hint: "(double)a 会把 a 先转成 double，然后参与除法。",
      explanation: "只要除法两边有一个操作数是 double，结果就是 double，所以结果是 2.5。",
      damage: 20,
    },
    {
      id: "cast-03",
      type: "choice",
      title: "强制转换优先级",
      prompt: "int a = 3, b = 4, c = 5; double avg = (double)(a + b + c) / 3; avg 是多少？",
      options: ["4", "4.0", "4.5", "12.0"],
      answer: "4.0",
      hint: "先算括号里的总和，再把总和转成 double。",
      explanation: "a+b+c=12，转成 12.0 后除以 3，得到 4.0。",
      damage: 20,
    },
    {
      id: "cast-04",
      type: "choice",
      title: "只转换紧邻项",
      prompt: "int a = 3, b = 4, c = 5; double avg = (double)a + b + c / 3; avg 是多少？",
      options: ["8.0", "8.666...", "4.0", "12.0"],
      answer: "8.0",
      hint: "(double)a 只转换 a；c / 3 仍然是整数除法。",
      explanation: "(double)a=3.0，c/3=5/3=1，所以 avg=3.0+4+1=8.0。",
      damage: 24,
    },
    {
      id: "cast-05",
      type: "choice",
      title: "四舍五入魔法",
      prompt: "double x = 6.7; int y = (int)(x + 0.5); y 是多少？",
      options: ["6", "7", "6.5", "编译错误"],
      answer: "7",
      hint: "先加 0.5，再截断小数部分。",
      explanation: "6.7 + 0.5 = 7.2，强制转换为 int 后截断为 7。",
      damage: 22,
    },
  ],
  2: [
    {
      id: "logic-01",
      type: "choice",
      title: "逻辑门守卫",
      prompt: "如果 x = 7，表达式 x > 5 && x < 10 的结果是什么？",
      options: ["true", "false", "7", "编译错误"],
      answer: "true",
      hint: "&& 表示两个条件都要成立。",
      explanation: "7 > 5 成立，7 < 10 也成立，所以整体为 true。",
      damage: 18,
    },
    {
      id: "logic-02",
      type: "choice",
      title: "或者之门",
      prompt: "boolean r = false || true; r 的值是什么？",
      options: ["true", "false", "0", "1"],
      answer: "true",
      hint: "|| 只要有一个为 true，结果就是 true。",
      explanation: "false || true 的结果是 true。",
      damage: 18,
    },
    {
      id: "logic-03",
      type: "choice",
      title: "De Morgan 入门",
      prompt: "!(a && b) 等价于哪一个？",
      options: ["!a && !b", "!a || !b", "a || b", "a && b"],
      answer: "!a || !b",
      hint: "括号外取反时，&& 会变成 ||。",
      explanation: "De Morgan 定律：!(a && b) 等价于 !a || !b。",
      damage: 24,
    },
    {
      id: "logic-04",
      type: "choice",
      title: "否定魔法",
      prompt: "boolean ok = !false; ok 的值是什么？",
      options: ["true", "false", "0", "编译错误"],
      answer: "true",
      hint: "! 会把 true 和 false 反过来。",
      explanation: "!false 的结果是 true，所以 ok 的值是 true。",
      damage: 16,
    },
    {
      id: "logic-05",
      type: "choice",
      title: "条件分支入口",
      prompt: "if (score >= 60) 表示什么？",
      options: ["score 小于 60 时执行", "score 大于等于 60 时执行", "永远执行", "永远不执行"],
      answer: "score 大于等于 60 时执行",
      hint: ">= 表示大于或等于。",
      explanation: "score >= 60 成立时，if 里的代码才会执行。",
      damage: 18,
    },
  ],
  3: [
    {
      id: "loop-01",
      type: "choice",
      title: "循环次数挑战",
      prompt: "for (int i = 0; i < 3; i++) 会执行几次？",
      options: ["0", "2", "3", "4"],
      answer: "3",
      hint: "i 的值依次是 0, 1, 2。",
      explanation: "i=0,1,2 时条件成立；i=3 时停止，所以执行 3 次。",
      damage: 20,
    },
    {
      id: "loop-02",
      type: "choice",
      title: "倒计时火箭",
      prompt: "for (int i = 5; i > 0; i--) 最后一次执行时 i 是多少？",
      options: ["0", "1", "5", "-1"],
      answer: "1",
      hint: "条件是 i > 0。",
      explanation: "i=1 时仍然满足 i>0；执行后 i-- 变成 0，下一轮停止。",
      damage: 22,
    },
    {
      id: "loop-03",
      type: "choice",
      title: "while 条件门",
      prompt: "int i = 0; while (i < 2) { i++; } 循环结束后 i 是多少？",
      options: ["0", "1", "2", "3"],
      answer: "2",
      hint: "i 从 0 开始，每次循环加 1，直到不小于 2。",
      explanation: "i=0 和 i=1 时循环执行；第二次执行后 i 变成 2，条件不成立后停止。",
      damage: 22,
    },
    {
      id: "loop-04",
      type: "choice",
      title: "循环变量更新",
      prompt: "for (int i = 1; i <= 5; i += 2) 中，i 会依次是多少？",
      options: ["1,2,3,4,5", "1,3,5", "2,4", "1,3,5,7"],
      answer: "1,3,5",
      hint: "i += 2 表示每次加 2。",
      explanation: "i 从 1 开始，每次加 2，满足 i<=5 的值是 1、3、5。",
      damage: 20,
    },
    {
      id: "loop-05",
      type: "choice",
      title: "求和小试炼",
      prompt: "int sum = 0; for (int i = 1; i <= 3; i++) sum += i; sum 是多少？",
      options: ["3", "4", "6", "7"],
      answer: "6",
      hint: "sum 会依次加上 1、2、3。",
      explanation: "sum = 1 + 2 + 3 = 6。",
      damage: 22,
    },
  ],
  4: [
    {
      id: "array-01",
      type: "choice",
      title: "数组索引挑战",
      prompt: "int[] nums = {10, 20, 30}; nums[1] 的值是多少？",
      options: ["10", "20", "30", "1"],
      answer: "20",
      hint: "数组索引从 0 开始。",
      explanation: "nums[0] 是 10，nums[1] 是 20，nums[2] 是 30。",
      damage: 18,
    },
    {
      id: "array-02",
      type: "choice",
      title: "数组长度判断",
      prompt: "double[] scores = new double[10]; scores.length 是多少？",
      options: ["9", "10", "11", "0"],
      answer: "10",
      hint: "length 表示数组元素个数。",
      explanation: "new double[10] 创建了长度为 10 的数组，索引范围是 0 到 9。",
      damage: 18,
    },
    {
      id: "array-03",
      type: "choice",
      title: "二维数组定位",
      prompt: "int[][] grid = {{1, 2, 3}, {4, 5, 6}}; grid[1][2] 是多少？",
      options: ["3", "4", "5", "6"],
      answer: "6",
      hint: "先选第 1 行，再选第 2 列。",
      explanation: "grid[1] 是 {4, 5, 6}，所以 grid[1][2] 是 6。",
      damage: 22,
    },
    {
      id: "array-04",
      type: "choice",
      title: "ArrayList 访问",
      prompt: "ArrayList<String> list = new ArrayList<>(); list.add(\"A\"); list.add(\"B\"); list.get(1) 是什么？",
      options: ["A", "B", "1", "报错"],
      answer: "B",
      hint: "ArrayList 的索引也从 0 开始。",
      explanation: "list.get(0) 是 \"A\"，list.get(1) 是 \"B\"。",
      damage: 20,
    },
    {
      id: "array-05",
      type: "choice",
      title: "String 方法",
      prompt: "String word = \"Java\"; word.length() 的值是多少？",
      options: ["3", "4", "5", "0"],
      answer: "4",
      hint: "数一数字符串里有几个字符。",
      explanation: "\"Java\" 有 J、a、v、a 四个字符，所以 length() 返回 4。",
      damage: 18,
    },
  ],
  5: [
    {
      id: "method-01",
      type: "choice",
      title: "方法调用",
      prompt: "下面哪个写法是在调用方法 myMethod？",
      options: ["myMethod;", "myMethod()", "void myMethod", "class myMethod"],
      answer: "myMethod()",
      hint: "调用方法时要写方法名和括号。",
      explanation: "myMethod() 表示调用这个方法；如果是完整语句，通常写 myMethod();。",
      damage: 16,
    },
    {
      id: "method-02",
      type: "choice",
      title: "参数识别",
      prompt: "void greet(String name) 中，name 是什么？",
      options: ["方法名", "参数", "返回值", "类名"],
      answer: "参数",
      hint: "括号里的变量用于接收传入的数据。",
      explanation: "name 是 greet 方法的参数，调用方法时可以把一个字符串传进去。",
      damage: 18,
    },
    {
      id: "method-03",
      type: "choice",
      title: "返回值判断",
      prompt: "int add(int a, int b) { return a + b; } 这个方法的返回类型是什么？",
      options: ["void", "int", "double", "String"],
      answer: "int",
      hint: "方法名前面的类型就是返回类型。",
      explanation: "add 前面写的是 int，所以这个方法需要返回一个整数。",
      damage: 20,
    },
    {
      id: "method-04",
      type: "choice",
      title: "类和对象",
      prompt: "在 Java 中，class 更像是什么？",
      options: ["对象的蓝图", "循环次数", "数组索引", "注释内容"],
      answer: "对象的蓝图",
      hint: "类描述对象有什么属性和方法。",
      explanation: "class 定义一种对象的模板，比如 Student 类可以用来创建具体的学生对象。",
      damage: 20,
    },
    {
      id: "method-05",
      type: "choice",
      title: "继承关键字",
      prompt: "Java 中子类继承父类使用哪个关键字？",
      options: ["extends", "implements", "private", "return"],
      answer: "extends",
      hint: "课程里提到继承语法使用 extends。",
      explanation: "class Dog extends Animal 表示 Dog 是 Animal 的子类，可以继承父类的属性和方法。",
      damage: 22,
    },
  ],
};

const worlds = [
  {
    id: 1,
    title: "变量营地：Java 基础魔法",
    mapTitle: "变量营地：Java基础魔法",
    place: "变量营地",
    topic: "Java 基础魔法",
    subtitle: "类型转换、注释、表达式",
    level: "L1-L2",
    icon: icons.goblin,
    color: "from-blue-50 to-indigo-50",
    boss: { name: "Casting Goblin", title: "类型转换哥布林", maxHp: 120, attack: 12 },
    missions: [
      { name: "类型转换迷宫", skill: "int / double / casting", xp: 30, done: true },
      { name: "四舍五入挑战", skill: "(int)(x + 0.5)", xp: 25, done: true },
      { name: "注释清理任务", skill: "// 与 /* */", xp: 15, done: false },
    ],
  },
  {
    id: 2,
    title: "判断港湾：条件判断",
    mapTitle: "判断港湾：条件判断",
    place: "判断港湾",
    topic: "条件判断",
    subtitle: "boolean、逻辑运算、if / else、De Morgan",
    level: "L3-L4",
    icon: icons.wolf,
    color: "from-green-50 to-emerald-50",
    boss: { name: "Logic Wolf", title: "逻辑狼王", maxHp: 100, attack: 14 },
    missions: [
      { name: "真假门守卫", skill: "&& / || / !", xp: 30, done: true },
      { name: "If-Else 分支战斗", skill: "路径判断", xp: 35, done: false },
      { name: "De Morgan 解谜", skill: "!(a && b)", xp: 40, done: false },
    ],
  },
  {
    id: 3,
    title: "循环沙盘：重复与算法",
    mapTitle: "循环沙盘：重复与算法",
    place: "循环沙盘",
    topic: "重复与算法",
    subtitle: "while、for、无限循环、求和与计数",
    level: "L5-L6",
    icon: icons.dragon,
    color: "from-orange-50 to-amber-50",
    boss: { name: "Loop Dragon", title: "循环矿山龙", maxHp: 110, attack: 15 },
    missions: [
      { name: "While 生存挑战", skill: "循环条件", xp: 40, done: false },
      { name: "For 倒计时火箭", skill: "init/test/update", xp: 40, done: false },
      { name: "数字拆解工厂", skill: "取整数每一位", xp: 50, done: false },
    ],
  },
  {
    id: 4,
    title: "索引仓库：数据结构",
    mapTitle: "索引仓库：数据结构",
    place: "索引仓库",
    topic: "数据结构",
    subtitle: "数组、二维数组、ArrayList、String",
    level: "L7-L8",
    icon: icons.knight,
    color: "from-purple-50 to-fuchsia-50",
    boss: { name: "Array Knight", title: "数组骑士", maxHp: 100, attack: 16 },
    missions: [
      { name: "数组寻宝", skill: "index / length", xp: 40, done: false },
      { name: "二维地图探索", skill: "row-major / column-major", xp: 55, done: false },
      { name: "String 魔法商店", skill: "substring / indexOf", xp: 35, done: false },
    ],
  },
  {
    id: 5,
    title: "类图工坊：方法与类",
    mapTitle: "类图工坊：方法与类",
    place: "类图工坊",
    topic: "方法与类",
    subtitle: "method、scope、class、封装、继承",
    level: "L9-L12",
    icon: icons.titan,
    color: "from-rose-50 to-pink-50",
    boss: { name: "OOP Titan", title: "对象王国巨人", maxHp: 130, attack: 18 },
    missions: [
      { name: "Method 技能树", skill: "参数与返回值", xp: 45, done: false },
      { name: "Student 类建造", skill: "class / object", xp: 60, done: false },
      { name: "继承 Boss 战", skill: "extends / super", xp: 80, done: false },
    ],
  },
];

const dailyQuests = [
  { text: "连续答对 3 题", reward: "打开青铜宝箱" },
  { text: "击败 1 个 Boss", reward: "+50 XP" },
  { text: "完成 1 个修 bug 任务", reward: "+1 提示卡" },
];

function getStats(worldList) {
  const all = worldList.flatMap((w) => w.missions);
  const done = all.filter((m) => m.done).length;
  const xp = all.filter((m) => m.done).reduce((sum, m) => sum + m.xp, 0);
  return {
    done,
    total: all.length,
    xp,
    progress: all.length === 0 ? 0 : Math.round((done / all.length) * 100),
  };
}

function levelFromXp(xp) {
  return Math.floor(xp / 100) + 1;
}

function xpToNextLevel(xp) {
  return 100 - (xp % 100);
}

function runSelfTests() {
  const stats = getStats(worlds);
  console.assert(worlds.length === 5, "Expected 5 learning worlds");
  console.assert(stats.total === 15, "Expected 15 missions in total");
  console.assert(stats.done === 3, "Expected 3 completed missions");
  console.assert(Object.values(questionBank).every((questions) => questions.length === 5), "Each world should have 5 questions");
  console.assert(levelFromXp(0) === 1, "0 XP should be level 1");
  console.assert(levelFromXp(100) === 2, "100 XP should be level 2");
  console.assert(xpToNextLevel(85) === 15, "85 XP should need 15 XP to next level");
}

runSelfTests();

export default function JavaLearningGameApp() {
  const [selectedWorld, setSelectedWorld] = useState(worlds[0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [battleLog, setBattleLog] = useState("选择答案，然后攻击 Boss！");
  const [player, setPlayer] = useState({ hp: 100, maxHp: 100, xp: 85, coins: 20, streak: 0, chests: 0 });
  const [bossHp, setBossHp] = useState(worlds[0].boss.maxHp);
  const [defeatedBosses, setDefeatedBosses] = useState([]);
  const [activePage, setActivePage] = useState("battle");

  const stats = useMemo(() => getStats(worlds), []);
  const questions = questionBank[selectedWorld.id] || [];
  const question = questions[questionIndex % questions.length];
  const isCorrect = selectedAnswer === question?.answer;
  const playerLevel = levelFromXp(player.xp);
  const xpNext = xpToNextLevel(player.xp);
  const bossDefeated = bossHp <= 0;
  const playerDefeated = player.hp <= 0;

  function chooseWorld(world, locked, goBattle = true) {
    if (locked) return;
    setSelectedWorld(world);
    setQuestionIndex(0);
    setSelectedAnswer("");
    setShowResult(false);
    setLastResult(null);
    setBattleLog(`你进入了 ${world.title}，${world.boss.title} 出现了！`);
    setBossHp(world.boss.maxHp);
    setPlayer((p) => ({ ...p, hp: p.maxHp, streak: 0 }));
    if (goBattle) setActivePage("battle");
  }

  function startDailyQuest(questIndex) {
    if (questIndex === 0) {
      chooseWorld(selectedWorld, false, true);
      setBattleLog("每日任务：连续答对 3 题，赢取青铜宝箱！");
    } else if (questIndex === 1) {
      chooseWorld(selectedWorld, false, true);
      setBattleLog("每日任务：击败当前 Boss，获得 +50 XP！");
    } else {
      chooseWorld(worlds[0], false, true);
      setBattleLog("修 bug 任务暂时用基础题替代：先完成新手村挑战。后续可加入专门的 Bug 修复题型。");
    }
  }

  function submitAttack() {
    if (!selectedAnswer || !question || bossDefeated || playerDefeated) return;

    const wasCorrect = isCorrect;
    setShowResult(true);
    setLastResult(wasCorrect ? "correct" : "wrong");

    if (wasCorrect) {
      const comboBonus = player.streak >= 2 ? 10 : 0;
      const critical = player.streak >= 4;
      const damage = question.damage + comboBonus + (critical ? 15 : 0);
      const newBossHp = Math.max(0, bossHp - damage);
      const gainedXp = critical ? 25 : 15;
      const newStreak = player.streak + 1;
      const chestBonus = newStreak > 0 && newStreak % 3 === 0 ? 1 : 0;

      setBossHp(newBossHp);
      setPlayer((p) => ({
        ...p,
        xp: p.xp + gainedXp,
        coins: p.coins + 3,
        streak: newStreak,
        chests: p.chests + chestBonus,
      }));

      if (newBossHp === 0) {
        setDefeatedBosses((list) => (list.includes(selectedWorld.id) ? list : [...list, selectedWorld.id]));
        setBattleLog(`🏆 暴击成功！你击败了 ${selectedWorld.boss.title}，获得 Boss 宝箱！`);
        setPlayer((p) => ({ ...p, xp: p.xp + 50, coins: p.coins + 20, chests: p.chests + 1 }));
      } else if (critical) {
        setBattleLog(`⚡ 暴击！造成 ${damage} 伤害，获得 ${gainedXp} XP。${question.explanation}`);
      } else if (chestBonus) {
        setBattleLog(`🔥 三连击！造成 ${damage} 伤害，获得一个宝箱。${question.explanation}`);
      } else {
        setBattleLog(`✅ 攻击成功！造成 ${damage} 伤害。${question.explanation}`);
      }

      if (newBossHp > 0) {
        setQuestionIndex((i) => (i + 1) % questions.length);
        setSelectedAnswer("");
      }
    } else {
      const newHp = Math.max(0, player.hp - selectedWorld.boss.attack);
      setPlayer((p) => ({ ...p, hp: newHp, streak: 0 }));
      setBattleLog(`💥 Boss 反击！你受到 ${selectedWorld.boss.attack} 点伤害。提示：${question.hint}`);

      if (newHp > 0) {
        setQuestionIndex((i) => (i + 1) % questions.length);
        setSelectedAnswer("");
      }
    }
  }

  function nextQuestion() {
    setQuestionIndex((i) => (i + 1) % questions.length);
    setSelectedAnswer("");
    setShowResult(false);
    setLastResult(null);
    if (!bossDefeated && !playerDefeated) setBattleLog("已换到下一题，继续攻击！");
  }

  function resetBattle() {
    setBossHp(selectedWorld.boss.maxHp);
    setSelectedAnswer("");
    setShowResult(false);
    setLastResult(null);
    setQuestionIndex(0);
    setPlayer((p) => ({ ...p, hp: p.maxHp, streak: 0 }));
    setBattleLog(`战斗重开：${selectedWorld.boss.title} 再次出现！`);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Icon symbol={icons.sparkles} className="text-2xl" label="sparkles" />
                <Badge className="rounded-full">Java Adventure RPG</Badge>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">Java 冒险岛：打怪升级学编程</h1>
              <p className="mt-2 text-slate-600">答题就是攻击，错题会被反击；连续答对触发连击和暴击，击败 Boss 解锁奖励。</p>
            </div>
            <div className="grid min-w-80 grid-cols-4 gap-3 text-center">
              <Card className="rounded-2xl"><CardContent className="p-4"><div className="text-2xl font-bold">Lv.{playerLevel}</div><div className="text-xs text-slate-500">等级</div></CardContent></Card>
              <Card className="rounded-2xl"><CardContent className="p-4"><div className="text-2xl font-bold">{player.xp}</div><div className="text-xs text-slate-500">XP</div></CardContent></Card>
              <Card className="rounded-2xl"><CardContent className="p-4"><div className="text-2xl font-bold">{player.coins}</div><div className="text-xs text-slate-500">金币</div></CardContent></Card>
              <Card className="rounded-2xl"><CardContent className="p-4"><div className="text-2xl font-bold">{player.chests}</div><div className="text-xs text-slate-500">宝箱</div></CardContent></Card>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <div className="mb-2 flex justify-between text-sm"><span>课程总进度</span><span>{stats.done}/{stats.total} 任务</span></div>
              <Progress value={stats.progress} />
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm"><span>距离下一级</span><span>还需 {xpNext} XP</span></div>
              <Progress value={player.xp % 100} />
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          <div className="grid w-full grid-cols-4 rounded-2xl bg-white p-1 shadow-sm">
            {[
              { key: "battle", label: "Boss 战斗" },
              { key: "map", label: "世界地图" },
              { key: "quests", label: "每日任务" },
              { key: "teacher", label: "教师后台" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setActivePage(item.key)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activePage === item.key ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activePage === "battle" && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="text-2xl font-bold">Boss 闯关</h2>
              <p className="mt-2 text-sm text-slate-600">每个 Boss 对应一个 Java 主题，下面有 5 道挑战题。选择 Boss 或题目后，在下方开始战斗。</p>
            </div>

            <div className="grid gap-5 lg:grid-cols-5">
              {worlds.map((world) => {
                const bossQuestions = questionBank[world.id] || [];
                const activeBoss = selectedWorld.id === world.id;
                return (
                  <motion.div key={world.id} whileHover={{ y: -4 }}>
                    <Card
                      role="button"
                      tabIndex={0}
                      onClick={() => chooseWorld(world, false, true)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") chooseWorld(world, false, true);
                      }}
                      className={`h-full cursor-pointer rounded-3xl bg-gradient-to-br ${world.color} shadow-sm ${activeBoss ? "ring-2 ring-slate-900" : ""}`}
                    >
                      <CardContent className="p-5">
                        <div className="mb-4 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              chooseWorld(world, false, true);
                            }}
                            className="rounded-2xl bg-white p-3 text-2xl shadow-sm transition hover:scale-105"
                            aria-label={`选择 ${world.boss.title}`}
                          >
                            <Icon symbol={world.icon} label={world.title} />
                          </button>
                          <Badge>{defeatedBosses.includes(world.id) ? "已击败" : `${bossQuestions.length} 题`}</Badge>
                        </div>
                        <h3 className="font-bold">{world.boss.title}</h3>
                        <p className="mt-2 min-h-12 text-sm text-slate-600">{world.title}</p>
                        <div className="mt-4 rounded-2xl bg-white/70 p-3 text-xs">
                          <div className="mb-1 font-semibold"><Icon symbol={icons.monster} /> HP：{world.boss.maxHp}</div>
                          <div>攻击：{world.boss.attack} 点</div>
                        </div>
                        <Button
                          className="mt-4 w-full rounded-2xl"
                          onClick={(e) => {
                            e.stopPropagation();
                            chooseWorld(world, false, true);
                          }}
                        >
                          <Icon symbol={icons.sword} className="mr-2" /> 挑战 Boss
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <Card className="rounded-3xl bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <Badge className="mb-2">{selectedWorld.title}</Badge>
                    <h2 className="text-2xl font-bold">{question.title}</h2>
                    <p className="mt-1 text-sm text-slate-500">题目 {questionIndex + 1} / {questions.length} · Boss：{selectedWorld.boss.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="rounded-2xl" variant="outline" onClick={nextQuestion}>换一题</Button>
                    <Button className="rounded-2xl" variant="outline" onClick={resetBattle}>重开战斗</Button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-red-50 p-4">
                    <div className="mb-2 flex justify-between text-sm font-semibold"><span><Icon symbol={icons.monster} /> {selectedWorld.boss.title}</span><span>{bossHp}/{selectedWorld.boss.maxHp} HP</span></div>
                    <Progress value={(bossHp / selectedWorld.boss.maxHp) * 100} />
                  </div>
                  <div className="rounded-2xl bg-green-50 p-4">
                    <div className="mb-2 flex justify-between text-sm font-semibold"><span><Icon symbol={icons.heart} /> Java 勇者</span><span>{player.hp}/{player.maxHp} HP</span></div>
                    <Progress value={(player.hp / player.maxHp) * 100} />
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-slate-100 p-5 font-mono text-sm">{question.prompt}</div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {question.options.map((option) => (
                    <Button key={option} variant={selectedAnswer === option ? "default" : "outline"} className="h-14 rounded-2xl text-base" onClick={() => { setSelectedAnswer(option); setShowResult(false); }} disabled={bossDefeated || playerDefeated}>
                      {option}
                    </Button>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button className="rounded-2xl" onClick={submitAttack} disabled={!selectedAnswer || bossDefeated || playerDefeated}>
                    <Icon symbol={icons.sword} className="mr-2" /> 攻击 Boss
                  </Button>
                  <Badge variant="secondary" className="rounded-full px-3 py-1">连击：{player.streak}</Badge>
                  {player.streak >= 3 && <Badge className="rounded-full px-3 py-1">🔥 连击奖励</Badge>}
                  {player.streak >= 5 && <Badge className="rounded-full px-3 py-1">⚡ 暴击模式</Badge>}
                </div>

                {showResult && (
                  <div className={`mt-5 rounded-2xl p-4 text-sm ${lastResult === "correct" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
                    {battleLog}
                  </div>
                )}
                {!showResult && <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">{battleLog}</div>}
              </CardContent>
            </Card>
          </div>
          )}

          {activePage === "map" && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="text-2xl font-bold">世界地图</h2>
              <p className="mt-2 text-sm text-slate-600">选择一个世界后，可以直接在本页开始挑战，不会跳回 Boss 战斗页。</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-5">
            {worlds.map((world) => {
              const locked = false;
              return (
                <motion.div key={world.id} whileHover={{ y: locked ? 0 : -4 }}>
                  <Card onClick={() => chooseWorld(world, locked, false)} className={`h-full rounded-3xl bg-gradient-to-br ${world.color} shadow-sm ${locked ? "cursor-not-allowed opacity-70" : "cursor-pointer"} ${selectedWorld.id === world.id ? "ring-2 ring-slate-900" : ""}`}>
                    <CardContent className="p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="rounded-2xl bg-white p-3 text-2xl shadow-sm"><Icon symbol={mapIcons[world.id]} label={world.title} /></div>
                        {locked ? <Icon symbol={icons.lock} className="text-xl text-slate-400" label="locked" /> : <Badge>{world.level}</Badge>}
                      </div>
                      <h3 className="font-bold">{world.mapTitle || world.title}</h3>
                      <div className="mt-4 space-y-2">
                        {world.missions.map((m) => (
                          <div key={m.name} className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2 text-xs">
                            <span>{m.name}</span>
                            {m.done ? <Icon symbol={icons.check} label="completed" /> : <Icon symbol={icons.star} className="opacity-50" label="not completed" />}
                          </div>
                        ))}
                      </div>
                      <Button
                        className="mt-4 w-full rounded-2xl"
                        disabled={locked}
                        onClick={(e) => {
                          e.stopPropagation();
                          chooseWorld(world, locked, false);
                        }}
                      >
                        <Icon symbol={icons.sword} className="mr-2" /> 开始挑战
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}            </div>

            <Card className="rounded-3xl bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <Badge className="mb-2">地图挑战：{selectedWorld.title}</Badge>
                    <h2 className="text-2xl font-bold">{question.title}</h2>
                    <p className="mt-1 text-sm text-slate-500">题目 {questionIndex + 1} / {questions.length} · Boss：{selectedWorld.boss.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="rounded-2xl" variant="outline" onClick={nextQuestion}>换一题</Button>
                    <Button className="rounded-2xl" variant="outline" onClick={resetBattle}>重开本关</Button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-red-50 p-4">
                    <div className="mb-2 flex justify-between text-sm font-semibold"><span><Icon symbol={icons.monster} /> {selectedWorld.boss.title}</span><span>{bossHp}/{selectedWorld.boss.maxHp} HP</span></div>
                    <Progress value={(bossHp / selectedWorld.boss.maxHp) * 100} />
                  </div>
                  <div className="rounded-2xl bg-green-50 p-4">
                    <div className="mb-2 flex justify-between text-sm font-semibold"><span><Icon symbol={icons.heart} /> Java 勇者</span><span>{player.hp}/{player.maxHp} HP</span></div>
                    <Progress value={(player.hp / player.maxHp) * 100} />
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-slate-100 p-5 font-mono text-sm">{question.prompt}</div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {question.options.map((option) => (
                    <Button key={option} variant={selectedAnswer === option ? "default" : "outline"} className="h-14 rounded-2xl text-base" onClick={() => { setSelectedAnswer(option); setShowResult(false); }} disabled={bossDefeated || playerDefeated}>
                      {option}
                    </Button>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button className="rounded-2xl" onClick={submitAttack} disabled={!selectedAnswer || bossDefeated || playerDefeated}>
                    <Icon symbol={icons.sword} className="mr-2" /> 在地图中攻击
                  </Button>
                  <Badge variant="secondary" className="rounded-full px-3 py-1">连击：{player.streak}</Badge>
                </div>

                <div className={`mt-5 rounded-2xl p-4 text-sm ${showResult ? (lastResult === "correct" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800") : "bg-slate-50 text-slate-600"}`}>
                  {battleLog}
                </div>
              </CardContent>
            </Card>
          </div>
          )}

          {activePage === "quests" && (
          <div className="grid gap-5 md:grid-cols-3">
            {dailyQuests.map((q, index) => (
              <Card key={q.text} className="rounded-3xl bg-white shadow-sm">
                <CardContent className="p-6">
                  <Icon symbol={icons.gift} className="mb-4 text-3xl" label="gift" />
                  <h3 className="font-bold">{q.text}</h3>
                  <p className="mt-2 text-sm text-slate-500">奖励：{q.reward}</p>
                  <Button className="mt-5 w-full rounded-2xl" onClick={() => startDailyQuest(index)}>去完成</Button>
                </CardContent>
              </Card>
            ))}
          </div>
          )}

          {activePage === "teacher" && (
          <div>
            <Card className="rounded-3xl bg-white shadow-sm">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold">教师后台设计</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-4">
                  {[
                    { label: "学生进度", value: 82 },
                    { label: "错题统计", value: 34 },
                    { label: "关卡完成率", value: 68 },
                    { label: "Boss击败率", value: 45 },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl bg-slate-50 p-5">
                      <div className="text-3xl font-bold">{item.value}%</div>
                      <div className="mt-2 text-sm text-slate-500">{item.label}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm text-slate-600">教师可以查看每个学生在哪类 Boss 战中失败最多，从而判断薄弱知识点：类型转换、if/else、for/while、数组索引、方法参数、类与继承。</p>
              </CardContent>
            </Card>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
