import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';

import { 

  ChevronRight, 

  ChevronLeft, 

  Star, 

  Terminal, 

  Cpu, 

  Search, 

  ArrowRight,

  Code,

  Box,

  Layout,

  Copy,

  Check,

  Database,

  Layers,

  Hash,

  Activity,

  Zap,

  Monitor,

  BookOpen,

  Grid,

  AlertTriangle,

  Info,

  Clock,

  Github,

  Users

} from 'lucide-react';



// --- KaTeX 动态加载 Hook ---

const useKaTeX = () => {

  const [status, setStatus] = useState('loading'); 



  useEffect(() => {

    if (window.katex) {

      setStatus('ready');

      return;

    }



    const loadKaTeX = async () => {

      try {

        const link = document.createElement('link');

        link.rel = 'stylesheet';

        link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';

        link.crossOrigin = 'anonymous';

        document.head.appendChild(link);



        const script = document.createElement('script');

        script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js';

        script.crossOrigin = 'anonymous';

        

        script.onload = () => setStatus('ready');

        script.onerror = () => setStatus('error');

        

        document.head.appendChild(script);

      } catch (e) {

        setStatus('error');

      }

    };



    loadKaTeX();

    const timer = setTimeout(() => {

      if (!window.katex) setStatus('error');

    }, 3000);

    return () => clearTimeout(timer);

  }, []);



  return status;

};



// --- RichText 组件 (混合解析 Markdown + LaTeX) ---

const RichText = ({ text }) => {

  const katexStatus = useKaTeX();

  

  if (!text) return null;

  if (katexStatus === 'loading') return <span className="text-gray-400 text-xs animate-pulse font-mono">Loading content...</span>;



  // 1. 分割 LaTeX 公式

  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g);

  

  return (

    <span className="leading-relaxed text-gray-700">

      {parts.map((part, index) => {

        // 处理 LaTeX 块级公式

        if (part.startsWith('$$') && part.endsWith('$$')) {

          const raw = part.slice(2, -2);

          if (katexStatus === 'ready' && window.katex) {

            try {

              const html = window.katex.renderToString(raw, { displayMode: true, throwOnError: false });

              return <div key={index} className="my-6 overflow-x-auto py-2 flex justify-center" dangerouslySetInnerHTML={{ __html: html }} />;

            } catch (e) {}

          }

          return (

             <div key={index} className="my-4 p-4 bg-gray-50 border border-gray-100 rounded-lg font-serif italic text-center text-gray-600 overflow-x-auto">

               {raw}

             </div>

          );

        } 

        // 处理 LaTeX 行内公式

        else if (part.startsWith('$') && part.endsWith('$')) {

          const raw = part.slice(1, -1);

          if (katexStatus === 'ready' && window.katex) {

            try {

              const html = window.katex.renderToString(raw, { displayMode: false, throwOnError: false });

              return <span key={index} className="mx-1" dangerouslySetInnerHTML={{ __html: html }} />;

            } catch (e) {}

          }

          return <span key={index} className="bg-gray-100 px-1.5 py-0.5 rounded font-serif italic text-gray-800 text-sm mx-0.5">{raw}</span>;

        }

        

        // 处理普通文本中的 Markdown 语法

        let processedHtml = part

          .replace(/</g, "&lt;").replace(/>/g, "&gt;")

          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')

          .replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-pink-600 font-mono px-1.5 py-0.5 rounded text-sm border border-gray-200">$1</code>')

          .replace(/^\s*\*\s+(.*$)/gm, '<li class="flex items-start gap-2 ml-1 my-1"><span class="mt-2 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></span><span>$1</span></li>')

          .replace(/\n/g, '<br/>');



        return <span key={index} dangerouslySetInnerHTML={{__html: processedHtml}} />;

      })}

    </span>

  );

};



// --- 全量数据 ---

