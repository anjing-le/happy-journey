import { useState } from "react";
import {
  ArtifactWindow,
  Card,
  DiagramZone,
  SlotTape,
  VerdictBadge,
  Arrow,
} from "../../shared";
import { bind, S, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";
const edits = [
  ["模糊动作", "先收一下，再提一层。", "先删除重复字段，再说明必填条件。"],
  [
    "装饰引号",
    "让“收藏”回到“真实”的“生活”。",
    "把收藏按使用场景整理，手机也能找到。",
  ],
  [
    "夸张比喻",
    "一把通往无限可能的钥匙。",
    "把截图和链接放进同一个可搜索列表。",
  ],
  ["抬高立意", "这份清单重建人与人之间的连接。", "清单现在可以按负责人筛选。"],
  [
    "工程口号",
    "让价值闭环，把颗粒度拉满。",
    "记录谁提交了什么，再检查刷新能否读回。",
  ],
  [
    "无条件赞同",
    "这个方向完美，已经洞察了一切。",
    "它能减少录入，但自动分类仍可能分错。",
  ],
  [
    "强行转折",
    "这不是更新，而是生活方式的重建。",
    "这次更新将搜索移到顶部，并保留筛选。",
  ],
  [
    "固定开场",
    "先容我给你一个非常明确的结论。",
    "保存后刷新，仍能读到同一编号与新值。",
  ],
  [
    "碎片化分点",
    "目标。行动。结果。验证。",
    "点击后先等待；明确失败时保留输入。",
  ],
  [
    "多余邀约",
    "需要的话我还可以继续写很多版。",
    "已修复字段错误，构建和保存检查通过。",
  ],
  [
    "安慰替代回答",
    "我会托住每一次迟疑。",
    "先核对错误信息，再提供能验证的处理步骤。",
  ],
];
function Language({ s }: { s: number }) {
  const [n, setN] = useState([0, 4, 7][s]);
  const row = edits[n];
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        删掉姿态之后，句子应该留下更多事实。
      </text>
      <ArtifactWindow
        x={48}
        y={92}
        w={700}
        h={128}
        title={"待修订 · " + row[0]}
        hue="peach"
      >
        <text x={68} y={161} fontSize={17}>
          {row[1]}
        </text>
        <text x={68} y={198} fontSize={13}>
          形容、口号与肯定语气，都不能补上缺失的对象和条件。
        </text>
      </ArtifactWindow>
      <ArtifactWindow
        x={48}
        y={252}
        w={700}
        h={128}
        title="改成能理解、能核对的表达"
        hue="sage"
      >
        <text x={68} y={321} fontSize={17}>
          {row[2]}
        </text>
        <text x={68} y={358} fontSize={13}>
          先回应问题，再交代对象、动作与当前能够验证的结果。
        </text>
      </ArtifactWindow>
      <foreignObject x={48} y={404} width={700} height={70}>
        <div className="vc-lab">
          <label>
            查看表达问题{" "}
            <select
              style={{ width: 220 }}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
            >
              {edits.map((v, i) => (
                <option key={v[0]} value={i}>
                  {v[0]}
                </option>
              ))}
            </select>
          </label>
          <p style={{ fontSize: 13, margin: "10px 0" }}>
            必要术语保留解释，缺少证据时说清限制；不拿安慰或赞同顶替答案。
          </p>
        </div>
      </foreignObject>
    </>
  );
}
function Structure({ s }: { s: number }) {
  const [fixed, setFixed] = useState(s > 0);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "容器每多一层，读者真的多知道一层关系吗？"
          : s === 1
            ? "平均分配版面，会把主任务埋进补充信息。"
            : "先去掉万能口号，再看页面还剩什么价值。"}
      </text>
      {s === 0 ? (
        <>
          <DiagramZone
            x={48}
            y={91}
            w={700}
            h={296}
            title={
              fixed ? "同一主题，用标题与间距组织" : "无新增关系的三层容器"
            }
            hue="blue"
          />
          {!fixed && (
            <DiagramZone
              x={76}
              y={145}
              w={644}
              h={214}
              title="内容区"
              hue="yellow"
            />
          )}
          {!fixed && (
            <DiagramZone
              x={104}
              y={197}
              w={588}
              h={135}
              title="内部内容区"
              hue="sage"
            />
          )}
          <text
            x={fixed ? 70 : 124}
            y={fixed ? 173 : 265}
            fontSize={24}
            fontWeight={700}
          >
            本周旅程
          </text>
          <text x={fixed ? 70 : 124} y={fixed ? 225 : 303} fontSize={15}>
            路线、沿途见闻、回来后的回顾
          </text>
          {fixed && (
            <SlotTape
              x={70}
              y={274}
              cells={[
                { text: "路线", sub: "从哪到哪", w: 210, hue: "yellow" },
                { text: "见闻", sub: "沿途记录", w: 210, hue: "blue" },
                { text: "回顾", sub: "回来再整理", w: 210, hue: "sage" },
              ]}
            />
          )}
        </>
      ) : (
        <ArtifactWindow
          x={48}
          y={91}
          w={700}
          h={296}
          title={fixed ? "按实际任务组织" : "默认模板留下的噪声"}
          hue={fixed ? "sage" : "peach"}
        >
          <foreignObject x={65} y={136} width={666} height={232}>
            <div className="vc-lab" style={{ height: "100%" }}>
              {s === 1 ? (
                <div
                  style={{
                    display: "grid",
                    height: "100%",
                    gap: 12,
                    gridTemplateColumns: fixed ? "2fr 1fr" : "repeat(3,1fr)",
                  }}
                >
                  <section
                    style={{
                      background: "#dfe8d0",
                      padding: 16,
                      gridRow: fixed ? "span 2" : undefined,
                    }}
                  >
                    <h2 style={{ margin: "0 0 14px", fontSize: 23 }}>
                      查回昨天的资料
                    </h2>
                    <p>主任务：关键词与最近记录</p>
                    <p>返回同一条收藏 #7</p>
                  </section>
                  <section style={{ background: "#e3e9ee", padding: 16 }}>
                    <h3 style={{ margin: "0 0 12px", fontSize: 17 }}>
                      使用提示
                    </h3>
                    <p>关键词可以只写一部分。</p>
                  </section>
                  <section style={{ background: "#eee5d7", padding: 16 }}>
                    <h3 style={{ margin: "0 0 12px", fontSize: 17 }}>
                      补充入口
                    </h3>
                    <p>浏览全部分类。</p>
                  </section>
                </div>
              ) : (
                <section
                  style={{
                    height: "100%",
                    padding: 20,
                    boxSizing: "border-box",
                    background: fixed
                      ? "#fffdf7"
                      : "radial-gradient(circle at 80% 40%,#d6bfec,transparent 35%),radial-gradient(circle at 20% 65%,#b6c9e7,transparent 35%),#eee7f4",
                  }}
                >
                  <h2 style={{ fontSize: 28, margin: "0 0 20px" }}>
                    {fixed ? "把路上收下的内容找回来" : "开启无限未来"}
                  </h2>
                  <p style={{ fontSize: 17, lineHeight: 1.8 }}>
                    {fixed
                      ? "输入关键词“海边”，定位到昨天保存的 #7，继续阅读。"
                      : "面向未来的全能智能平台，为生活带来无限可能。"}
                  </p>
                  <p style={{ fontSize: 14 }}>
                    {fixed
                      ? "动作、对象与产出形成一条阅读主线。"
                      : "背景很热闹，却没有交代产品到底帮助谁做什么。"}
                  </p>
                </section>
              )}
            </div>
          </foreignObject>
        </ArtifactWindow>
      )}
      <foreignObject x={48} y={413} width={700} height={61}>
        <div className="vc-lab">
          <label>
            <input
              type="checkbox"
              checked={fixed}
              onChange={(e) => setFixed(e.target.checked)}
            />{" "}
            用内容关系替换默认模板
          </label>
          <p style={{ fontSize: 13, margin: "12px 0" }}>
            每条边界、每块面积和每处强调，都应能说明它服务哪种内容关系。
          </p>
        </div>
      </foreignObject>
    </>
  );
}
function Usability({ s }: { s: number }) {
  const [fixed, setFixed] = useState(s > 0),
    [filter, setFilter] = useState(false),
    [clicks, setClicks] = useState(0),
    [opened, setOpened] = useState(false),
    [created, setCreated] = useState(false),
    [editing, setEditing] = useState(false),
    [archived, setArchived] = useState(false),
    [title, setTitle] = useState("海边两日");
  const records = [
    { name: "旅行记录", active: true },
    { name: "音乐笔记", active: false },
    { name: "摄影记录", active: true },
  ];
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "按钮变了颜色，列表为什么还是原样？"
          : s === 1
            ? "入口、确认与结果，都在说同一个对象吗？"
            : "触屏看不到悬停提示，动作必须自己说清楚。"}
      </text>
      <ArtifactWindow
        x={48}
        y={90}
        w={700}
        h={302}
        title={
          s === 0 ? "筛选现场" : s === 1 ? "对象与动作命名" : "记录 #7 的操作"
        }
        hue="blue"
      >
        <foreignObject x={65} y={135} width={666} height={238}>
          <div className="vc-lab">
            {s === 0 ? (
              <>
                <div className="vc-controls">
                  <button
                    aria-pressed={filter}
                    onClick={() => {
                      setFilter(!filter);
                      setClicks(clicks + 1);
                    }}
                  >
                    只看进行中
                  </button>
                  <button onClick={() => setFilter(false)}>清除条件</button>
                  <output>
                    点击 {clicks} 次 / {fixed && filter ? 2 : 3} 项结果
                  </output>
                </div>
                <p style={{ fontSize: 13 }}>
                  当前条件：{filter ? "进行中" : "全部"}；
                  {fixed
                    ? "列表与条件使用同一份状态"
                    : "按钮高亮改变，集合尚未应用条件"}
                </p>
                <ul style={{ paddingLeft: 24, lineHeight: 2.3 }}>
                  {records
                    .filter((r) => !fixed || !filter || r.active)
                    .map((r) => (
                      <li key={r.name}>
                        {r.name} · {r.active ? "进行中" : "已结束"}
                      </li>
                    ))}
                </ul>
              </>
            ) : s === 1 ? (
              <>
                <button
                  onClick={() => {
                    setOpened(true);
                    setCreated(false);
                  }}
                >
                  {fixed ? "创建笔记" : "新建页面"}
                </button>
                {opened && (
                  <section
                    style={{
                      marginTop: 18,
                      padding: 16,
                      border: "1px solid #c2b8a2",
                      background: "#f6f0df",
                    }}
                  >
                    <h3 style={{ margin: "0 0 14px", fontSize: 19 }}>
                      {fixed ? "创建笔记" : "添加记录"}
                    </h3>
                    <p>名称：海边两日</p>
                    <div className="vc-controls">
                      <button
                        onClick={() => {
                          setOpened(false);
                          setCreated(true);
                        }}
                      >
                        确认创建
                      </button>
                      <button onClick={() => setOpened(false)}>取消</button>
                    </div>
                  </section>
                )}
                {created && (
                  <p role="status" style={{ marginTop: 22 }}>
                    ✓ {fixed ? "笔记已创建" : "文档已生成"}：海边两日
                  </p>
                )}
              </>
            ) : (
              <>
                <h2 style={{ fontSize: 23, margin: "0 0 16px" }}>
                  {archived ? "已归档：" : ""}
                  {title}
                </h2>
                <div className="vc-controls">
                  <button
                    aria-label="编辑标题"
                    disabled={archived}
                    onClick={() => setEditing(true)}
                  >
                    编辑标题
                  </button>
                  <button
                    disabled={archived}
                    onClick={() => {
                      setArchived(true);
                      setEditing(false);
                    }}
                  >
                    归档记录
                  </button>
                  {archived && (
                    <button onClick={() => setArchived(false)}>
                      移回记录列表
                    </button>
                  )}
                </div>
                {editing && (
                  <form
                    style={{ marginTop: 20 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setEditing(false);
                    }}
                  >
                    <label>
                      标题{" "}
                      <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        maxLength={24}
                      />
                    </label>{" "}
                    <button type="submit">完成编辑</button>
                  </form>
                )}
                <p role="status" style={{ fontSize: 13, marginTop: 22 }}>
                  {archived
                    ? "记录移到归档区，仍可恢复。"
                    : editing
                      ? "正在编辑同一条记录 #7。"
                      : "名称不依赖鼠标悬停；键盘可以逐个聚焦操作。"}
                </p>
              </>
            )}
          </div>
        </foreignObject>
      </ArtifactWindow>
      {s < 2 ? (
        <foreignObject x={48} y={415} width={700} height={59}>
          <div className="vc-lab">
            <label>
              <input
                type="checkbox"
                checked={fixed}
                onChange={(e) => {
                  setFixed(e.target.checked);
                  setOpened(false);
                  setCreated(false);
                }}
              />{" "}
              {s === 0
                ? "让条件真正参与结果计算"
                : "入口、确认和反馈统一叫笔记"}
            </label>
            <p style={{ fontSize: 13, margin: "11px 0" }}>
              检查状态与结果，不把点击次数和按钮颜色当成任务完成证据。
            </p>
          </div>
        </foreignObject>
      ) : (
        <SlotTape
          x={48}
          y={430}
          cells={[
            { text: "名称可读", w: 232, hue: "yellow" },
            { text: "键盘可达", w: 232, hue: "blue" },
            { text: "结果可恢复", w: 236, hue: "sage" },
          ]}
          cellH={35}
        />
      )}
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-editorial-language",
    title: "把对象动作说清",
    scene: "vc-editorial-language",
    steps: [
      S(
        "先检查信息有没有增加",
        "修辞不能替代对象、条件和可核验结果。",
        "把模糊动词改成具体动作，写出它影响的对象。",
        "删掉工程口号",
        "表达：少用读者需要翻译的暗号",
        "事实：不把肯定语气当成证据",
      ),
      S(
        "行业术语也要承担解释责任",
        "必要概念讲清含义，不拿名词堆出气势。",
        "每个专业词都应帮助读者理解一个具体机制。",
        "直接回答问题",
        "判断：缺证据时说清缺什么和怎样查",
        "语气：不要用赞同和安慰替代分析",
      ),
      S(
        "答案能直接开始就直接开始",
        "能顺着讲清的话，不必拆成一串空点。",
        "先回应当前问题，交付后报告实际变化与检查结果。",
        "减少页面套框",
        "顺序：先说关键事实，再给必要推理",
        "结束：有真正缺失的信息才继续提问",
      ),
    ],
  },
  {
    id: "vc-editorial-layout",
    title: "去掉无效装饰",
    scene: "vc-editorial-layout",
    steps: [
      S(
        "边界应该说明内容关系",
        "多套一层框，不会自动多一层逻辑。",
        "同组内容先用标题和间距组织，独立对象再加边界。",
        "重新分配主次",
        "分组：线和容器表达真实的内容从属",
        "强调：普通说明不必条条加彩色竖线",
      ),
      S(
        "平均分配容易掩盖主任务",
        "面积、位置和层级应该反映信息价值。",
        "给主任务更多空间，辅助信息退到第二层。",
        "撤掉无关特效",
        "主次：不要默认三卡等宽、所有标题同样大",
        "适配：手机上按优先级重排，而非一路堆到底",
      ),
      S(
        "品牌感不能靠默认特效代劳",
        "光球、表情和飞入动画都需要实际用途。",
        "先让内容清楚可读，再保留对识别有帮助的装饰。",
        "检查操作结果",
        "阅读：长标题要有正常行距和断行",
        "动效：状态变化值得反馈，正文不必每段飞入",
      ),
    ],
  },
  {
    id: "vc-editorial-use",
    title: "操作结果可核对",
    scene: "vc-editorial-use",
    steps: [
      S(
        "能点的控件必须产生可观察结果",
        "条件、结果数量和当前状态要一起更新。",
        "筛选用真实结果变化验收，不只检查按钮颜色。",
        "统一动作名称",
        "反馈：告诉用户改了哪个条件",
        "恢复：允许清除条件并回到原集合",
      ),
      S(
        "同一件事保持同一个称呼",
        "入口、弹窗和结果文案应对应同一对象。",
        "维护一份核心对象与动作命名，避免各页面自行起名。",
        "让操作不靠猜",
        "定位：名称帮助用户理解现在在哪里",
        "关联：错误信息也使用同一对象名称",
      ),
      S(
        "清楚的动作适用于不同设备",
        "触屏无法悬停，键盘用户也需要稳定的名字和位置。",
        "高风险或陌生操作保留可读名称，并检查聚焦与退出路径。",
        "回看学习地图",
        "可达：不靠鼠标才出现的入口也能使用",
        "节制：清楚的名称无需再重复一段说明",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-16",
  title: "本章导读",
  scene: "vc-guide-16",
  isOverview: true,
  steps: [
    S(
      "像成品的界面，为什么用起来别扭",
      "文字、分组和动作都要增加能使用的信息。",
      "删掉套话和无效容器，再沿实际状态核对每个入口。",
      "找出模糊表达",
      "文字：对象、条件与动作取代修辞姿态。",
      "交互：名称、状态与结果保持一致。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-16": [
    {
      label: "从表达、视觉关系到真实操作",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            一句话有没有信息，一个按钮有没有结果？
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "说到具体对象",
                sub: "读者不用再翻译",
                w: 232,
                hue: "yellow",
              },
              {
                text: "边界表达关系",
                sub: "主次与从属有依据",
                w: 232,
                hue: "blue",
              },
              {
                text: "动作改变状态",
                sub: "结果与恢复可核对",
                w: 236,
                hue: "sage",
              },
            ]}
          />
          <Card
            x={48}
            y={235}
            w={216}
            h={150}
            title="这句话增加了什么？"
            sub="十一类表达问题逐个对照"
            hue="yellow"
            onClick={() => select?.("vc-editorial-language")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="这层框有什么关系？"
            sub="分组、主次与装饰取舍"
            hue="blue"
            onClick={() => select?.("vc-editorial-layout")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="点下去，结果变了吗？"
            sub="筛选、命名与动作恢复"
            hue="sage"
            onClick={() => select?.("vc-editorial-use")}
          />
          <text x={48} y={461} fontSize={14}>
            同一套对象名称贯穿入口、处理中与结果，触屏和键盘都能完成关键路径。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-16",
    title: "16 · 表达与交互品控",
    part: "界面与表达品控图鉴",
    swatch: "#ccb1b1",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Language s={s} />,
      (s) => <Structure s={s} />,
      (s) => <Usability s={s} />,
    ]),
    ...guides,
  },
};
