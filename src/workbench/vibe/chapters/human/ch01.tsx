import { useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  Card,
  DiagramZone,
  SlotTape,
  StepBadge,
  VerdictBadge,
} from "../../shared";
import { bind, step, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Document({ s }: { s: number }) {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        同一页，既给人看，也给浏览器读
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={338}
        h={336}
        title="旅程收藏"
        badge={s === 2 ? "窄屏" : "宽屏"}
        hue="yellow"
      >
        <foreignObject x={63} y={123} width={308} height={275}>
          <main className="vc-lab" aria-label="旅程页面切片">
            <header
              style={{ borderBottom: "1px solid #cfc4ab", paddingBottom: 10 }}
            >
              <div
                className="vc-controls"
                style={{ justifyContent: "space-between" }}
              >
                <strong>安静的旅程</strong>
                {s === 2 ? (
                  <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
                    目录
                  </button>
                ) : (
                  <nav aria-label="旅程导航">路线 · 记录</nav>
                )}
              </div>
              {s === 2 && menu && (
                <nav aria-label="旅程导航" style={{ marginTop: 8 }}>
                  路线 · 记录 · 回顾
                </nav>
              )}
            </header>
            <h1 style={{ fontSize: 21, marginTop: 16, lineHeight: 1.35 }}>
              把路上的片段留下来
            </h1>
            <p style={{ marginTop: 8 }}>截图、链接和自己的见闻。</p>
            <section
              style={{
                marginTop: 14,
                padding: 12,
                background: "#e6edd8",
                borderRadius: 8,
              }}
            >
              <h2 style={{ fontSize: 16 }}>本周路线</h2>
              <article>
                <p>杭州 → 宁波</p>
                <p>沿海两日 · 3 条记录</p>
              </article>
            </section>
          </main>
        </foreignObject>
      </ArtifactWindow>
      {s === 0 ? (
        <DiagramZone
          x={425}
          y={101}
          w={323}
          h={291}
          title="访客的三个问题"
          hue="sage"
        >
          <StepBadge x={452} y={151} num={1} />
          <text x={477} y={156} fontSize={16}>
            这里能帮我留下什么？
          </text>
          <Arrow
            points={[
              [452, 171],
              [452, 202],
            ]}
          />
          <StepBadge x={452} y={226} num={2} />
          <text x={477} y={231} fontSize={16}>
            整理完是什么样子？
          </text>
          <Arrow
            points={[
              [452, 246],
              [452, 277],
            ]}
          />
          <StepBadge x={452} y={301} num={3} />
          <text x={477} y={306} fontSize={16}>
            我从哪一步开始？
          </text>
          <text x={450} y={364} fontSize={13}>
            先有内容次序，再有视觉包装。
          </text>
        </DiagramZone>
      ) : (
        <ArtifactWindow
          x={425}
          y={80}
          w={323}
          h={336}
          title="页面大纲"
          badge="HTML"
          hue="blue"
        >
          <text x={445} y={144} fontSize={15} fontFamily="monospace">
            main
          </text>
          <text x={463} y={184} fontSize={15} fontFamily="monospace">
            header → nav
          </text>
          <text x={463} y={224} fontSize={15} fontFamily="monospace">
            h1 → 页面主题
          </text>
          <text x={463} y={264} fontSize={15} fontFamily="monospace">
            section
          </text>
          <text x={481} y={304} fontSize={15} fontFamily="monospace">
            h2 → 本周路线
          </text>
          <text x={481} y={344} fontSize={15} fontFamily="monospace">
            article → 一条记录
          </text>
          {s === 2 && (
            <VerdictBadge x={445} y={373} ok text="收起导航，正文仍在" />
          )}
        </ArtifactWindow>
      )}
      <text x={48} y={464} fontSize={14}>
        {s === 0
          ? "用途 → 看见结果 → 采取行动；不是先塞满一屏装饰。"
          : s === 1
            ? "辅助工具沿标题和地标定位；字体放大不会自动成为 h1。"
            : "试着展开目录：导航改变，正文的结构与阅读顺序没有改变。"}
      </text>
    </>
  );
}

