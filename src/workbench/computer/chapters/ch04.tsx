import type { ComputerChapterModule } from "../registry";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  DiagramZone,
  StepBadge,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch04.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="每一轮都在忙，怎么证明算法在接近答案？"
        sub="用候选区间、窗口条件、堆序与待返回栈帧看清进度"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="先写不变式，再追踪一组真实值"
        hue="sage"
      >
        <SlotTape
          x={78}
          y={152}
          cellH={31}
          cells={[
            { text: "这一轮保留什么？", w: 322, hue: "yellow" },
            { text: "下一轮必然减少什么？", w: 322, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={242}
        w={325}
        h={74}
        title="为什么 mid 不能原样变成 lo？"
        sub="4.1 二分候选区间严格收缩"
        hue="blue"
        onClick={() => select?.("cs-ch04-1")}
      />
      <Card
        x={421}
        y={242}
        w={325}
        h={74}
        title="窗口达标后，先记答案还是先移动？"
        sub="4.2 扩右与缩左保持单调条件"
        hue="sage"
        onClick={() => select?.("cs-ch04-2")}
      />
      <Card
        x={54}
        y={362}
        w={325}
        h={74}
        title="只想保留最大几项，还要全量排序？"
        sub="4.3 用堆顶维护淘汰门槛"
        hue="yellow"
        onClick={() => select?.("cs-ch04-3")}
      />
      <Card
        x={421}
        y={362}
        w={325}
        h={74}
        title="调用返回以前，没算完的工作放哪？"
        sub="4.4 栈帧、返回与递归深度"
        hue="peach"
        onClick={() => select?.("cs-ch04-4")}
      />
      <Caption y={475}>
        要能指出被排除的候选和仍成立的条件，才算真正理解这一步
      </Caption>
    </>
  );
}

function Binary({ step }: { step: number }) {
  const lo = [0, 5, 7][step],
    hi = 8,
    mid = [4, 6, 7][step];
  const values = [2, 5, 8, 12, 16, 19, 21, 23];
  return (
    <>
      <Heading
        title="在 [lo, hi) 中找 23，每次排除含 mid 的左半段"
        sub="mid = lo + ⌊(hi − lo) / 2⌋；只有有序关系才能一次排除多个值"
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={133}
        title={`第 ${step + 1} 次比较 · 候选下标 [${lo}, ${hi})`}
        hue="blue"
      >
        <SlotTape
          x={78}
          y={165}
          cells={values.map((v, i) => ({
            text: String(v),
            sub: `下标 ${i}`,
            w: 80,
            hue: i === mid ? "yellow" : i >= lo ? "sage" : "paper",
          }))}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [118 + mid * 80, 328],
          [118 + mid * 80, 231],
        ]}
        label={`mid = ${mid}`}
      />
      <ArtifactWindow
        x={80}
        y={355}
        w={640}
        h={92}
        title={
          step === 2
            ? "本次值等于目标，返回下标 7"
            : "本次值小于目标，排除 mid 及其左边"
        }
        hue={step === 2 ? "sage" : "yellow"}
      >
        <SlotTape
          x={103}
          y={402}
          cellH={30}
          cells={[
            { text: `a[${mid}] = ${values[mid]}`, w: 190, hue: "blue" },
            {
              text:
                step === 2 ? "23 == 23：命中" : `lo = ${mid} + 1 = ${mid + 1}`,
              w: 210,
              hue: step === 2 ? "sage" : "yellow",
            },
            {
              text:
                step === 2
                  ? "不再继续缩区间"
                  : `候选 ${hi - lo} → ${hi - mid - 1} 项`,
              w: 194,
              hue: "sage",
            },
          ]}
        />
      </ArtifactWindow>
      <Caption y={478}>
        若区间变空仍未命中，返回不存在；找插入点则使用另一套终止约定
      </Caption>
    </>
  );
}