const FULL_DATABASE = [

  {

    year: 2014,

    problems: [

      {

        id: '2014-T1', title: '分段函数求值', type: '模拟', stars: 1,

        desc: '编写程序，计算下列分段函数 $y=f(x)$ 的值。\n根据输入的一个实数 $x$，按照以下公式计算 $y$：\n$$y = \\begin{cases} \\frac{\\sqrt{x} + e^x}{5x + 5} & (x > 0) \\\\ \\left[ \\frac{2}{3} + \\sin(60^\\circ) \\right] \\times |x| & (x \\le 0) \\end{cases}$$',

        input: '输入包含一个实数 $x$。',

        output: '输出一个实数 $y$，表示计算结果。结果保留小数点后 4位 (四舍五入)。',

        s_in: '1', s_out: '0.3718'

      },

      {

        id: '2014-T2', title: '字符串字符排序', type: '字符串处理', stars: 1,

        desc: '从键盘输入一个字符串，请将此字符串中的所有字符按照 ASCII 码值 **从小到大** 的顺序进行排序，并输出排序后的字符串。',

        input: '输入包含一行，为一个字符串。\n字符串长度不超过 255。\n字符串中不包含空格、制表符等空白字符。',

        output: '输出一行，表示按 ASCII 码从小到大排序后的字符串。',

        s_in: 'gfedcba', s_out: 'abcdefg'

      },

      {

        id: '2014-T3', title: '寻找完数', type: '暴力枚举', stars: 1,

        desc: '编写程序，显示 2 到 1000 之间（包括 2 和 1000）的所有完数。所谓完数，是指该数的各因子（真约数）之和正好等于该数本身。\n例如：**6**的因子为 1, 2, 3（不包含 6 本身）。因为 $1 + 2 + 3 = 6$，所以 $6$ 是一个完数。',

        input: '无（本题为固定范围计算，不需要从键盘读取输入）',

        output: '按从小到大的顺序输出。\n数据之间用一个空格隔开，或者每个数占一行。',

        s_in: '无', s_out: '6 28 496'

      },

      {

        id: '2014-T4', title: 'N阶魔方阵构造', type: '模拟', stars: 2,

        desc: 'N 阶魔方阵 是一个 $N \\times N$ 的方阵，由自然数 $1, 2, \\dots, N^2$ 组成。其特点是：每个元素值均不相等，且每行、每列以及主、副对角线上的 $N$ 个元素之和都相等。请根据以下罗伯法的算法规则，编写程序生成并输出一个 $N$ 阶魔方阵。\n\n**构造规则:**\n* 构造规则起始位置：数字 1 放置在第一行的正中间。\n* 移动方向：下一个数字的位置总是位于当前数字的右上方（即：行号减 1，列号加 1）。\n* 越界处理：上边界越界：如果行号超出上方边界（行号 < 0），则将其放入该列的最后一行。\n* 右边界越界：如果列号超出右方边界（列号 > N-1），则将其放入该行的最左一列。\n* 特殊情况（已被占位或 N 的倍数）：若当前数字是 $N$ 的整数倍，则下一个数字的位置直接选在当前位置的下方（行号加 1，列号不变）。',

        input: '输入包含一个奇数整数 $N$ ($1 < N \\le 21$)。(注意：该算法主要适用于奇数阶魔方阵)',

        output: '输出 $N$ 行 $N$ 列的魔方阵',

        s_in: '3', s_out: '8   1   6\n3   5   7\n4   9   2'

      },

      {

        id: '2014-T5', title: '硬币凑数', type: '递归', stars: 2,

        desc: '编写程序，使用递归方法计算：用 1 分、2 分和 5 分的硬币凑成 1 元（100 分），一共有多少种不同的凑法？\n\n**规则说明:**\n* 目标金额为 1 元，即 100 分。\n* 可用的硬币面额为：1 分、2 分、5 分。\n* 每种硬币的数量不限。\n* 请尝试设计一个递归函数来完成计数逻辑（虽然循环也可以解决，但本题考察递归思维）。',

        input: '无（本题为固定范围计算，不需要从键盘读取输入）',

        output: '输出一个整数，表示共有多少种凑法。',

        s_in: '无', s_out: '541'

      }

    ]

  },

  {

    year: 2015,

    problems: [

      {

        id: '2015-T1', title: '数字与星号', type: '模拟', stars: 1,

        desc: '编写程序，在屏幕上打印出如下所示由数字和星号 * 组成的图形。\n该图形共 9 行：\n1. 第一行显示数字 9 到 1。\n2. 第二行先显示 1 个星号，接着显示数字 8 到 1。\n3. 以此类推... \n4. 最后一行显示 8 个星号，接着显示数字 1。',

        input: '无（本题为固定范围计算，不需要从键盘读取输入）',

        output: '输出要求图形',

        s_in: '无', s_out: '987654321\n*87654321\n**7654321\n***654321\n****54321\n*****4321\n******321\n*******21\n********1'

      },

      {

        id: '2015-T2', title: '斐波那契数列中的质数', type: '暴力枚举', stars: 1,

        desc: '编写程序，生成斐波那契数列的前 30 个数，找出其中所有的质数，输出这些质数，并统计它们的个数。\n**定义:**\n* 斐波那契数列 ($F_n$) 定义为：\n   * $F_1 = 1$\n   * $F_2 = 1$\n   * $F_n = F_{n-1} + F_{n-2}$  (当 $n \\ge 3$)\n   * 即数列为：1, 1, 2, 3, 5, 8, 13, ...\n* 质数定义为：大于 1 的自然数，除了 1 和它本身外，不能被其他自然数整除。',

        input: '无（本题为固定范围计算，不需要从键盘读取输入）',

        output: '第一行：按从小到大的顺序输出前 30 个斐波那契数列中的所有质数，数字之间用空格隔开。\n第二行：输出一个整数，表示这些质数的总个数。',

        s_in: '无', s_out: '2 3 5 13 89 233 1597 28657 514229\n9'

      },

      {

        id: '2015-T3', title: '摸球组合问题', type: '暴力枚举', stars: 1,

        desc: '有一个袋子，里面装有2个红球，3个绿球，5个黄球。现在从袋子中随机摸出 8 个球。 请编写程序，计算并打印出所有可能的颜色组合。',

        input: '无（本题为固定范围计算，不需要从键盘读取输入）',

        output: '每行输出一种组合方案，格式为： `Red: [红球数], Green: [绿球数], Yellow: [黄球数]`',

        s_in: '无', s_out: 'Red: 0, Green: 3, Yellow: 5\nRed: 1, Green: 2, Yellow: 5\nRed: 1, Green: 3, Yellow: 4\nRed: 2, Green: 1, Yellow: 5\nRed: 2, Green: 2, Yellow: 4\nRed: 2, Green: 3, Yellow: 3'

      },

      {

        id: '2015-T4', title: '整数分解', type: '回溯/递归', stars: 3,

        desc: '输入一个正整数 $n$，将其分解为若干个正整数之和。请编程输出所有可能的分解方案。\n**规则要求:**\n* 分解出的数字之和必须等于 $n$。\n* 分解出的数字顺序应当从大到小排列（例如 4+2 是合法的，而 2+4 被视为与 4+2 重复，不予输出）。\n* 输出所有方案时，请按照字典序（第一位数字大的排前面）输出。\n例如数字 $6$ 的分解包括：`6` `5+1` `4+2` `4+1+1`...以此类推。',

        input: '输入包含一个整数 $n$ ($1 \\le n \\le 10$)。',

        output: '每行输出一种分解方案。 数字之间用 + 连接。',

        s_in: '4', s_out: '4\n3+1\n2+2\n2+1+1\n1+1+1+1'

      },

      {

        id: '2015-T5', title: 'IP地址进制转换', type: '字符串处理', stars: 1,

        desc: '编写程序，将输入的十进制点分形式的 IP 地址（IPv4）转换为二进制形式显示。\n**转换规则:**\n* 输入格式为`A.B.C.D`，其中 A、B、C、D 均为 0 到 255 之间的整数。\n* 将每个十进制数转换为对应的 8 位二进制数。\n* 如果转换后的二进制数不足 8 位，需要在高位（左侧）补零。\n* 各段二进制数之间依然用小数点 . 连接。',

        input: '输入包含一行字符串，表示合法的十进制 IPv4 地址。',

        output: '输出一行字符串，表示转换后的二进制 IP 地址。',

        s_in: '128.1.2.128', s_out: '10000000.00000001.00000010.10000000'

      }

    ]

  },

  {

    year: 2016,

    problems: [

      {

        id: '2016-T1', title: '分解质因数', type: '模拟', stars: 1,

        desc: '任何一个大于 1 的自然数，如果它是一个合数，都可以唯一地写成几个质数（素数）相乘的形式。请编写程序，输入一个正整数 $n$，将其分解质因数，并按照从小到大的顺序输出。\n**例如:**\n* 输入 90，输出 `90=2*3*3*5`\n* 输入 7，输出 `7=7`',

        input: '输入包含一个正整数 $n$ ($1 < n \\le 2^{31}-1$)。',

        output: '输出一行，表示分解质因数的结果。 等号右边的质因数必须按照从小到大的顺序排列，中间用乘号 * 连接。',

        s_in: '90', s_out: '90=2*3*3*5'

      },

      {

        id: '2016-T2', title: '倒杨辉三角', type: '模拟', stars: 1,

        desc: '编写程序，从键盘输入一个整数 $n$，输出 $n$ 行的倒杨辉三角\n**杨辉三角:**\n* 每一行的第一个数和最后一个数都是 1。\n* 从第三行开始，中间的每个数都等于它“两肩”上的数之和（即上一行同列位置与上一行前一列位置的数之和）。\n倒杨辉三角即先输出第 $n$ 行，再输出第 $n-1$ 行……直到第 1 行。',

        input: '输入一个整数 $n$（通常 $1 \\le n \\le 20$，以保证数据在整型范围内且屏幕能显示完整）。',

        output: '第一行输出提示信息：please input a number: (注意冒号为英文冒号，且结尾无空格)。\n紧接着输出 $n$ 行倒杨辉三角的数据。\n每行中的数字之间用一个空格隔开。\n每行数字左对齐显示。',

        s_in: '5', s_out: 'please input a number:\n1 4 6 4 1\n1 3 3 1\n1 2 1\n1 1\n1'

      },

      {

        id: '2016-T3', title: '放苹果', type: '动态规划', stars: 3,

        desc: '把 $m$ 个同样的苹果放在 $n$ 个同样的盘子里，允许有的盘子空着不放，问共有多少种不同的分法？\n**注意:**\n* 盘子和苹果都是无区别的。\n* 顺序不影响结果，例如 `5, 1, 1` 和 `1, 5, 1` 是同一种分法',

        input: '输入包含两个整数 $m$ 和 $n$，分别表示苹果的个数和盘子的个数。',

        output: '输出一个整数，表示不同的分法总数。',

        s_in: '7 3', s_out: '8'

      },

      {

        id: '2016-T4', title: '货币格式化', type: '模拟', stars: 2,

        desc: '编写程序，从键盘输入一个双精度浮点数 (double)。 请将其格式化为货币形式，并将结果存储在一个字符数组（或字符串）中，最后输出该字符串。\n**格式化要求:**\n* 货币符号：在数字最前面添加美元符号 $。\n* 千分位分隔符：整数部分从个位向高位每 3 位加一个逗号 ,（例如 1000 变为 1,000）\n* 小数保留：小数点后严格保留 2 位，并进行四舍五入。',

        input: '输入包含一个双精度浮点数 $n$ ($0 \\le n \\le 10^9$)。(注：本题主要考察正数的格式化)',

        output: '输出格式化后的货币字符串。',

        s_in: '1234.5678', s_out: '$1,234.57'

      },

      {

        id: '2016-T5', title: '象限函数计算', type: '模拟', stars: 1,

        desc: '编写程序，输入坐标点 $(x, y)$ 的值，根据该点所在的象限，按照以下公式计算并显示 $z$ 的值。\n$$z = \\begin{cases} \\frac{\\sqrt{|x|}}{5 + 2y} & (\\text{第一、二象限}) \\\\ \\sin(35^\\circ) - 6x + y^2 & (\\text{第三象限}) \\\\ y^x - 2 & (\\text{第四象限}) \\end{cases}$$',

        input: '输入包含两个实数 $x$ 和 $y$，中间用空格隔开。',

        output: '输出一个实数，表示计算结果。',

        s_in: '4 2', s_out: '0.22'

      }

    ]

  },

  {

    year: 2017,

    problems: [

      {

        id: '2017-T1', title: '猴子吃桃', type: '模拟', stars: 1,

        desc: '猴子第一天摘了若干个桃子，当即吃了一半，还不解馋，又多吃了一个。 第二天早上又将剩下的桃子吃掉一半，又多吃了一个。 以后每天早上都吃了前一天剩下的一半零一个。 到第 10 天早上想再吃时，发现只剩下一个桃子了。\n请编写程序，计算第一天猴子共摘了多少个桃子？',

        input: '无。 （本题为特定场景的计算，不需要从键盘读取输入）',

        output: '输出一个整数，表示第一天共摘的桃子数量。',

        s_in: '无', s_out: '1534'

      },

      {

        id: '2017-T2', title: '兔子繁衍', type: '动态规划', stars: 1,

        desc: '有一对兔子，从出生后第 3 个月起每个月都生一对兔子。小兔子长到第 3 个月后每个月又生一对兔子。假如兔子都不死，请问第 1 个月出生的一对兔子，到了第 $n$ 个月一共有多少只兔子？\n**规律推导:**\n* 第 1 个月：1 对\n* 第 2 个月：1 对\n* 第 3 个月：2 对\n* 第 4 个月：3 对\n* 第 5 个月：5 对\n* ...',

        input: '输入一个整数 $n$ ($1 \\le n \\le 45$)，表示第几个月。',

        output: '输出一个整数，表示第 n 个月的兔子总对数。',

        s_in: '5', s_out: '5'

      },

      {

        id: '2017-T3', title: '正整数分解质因数', type: '模拟', stars: 1,

        desc: '任何一个大于 1 的自然数，如果它是一个合数，都可以唯一地写成几个质数（素数）相乘的形式。请编写程序，输入一个正整数 $n$，将其分解质因数，并按照从小到大的顺序输出。',

        input: '输入包含一个正整数 $n$ ($1 < n \\le 2^{31}-1$)。',

        output: '输出一行，表示分解质因数的结果。 等号右边的质因数必须按照从小到大的顺序排列，中间用乘号 * 连接。',

        s_in: '90', s_out: '90=2*3*3*5'

      },

      {

        id: '2017-T4', title: '统计与定位', type: '模拟', stars: 1,

        desc: '编写程序，实现从一组数中查找指定整数的功能。\n**具体输入顺序如下：**\n1. 首先输入一个待查找的整数 $x$\n2. 然后输入一个整数 $n$，表示这组数的总个数。\n3. 最后输入 n 个整数，作为被查找的数组元素。\n请输出 $x$ 在这组数中出现的总次数，以及它每次出现的下标位置（索引从 0 开始）。',

        input: '第一行：一个整数 $x$（待查找的目标值）。\n第二行：一个整数 $n$（数组长度， $1 \\le n \\le 1000$）。\n第三行：n 个整数，中间用空格隔开。',

        output: '第一行输出：`count = [次数]`\n第二行输出：positions = [下标列表] (下标之间用空格隔开)。\n如果一次都没找到，第一行输出 `count = 0`，第二行输出 `positions = -1`',

        s_in: '5\n10\n1 2 5 3 4 5 6 5 8 9', s_out: 'count = 3\npositions = 2 5 7'

      },

      {

        id: '2017-T5', title: '最小不重复数', type: '贪心', stars: 2,

        desc: '给出一个整数 $n$，我们需要找到一个大于 $n$ 的最小整数 $x$，使得 $x$ 满足“不重复数”的条件。\n所谓不重复数，是指该数的十进制表示中，任意两个相邻的数位都不相同。\n**例如:**\n* `101`、`123`、`989` 是不重复数\n* `110`（1和1相邻重复）、`99`（9和9相邻重复）、`1223`（2和2相邻重复） 不是不重复数。\n请编写程序，输入一个整数 $n$，输出比 $n$ 大的最小不重复数。',

        input: '输入包含一个整数 $n$ ($0 \\le n \\le 10^9$)。',

        output: '输出一个整数，表示大于 $n$ 的最小不重复数。',

        s_in: '110', s_out: '120'

      }

    ]

  },

  {

    year: 2018,

    problems: [

      {

        id: '2018-T1', title: '区间数码统计', type: '数位DP', stars: 3,

        desc: '给定两个正整数 $a$ 和 $b$，求在闭区间 $[a, b]$ 中的所有整数中，每个数码（0 到 9）各出现了多少次。',

        input: '输入包含两个正整数 $a$ 和 $b$。',

        output: '输出一行，包含 10 个整数。\n分别表示数码 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 在区间 $[a, b]$ 中出现的次数。\n数字之间用空格隔开。',

        s_in: '1 11', s_out: '1 4 1 1 1 1 1 1 1 1'

      },

      {

        id: '2018-T2', title: '连续数字三角形', type: '模拟', stars: 1,

        desc: '编写程序，从键盘输入一个整数 $n$ ($0 < n < 10$)。\n输出一个由 $n$ 行数字组成的三角形，数字从 1 开始连续递增，且第 $i$ 行有 $i$ 个数字。',

        input: '输入包含一个整数 $n$，表示行数。',

        output: '输出 $n$ 行数字。\n每行中的数字之间用一个空格隔开。',

        s_in: '3', s_out: '1\n2 3\n4 5 6'

      },

      {

        id: '2018-T3', title: '回文质数', type: '枚举优化', stars: 2,

        desc: '因为 $151$ 既是一个质数，又是一个回文数，所以 $151$ 被称为回文质数。\n请编写程序，找出在指定闭区间 $[a, b]$ 范围内的所有回文质数。',

        input: '输入包含两个整数 $a$ 和 $b$。\n$5 \\le a \\le b \\le 100,000,000$',

        output: '按从小到大顺序输出所有回文质数，每个数占一行。',

        s_in: '5 500', s_out: '5\n7\n11\n101\n...'

      },

      {

        id: '2018-T4', title: '方阵变换', type: '模拟', stars: 2,

        desc: '输入一个 $N$ 阶方阵 ($N \\le 10$)，请按照以下步骤对该方阵进行调整：\n* 第 1 步：在第 1 列的所有元素（即第 1 行到第 $N$ 行）中，找到最大值所在的行，将该行与第 1 行进行对调。\n* 第 2 步：在第 2 列的第 2 行到第 $N$ 行的元素中，找到最大值所在的行，将该行与第 2 行进行对调。\n...\n最后输出调整后的方阵\n**注意：**\n如果在查找范围内有多个相同的最大值，通常选取行号最小（即最靠前）的那一行进行交换',

        input: '输入包含多组测试数据。\n每组数据的第一行为一个整数 $N$ ($1 \\le N \\le 10$)，表示方阵的阶数。\n接下来 $N$ 行，每行包含 $N$ 个整数，表示方阵的元素。',

        output: '对于每组输入数据，输出调整后的 $N$ 阶方阵。\n每个元素后面跟一个空格，每打印完一行后换行。',

        s_in: '4\n3 6 8 7\n6 7 5 3\n8 6 5 3\n9 8 7 2', s_out: '9 8 7 2\n6 7 5 3\n3 6 8 7\n8 6 5 3'

      },

      {

        id: '2018-T5', title: '字符串大数加法', type: '模拟', stars: 2,

        desc: '编写程序，实现两个超长整数的加法运算。\n**具体要求：**\n* 定义三个字符数组 s1, s2, s3 来存储操作数和结果。\n* 从键盘输入两个字符串。\n* 合法性检查：程序首先需要检查输入的字符串是否全为数字。\n   * 如果 s1 或 s2 中包含任意非数字字符，则直接输出提示信息 `Input Error` 并结束程序。\n* 计算：如果输入合法，则计算 s1 + s2 的结果。',

        input: '输入包含两行。 第一行：字符串 s1（长度 < 200）。 第二行：字符串 s2（长度 < 200）。',

        output: '输出一行。\n * 如果输入包含非数字字符，输出 Input Error。\n * 如果输入合法，输出两个数相加的计算结果。',

        s_in: '999999999999999999999\n999999999999999999999', s_out: '1999999999999999999998'

      }

    ]

  },

  {

    year: 2019,

    problems: [

      {

        id: '2019-T1', title: '最少硬币找零', type: '贪心', stars: 1,

        desc: '现有的硬币体系中，面值分别为：25分、10分、5分、1分。请编写程序，输入一个目标金额 $n$（单位：分），输出如何用最少数量的硬币凑齐该金额。\n**输出要求：**\n请按照从大到小的顺序输出所使用的硬币面值。',

        input: '输入包含一个整数 $n$ ($1 \\le n \\le 10000$)，表示需要凑齐的金额。',

        output: '输出一行，包含若干个整数，表示所使用的硬币面值。\n数字之间用一个空格隔开',

        s_in: '63', s_out: '25 25 10 1 1 1'

      },

      {

        id: '2019-T2', title: '括号匹配与修正', type: '栈', stars: 2,

        desc: '给定一个只包含 `(`、`)`、`[`、`]`、`{`、`}` 的字符串。 请编写程序判断该字符串中的括号是否符合嵌套规则。\n**输出规则：**\n* 如果输入字符串原本就是合法的，输出 “合法”。\n* 如果输入字符串不合法，请删除所有无法配对的括号字符，输出修正后的字符串。',

        input: '输入包含一行字符串，长度不超过 1000。',

        output: '输出一行\n * 若原串合法，输出 `合法`。\n * 若不合法，输出删除非法字符后的结果字符串。',

        s_in: '{[(])}', s_out: '{[]}'

      },

      {

        id: '2019-T3', title: '最大连续子序列和', type: '分治', stars: 2,

        desc: '给定一个长度为 $n$ 的整数序列，请从中找出一段连续的子序列，使得该子序列中所有元素的和最大，并输出这个最大和。\n**特别要求：**\n本题要求必须使用分治法的思想来实现',

        input: '第一行输入一个整数 $n$ ($1 \\le n \\le 100000$)，表示序列的长度。\n第二行输入 $n$ 个整数，整数之间用空格隔开。',

        output: '输出一个整数，表示最大的连续子序列和。',

        s_in: '6\n-10 4 5 7 -11 23', s_out: '28'

      },

      {

        id: '2019-T4', title: '任务最佳调度', type: '模拟', stars: 1,

        desc: '现在有 $n$ 个任务需要完成。已知：\n* 所有任务的执行时间都是 1 天。\n* 每个任务都有一个固定的开始时间（第几天）和完成该任务后的奖励分。\n* 同一天只能执行一个任务。\n请编写程序，计算为了获得最大总奖励分，应该选择哪些任务？ 输出选中的任务编号，以及最大的总奖励分。',

        input: '第一行输入一个整数 $n$，表示任务的总数。\n接下来 $n$ 行，每行包含两个整数 $d$ 和 $s$，分别表示该任务的开始时间（第几天）和奖励分。',

        output: '输出两行：\n第一行为选中的任务编号（按照编号从小到大排序，中间用空格隔开）。\n第二行为最大的总奖励分。',

        s_in: '4\n1 2\n1 1\n2 1\n2 2', s_out: '1 4\n4'

      }

    ]

  },

  {

    year: 2020,

    problems: [

      {

        id: '2020-T1', title: '提取首个整数', type: '字符串', stars: 1,

        desc: '编写一个程序（或函数 FirstInt），实现以下功能： 从输入的字符串中查找第一个出现的、连续的数字序列，将其转换为一个整数并输出。 如果字符串中不包含任何数字字符，则输出 0。',

        input: '输入包含一行字符串。\n字符串长度不超过 100。',

        output: '输出一个整数。',

        s_in: 'Ab123xyz874[429]2', s_out: '123'

      },

      {

        id: '2020-T2', title: '简答题', type: '理论', stars: 1,

        desc: '请写出什么是"迭代算法”、“递归算法"、“贪心算法"和“枚举算法”，并描述其特点。',

        input: '无', output: '简答题答案', s_in: '', s_out: ''

      },

      {

        id: '2020-T3', title: '设计题', type: '设计', stars: 1,

        desc: '拟设计一个棋类游戏(不用编写程序代码)\n**游戏规则：**\n* 3*3 棋盘，玩家和计算机轮流下棋子\n* 每次一方只能在某一个空格处下一颗棋子\n**胜负判断：**\n* 若棋盘的某一行，或某一列，抑或某一对角线上的三个格子被某一方的棋子占据，则该方胜利\n* 否则，为平局。\n请就数据结构、主要 API、算法设计和系统框架等谈谈你的设计方案的构想',

        input: '无', output: '设计方案', s_in: '', s_out: ''

      }

    ]

  },

  {

    year: 2021,

    problems: [

      {

        id: '2021-T1', title: '整数去重', type: '哈希', stars: 1,

        desc: '编写一个函数 removeDuplicate，其功能是从一组整数中找出所有不重复的数（即去除重复出现的数字，只保留第一次出现的那个）。\n**去重规则：**\n* 保留该数字在原序列中第一次出现的位置。\n* 后续重复出现的该数字将被忽略。',

        input: '第一行输入一个整数 $T$，表示共有 $T$ 组测试数据（$T \\ge 2$）。\n对于每组测试数据：\n * 第一行是一个整数 $N$，表示这组整数的个数。\n * 第二行是 $N$ 个整数，中间用空格隔开。',

        output: '对于每组数据，输出一行去重后的整数序列。',

        s_in: '2\n15\n123 456 78 90 1 23 456 7 8 90 12 34 56 7 890\n5\n10 10 10 20 10',

        s_out: '123 456 78 90 1 23 7 8 12 34 56 890\n10 20'

      },

      {

        id: '2021-T2', title: '矩阵平滑处理', type: '模拟', stars: 1,

        desc: '编写程序，输入一个 $n$ 行 $m$ 列的矩阵。\n请计算矩阵中每一个元素与其上下左右相邻元素（如果存在）的平均值，并用该平均值替换该元素的值。\n**计算规则：**\n* 参与计算的数 = 该元素本身 + 上下左右四个方向上未越界的相邻元素。\n* 分母 = 参与计算的元素总个数（角落为 3，边缘为 4，中间为 5）。',

        input: '第一行包含两个整数 $n$ 和 $m$ ($1 \\le n, m \\le 100$)。\n接下来 $n$ 行，每行包含 $m$ 个整数。',

        output: '输出变换后的矩阵。包含 $n$ 行，每行 $m$ 个数。\n结果保留小数点后 2 位。',

        s_in: '3 3\n1 2 3\n2 3 4\n3 4 5', s_out: '1.67 2.25 3.00\n2.25 3.00 3.75\n3.00 3.75 4.33'

      },

      {

        id: '2021-T3', title: '乒乓球比赛名单', type: '模拟', stars: 1,

        desc: '两个乒乓球队进行比赛，各出三人。 甲队为`a`, `b`, `c `三人，乙队为 `x`, `y`, `z` 三人。 比赛通过抽签决定名单，每位选手只能出场一次，进行一对一的比赛。\n经过打听，我们掌握了以下线索：\n1. a 说他不和 x 比。\n2. c 说他不和 x 比，也不和 z 比。\n请编写程序，根据以上线索找出三对赛手的名单。',

        input: '无。 （本题为逻辑推理题，条件固定，不需要输入）',

        output: '按 `a`, `b`, `c` 的顺序输出他们各自的对手。 每行输出一对，格式为 `队员=对手`。',

        s_in: '无', s_out: 'a=z\nb=x\nc=y'

      },

      {

        id: '2021-T4', title: '寻找黑洞数', type: '模拟', stars: 2,

        desc: '黑洞数，又称卡普雷卡常数，是指满足以下条件的整数：由这个数字每位上的数字组成的最大数减去每位数字组成的最小数，仍然得到这个数本身。\n公式表示：$\\text{SortDesc}(digits) - \\text{SortAsc}(digits) = \\text{OriginalNumber}$\n例如：\n3 位黑洞数是 495 (954 - 459 = 495)。\n请编写程序，根据用户输入的位数 $n$，在 $n$ 位数的范围内查找并显示所有的黑洞数。',

        input: '输入一个正整数 $n$',

        output: '输出该位数下所有的黑洞数。 如果有多个，每行输出一个，按从小到大的顺序排列',

        s_in: '3', s_out: '495'

      },

      {

        id: '2021-T5', title: '埃拉托斯特尼筛法', type: '模拟', stars: 1,

        desc: '埃拉托斯特尼筛法是一种优雅且高效的算法，用于找出不超过整数 $n$ 的所有素数。\n请编写程序，提示用户输入一个整数 $n$，利用上述筛选算法找出小于或等于 $n$ 的所有素数并输出。',

        input: '输入一个整数 $n$ ($2 \\le n \\le 10000$)。',

        output: '按从小到大的顺序输出所有筛选出的素数。 数字之间用一个空格隔开。',

        s_in: '10', s_out: '2 3 5 7'

      }

    ]

  },

  {

    year: 2022,

    problems: [

      {

        id: '2022-T1', title: '潜在基因判断', type: '字符串', stars: 1,

        desc: '判断某字符串是否对应一个潜在基因的准则如下：\n* 长度要求：字符串的总长度必须是 3 的倍数。\n* 首尾要求：必须以 `ATG` 作为开始，以 `TAG`、`TAA` 或者 `TGA` 作为结束。\n* 中间内容要求：除了结尾的最后三个字符外，中间的所有密码子（即每 3 个一组）都不能是结束标记。\n请编写程序，判断输入的一行字符串是否为潜在的基因。',

        input: '输入包含一行字符串，由大写字母 `A`、`C`、`T`、`G` 组成。 字符串长度不超过 255。',

        output: '如果符合上述所有条件，输出：`是一种潜在的基因`\n如果不符合任一条件，输出：`不是一种潜在的基因`',

        s_in: 'ATGCGCCTGCGTCTGTACTAG', s_out: '是一种潜在的基因'

      },

      {

        id: '2022-T2', title: '歌曲推荐系统', type: '字符串', stars: 2,

        desc: '某点歌系统预存了 32 首歌曲，并记录了 10 位老客户的历史点歌数据。\n请编写一个程序，模拟“猜你喜欢”功能。\n算法思路：\n1. 接收用户输入的几首喜欢的歌曲。\n2. 遍历系统中的 10 位老客户，计算每位老客户的历史歌单与用户输入的歌单有多少首相同（交集大小）。\n3. 找到相似度最高的那位老客户。\n4. 将该位老客户点过、但用户没有输入的歌曲作为推荐结果。',

        input: '输入一行字符串，包含若干个歌曲名称，歌名之间用空格隔开。',

        output: '输出一行推荐结果。 格式为：`与您爱好相同的客户还点过这些歌曲：[推荐歌曲列表]`',

        s_in: '再见 遇见 童年', s_out: '与您爱好相同的客户还点过这些歌曲：领悟,父亲,流年,飘雪,雨一直下,黄昏'

      }

    ]

  },

  {

    year: 2023,

    problems: [

      {

        id: '2023-T1', title: '快速两数之和', type: '哈希', stars: 2,

        desc: '程序模拟“随机生成一堆整数”的过程，给定一个目标值 $x$。\n请查询在这堆整数中，是否存在任意两个数 $a$ and $b$，使得 $a + b = x$。\n**要求：**\n算法的时间复杂度必须优于 $O(n^2)$。',

        input: '第一行输入一个整数 $n$，表示生成的整数个数 ($1 \\le n \\le 10^5$)。\n第二行输入 $n$ 个整数，代表生成的随机数序列。\n第三行输入一个整数 $x$，代表需要查询的目标和。',

        output: '若存在解，输出两个整数，用空格隔开。\n若不存在解，输出 `error`。',

        s_in: '5\n2 7 11 15 3\n9', s_out: ''

      },

      {

        id: '2023-T2', title: '最大连续子序列和', type: '动态规划', stars: 2,

        desc: '给定一个包含 $n$ 个整数的数组，请在其中找出一个连续的子序列，使得该子序列中所有元素的和最大。\n你需要输出该子序列的起始位置（从 1 开始计数）、结束位置（从 1 开始计数）以及最大的和。\n**要求：**\n算法的时间复杂度应控制在 $O(n)$ 级别。',

        input: '第一行输入一个整数 $n$ ($1 \\le n \\le 100,000$)。\n第二行输入 $n$ 个整数，中间用空格隔开。',

        output: '输出一行，包含三个整数：`起始位置 结束位置 最大和`。',

        s_in: '5\n5 2 3 -1 -5', s_out: '1 3 10'

      },

      {

        id: '2023-T3', title: '机器人路径模拟', type: '模拟', stars: 1,

        desc: '机器人初始位于坐标原点 $(0, 0)$，且面朝 东方 (East)。\n程序接收一串指令字符串，根据指令控制机器人移动。\n指令字符含义如下：\n* `.`：向当前朝向前进一步。\n* `<`：原地逆时针旋转 90°（左转）。\n* `>`：原地顺时针旋转 90°（右转）。\n请输出执行完所有指令后机器人的最终坐标 $(x, y)$。',

        input: '输入包含一行字符串，由 `<`, `>`, `.` 组成。',

        output: '输出格式为 `(x,y)`。',

        s_in: '.<.<.', s_out: '(0,1)'

      }

    ]

  },

  {

    year: 2024,

    problems: [

      {

        id: '2024-T1', title: '买卖股票的最佳时机', type: '动态规划', stars: 1,

        desc: '给定一个数组 prices ，它的第 i 个元素 prices[i] 表示一支给定股票第 i 天的价格。\n你只能选择 某一天 买入这只股票，并选择在 未来的某一个不同的日子 卖出该股票。设计一个算法来计算你所能获取的最大利润。\n**要求：**\n写出o(n)与o(n^2)复杂度对应两个程序，共30分',

        input: '第一行: 输入N，代表数组长度\n第二行: 输入N个数，对应prices的具体值',

        output: '输出最大利润',

        s_in: '6\n7 1 5 3 6 4', s_out: '5'

      },

      {

        id: '2024-T2', title: '三数之和', type: '双指针', stars: 2,

        desc: '给你一个整数数组 nums ，判断是否存在三元组 `[nums[i], nums[j], nums[k]]` 满足` i != j`、`i != k` 且 `j != k` ，同时还满足 `nums[i] + nums[j] + nums[k] == 0 `。\n请你返回所有和为 0 且不重复的三元组。\n**要求：**\n写出o(n^3)与o(n^2)对应两个程序，共40分\n答案中不可以包含重复的三元组。',

        input: '第一行: 输入N，代表数组长度\n第二行: 输入N个数，对应nums的具体值',

        output: '输出一行: [[a,b,c], ..., [d,e,f]]',

        s_in: '6\n-1 0 1 2 -1 -4', s_out: '[[-1,-1,2],[-1,0,1]]'

      },

      {

        id: '2024-T3', title: '解密数字', type: '动态规划', stars: 2,

        desc: '见 [解密数字](https://leetcode.cn/problems/ba-shu-zi-fan-yi-cheng-zi-fu-chuan-lcof/description/)',

        input: '',

        output: '',

        s_in: '', s_out: ''

      }

    ]

  },

  {

    year: 2025,

    problems: [

      {

        id: '2025-T1', title: '单点修改与区间最大值', type: '线段树', stars: 3,

        desc: '给定一个长度为 $N$ 的整数数组 $A$。你需要完成 $M$ 次操作，操作分为两种类型：\n* **修改操作**：格式为 `1 x y`，将数组中第 $x$ 个位置的元素值修改为 $y$。\n* **查询操作**：格式为 `2 x y`，输出数组中从第 $x$ 个位置到第 $y$ 个位置（包含 $x$ 和 $y$）之间的最大值。',

        input: '第一行输入两个整数 $N$ 和 $M$。\n第二行输入 $N$ 个整数，表示数组的初始状态。\n接下来 $M$ 行，每行包含三个整数 `op x y`。',

        output: '对于每一个类型为 2 的查询操作，输出一行一个整数，表示该区间的最大值。',

        s_in: '5 5\n1 5 2 4 3\n2 1 5\n1 2 10\n2 1 5\n2 3 4\n2 2 3', s_out: '5\n10\n4\n10'

      },

      {

        id: '2025-T2', title: '棋盘最小覆盖', type: 'DFS', stars: 3,

        desc: '在一个 $N \\times M$ 的网格矩阵中，包含两种字符：\n* `.` 表示空格（需要被保护，且可以放置棋子）。\n* `#` 表示障碍物（不需要被保护，且不可放置棋子）。\n现定义一种棋子，当它被放置在某个空格 $(x, y)$ 上时，可以保护该位置本身以及其上下左右相邻的 4 个格子（共 5 个）。\n请计算：最少需要放置多少个棋子，才能使矩阵中所有的空格 . 都处于被保护状态？',

        input: '第一行包含两个整数 $N$ 和 $M$ ($1 \\le N, M \\le 10$)。\n接下来 $N$ 行，每行包含 $M$ 个字符，表示矩阵地图。',

        output: '输出一个整数，表示最少需要的棋子数量',

        s_in: '4 4\n#...\n....\n....\n...#', s_out: '4'

      },

      {

        id: '2025-T3', title: '定点单向通行最短路', type: 'Dijkstra', stars: 2,

        desc: '共有 $n$ 个地点（编号 $1$ 到 $n$），现有 $m$ 条单向通路。\n对于每一条通路，输入 $u, v, w, x$，表示从 $u$ 到 $v$ 耗时 $w$，且仅在时刻 $x$ 开启。\n假设你从地点 $1$ 在时刻 $0$ 出发，问到达地点 $n$ 最短需要多少时间？',

        input: '第一行包含两个整数 $n$ 和 $m$。\n接下来 $m$ 行，每行包含 4 个整数 $u, v, w, x$。',

        output: '输出一行一个整数，表示从 1 到 $n$ 的最早到达时间。若无法到达输出 -1。',

        s_in: '3 3\n1 2 5 6\n1 3 20 1\n2 3 3 12', s_out: '15'

      },

      {

        id: '2025-T4', title: '星球引力旅行', type: 'Dijkstra', stars: 2,

        desc: '宇宙中有 $n$ 个星球。实际消耗的 Cost 不仅包含过路费，还受引力差影响。\n从星球 $i$ 移动到星球 $j$ 的实际消耗公式为：$\\text{Cost} = z + |g_i - g_j|$\n请计算从起点星球 $t$ 到终点星球 $y$ 的最小总消耗。',

        input: '第一行输入 $n$。\n第二行输入 $n$ 个整数，表示每个星球的引力值。\n第三行输入 $m$。\n接下来 $m$ 行，每行包含三个整数 $u, v, w$。\n最后一行输入两个整数 $S$ 和 $E$。',

        output: '输出一个整数，表示最小消耗。若无法到达输出 -1。',

        s_in: '3\n10 20 15\n3\n1 2 5\n2 3 2\n1 3 20\n1 3', s_out: '22'

      },

      {

        id: '2025-T5', title: '连通性逻辑校验', type: '并查集', stars: 2,

        desc: '给定 $n$ 组测试案例。对于每个案例，包含 $k$ 条关于节点间连通性的描述信息。\n描述信息的格式为 `x y op`：\n* `op` 为 1：表示 $x$ 和 $y$ 是连通的\n* `op` 为 0：表示 $x$ 和 $y$ 是不连通的\n请判断每个案例中的所有信息是否存在逻辑矛盾。',

        input: '第一行输入 $n$。\n对于每个案例：第一行输入 $k$，接下来 $k$ 行输入 `x y op`。',

        output: '对于每个案例，输出一行：如果成立输出 `YES`，否则输出 `NO`。',

        s_in: '2\n3\n1 2 1\n2 3 1\n1 3 0\n2\n1 2 1\n3 4 1', s_out: 'NO\nYES'

      },

      {

        id: '2025-T6', title: '工作最大收益', type: '动态规划', stars: 3,

        desc: '你有 $n$ 项工作可以选择去做。对于每一项工作，给出了开始时间 $x$、结束时间 $y$ 和报酬 $z$。\n**规则:**\n* 同一时间只能做一项工作。\n* 可以在一项工作结束的时刻立即开始另一项工作。\n你需要从这 $n$ 项工作中选择若干项，使得在不时间冲突的前提下，获得的总报酬最大。',

        input: '第一行输入一个整数 $n$。\n接下来 $n$ 行，每行包含三个整数 $x, y, z$。',

        output: '输出一个整数，表示能获得的最大总报酬',

        s_in: '3\n1 3 10\n3 5 10\n2 4 100', s_out: '100'

      }

    ]

  }

];



