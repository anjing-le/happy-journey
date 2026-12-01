import { useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  BudgetBar,
  Card,
  DiagramZone,
  SlotTape,
  VerdictBadge,
} from "../../shared";
import { bind, step, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Box({ s }: { s: number }) {
  const [borderBox, setBorderBox] = useState(s === 2);
  const [padding, setPadding] = useState(24);
  const content = borderBox ? 240 - 2 * padding - 4 : 240;
  const outer = borderBox ? 240 : 240 + 2 * padding + 4;
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        width: 240px，为什么外框不止 240？
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={412}
        h={315}
        title="真实 CSS 尺寸"
        badge={borderBox ? "border-box" : "content-box"}
        hue="yellow"
      >
        <foreignObject x={64} y={124} width={378} height={252}>
          <div className="vc-lab">
            <div
              style={{
                background: "#ebe3d2",
                padding: "14px 10px",
                minHeight: 137,
              }}
            >
              <div
                data-box-lab
                style={{
                  boxSizing: borderBox ? "border-box" : "content-box",
                  width: 240,
                  padding,
                  border: "2px solid #302c25",
                  background: "#dfebd5",
                  fontSize: 14,
                }}
              >
                <div style={{ background: "#e0e8f2", minHeight: 42 }}>
                  内容 {content} px
                </div>
              </div>
            </div>
            <p style={{ marginTop: 10 }}>实际外框：{outer} px · 容器：358 px</p>
            {s > 0 && (
              <div className="vc-controls" style={{ marginTop: 14 }}>
                <label>
                  <input
                    type="checkbox"
                    checked={borderBox}
                    onChange={(e) => setBorderBox(e.target.checked)}
                  />{" "}
                  border-box
                </label>
                <label>
                  padding{" "}
                  <select
                    value={padding}
                    onChange={(e) => setPadding(Number(e.target.value))}
                  >
                    <option value={12}>12 px</option>
                    <option value={24}>24 px</option>
                    <option value={40}>40 px</option>
                  </select>
                </label>
              </div>
            )}
          </div>
        </foreignObject>
      </ArtifactWindow>
      <DiagramZone
        x={491}
        y={103}
        w={257}
        h={263}
        title="外框怎样分配"
        hue="blue"
      >
        <SlotTape
          x={505}
          y={145}
          cells={[
            { text: "2", sub: "边框", w: 47, hue: "peach" },
            { text: String(padding), sub: "内距", w: 56, hue: "yellow" },
            { text: String(content), sub: "内容", w: 71, hue: "blue" },
            { text: String(padding), sub: "内距", w: 56, hue: "yellow" },
          ]}
        />
        <text x={507} y={229} fontSize={13}>
          右侧再加 2 px 边框
        </text>
        <text x={507} y={260} fontSize={16} fontWeight={750}>
          {borderBox
            ? `240 − ${2 * padding} − 4 = ${content}`
            : `240 + ${2 * padding} + 4 = ${outer}`}
        </text>
        <text x={507} y={299} fontSize={13}>
          {borderBox ? "外框不变，内容区域缩小" : "内容不变，外框向外扩张"}
        </text>
        <text x={507} y={337} fontSize={13}>
          margin 在外面，不进这笔账
        </text>
      </DiagramZone>
      <VerdictBadge
        x={48}
        y={418}
        ok={s === 2}
        text={
          s === 0
            ? "加外边距不会扩大按钮内部点击面"
            : s === 1
              ? "指定宽度不一定等于最终占宽"
              : "先约定外框，再检查长内容换行"
        }
      />
      <text x={48} y={469} fontSize={14}>
        {s === 0
          ? "灰色是外部空间，绿色是内边距，蓝色才是可排文字的内容。"
          : "切换盒模型，再增减内边距：观察到底是哪一块空间在变化。"}
      </text>
    </>
  );
}