function Components({ s }: { s: number }) {
  const [archived, setArchived] = useState(false);
  const [compact, setCompact] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        复用一份结构，保留两个对象
      </text>
      <ArtifactWindow
        x={48}
        y={83}
        w={324}
        h={257}
        title="项目 #7"
        badge="旅行"
        hue="yellow"
      >
        <foreignObject x={65} y={128} width={290} height={192}>
          <article
            className="vc-lab"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: compact ? 8 : 16,
            }}
          >
            <h2 style={{ fontSize: compact ? 17 : 21 }}>沿海旅行笔记</h2>
            <p>编号 #7 · {archived ? "已归档" : "进行中"}</p>
            {s === 2 ? (
              <button onClick={() => setArchived(!archived)}>
                {archived ? "恢复项目 #7" : "归档项目 #7"}
              </button>
            ) : (
              <p className="vc-result">标题、状态、入口各有固定位置</p>
            )}
          </article>
        </foreignObject>
      </ArtifactWindow>
      <ArtifactWindow
        x={424}
        y={83}
        w={324}
        h={257}
        title="项目 #12"
        badge="音乐"
        hue="blue"
      >
        <foreignObject x={441} y={128} width={290} height={192}>
          <article
            className="vc-lab"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: compact ? 8 : 16,
            }}
          >
            <h2 style={{ fontSize: compact ? 17 : 21 }}>钢琴练习记录</h2>
            <p>编号 #12 · 进行中</p>
            <p className="vc-result">项目 #7 的修改不会改动这里</p>
          </article>
        </foreignObject>
      </ArtifactWindow>
      {s === 0 ? (
        <>
          <VerdictBadge
            x={48}
            y={371}
            ok={false}
            text="复制两份 JSX，改动容易漏一处"
          />
          <SlotTape
            x={48}
            y={420}
            cells={[
              { text: "页面 A", sub: "自己的卡片代码", w: 212, hue: "yellow" },
              { text: "页面 B", sub: "又一份卡片代码", w: 212, hue: "peach" },
              {
                text: "同一职责",
                sub: "却有两个变化来源",
                w: 276,
                hue: "paper",
              },
            ]}
          />
        </>
      ) : s === 1 ? (
        <>
          <Arrow
            points={[
              [210, 387],
              [210, 351],
            ]}
          />
          <Arrow
            points={[
              [586, 387],
              [586, 351],
            ]}
          />
          <ArtifactWindow
            x={273}
            y={363}
            w={254}
            h={105}
            title="ProjectCard"
            hue="sage"
          >
            <foreignObject x={286} y={403} width={227} height={54}>
              <div className="vc-lab">
                <button
                  aria-pressed={compact}
                  onClick={() => setCompact(!compact)}
                >
                  紧凑排版：{compact ? "开" : "关"}
                </button>
              </div>
            </foreignObject>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <SlotTape
            x={48}
            y={374}
            cells={[
              {
                text: "#7",
                sub: archived ? "archived: true" : "archived: false",
                w: 226,
                hue: archived ? "sage" : "yellow",
              },
              { text: "#12", sub: "archived: false", w: 226, hue: "blue" },
              {
                text: "稳定 ID 定位",
                sub: "不拿数组位置当身份",
                w: 248,
                hue: "paper",
              },
            ]}
          />
          <text x={48} y={465} fontSize={14}>
            点击左卡归档：两张卡共用显示规则，却各自保有状态。
          </text>
        </>
      )}
    </>
  );
}