// --- 基础组件 ---



const DifficultyStars = ({ count }) => (

  <div className="flex gap-1">

    {[...Array(3)].map((_, i) => (

      <Star 

        key={i} 

        size={12} 

        className={i < count ? "fill-amber-400 text-amber-400" : "text-gray-200"} 

      />

    ))}

  </div>

);



const Pill = ({ children, type }) => {

  let colorClass = "bg-gray-100 text-gray-600 border-gray-200";

  if (type === 'DP' || type === '动态规划') colorClass = "bg-purple-50 text-purple-700 border-purple-100";

  else if (type === '模拟') colorClass = "bg-blue-50 text-blue-700 border-blue-100";

  else if (type === '字符串' || type === '字符串处理') colorClass = "bg-pink-50 text-pink-700 border-pink-100";

  else if (type === '图论' || type === 'Dijkstra' || type === 'DFS' || type === '并查集') colorClass = "bg-emerald-50 text-emerald-700 border-emerald-100";

  

  return (

    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border ${colorClass}`}>

      {children}

    </span>

  );

};



const CopyButton = ({ text }) => {

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {

    navigator.clipboard.writeText(text);

    setCopied(true);

    setTimeout(() => setCopied(false), 2000);

  };

  return (

    <button 

      onClick={handleCopy} 

      className="p-1.5 rounded-md hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-900"

    >

      {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}

    </button>

  );

};



const CodeBlock = ({ label, content, type = "default" }) => {

  if (!content) return null;

  const labelColor = type === "input" ? "text-blue-600 bg-blue-50/50" : "text-emerald-600 bg-emerald-50/50";

  const icon = type === "input" ? <Terminal size={12} /> : <Cpu size={12} />;



  return (

    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm">

      <div className={`flex items-center justify-between px-4 py-2 border-b border-gray-100 ${labelColor}`}>

        <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">

          {icon}

          {label}

        </div>

        <CopyButton text={content} />

      </div>

      <div className="p-4 bg-[#F8F9FA] overflow-x-auto">

        <pre className="font-mono text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{content}</pre>

      </div>

    </div>

  );

};



// --- 页面视图 ---



// 1. 启动页 (Landing)

const LandingPage = ({ onEnter }) => (

  <div className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden font-sans">

    {/* Background Patterns */}

    <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />

    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-white/80 to-blue-50/20 pointer-events-none" />

    

    <div className="relative z-10 text-center space-y-10 animate-fade-in p-8 max-w-4xl mx-auto">

      <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-900 text-white rounded-full text-xs font-medium tracking-wide shadow-xl shadow-gray-200/50 mb-4">

        <SparklesIcon size={12} className="text-yellow-300" />

        <span>2014-2025 Algorithm Archive</span>

      </div>

      

      <div className="space-y-4">

        <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1]">

          WHU <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">CS Exam</span>

        </h1>

        <p className="text-xl text-gray-500 font-light max-w-lg mx-auto leading-relaxed">

          武汉大学计算机学院历年复试真题数字档案。

        </p>

      </div>



      {/* 注意事项卡片 */}

      <div className="max-w-2xl mx-auto bg-amber-50/50 border border-amber-100 rounded-2xl p-6 text-left shadow-sm">

        <div className="flex items-center gap-2 text-amber-600 font-bold text-sm mb-3 uppercase tracking-wider">

          <AlertTriangle size={16} /> 考试须知

        </div>

        <ul className="space-y-2 text-sm text-gray-600 leading-relaxed">

          <li className="flex gap-2">

            <span className="text-amber-400 mt-1">•</span>

            <span>题目由回忆整理，并结合武计考研小群提供的信息，仅作参考。</span>

          </li>

          <li className="flex gap-2">

            <span className="text-amber-400 mt-1">•</span>

            <span>题目经过 AI 调整，答案可自行通过 AI 验证。</span>

          </li>

          <li className="flex gap-2">

            <span className="text-amber-400 mt-1">•</span>

            <span>2014-2024 年机考均为手改，<strong className="text-gray-800">2025 年调整为机改</strong>，考试时间 2h。</span>

          </li>

        </ul>

      </div>



      <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

        <button 

          onClick={onEnter}

          className="group relative inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-8 py-3.5 rounded-full text-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"

        >

          开始刷题

          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />

        </button>

        <div className="flex items-center gap-4 text-sm text-gray-400 px-6">

          <span className="flex items-center gap-1"><Database size={14}/> {FULL_DATABASE.length} Years</span>

          <span className="w-1 h-1 bg-gray-300 rounded-full"/>

          <span className="flex items-center gap-1"><Layers size={14}/> Full Archive</span>

        </div>

      </div>



      {/* 底部链接 */}

      <div className="pt-8 border-t border-gray-100 flex items-center justify-center gap-8">

        <a 

          href="https://github.com/XUAHW/WHU-CS-KaoYan-Machine-Test/" 

          target="_blank" 

          rel="noreferrer"

          className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors text-sm group"

        >

          <div className="p-2 bg-gray-50 rounded-full group-hover:bg-gray-100 transition-colors">

            <Github size={16} />

          </div>

          <span className="font-medium">Star on GitHub</span>

        </a>

        

        <div className="flex items-center gap-2 text-gray-400 text-sm group cursor-default">

          <div className="p-2 bg-gray-50 rounded-full group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">

            <Users size={16} />

          </div>

          <span className="font-medium">交流群: 906935345</span>

        </div>

      </div>

    </div>

    

    <div className="absolute bottom-8 text-xs text-gray-400 font-mono">

      Designed for WHU CS Students

    </div>

  </div>

);



// 2. 仪表盘页 (Dashboard)

const Dashboard = ({ 

  year, 

  setYear, 

  search, 

  setSearch, 

  onSelectProblem, 

  onBack, 

  initialScroll 

}) => {

  const scrollContainerRef = useRef(null);

  

  // 恢复滚动位置

  useLayoutEffect(() => {

    if (scrollContainerRef.current) {

      scrollContainerRef.current.scrollTop = initialScroll || 0;

    }

  }, []);



  const years = ['All', ...FULL_DATABASE.map(d => d.year).sort((a,b)=>b-a)];

  

  const filteredProblems = FULL_DATABASE.flatMap(group => 

    group.problems.map(p => ({...p, year: group.year}))

  ).filter(p => {

    const matchYear = year === 'All' || p.year === year;

    const matchSearch = p.title.includes(search) || p.type.includes(search);

    return matchYear && matchSearch;

  });



  return (

    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 font-sans flex overflow-hidden">

      {/* 侧边栏 */}

      <aside className="w-20 md:w-64 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col z-20">

        <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group" onClick={onBack}>

          <div className="w-8 h-8 bg-gray-900 text-white rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">

             <Layout size={16} />

          </div>

          <span className="hidden md:block ml-3 font-semibold text-gray-800 tracking-tight">Archive</span>

        </div>

        

        <div className="flex-1 overflow-y-auto py-6 space-y-1 px-3">

          <div className="px-3 pb-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden md:block">Timeline</div>

          {years.map(y => (

            <button

              key={y}

              onClick={() => setYear(y)}

              className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${

                year === y 

                  ? 'bg-gray-100 text-gray-900' 

                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'

              }`}

            >

              <Database size={16} className={year === y ? 'text-blue-600' : 'text-gray-400'} />

              <span className="hidden md:block ml-3">{y === 'All' ? '全部年份' : `${y} 年`}</span>

              {year === y && (

                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600 hidden md:block" />

              )}

            </button>

          ))}

        </div>

      </aside>



      {/* 主内容区 */}

      <main className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* 顶部栏 */}

        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-8 z-10 sticky top-0">

          <div className="flex items-center gap-2 text-sm">

             <span className="font-semibold text-gray-900">{year === 'All' ? 'All Problems' : `${year} Papers`}</span>

             <span className="text-gray-300">/</span>

             <span className="text-gray-500">{filteredProblems.length} items</span>

          </div>

          <div className="relative group w-72">

            <input 

              type="text" 

              value={search}

              onChange={(e) => setSearch(e.target.value)}

              placeholder="搜索题目、类型..." 

              className="w-full bg-gray-100 border-none rounded-lg py-2 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"

            />

            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500" size={16} />

          </div>

        </header>



        {/* 题目网格 */}

        <div 

          ref={scrollContainerRef}

          className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-gray-200"

        >

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {filteredProblems.map(prob => (

              <div 

                key={prob.id}

                onClick={() => onSelectProblem(prob, scrollContainerRef.current?.scrollTop || 0)}

                className="group relative bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 cursor-pointer flex flex-col h-48"

              >

                <div className="flex justify-between items-start mb-4">

                  <span className="text-[10px] font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">

                    {prob.id}

                  </span>

                  <DifficultyStars count={prob.stars} />

                </div>

                

                <h3 className="text-lg font-bold text-gray-900 leading-snug mb-auto group-hover:text-blue-600 transition-colors line-clamp-2">

                  {prob.title}

                </h3>

                

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">

                   <Pill type={prob.type}>{prob.type}</Pill>

                   <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all">

                      <ChevronRight size={16} />

                   </div>

                </div>

              </div>

            ))}

          </div>

          

          <div className="mt-12 text-center text-xs font-medium text-gray-300 uppercase tracking-widest pb-8">

             End of List

          </div>

        </div>

      </main>

    </div>

  );

};



