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
import { bind, S, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Product({ s }: { s: number }) {
  const [expanded, setExpanded] = useState(false),
    [denominator, setDenominator] = useState(100);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "“收藏太分散”，先找出到底哪一步做不成"
          : s === 1
            ? "最小版本缩范围，不删掉价值成立所需的环节"
            : "假设同一批 100 位访客，30 位最终找回了内容"}
      </text>
      {s === 0 ? (
        <>
          <ArtifactWindow
            x={48}
            y={86}
            w={306}
            h={278}
            title="需要核对的真实处境"
            hue="blue"
          >
            <SlotTape
              x={65}
              y={139}
              cells={[
                {
                  text: "看到一段好内容",
                  sub: "当时只有手机在手边",
                  w: 270,
                  hue: "yellow",
                },
              ]}
            />
            <SlotTape
              x={65}
              y={226}
              cells={[
                {
                  text: "下次想用却找不到",
                  sub: "散落在不同聊天与收藏夹",
                  w: 270,
                  hue: "peach",
                },
              ]}
            />
            <text x={65} y={334} fontSize={13}>
              观察操作路径，别凭空补职业与年龄
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 223],
              [430, 223],
            ]}
            label="拆成可检查目标"
          />
          <ArtifactWindow
            x={444}
            y={86}
            w={304}
            h={278}
            title="这轮想验证什么"
            hue="sage"
          >
            <text x={462} y={151} fontSize={15}>
              对象：自己收下的一条资料
            </text>
            <text x={462} y={202} fontSize={14}>
              动作：随手收下，过几天再找回
            </text>
            <text x={462} y={253} fontSize={14}>
              阻碍：入口分散、关键词难对上
            </text>
            <text x={462} y={334} fontSize={13}>
              先验证问题，再判断是否需要更多分类
            </text>
          </ArtifactWindow>
          <text x={48} y={459} fontSize={14}>
            用户流程描述允许怎么走；用户旅程还包括跨设备触点、阻碍与真实感受。
          </text>
        </>
      ) : s === 1 ? (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={128}
            title="本轮核心闭环"
            hue="sage"
          >
            <SlotTape
              x={65}
              y={140}
              cells={[
                { text: "收下", w: 165, hue: "yellow" },
                { text: "保存", w: 165, hue: "blue" },
                { text: "检索", w: 165, hue: "sage" },
                { text: "读回", w: 165, hue: "lavender" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow
            x={48}
            y={249}
            w={306}
            h={164}
            title="PRD 的验收边界"
            hue="blue"
          >
            <text x={65} y={310} fontSize={14}>
              输入 URL 或文字，保存为记录 #7
            </text>
            <text x={65} y={352} fontSize={14}>
              换页后关键词能找到同一条内容
            </text>
            <text x={65} y={393} fontSize={13}>
              必要权限、错误恢复不因 MVP 而省略
            </text>
          </ArtifactWindow>
          <ArtifactWindow
            x={444}
            y={249}
            w={304}
            h={164}
            title={expanded ? "新增了未评估依赖" : "候选工作另排优先级"}
            hue={expanded ? "peach" : "yellow"}
          >
            <text x={462} y={310} fontSize={14}>
              {expanded
                ? "成员权限、冲突处理、协作通知"
                : "协作审批、自动配图、订阅付款"}
            </text>
            <text x={462} y={352} fontSize={14}>
              {expanded
                ? "要重新评估范围与交付时间"
                : "列入待办，不等于本轮承诺交付"}
            </text>
            <text x={462} y={393} fontSize={13}>
              路线图定方向，排期图处理依赖时间
            </text>
          </ArtifactWindow>
          <foreignObject x={48} y={439} width={700} height={35}>
            <div className="vc-lab">
              <label>
                <input
                  type="checkbox"
                  checked={expanded}
                  onChange={(e) => setExpanded(e.target.checked)}
                />{" "}
                把多人协作临时加进这轮保存修复
              </label>
            </div>
          </foreignObject>
        </>
      ) : (
        <>
          <BudgetBar
            x={48}
            y={129}
            w={700}
            h={39}
            title="进入：100 / 100"
            segments={[{ label: "进入 100", ratio: 100, hue: "blue" }]}
          />
          <BudgetBar
            x={48}
            y={217}
            w={700}
            h={39}
            title="完成录入：40 / 100"
            segments={[
              { label: "录入 40", ratio: 40, hue: "yellow" },
              { label: "未录入 60", ratio: 60, hue: "muted" },
            ]}
          />
          <BudgetBar
            x={48}
            y={305}
            w={700}
            h={39}
            title="再次找回：30 / 100"
            segments={[
              { label: "找回 30", ratio: 30, hue: "sage" },
              { label: "尚未找回 70", ratio: 70, hue: "muted" },
            ]}
          />
          <foreignObject x={48} y={380} width={700} height={93}>
            <div className="vc-lab">
              <div className="vc-controls">
                <label>
                  计算找回率的分母{" "}
                  <select
                    value={denominator}
                    onChange={(e) => setDenominator(Number(e.target.value))}
                  >
                    <option value={100}>100 位进入者</option>
                    <option value={40}>40 位已录入者</option>
                  </select>
                </label>
                <strong>
                  30 ÷ {denominator} = {(30 / denominator) * 100}%
                </strong>
              </div>
              <p style={{ marginTop: 12, fontSize: 13 }}>
                同窗、同组、同去重口径；漏斗定位流失，原因还要靠观察与访谈解释。
              </p>
            </div>
          </foreignObject>
        </>
      )}
    </>
  );
}