function TypeHierarchy({ s }: { s: number }) {
  const [created, setCreated] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        用同一段真文案，检查读者先读到什么
      </text>
      <ArtifactWindow
        x={48}
        y={83}
        w={507}
        h={340}
        title="旅程入口"
        badge={s === 0 ? "层级混平" : "安排主次"}
        hue="yellow"
      >
        <foreignObject x={70} y={132} width={463} height={270}>
          <div className="vc-lab">
            <h1
              style={{
                fontSize: s === 0 ? 16 : 26,
                lineHeight: 1.35,
                fontWeight: s === 0 ? 500 : 750,
              }}
            >
              把旅程整理成可以回看的记录
            </h1>
            <p style={{ marginTop: s === 0 ? 12 : 23, fontSize: 16 }}>
              途中收集，回来整理；以后想找时不必重新翻聊天。
            </p>
            <p
              style={{
                marginTop: 14,
                fontSize: s === 0 ? 16 : 13,
                color: s === 0 ? "#302c25" : "#6d6251",
              }}
            >
              支持文字与链接，图片可以在记录中附加。
            </p>
            {s === 2 ? (
              <>
                <button
                  style={{ marginTop: 22 }}
                  onClick={() => setCreated(true)}
                >
                  创建第一个旅程
                </button>
                <p role="status" style={{ marginTop: 12 }}>
                  {created ? "新建草稿 #13 已加入当前页面" : "还没有旅程草稿"}
                </p>
              </>
            ) : (
              <p style={{ marginTop: 22, fontWeight: s === 0 ? 500 : 750 }}>
                下一步：创建第一个旅程
              </p>
            )}
          </div>
        </foreignObject>
      </ArtifactWindow>
      <DiagramZone x={584} y={106} w={164} h={290} title="阅读落点" hue="sage">
        <StepBadge x={612} y={157} num={1} />
        <text x={635} y={162} fontSize={14}>
          用途
        </text>
        <Arrow
          points={[
            [612, 177],
            [612, 205],
          ]}
        />
        <StepBadge x={612} y={229} num={2} />
        <text x={635} y={234} fontSize={14}>
          过程与限制
        </text>
        <Arrow
          points={[
            [612, 249],
            [612, 277],
          ]}
        />
        <StepBadge x={612} y={301} num={3} />
        <text x={635} y={306} fontSize={14}>
          具体行动
        </text>
        <text x={603} y={366} fontSize={12}>
          字阶 + 留白 + 对比
        </text>
      </DiagramZone>
      <text x={48} y={465} fontSize={14}>
        {s === 0
          ? "所有句子一样响亮，读者只能逐句猜重点。"
          : s === 1
            ? "标题讲结果，正文补条件；重要限制仍保持可读。"
            : "入口、等待与结果沿用同一个动作名称，不让用户重新猜。"}
      </text>
    </>
  );
}