// 3. 详情页 (Detail)

const ProblemDetail = ({ problem, onBack }) => {

  useEffect(() => {

    window.scrollTo(0, 0);

  }, []);



  return (

    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">

      {/* 顶部导航 */}

      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 h-16 flex items-center justify-between px-6 lg:px-12">

        <button 

          onClick={onBack}

          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-50"

        >

          <ChevronLeft size={18} />

          Back to List

        </button>

        <div className="flex items-center gap-3">

          <div className="hidden md:block px-3 py-1 bg-gray-100 rounded-full text-xs font-mono text-gray-600">

            {problem.id}

          </div>

          <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors">

             <Copy size={18} />

          </button>

        </div>

      </div>



      <main className="max-w-4xl mx-auto px-6 lg:px-12 py-12">

        {/* 标题区 */}

        <div className="mb-12 text-center">

          <div className="inline-flex items-center justify-center gap-3 mb-6">

             <span className="px-3 py-1 rounded-full bg-gray-900 text-white text-xs font-bold tracking-wide shadow-lg shadow-gray-200">

               {problem.year}

             </span>

             <Pill type={problem.type}>{problem.type}</Pill>

          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">

            {problem.title}

          </h1>

          <div className="flex justify-center scale-110">

             <DifficultyStars count={problem.stars} />

          </div>

        </div>



        {/* 内容区域 */}

        <div className="space-y-12">

          

          {/* 描述 */}

          <section>

            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-gray-100">

               <BookOpen size={20} className="text-blue-600" />

               <h2 className="text-lg font-bold text-gray-900">题目描述</h2>

            </div>

            <div className="text-lg text-gray-700 leading-8 font-normal">

              <RichText text={problem.desc} />

            </div>

          </section>



          {/* 输入输出规格 */}

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">

              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">

                <Terminal size={14} /> Input

              </h3>

              <div className="text-sm text-gray-600 leading-relaxed">

                 <RichText text={problem.input} />

              </div>

            </div>



            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">

              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">

                <Cpu size={14} /> Output

              </h3>

              <div className="text-sm text-gray-600 leading-relaxed">

                 <RichText text={problem.output} />

              </div>

            </div>

          </div>



          {/* 样例区域 */}

          {(problem.s_in && problem.s_in !== '无' && problem.s_in !== '') && (

            <section>

              <div className="flex items-center gap-3 mb-6 pb-2 border-b border-gray-100">

                 <Zap size={20} className="text-amber-500" />

                 <h2 className="text-lg font-bold text-gray-900">测试样例</h2>

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                <CodeBlock label="STDIN" content={problem.s_in} type="input" />

                <CodeBlock label="STDOUT" content={problem.s_out} type="output" />

              </div>

            </section>

          )}

        </div>

      </main>

      

      <footer className="py-12 text-center border-t border-gray-100 mt-12 bg-gray-50">

         <p className="text-sm text-gray-400">WHU Computer Science</p>

      </footer>

    </div>

  );

};