function Website({ s }: { s: number }) {
  const [active, setActive] = useState(
    s === 1 ? "完整示例" : s === 2 ? "使用条件" : "功能",
  );
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        官网让访客先看懂价值，再判断自己能不能用
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={363}
        title="旅程工具 · 官网内容草稿"
        hue="yellow"
      >
        <foreignObject x={65} y={124} width={666} height={299}>
          <main className="vc-lab">
            <header
              className="vc-controls"
              style={{
                justifyContent: "space-between",
                borderBottom: "1px solid #c7baa1",
                paddingBottom: 10,
              }}
            >
              <strong>JOURNEY</strong>
              <nav aria-label="官网内容" className="vc-controls">
                {["功能", "完整示例", "使用条件"].map((name) => (
                  <button
                    key={name}
                    aria-pressed={active === name}
                    onClick={() => setActive(name)}
                  >
                    {name}
                  </button>
                ))}
              </nav>
            </header>
            <h1 style={{ fontSize: 24, lineHeight: 1.3, marginTop: 17 }}>
              把散落的截图和链接，整理成能找回的记录
            </h1>
            <p style={{ marginTop: 9 }}>
              途中先收下，回来再整理；用时不必重新翻聊天。
            </p>
            {active === "功能" ? (
              <section style={{ marginTop: 17 }}>
                <p>收集资料 → 补上自己的理解 → 关键词找回</p>
                <button
                  style={{ marginTop: 16 }}
                  onClick={() => setActive("完整示例")}
                >
                  查看一段完整旅程
                </button>
              </section>
            ) : active === "完整示例" ? (
              <article className="vc-result" style={{ marginTop: 17 }}>
                <h2 style={{ fontSize: 17 }}>记录 #7 · 宁波两日</h2>
                <p style={{ marginTop: 8 }}>输入：海边散步的链接与一句见闻</p>
                <p>整理：路线 / 地点 / 自己的回顾</p>
                <p>找回：“海边” → 同一条记录 #7</p>
              </article>
            ) : (
              <section className="vc-result" style={{ marginTop: 17 }}>
                <h2 style={{ fontSize: 17 }}>决定之前先交代条件</h2>
                <p style={{ marginTop: 8 }}>
                  输入格式、图片限制与导出范围分别列清。
                </p>
                <p>费用、权限与取消规则不能藏到页脚。</p>
              </section>
            )}
          </main>
        </foreignObject>
      </ArtifactWindow>
      <text x={48} y={473} fontSize={14}>
        切换内容入口，观察“用途 → 完整产出 → 使用条件”怎样共同支持一次决定。
      </text>
    </>
  );
}