export const lessons: Lesson[] = [
  {
    id: "vc-page-structure",
    title: "页面结构怎么分工",
    scene: "vc-page-structure",
    steps: [
      step(
        "先回应访客的疑问",
        "内容顺序先服务任务，再服务装饰。",
        "开头",
        "先交代用途和可见结果，减少理解成本。",
        "行动",
        "知道能得到什么之后，才有理由继续。",
        "动手排版前，先写下访客依次要解决的三个问题。",
        "读懂标题结构",
      ),
      step(
        "字号之外还有文档层级",
        "标题标签让辅助工具找到内容的关系。",
        "地标",
        "导航负责定位，main 承担主要内容。",
        "层级",
        "同级内容使用同级标题，不按字号选标签。",
        "检查页面大纲：每个标题都应该概括它下面的内容。",
        "收起次要导航",
      ),
      step(
        "窄屏保住任务的主线",
        "导航可以折叠，正文仍要按顺序读完。",
        "开关",
        "菜单状态要可读，键盘也能展开。",
        "内容",
        "收入口不等于删掉主要信息。",
        "用手机从用途读到行动，确认没有内容被导航挤走。",
        "比较复用边界",
      ),
    ],
  },
  {
    id: "vc-component-boundary",
    title: "哪些东西应该复用",
    scene: "vc-component-boundary",
    steps: [
      step(
        "重复代码会长出两个变化来源",
        "组件先按职责划分，再判断外观是否相似。",
        "边界",
        "同一个对象的展示规则适合集中维护。",
        "差异",
        "偶然长得相似的业务不必强行合并。",
        "比较两处会因为什么一起改，而不只比较它们的圆角。",
        "统一变化来源",
      ),
      step(
        "一处布局修改，两处一起生效",
        "共享实现让一致性变成结构上的约束。",
        "参数",
        "标题与状态明确传入，不偷偷读取外部变量。",
        "范围",
        "复用负责展示，不替业务决定哪些项目归档。",
        "给组件一个清楚的职责，避免布满互相牵制的开关。",
        "按编号改数据",
      ),
      step(
        "共用视图不等于共用身份",
        "列表更新应按稳定编号找到那个对象。",
        "标识",
        "排序变化后，同一项目仍保留自己的身份。",
        "状态",
        "一次归档只影响目标对象，其他卡片不串值。",
        "可编辑列表用对象 ID 作 key，别用下标顶替身份。",
        "安排阅读主次",
      ),
    ],
  },
  {
    id: "vc-type-reading",
    title: "读者先看到哪一句",
    scene: "vc-type-reading",
    steps: [
      step(
        "满屏重点会互相抵消",
        "层级需要大小、距离和对比一起工作。",
        "主次",
        "核心结果先被读到，补充条件保持清楚。",
        "实稿",
        "占位短句会掩盖长标题和真实限制。",
        "拿最终文案排版，再检查它在窄屏怎样换行。",
        "拉开信息层级",
      ),
      step(
        "让每种文字有自己的工作",
        "标题交代收益，正文解释过程和条件。",
        "行长",
        "正文太宽会难以回到下一行，太窄又频繁折返。",
        "对比",
        "次要信息可以降低一档，不能淡到难以辨认。",
        "不要靠浅小字藏费用、权限或操作后果。",
        "写清入口动作",
      ),
      step(
        "点下去之前能预期结果",
        "动作加对象能减少入口的猜测成本。",
        "连贯",
        "入口、等待和结果使用同一个动作名称。",
        "反馈",
        "动作发生后给出能核对的对象和新状态。",
        "把“立即体验”改成这次确实会执行的具体动作。",
        "量出盒子边界",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-1",
  title: "本章导读",
  scene: "vc-guide-1",
  isOverview: true,
  steps: [
    step(
      "改顶部，为什么连正文也乱了",
      "先划清内容职责，局部修改才有边界。",
      "阅读",
      "用途、结果和行动应当能连续读下来。",
      "维护",
      "同职责的结构集中维护，数据保留各自身份。",
      "给 AI 一次局部修改时，写清范围和不该改变的阅读顺序。",
      "看懂页面骨架",
    ),
  ],
};

export const guidePages: VibePages = {
  "vc-guide-1": [
    {
      label: "一次顶部改动为什么波及整页",
      render: (_paused, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            “只改顶部”，却连正文都被重排。
          </text>
          <ArtifactWindow
            x={48}
            y={80}
            w={300}
            h={308}
            title="这次改动的边界"
            hue="peach"
          >
            <SlotTape
              x={64}
              y={130}
              cells={[{ text: "导航", sub: "定位入口", w: 264, hue: "yellow" }]}
            />
            <SlotTape
              x={64}
              y={206}
              cells={[{ text: "正文", sub: "用途与结果", w: 264, hue: "sage" }]}
            />
            <SlotTape
              x={64}
              y={282}
              cells={[
                { text: "项目卡", sub: "对象与操作", w: 264, hue: "blue" },
              ]}
            />
          </ArtifactWindow>
          <Card
            x={394}
            y={88}
            w={354}
            h={86}
            title="人先看到哪一段？"
            sub="排出内容与标题层级"
            hue="yellow"
            onClick={() => select?.("vc-page-structure")}
          />
          <Card
            x={394}
            y={198}
            w={354}
            h={86}
            title="一处修改，哪些地方应一起变？"
            sub="按同一职责划分组件"
            hue="sage"
            onClick={() => select?.("vc-component-boundary")}
          />
          <Card
            x={394}
            y={308}
            w={354}
            h={86}
            title="用途和下一步够醒目吗？"
            sub="用真实文案校准视觉层级"
            hue="blue"
            onClick={() => select?.("vc-type-reading")}
          />
          <text x={48} y={457} fontSize={14}>
            结构有边界，变化才不会沿着整页漫开。
          </text>
        </>
      ),
    },
  ],
};

export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-01",
    title: "01 · 页面骨架与阅读顺序",
    part: "前端界面与布局",
    swatch: "#d6bc7b",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Document s={s} />,
      (s) => <Components s={s} />,
      (s) => <TypeHierarchy s={s} />,
    ]),
    ...guidePages,
  },
};