// 简单的装饰性图标

const SparklesIcon = ({size, className}) => (

  <svg 

    xmlns="http://www.w3.org/2000/svg" 

    width={size} 

    height={size} 

    viewBox="0 0 24 24" 

    fill="currentColor" 

    stroke="currentColor" 

    strokeWidth="2" 

    strokeLinecap="round" 

    strokeLinejoin="round"

    className={className}

  >

    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />

  </svg>

);



// --- 主控制器 ---



export default function App() {

  const [view, setView] = useState('landing');

  const [currentProblem, setCurrentProblem] = useState(null);

  

  // Dashboard state persistence

  const [year, setYear] = useState('All');

  const [search, setSearch] = useState('');

  const scrollRef = useRef(0);



  const handleSelectProblem = (problem, scrollTop) => {

    scrollRef.current = scrollTop;

    setCurrentProblem(problem);

    setView('detail');

  };



  return (

    <div className="antialiased font-sans">

      {view === 'landing' && (

        <LandingPage onEnter={() => setView('dashboard')} />

      )}

      

      {view === 'dashboard' && (

        <Dashboard 

          year={year}

          setYear={setYear}

          search={search}

          setSearch={setSearch}

          onSelectProblem={handleSelectProblem} 

          onBack={() => setView('landing')} 

          initialScroll={scrollRef.current}

        />

      )}

      

      {view === 'detail' && currentProblem && (

        <ProblemDetail 

          problem={currentProblem} 

          onBack={() => setView('dashboard')} 

        />

      )}

    </div>

  );

}