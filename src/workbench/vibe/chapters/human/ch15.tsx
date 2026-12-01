import { useState } from "react";
import {
  ArtifactWindow,
  Card,
  DiagramZone,
  SlotTape,
  VerdictBadge,
} from "../../shared";
import { bind, S, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";
function Information({ s }: { s: number }) {
  const names = [
    "现代简约",
    "Notion 文档",
    "瑞士排版",
    "杂志编辑",
    "Bento 便当格",
    "扁平化",
    "Material",
    "苹果式展示",
  ];
  const [n, setN] = useState([0, 3, 4][s]),
    [selected, setSelected] = useState("收集");
  const grid = n === 4,
    document = n === 1,
    editorial = n === 3,
    swiss = n === 2;
  return (
    <>
      <text x={48} y={47} fontSize={21} fontWeight={750}>
        同样的内容，先改变阅读路径，再比较表面。
      </text>
      <ArtifactWindow
        x={48}
        y={84}
        w={700}
        h={305}
        title={names[n] + " · 同一份旅程内容"}
        hue="blue"
      >
        <foreignObject x={65} y={128} width={666} height={242}>
          <div
            className="vc-lab"
            style={{
              height: "100%",
              display: "flex",
              gap: 18,
              background: n === 6 ? "#ebe4f0" : "#fffdf7",
              padding: n === 6 ? 14 : 0,
              borderRadius: n === 7 ? 24 : 0,
            }}
          >
            {document && (
              <nav
                style={{
                  width: 115,
                  background: "#eeeae0",
                  padding: 12,
                  flexShrink: 0,
                }}
              >
                <strong>旅程目录</strong>
                {["收集", "查阅", "分享"].map((v) => (
                  <p key={v}>
                    <button
                      onClick={() => setSelected(v)}
                      aria-current={v === selected ? "page" : undefined}
                    >
                      {v}
                    </button>
                  </p>
                ))}
              </nav>
            )}
            <section
              style={{
                flex: 1,
                minWidth: 0,
                textAlign: n === 7 ? "center" : "left",
                borderTop: swiss ? "8px solid #a35340" : undefined,
              }}
            >
              <h2
                style={{
                  fontSize: n === 7 ? 30 : 25,
                  margin: "9px 0 12px",
                  fontFamily: editorial ? "Georgia,serif" : undefined,
                }}
              >
                {swiss ? "01 / " : ""}把沿途的内容，留给下次自己。
              </h2>
              <p style={{ margin: "0 0 16px" }}>
                截图、链接与文字，收下后还能按关键词找回。
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: grid
                    ? "2fr 1fr"
                    : editorial
                      ? "1fr 1.4fr"
                      : "repeat(3,1fr)",
                  gap: 10,
                }}
              >
                {["收集", "查阅", "分享"].map((v, i) => (
                  <button
                    key={v}
                    onClick={() => setSelected(v)}
                    aria-pressed={selected === v}
                    style={{
                      minHeight: grid || editorial ? 50 : 60,
                      gridRow: grid && i === 0 ? "span 2" : undefined,
                      gridColumn: editorial && i === 2 ? "1 / -1" : undefined,
                      background:
                        selected === v
                          ? "#dce7cb"
                          : ["#f2e4ba", "#dce5ec", "#eadfea"][i],
                      boxShadow: n === 6 ? "0 4px 7px #55446622" : undefined,
                      borderRadius: n === 5 ? 0 : n === 6 ? 16 : 6,
                      textAlign: "left",
                      padding: 8,
                    }}
                  >
                    <strong>{v}</strong>
                    <span
                      style={{ display: "block", fontSize: 12, marginTop: 5 }}
                    >
                      {
                        ["一路看到的材料", "再次需要的证据", "整理成熟的主题"][
                          i
                        ]
                      }
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <foreignObject x={48} y={406} width={700} height={69}>
        <div className="vc-lab">
          <div className="vc-controls">
            <label>
              切换结构{" "}
              <select
                style={{ width: 220 }}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
              >
                {names.map((v, i) => (
                  <option key={v} value={i}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <output>选中：{selected}</output>
          </div>
          <p style={{ fontSize: 13, margin: "10px 0" }}>
            比较标题、面积与阅读顺序；选中状态也必须能辨认。
          </p>
        </div>
      </foreignObject>
    </>
  );
}
function Material({ s }: { s: number }) {
  const names = [
    "玻璃拟态",
    "新粗野",
    "拟物",
    "新拟态",
    "有机自然",
    "侘寂",
    "Y2K",
    "装饰艺术",
  ];
  const [n, setN] = useState([0, 1, 5][s]),
    [plain, setPlain] = useState(false),
    [volume, setVolume] = useState(45);
  const dark = n === 7 && !plain;
  return (
    <>
      <text x={48} y={47} fontSize={21} fontWeight={750}>
        去掉材质以后，控件还能被找到和操作吗？
      </text>
      <ArtifactWindow
        x={48}
        y={84}
        w={700}
        h={305}
        title={names[n] + " · 同一段音频的播放设置"}
        hue="lavender"
      >
        <foreignObject x={65} y={128} width={666} height={242}>
          <div
            className="vc-lab"
            style={{
              height: "100%",
              padding: 20,
              boxSizing: "border-box",
              background: plain
                ? "#fffdf7"
                : [
                    "linear-gradient(110deg,#b9d2df,#e6bfd3)",
                    "#f5df83",
                    "#d7bea0",
                    "#e2e6e2",
                    "#dfe8d0",
                    "#e7dfcf",
                    "linear-gradient(120deg,#e2bef2,#c4e9ed)",
                    "#243f3e",
                  ][n],
              color: dark ? "#f1dfad" : "#302e29",
              fontFamily: n === 7 ? "Georgia,serif" : undefined,
            }}
          >
            <section
              style={{
                height: "100%",
                boxSizing: "border-box",
                padding: "15px 22px",
                background: plain
                  ? "#fffdf7"
                  : n === 0
                    ? "#fffdf7d9"
                    : n === 7
                      ? "#243f3e"
                      : "#f8f5ec",
                backdropFilter: n === 0 && !plain ? "blur(8px)" : undefined,
                border: plain
                  ? "1px solid #827a68"
                  : n === 1
                    ? "3px solid #302e29"
                    : n === 7
                      ? "2px solid #d9c48e"
                      : "1px solid #b9b2a2",
                borderRadius: plain ? 6 : [18, 0, 12, 28, 35, 2, 36, 0][n],
                boxShadow: plain
                  ? "none"
                  : n === 1
                    ? "7px 7px 0 #302e29"
                    : n === 3
                      ? "7px 7px 13px #b9c0b9,-7px -7px 13px #fff"
                      : n === 2
                        ? "inset 0 2px 8px #8b745533"
                        : "none",
              }}
            >
              <h2 style={{ margin: "0 0 14px", fontSize: 24 }}>
                {n === 7 ? "JOURNEY / 音频笔记" : "海边两日 · 音频笔记"}
              </h2>
              <label style={{ display: "block" }}>
                音量 <strong>{volume}%</strong>
                <input
                  aria-label="播放音量"
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  style={{
                    display: "block",
                    width: "100%",
                    margin: "14px 0",
                    accentColor: dark ? "#d9c48e" : "#6c7858",
                  }}
                />
              </label>
              <p style={{ margin: 0, fontSize: 13 }}>
                {
                  [
                    "透明底层要能回退到实色，正文不跟着背景忽明忽暗。",
                    "硬边硬影突出动作，但不能把所有内容同时加粗。",
                    "实体刻度帮助判断数值，外形仍服从输入范围。",
                    "凸凹阴影只是辅助，边界和文字必须保留对比。",
                    "自然色与圆润轮廓表达语气，不能证明环保功效。",
                    "留白和材料线索需要清楚的字阶，不能把文字淡到看不清。",
                    "年代线索是整体语言，金属渐变不能降低内容对比。",
                    "轴线、比例与重复线条组织秩序，装饰不得抢走音量读数。",
                  ][n]
                }
              </p>
            </section>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <foreignObject x={48} y={409} width={700} height={65}>
        <div className="vc-lab">
          <div className="vc-controls">
            <label>
              材质{" "}
              <select
                style={{ width: 220 }}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
              >
                {names.map((v, i) => (
                  <option key={v} value={i}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <input
                type="checkbox"
                checked={plain}
                onChange={(e) => setPlain(e.target.checked)}
              />{" "}
              撤掉材质比较
            </label>
          </div>
          <p style={{ fontSize: 13, margin: "9px 0" }}>
            数值、标签、键盘焦点不因换皮消失；视觉效果的成本另行评估。
          </p>
        </div>
      </foreignObject>
    </>
  );
}
function SceneType({ s }: { s: number }) {
  const names = [
    "SaaS 官网",
    "企业采购",
    "品牌电商",
    "深色界面",
    "趣味插画",
    "孟菲斯",
    "终端极客",
    "包豪斯",
  ];
  const [n, setN] = useState([0, 2, 6][s]),
    [detail, setDetail] = useState(false);
  const dark = n === 3 || n === 6;
  return (
    <>
      <text x={48} y={47} fontSize={21} fontWeight={750}>
        同样叫官网，用户需要作出的决定并不相同。
      </text>
      <ArtifactWindow
        x={48}
        y={84}
        w={700}
        h={303}
        title={names[n] + " · 信息取舍切面"}
        hue="sage"
      >
        <foreignObject x={65} y={128} width={666} height={241}>
          <div
            className="vc-lab"
            style={{
              height: "100%",
              boxSizing: "border-box",
              padding: 18,
              background: dark ? "#29352f" : n === 5 ? "#f6e5b8" : "#fffdf7",
              color: dark ? "#ecf0e6" : "#302e29",
              fontFamily: n === 6 ? "monospace" : undefined,
              display: "grid",
              gridTemplateColumns: n === 1 ? "1fr 1fr" : "1.25fr 1fr",
              gap: 20,
            }}
          >
            <section>
              <small>
                {
                  [
                    "个人工具 · 先看到用途",
                    "团队协作 · 先看责任边界",
                    "纸质手账 · 比较购买条件",
                    "夜间查阅 · 灰度表面",
                    "新手引导 · 温和语气",
                    "活动发布 · 节奏与强调",
                    "命令与输出样张",
                    "几何秩序 · 信息分工",
                  ][n]
                }
              </small>
              <h2 style={{ fontSize: 25, margin: "16px 0" }}>
                {
                  [
                    "收下后，还能找回来。",
                    "成员变动，资料谁还能读？",
                    "旅行手账 / A5",
                    "昨天的旅程，今天接着读。",
                    "开始整理第一条资料",
                    "每段旅程，都有自己的节奏。",
                    "$ journey find 海边",
                    "收集 / 查阅 / 分享",
                  ][n]
                }
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.7 }}>
                {
                  [
                    "用一条完整记录展示输入、整理和再次查阅。",
                    "权限、数据迁移、实施周期与退出方式都要可核对。",
                    "¥68 / 本；148×210mm，96页；运费与退换条件单列。",
                    "正文不用纯白刺眼；状态还要用文字表达。",
                    "语气可以轻松，动作名称和错误条件仍要直白。",
                    "强调少数重点，保持正文与背景足够对比。",
                    "record-7  海边两日  version-8",
                    "主任务占主区，补充信息按相同轴线对齐。",
                  ][n]
                }
              </p>
            </section>
            <section
              style={{
                borderLeft: "1px solid " + (dark ? "#75857a" : "#c8bd9c"),
                paddingLeft: 20,
              }}
            >
              <h3 style={{ fontSize: 17, margin: "0 0 14px" }}>
                {detail ? "展开的判断依据" : "先看什么证据？"}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.8 }}>
                {detail
                  ? [
                      "输入：海边路线链接。保存为 #7，关键词“海边”能再次找到。",
                      "按角色列出读写范围，提供退出与迁移清单，不用未经核验的认证徽标。",
                      "商品规格、交付费用和适用退换条件与同一款商品对应。",
                      "前景正文与背景分别取色，聚焦和错误仍有清楚边界。",
                      "空状态解释能放什么，成功后显示同一资料编号。",
                      "醒目标题服务本次活动，不把每个区块都做成主角。",
                      "命令、返回编号和版本均保留为可读文本；真实产品另处理执行权限。",
                      "颜色跟着信息角色保持一致，不用纯几何拼贴代替内容。",
                    ][n]
                  : "先展开具体条件，再判断这种呈现是否帮助当前任务。"}
              </p>
              <button
                style={{ color: "#302c25" }}
                onClick={() => setDetail(!detail)}
                aria-expanded={detail}
              >
                {detail ? "收起依据" : "展开依据"}
              </button>
            </section>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <foreignObject x={48} y={407} width={700} height={66}>
        <div className="vc-lab">
          <label>
            使用场景{" "}
            <select
              style={{ width: 220 }}
              value={n}
              onChange={(e) => {
                setN(Number(e.target.value));
                setDetail(false);
              }}
            >
              {names.map((v, i) => (
                <option key={v} value={i}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <p style={{ fontSize: 13, margin: "10px 0" }}>
            场景决定证据与操作优先级；深色、插画和几何只改变呈现语气。
          </p>
        </div>
      </foreignObject>
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-style-order",
    title: "先看信息秩序",
    scene: "vc-style-order",
    steps: [
      S(
        "结构比配色更早决定风格",
        "同样内容可以用文档、网格或叙事节奏组织。",
        "先整理重点与阅读顺序，再决定颜色和材质。",
        "换一种阅读结构",
        "差异：网格、字阶与面积分配改变阅读方式",
        "检验：去掉装饰后仍要能找到主任务",
      ),
      S(
        "风格应该回应内容密度",
        "杂志、文档与便当格适合不同阅读任务。",
        "长文先管行长和节奏，概览再按重点分配面积。",
        "比较大小与主次",
        "组织：连续阅读与并列比较分开处理",
        "窄屏：重排后仍保持自然的内容顺序",
      ),
      S(
        "少装饰也要明确可操作性",
        "简约和扁平更需要清楚的边界与状态。",
        "把默认、聚焦、按下和禁用都纳入同一套规则。",
        "看看表面材质",
        "层级：文字和表面仍有明确前后关系",
        "一致：同角色组件共享尺寸与状态规则",
      ),
    ],
  },
  {
    id: "vc-style-material",
    title: "材质的阅读代价",
    scene: "vc-style-material",
    steps: [
      S(
        "材质传达气质，也消耗注意力",
        "玻璃、硬影与自然纹理都要服务内容。",
        "对比度、清晰边界和低性能回退先于装饰效果。",
        "把装饰拿掉比较",
        "可读：前景信息始终能从背景辨认",
        "性能：重模糊和复杂阴影要控制使用范围",
      ),
      S(
        "熟悉的外形要有明确作用",
        "拟物和新拟态必须让操作更容易理解。",
        "关键控件保留足够对比，不用阴影替代动作说明。",
        "再看留白气质",
        "线索：刻度和位置让功能更直观",
        "风险：装饰不能盖过重要文字和点击范围",
      ),
      S(
        "年代与文化线索不是固定配方",
        "有机、侘寂、Y2K 与装饰艺术都需要完整结构支撑。",
        "风格主张用结构与内容共同表达，不只替换色值。",
        "换一个使用场景",
        "结构：轴线、比例和材料线索形成整体",
        "真实：外观不能证明产品环保、健康或可靠",
      ),
    ],
  },
  {
    id: "vc-style-scene",
    title: "先选使用场景",
    scene: "vc-style-scene",
    steps: [
      S(
        "官网类型由用户决策决定",
        "试用工具和企业采购需要不同信息。",
        "把目标用户的疑问按决定顺序放到页面上。",
        "切到商品与交易",
        "个人：先展示用途、结果与试用路径",
        "组织：补足实施、权限、合规与服务证据",
      ),
      S(
        "图片不能替代购买所需信息",
        "电商需要商品、规格、价格与规则一起成立。",
        "商品画面旁保留完整价格、规格与配送退换条件。",
        "检查深色与终端",
        "路径：看懂商品后能继续完成购买",
        "边界：装饰不能掩盖限制与额外费用",
      ),
      S(
        "趣味和极客表达也要可使用",
        "插画、终端与几何是表达手段。",
        "陌生图形补上动作名称，命令和关键信息保留可读文本。",
        "找出模板痕迹",
        "识别：角色与图形建立一致的品牌语气",
        "操作：手机、键盘和低动态偏好都能完成任务",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-15",
  title: "本章导读",
  scene: "vc-guide-15",
  isOverview: true,
  steps: [
    S(
      "换上风格，为什么内容反而难读",
      "信息顺序、表面材质与使用场景要分开判断。",
      "先保主任务与可读性，再为内容选择稳定的视觉语言。",
      "比较阅读结构",
      "组织：同一份内容可以有不同的阅读节奏。",
      "检验：去掉效果后，动作与状态仍应清楚。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-15": [
    {
      label: "风格是结构、材质与场景的共同选择",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            二十四种风格线索，不是二十四套任意换色。
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "先组织信息",
                sub: "网格、字阶、面积",
                w: 232,
                hue: "blue",
              },
              {
                text: "再比较材质",
                sub: "边界、对比、性能",
                w: 232,
                hue: "lavender",
              },
              {
                text: "回到使用场景",
                sub: "用户此刻要作的决定",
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
            title="内容先按什么读？"
            sub="同一内容，八种结构线索"
            hue="blue"
            onClick={() => select?.("vc-style-order")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="材质拿什么换气质？"
            sub="八种材料语言与可读代价"
            hue="lavender"
            onClick={() => select?.("vc-style-material")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="谁在这里作决定？"
            sub="八种场景的信息取舍"
            hue="sage"
            onClick={() => select?.("vc-style-scene")}
          />
          <text x={48} y={461} fontSize={14}>
            控件可以直接操作；切换以后继续核对同一信息、数值与动作。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-15",
    title: "15 · 风格、材质与适用场景",
    part: "界面与表达品控图鉴",
    swatch: "#ccb1b1",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Information s={s} />,
      (s) => <Material s={s} />,
      (s) => <SceneType s={s} />,
    ]),
    ...guides,
  },
};