function Window({ step }: { step: number }) {
  const values = [2, 1, 5, 1, 3, 2];
  const active = step === 0 ? [0, 1] : step === 1 ? [0, 1, 2] : [2, 3];
  return (
    <>
      <Heading
        title="正整数数组，找和至少为 7 的最短连续段"
        sub="向右加正数只会增大和；从左移除正数只会减小和"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={139}
        title="窗口 [left, right] · 维护当前 sum"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={165}
          cells={values.map((v, i) => ({
            text: String(v),
            sub: `下标 ${i}`,
            w: 107,
            hue: active.includes(i) ? "sage" : "paper",
          }))}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={80}
        y={292}
        w={640}
        h={147}
        title={
          step === 0
            ? "sum = 3 < 7，扩右"
            : step === 1
              ? "sum = 8 ≥ 7，先记长度 3"
              : "连续收缩与扩右的账单"
        }
        hue={step === 0 ? "yellow" : "sage"}
      >
        {step < 2 ? (
          <>
            <Caption y={354}>
              {step === 0
                ? "当前 [2,1]；纳入下标 2 的 5"
                : "[2,1,5] 达标；best = 3，然后移除左端 2"}
            </Caption>
            <Arrow
              points={[
                [215, 385],
                [585, 385],
              ]}
              label={
                step === 0 ? "right 前进，sum 加 5" : "left 前进，sum 减 2"
              }
            />
            <Caption y={421}>
              {step === 0
                ? "不需要换起点重新累加"
                : "得到 [1,5]，sum = 6；不达标，改为继续扩右"}
            </Caption>
          </>
        ) : (
          <>
            <SlotTape
              x={103}
              y={340}
              cellH={33}
              cells={[
                { text: "[1,5]：6", w: 195, hue: "yellow" },
                { text: "加入 1：[1,5,1]：7", w: 204, hue: "sage" },
                { text: "移除 1：[5,1]：6", w: 195, hue: "yellow" },
              ]}
            />
            <Caption y={407}>
              再加入 3 得 [5,1,3]，和 9；移除 5 得 [1,3]，和 4
            </Caption>
            <Caption y={430}>
              最后加入 2 仍不达标；保留已验证的最短长度 3
            </Caption>
          </>
        )}
      </ArtifactWindow>
      <Caption y={478}>
        左右边界只前进，各不超过 n 次；含负数时，这个单调收缩依据不再成立
      </Caption>
    </>
  );
}

function Heap({ step }: { step: number }) {
  const vals = step === 0 ? [3, 5, 8] : step === 1 ? [11, 5, 8] : [5, 11, 8];
  return (
    <>
      <Heading
        title="保留最大 3 项，小顶堆把最弱候选放在根"
        sub="父节点不大于孩子；兄弟之间不要求排序，堆也不是一份完整排序结果"
      />
      <Arrow
        points={[
          [400, 193],
          [240, 277],
        ]}
      />
      <Arrow
        points={[
          [400, 193],
          [560, 277],
        ]}
      />
      {[
        [400, 161],
        [240, 309],
        [560, 309],
      ].map(([x, y], i) => (
        <g key={i}>
          <Card
            x={x - 50}
            y={y - 30}
            w={100}
            h={60}
            title={String(vals[i])}
            hue={
              step === 1 && i === 0
                ? "peach"
                : step === 2 && i < 2
                  ? "sage"
                  : i === 0
                    ? "yellow"
                    : "blue"
            }
          />
          <Caption x={x} y={i === 0 ? y - 48 : y + 56}>
            {["根 · 最低门槛", "左孩子", "右孩子"][i]}
          </Caption>
        </g>
      ))}
      <ArtifactWindow
        x={54}
        y={103}
        w={214}
        h={100}
        title="流中新值 11"
        hue="yellow"
      >
        <Caption x={161} y={164}>
          {step === 0
            ? "11 > 3，可以入选"
            : step === 1
              ? "替掉 3，根暂时失序"
              : "与较小孩子 5 交换"}
        </Caption>
        <Caption x={161} y={190}>
          {step === 2 ? "只沿一条路径修复" : "若新值 ≤ 根，直接忽略"}
        </Caption>
      </ArtifactWindow>
      {step === 2 && (
        <Arrow
          points={[
            [347, 175],
            [300, 220],
            [265, 275],
          ]}
          dashed
          label="11 下沉"
        />
      )}
      <ArtifactWindow
        x={54}
        y={407}
        w={692}
        h={66}
        title="同样的堆序，另一种优先级含义"
        hue="paper"
      >
        <Caption y={454}>
          定时器可让最早截止时间站根；Top-K 让最弱入选值站根：都只修 O(log K)
          路径
        </Caption>
      </ArtifactWindow>
    </>
  );
}