function Flex({ s }: { s: number }) {
  const [wrap, setWrap] = useState(s === 2);
  const [narrow, setNarrow] = useState(s > 0);
  const available = narrow ? 330 : 660;
  const [lastAction, setLastAction] = useState("尚未触发操作");
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        三个 150 px 按钮，加上两个 12 px 间距
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={274}
        title="Flex 操作组"
        badge={wrap ? "wrap" : "nowrap"}
        hue="sage"
      >
        <foreignObject x={64} y={124} width={668} height={210}>
          <div className="vc-lab">
            <div
              style={{
                width: available,
                maxWidth: "100%",
                borderRight: "3px dashed #a8654b",
                background: "#efe9dc",
                padding: "12px 0",
                minHeight: 128,
              }}
            >
              <div
                data-flex-lab
                style={{
                  display: "flex",
                  flexWrap: wrap ? "wrap" : "nowrap",
                  gap: 12,
                }}
              >
                {["保存草稿", "发布记录", "更多操作"].map((label) => (
                  <button
                    key={label}
                    onClick={() => setLastAction(`已选择：${label}`)}
                    style={{
                      display: "inline-flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flex: "0 0 150px",
                      height: 44,
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="vc-controls" style={{ marginTop: 15 }}>
              <label>
                <input
                  type="checkbox"
                  checked={narrow}
                  onChange={(e) => setNarrow(e.target.checked)}
                />{" "}
                容器缩到 330 px
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={wrap}
                  onChange={(e) => setWrap(e.target.checked)}
                />{" "}
                允许换行
              </label>
              <span role="status">{lastAction}</span>
            </div>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <SlotTape
        x={48}
        y={389}
        cellH={48}
        cells={[
          {
            text: "最低所需 474 px",
            sub: "150 × 3 + 12 × 2",
            w: 225,
            hue: "yellow",
          },
          {
            text: `可用 ${available} px`,
            sub: narrow ? "少了 144 px" : "剩余 186 px",
            w: 225,
            hue: narrow ? "peach" : "blue",
          },
          {
            text:
              narrow && wrap
                ? "2 项 + 1 项"
                : narrow
                  ? "末项顶出容器"
                  : "3 项同排",
            sub: "DOM 与键盘顺序不变",
            w: 250,
            hue: narrow && !wrap ? "peach" : "sage",
          },
        ]}
      />
      <text x={48} y={472} fontSize={14}>
        不能收缩的项目遇到窄容器，需要换行或重排；裁掉末项只是把问题藏起来。
      </text>
    </>
  );
}

function Grid({ s }: { s: number }) {
  const [narrow, setNarrow] = useState(s > 0);
  const [responsive, setResponsive] = useState(s === 2);
  const cols = narrow && responsive ? 1 : 3;
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        手机上不是把桌面缩成一张邮票
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={322}
        title="旅程详情 · Grid"
        badge={narrow ? "300 px" : "650 px"}
        hue="blue"
      >
        <foreignObject x={64} y={124} width={668} height={259}>
          <div className="vc-lab">
            <div
              style={{
                display: narrow ? "flex" : "block",
                gap: 24,
                alignItems: "flex-start",
              }}
            >
              <div
                data-grid-lab
                style={{
                  width: narrow ? 300 : 650,
                  display: "grid",
                  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                  gap: 12,
                }}
              >
                {[
                  ["① 路线", "杭州 → 宁波"],
                  ["② 当日见闻", "沿海步行与街市记录"],
                  ["③ 旅程回顾", "3 条记录 · 2 张照片"],
                ].map(([title, text], i) => (
                  <section
                    key={title}
                    style={{
                      padding: 10,
                      minWidth: 0,
                      background: ["#f1e2b9", "#dce8ef", "#e0ebd3"][i],
                      borderRadius: 8,
                    }}
                  >
                    <h2 style={{ fontSize: 15 }}>{title}</h2>
                    <p style={{ marginTop: 5 }}>{text}</p>
                  </section>
                ))}
              </div>
              <div
                className="vc-controls"
                style={{
                  marginTop: narrow ? 8 : 16,
                  flexDirection: narrow ? "column" : "row",
                  alignItems: "flex-start",
                  maxWidth: narrow ? 265 : undefined,
                }}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={narrow}
                    onChange={(e) => setNarrow(e.target.checked)}
                  />{" "}
                  窄屏
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={responsive}
                    onChange={(e) => setResponsive(e.target.checked)}
                  />{" "}
                  窄屏重排单列
                </label>
                {narrow && (
                  <p>
                    一列 300 px
                    <br />
                    三列每列 92 px
                    <br />
                    文字和操作不会等比缩小
                  </p>
                )}
              </div>
            </div>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <BudgetBar
        x={48}
        y={433}
        w={700}
        h={30}
        title="300 px 三列：每列只剩 92 px"
        segments={[
          { label: "92 px", ratio: 30.67, hue: "yellow" },
          { label: "间距", ratio: 4, hue: "muted" },
          { label: "92 px", ratio: 30.66, hue: "blue" },
          { label: "间距", ratio: 4, hue: "muted" },
          { label: "92 px", ratio: 30.67, hue: "sage" },
        ]}
      />
    </>
  );
}

const lessons: Lesson[] = [
  {
    id: "vc-box",
    title: "留白到底加在哪里",
    scene: "vc-box",
    steps: [
      step(
        "先分清内外两种空间",
        "内边距属于元素内部，外边距分隔相邻元素。",
        "内部",
        "背景和点击区域包含 padding。",
        "外部",
        "margin 不会增加按钮本身的点击面积。",
        "按钮难点中，先增大内部留白或最小尺寸。",
        "算清最终宽度",
      ),
      step(
        "内容宽度之外还有开销",
        "默认盒模型会把内边距和边框加到指定宽度外。",
        "计算",
        "固定宽布局要把两侧空间都算进去。",
        "故障",
        "几个看似正好的子项相加，仍可能撑出横滚。",
        "排查溢出时查看实际边框盒尺寸，别只读 width。",
        "固定边框宽度",
      ),
      step(
        "外框固定，内部重新分配",
        "border-box 把尺寸约束放在边框外沿。",
        "取舍",
        "内边距增大时，留给内容的宽度就减少。",
        "复查",
        "长标题、输入内容和按钮仍要能换行或合理容纳。",
        "表单控件统一盒模型，再用真实长内容检查布局。",
        "排开一组操作",
      ),
    ],
  },
  {
    id: "vc-flex",
    title: "一排按钮为什么挤坏",
    scene: "vc-flex",
    steps: [
      step(
        "一维关系先确定主轴",
        "Flex 沿主轴分配空间，再处理交叉轴对齐。",
        "方向",
        "row 与 column 会改变主轴方向。",
        "预算",
        "子项宽度与间距一起占用可用空间。",
        "先确定方向和最小尺寸，再调 justify-content。",
        "缩窄可用空间",
      ),
      step(
        "装不下时必须改变约束",
        "不许收缩又不换行，末项就会越过容器。",
        "选择",
        "收缩、换行、收纳各自影响可读性和可达性。",
        "底线",
        "主要操作不能被 overflow: hidden 悄悄裁掉。",
        "用最长按钮文案检查最窄屏，不只检查空白模板。",
        "允许末项换行",
      ),
      step(
        "换行之后仍是一组操作",
        "自动折行能保住尺寸，但顺序还要连贯。",
        "次序",
        "视觉顺序与 DOM 顺序保持一致。",
        "间距",
        "用 gap 管组内距离，不给每项单独凑外边距。",
        "窄屏先允许操作组换行，再考虑收进次要菜单。",
        "改排内容网格",
      ),
    ],
  },
  {
    id: "vc-grid",
    title: "手机页面要重新排",
    scene: "vc-grid",
    steps: [
      step(
        "行列约束交给外层网格",
        "Grid 适合让多项内容共享二维排布规则。",
        "外层",
        "列宽和间距共同决定每项的真实空间。",
        "内层",
        "卡片内部仍可用 Flex 安排局部对齐。",
        "先按内容需要确定最小列宽，再决定能放几列。",
        "观察手机三列",
      ),
      step(
        "没有横滚也可能很难读",
        "强压列宽会先破坏文字和触屏操作。",
        "识别",
        "逐字断行与过小按钮都是布局失败信号。",
        "主线",
        "重要内容不能因为屏幕窄就消失。",
        "验收窄屏要读完真实内容，不能只看滚动条。",
        "切为单列阅读",
      ),
      step(
        "重排之后任务继续",
        "响应式改变布局，保留内容的意义和次序。",
        "层次",
        "用途、示例和行动仍按任务顺序出现。",
        "宽项",
        "表格与代码需要独立的查看策略。",
        "先保住主阅读流，再为必要宽内容设置局部滚动。",
        "组织对象入口",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-2",
  title: "本章导读",
  scene: "vc-guide-2",
  isOverview: true,
  steps: [
    step(
      "手机上的最后一个按钮去哪了",
      "宽度问题要从尺寸分配逐层找起。",
      "尺寸",
      "指定宽度、内边距和边框先算清。",
      "布局",
      "一组操作与整页网格需要不同的排布规则。",
      "拿真实文案缩到最窄屏，观察空间先在哪里用完。",
      "量出盒子边界",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-2": [
    {
      label: "最后一个按钮越过了容器",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            三个按钮，本来正好；换到手机就少了一个。
          </text>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={124}
            title="先把空间账算出来"
            hue="peach"
          >
            <SlotTape
              x={65}
              y={136}
              cells={[
                { text: "3 × 150", sub: "按钮最小宽", w: 220, hue: "yellow" },
                { text: "+ 2 × 12", sub: "组内间距", w: 220, hue: "blue" },
                {
                  text: "= 474 px",
                  sub: "手机仅剩 330 px",
                  w: 220,
                  hue: "peach",
                },
              ]}
            />
          </ArtifactWindow>
          <Card
            x={48}
            y={251}
            w={216}
            h={139}
            title="多出的宽从哪来？"
            sub="内容与边框的尺寸账"
            hue="yellow"
            onClick={() => select?.("vc-box")}
          />
          <Card
            x={290}
            y={251}
            w={216}
            h={139}
            title="一行放不下怎么办？"
            sub="收缩或换行的取舍"
            hue="sage"
            onClick={() => select?.("vc-flex")}
          />
          <Card
            x={532}
            y={251}
            w={216}
            h={139}
            title="整页该怎样重排？"
            sub="从三列到单列阅读"
            hue="blue"
            onClick={() => select?.("vc-grid")}
          />
          <text x={48} y={457} fontSize={14}>
            从占宽算式查到布局策略，别拿裁切掩盖主要操作。
          </text>
        </>
      ),
    },
  ],
};

export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-02",
    title: "02 · 盒模型与响应式布局",
    part: "前端界面与布局",
    swatch: "#d6bc7b",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Box s={s} />,
      (s) => <Flex s={s} />,
      (s) => <Grid s={s} />,
    ]),
    ...guides,
  },
};