function Evidence({ s }: { s: number }) {
  const [yearly, setYearly] = useState(true);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "“效率提升 80%”，究竟对谁、在哪段时间、怎样比较？"
          : s === 1
            ? "同一份价目草稿，折合月价不能盖过本次总价"
            : "FAQ 先回答真实疑问，再补清楚的适用条件"}
      </text>
      {s === 0 ? (
        <>
          <ArtifactWindow
            x={48}
            y={86}
            w={306}
            h={266}
            title="缺少口径的主张"
            hue="peach"
          >
            <text x={65} y={154} fontSize={24}>
              效率提升 80%
            </text>
            <text x={65} y={215} fontSize={14}>
              样本是谁？何时收集？与谁比较？
            </text>
            <VerdictBadge
              x={65}
              y={286}
              ok={false}
              text="拿不出依据，先移除数字断言"
            />
          </ArtifactWindow>
          <ArtifactWindow
            x={444}
            y={86}
            w={304}
            h={266}
            title="可检查的使用过程"
            hue="sage"
          >
            <SlotTape
              x={461}
              y={140}
              cells={[
                { text: "输入资料", w: 135, hue: "blue" },
                { text: "完整产出", w: 135, hue: "sage" },
              ]}
            />
            <text x={461} y={243} fontSize={14}>
              操作、记录与结果能够互相核对
            </text>
            <text x={461} y={308} fontSize={13}>
              评价、客户标志与身份展示需要授权
            </text>
          </ArtifactWindow>
          <text x={48} y={458} fontSize={14}>
            一段完整真实过程，比无法核验的漂亮比例更能帮助别人判断。
          </text>
        </>
      ) : s === 1 ? (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={306}
            h={268}
            title="计价方式"
            hue="blue"
          >
            <foreignObject x={65} y={132} width={270} height={201}>
              <div className="vc-lab">
                <label>
                  <input
                    type="radio"
                    name="plan"
                    checked={!yearly}
                    onChange={() => setYearly(false)}
                  />{" "}
                  按月：¥ 12 / 月
                </label>
                <label style={{ marginTop: 20 }}>
                  <input
                    type="radio"
                    name="plan"
                    checked={yearly}
                    onChange={() => setYearly(true)}
                  />{" "}
                  按年：¥ 120 / 年
                </label>
                <p style={{ marginTop: 24 }}>同一权益草稿：每月 10 条旅程</p>
                <p style={{ marginTop: 12 }}>续费周期和取消后访问规则另列</p>
              </div>
            </foreignObject>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 217],
              [430, 217],
            ]}
            label="先算本次支付"
          />
          <ArtifactWindow
            x={444}
            y={85}
            w={304}
            h={268}
            title="用户决定前看到的金额"
            hue="sage"
          >
            <text x={462} y={160} fontSize={25}>
              本次 ¥ {yearly ? 120 : 12}
            </text>
            <text x={462} y={221} fontSize={17}>
              {yearly ? "一次覆盖 12 个月" : "一次覆盖 1 个月"}
            </text>
            <text x={462} y={283} fontSize={14}>
              折合 ¥ {yearly ? 10 : 12} / 月
            </text>
            <text x={462} y={327} fontSize={13}>
              不把折合单价冒充这次应付总额
            </text>
          </ArtifactWindow>
          <VerdictBadge
            x={48}
            y={415}
            ok
            text="周期、总额、权益、续费和取消条件同时清楚"
          />
        </>
      ) : (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={353}
            title="影响使用决定的三个疑问"
            hue="yellow"
          >
            <foreignObject x={65} y={131} width={666} height={286}>
              <div className="vc-lab">
                <details open>
                  <summary style={{ cursor: "pointer", fontWeight: 700 }}>
                    支持哪些输入？
                  </summary>
                  <p style={{ padding: "10px 0" }}>
                    文字和链接；图片格式与大小在上传入口单列。
                  </p>
                </details>
                <details open style={{ marginTop: 14 }}>
                  <summary style={{ cursor: "pointer", fontWeight: 700 }}>
                    内容可以带走吗？
                  </summary>
                  <p style={{ padding: "10px 0" }}>
                    说明导出格式、覆盖范围、权限与有效期。
                  </p>
                </details>
                <details open style={{ marginTop: 14 }}>
                  <summary style={{ cursor: "pointer", fontWeight: 700 }}>
                    换方案后会怎样？
                  </summary>
                  <p style={{ padding: "10px 0" }}>
                    额度、历史内容访问和结算条件一起交代。
                  </p>
                </details>
              </div>
            </foreignObject>
          </ArtifactWindow>
          <text x={48} y={472} fontSize={14}>
            可展开细节，但费用、权限与不可恢复的后果不能默认藏起来。
          </text>
        </>
      )}
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-product",
    title: "先做哪段最值",
    scene: "vc-product",
    steps: [
      S(
        "需求先回到真实处境",
        "角色、目标与阻碍决定这轮要解决什么。",
        "先观察用户完成任务的过程，再决定功能和分类。",
        "圈出最小闭环",
        "发现：用访谈和行为验证问题是否存在",
        "画像：记录有证据的目标与顾虑，不编人物设定",
      ),
      S(
        "最小版本也要让核心价值成立",
        "MVP 缩范围，不省略可信、安全与必要恢复。",
        "PRD 写明目标、范围和可重复验收结果。",
        "定义验证指标",
        "范围：新增候选工作先进入待办排序",
        "排期：路线图定方向，甘特图安排依赖时间",
      ),
      S(
        "用数据定位卡住的一步",
        "流程描述允许怎样走，漏斗统计实际上走到哪。",
        "埋点逐项核对触发、发送与接收，再确定指标口径。",
        "排一张官网骨架",
        "实验：随机分组比较预先确定的指标",
        "解释：流失位置还需观察和访谈说明原因",
      ),
    ],
  },
  {
    id: "vc-site-structure",
    title: "首屏到完整示例",
    scene: "vc-site-structure",
    steps: [
      S(
        "官网围绕访客的问题组织",
        "页头认品牌，首屏讲用途，示例展示结果。",
        "先用线框排内容职责，再讨论颜色和特效。",
        "展开完整示例",
        "首屏：说清谁输入什么、能得到什么",
        "行动：同一区域突出一个主要下一步",
      ),
      S(
        "看完价值，还要看见产出",
        "真实过程和完整结果帮助用户判断是否适合自己。",
        "功能按任务顺序讲，给一个能看完的完整使用过程。",
        "继续交代限制",
        "结构：卡片承载独立对象，列表承接连续步骤",
        "排版：用字阶与统一变量维持全页秩序",
      ),
      S(
        "删掉装饰后，主线仍要清楚",
        "视觉方向服从内容、用户和购买方式。",
        "主色留给关键行动，间距和圆角统一从设计令牌读取。",
        "核对宣传与价格",
        "类型：个人试用与组织采购的信息重点不同",
        "边界：必要限制在用户决定之前展示",
      ),
    ],
  },
  {
    id: "vc-site-evidence",
    title: "证据价格与答疑",
    scene: "vc-site-evidence",
    steps: [
      S(
        "没有来源的效果数字先撤下",
        "让展示的主张能被具体过程和口径核对。",
        "评价保留场景和表达，数字标清对象、时间与方法。",
        "算清本次付款",
        "证据：完整使用过程比虚构客户名单更可靠",
        "授权：公开身份、照片与企业标志前先获许可",
      ),
      S(
        "折合单价不能盖过本次总价",
        "计费周期、权益、续费与取消规则要一起说清。",
        "价格同时写清周期和本次应付总额。",
        "回答真实的顾虑",
        "比较：方案围绕真实需求差异设计",
        "边界：费用和权益限制在行动前清楚展示",
      ),
      S(
        "FAQ 回答影响决定的实际问题",
        "第一句话先给答案，后面补条件。",
        "从真实咨询和使用阻碍归纳问题，别虚构万能问答。",
        "走通手机操作",
        "顺序：先回答能不能、要不要，再解释条件",
        "维护：规则变化时同步更新相关入口和文案",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-13",
  title: "本章导读",
  scene: "vc-guide-13",
  isOverview: true,
  steps: [
    S(
      "页面很漂亮，访客却说不清为什么要用",
      "官网内容跟着用户的判断顺序安排。",
      "先给可检查的完整产出，再交代费用、权限和适用限制。",
      "找出真实阻碍",
      "目标：从真实任务和阻碍确定这轮最小闭环。",
      "表达：用途、证据与条件共同支持下一步决定。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-13": [
    {
      label: "漂亮页面与真正能判断价值之间还差什么",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            访客看完首屏，还不知道自己会得到什么。
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "卡在哪一步？",
                sub: "真实处境与最小目标",
                w: 232,
                hue: "blue",
              },
              {
                text: "能看到完整产出吗？",
                sub: "用途、示例与主要行动",
                w: 232,
                hue: "yellow",
              },
              {
                text: "条件与价格算得清吗？",
                sub: "证据、总额与使用边界",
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
            title="先解决哪个阻碍？"
            sub="目标、MVP、待办与指标"
            hue="blue"
            onClick={() => select?.("vc-product")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="首屏后面该接什么？"
            sub="完整示例与真实使用条件"
            hue="yellow"
            onClick={() => select?.("vc-site-structure")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="这些主张拿什么核对？"
            sub="依据、总价与真实疑问"
            hue="sage"
            onClick={() => select?.("vc-site-evidence")}
          />
          <text x={48} y={461} fontSize={14}>
            功能数量和视觉特效，都不能代替用户能否看懂并完成那件事。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-13",
    title: "13 · 从目标到官网内容",
    part: "实战：从零上线产品官网",
    swatch: "#c4cea2",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Product s={s} />,
      (s) => <Website s={s} />,
      (s) => <Evidence s={s} />,
    ]),
    ...guides,
  },
};