function StackFrames({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="sum(n) = n + sum(n−1)：加法要等下一层返回"
        sub="栈帧留下局部值与返回位置；仅调用写在最后一行，并不等于尾调用"
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={267}
        h={286}
        title="调用代码与当前位置"
        hue="blue"
      >
        <Caption x={187} y={174}>
          sum(n):
        </Caption>
        <Caption x={187} y={209}>
          if n == 0: return 0
        </Caption>
        <Caption x={187} y={244}>
          return n + sum(n−1)
        </Caption>
        <BudgetBar
          x={80}
          y={290}
          w={215}
          title="活跃帧数"
          capLabel={step === 0 ? "1 帧" : step === 1 ? "3 帧" : "返回后 0 帧"}
          segments={[
            {
              label: step === 1 ? "等待返回" : "栈空间",
              ratio: step === 0 ? 33 : step === 1 ? 100 : 0,
              hue: step === 1 ? "yellow" : "sage",
            },
          ]}
        />
        <Caption x={187} y={372}>
          {step === 2 ? "最终返回 6" : "尚未完成的加法不能丢"}
        </Caption>
      </ArtifactWindow>
      <DiagramZone
        x={383}
        y={112}
        w={362}
        h={286}
        title={step === 2 ? "按后进先出交还结果" : "线程栈 · 新帧向上增长"}
        hue="paper"
      >
        {step === 0 ? (
          <ArtifactWindow
            x={410}
            y={308}
            w={306}
            h={66}
            title="sum(3) · 保存 n = 3"
            hue="blue"
          >
            <Caption x={563} y={357}>
              等待 sum(2)，返回后再加 3
            </Caption>
          </ArtifactWindow>
        ) : step === 1 ? (
          <>
            <ArtifactWindow
              x={410}
              y={149}
              w={306}
              h={63}
              title="sum(1) · 保存 n = 1"
              hue="yellow"
            >
              <Caption x={563} y={197}>
                调用 sum(0)，将得到 0
              </Caption>
            </ArtifactWindow>
            <ArtifactWindow
              x={410}
              y={231}
              w={306}
              h={63}
              title="sum(2) · 保存 n = 2"
              hue="blue"
            >
              <Caption x={563} y={279}>
                等待 sum(1) 返回
              </Caption>
            </ArtifactWindow>
            <ArtifactWindow
              x={410}
              y={313}
              w={306}
              h={63}
              title="sum(3) · 保存 n = 3"
              hue="blue"
            >
              <Caption x={563} y={361}>
                等待 sum(2) 返回
              </Caption>
            </ArtifactWindow>
          </>
        ) : (
          <>
            <SlotTape
              x={410}
              y={165}
              cellH={39}
              cells={[{ text: "sum(1) = 1 + 0 = 1", w: 306, hue: "sage" }]}
            />
            <Arrow
              points={[
                [563, 208],
                [563, 236],
              ]}
            />
            <SlotTape
              x={410}
              y={239}
              cellH={39}
              cells={[{ text: "sum(2) = 2 + 1 = 3", w: 306, hue: "sage" }]}
            />
            <Arrow
              points={[
                [563, 282],
                [563, 310],
              ]}
            />
            <SlotTape
              x={410}
              y={313}
              cellH={39}
              cells={[{ text: "sum(3) = 3 + 3 = 6", w: 306, hue: "sage" }]}
            />
          </>
        )}
      </DiagramZone>
      <Caption y={451}>
        深度随输入增长时，先预算栈空间；循环或显式栈能让容量更可控
      </Caption>
      <Caption y={477}>
        改成尾递归也要确认运行环境是否真的消除帧，不能只看写法推断
      </Caption>
    </>
  );
}

const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch04-guide": [
    {
      label: "四种不变式与进度的可点击追问",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch04-1": [
    { label: "二分第一次比较下标四", render: () => <Binary step={0} /> },
    { label: "二分第二次比较下标六", render: () => <Binary step={1} /> },
    { label: "二分第三次命中下标七", render: () => <Binary step={2} /> },
  ],
  "cs-ch04-2": [
    { label: "窗口和不足时扩右端", render: () => <Window step={0} /> },
    { label: "窗口达标先记录再缩左", render: () => <Window step={1} /> },
    {
      label: "收缩失效后再次扩右保持最优值",
      render: () => <Window step={2} />,
    },
  ],
  "cs-ch04-3": [
    { label: "小顶堆最低候选值守门", render: () => <Heap step={0} /> },
    { label: "替换根后父子堆序暂时失效", render: () => <Heap step={1} /> },
    { label: "与较小孩子交换恢复堆序", render: () => <Heap step={2} /> },
  ],
  "cs-ch04-4": [
    {
      label: "递归保存调用者未完成的加法",
      render: () => <StackFrames step={0} />,
    },
    {
      label: "参数靠近终止条件并压入新帧",
      render: () => <StackFrames step={1} />,
    },
    {
      label: "按后进先出返回并恢复局部值",
      render: () => <StackFrames step={2} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs04">
        <style>{`.golden-cs04 path[marker-end]{filter:none}.golden-cs04 text[font-size="10.5"],.golden-cs04 text[font-size="10.8"],.golden-cs04 text[font-size="11"],.golden-cs04 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
