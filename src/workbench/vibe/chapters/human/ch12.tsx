import { useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  BudgetBar,
  Card,
  DiagramZone,
  SlotTape,
  VerdictBadge,
  MetricStrip,
  IsoActorPlatform,
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
} from "../../shared";
import { bind, S, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Delivery({ s }: { s: number }) {
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        同一提交 C3，在源码、产物和用户手里有三个进度
      </text>
      <ArtifactWindow
        x={48}
        y={85}
        w={306}
        h={211}
        title="构建记录"
        badge="commit C3"
        hue={s === 0 ? "peach" : "sage"}
      >
        <SlotTape
          x={65}
          y={139}
          cells={[
            { text: "类型 / 测试", w: 135, hue: "blue" },
            {
              text: s === 0 ? "exit 1" : "exit 0",
              w: 135,
              hue: s === 0 ? "peach" : "sage",
            },
          ]}
        />
        <text x={65} y={235} fontSize={14}>
          {s === 0 ? "SaveForm.tsx:42 · 类型错误" : "构建成功：app-a3.js"}
        </text>
        <text x={65} y={272} fontSize={13}>
          {s === 0 ? "产物未产生，停止发布" : "产物记录对应 C3 与环境配置"}
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 192],
          [430, 192],
        ]}
        label={s === 0 ? "门禁阻断" : "部署与访问"}
        muted={s === 0}
      />
      <ArtifactWindow
        x={444}
        y={85}
        w={304}
        h={211}
        title="用户入口读取"
        badge="/"
        hue={s === 2 ? "sage" : "peach"}
      >
        <text x={462} y={150} fontSize={14}>
          index.html → {s === 2 ? "app-a3.js" : "app-a2.js"}
        </text>
        <text x={462} y={198} fontSize={14}>
          资源指纹：{s === 2 ? "与 C3 构建一致" : "仍属于上一个版本"}
        </text>
        <text x={462} y={246} fontSize={13}>
          {s === 2
            ? "继续走关键操作与新页面读回"
            : "平台接受发布，不等于用户已拿到"}
        </text>
      </ArtifactWindow>
      <SlotTape
        x={48}
        y={344}
        cellH={50}
        label="用户实际经过的交付路径"
        cells={[
          { text: "域名 / DNS", sub: "入口指向哪儿", w: 175, hue: "yellow" },
          { text: "托管目标", sub: "哪套环境在服务", w: 175, hue: "blue" },
          {
            text: "入口 HTML",
            sub: "引用哪份资源",
            w: 175,
            hue: s === 2 ? "sage" : "peach",
          },
          {
            text: "版本化 JS",
            sub: "下载字节与本次产物核对",
            w: 175,
            hue: s === 2 ? "sage" : "muted",
          },
        ]}
      />
      <text x={48} y={465} fontSize={14}>
        配置随环境选择，密钥留在服务端；静态资源到达以后，关键业务仍要重新走通。
      </text>
    </>
  );
}

const point = (x: number, y: number): [number, number, number] => [
  (y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)),
  (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)),
  0,
];
function Releases({ s, paused }: { s: number; paused: boolean }) {
  const [switched, setSwitched] = useState(false);
  const old =
    s === 0
      ? switched
        ? 0
        : 100
      : s === 1
        ? switched
          ? 0
          : 90
        : switched
          ? 0
          : 100;
  const newer = 100 - old;
  return (
    <>
      <MetricStrip
        x={48}
        y={18}
        items={[
          { label: "本批请求", value: "100 个", tone: "neutral" },
          {
            label: s === 0 ? "C3 旧路径" : s === 1 ? "v1" : "蓝环境",
            value: `${old} 个`,
            tone: "accent",
          },
          {
            label: s === 0 ? "C3 新路径" : s === 1 ? "v2" : "绿环境",
            value: `${newer} 个`,
            tone: newer ? "sage" : "neutral",
          },
        ]}
      />
      <text x={48} y={102} fontSize={20} fontWeight={750}>
        {s === 0
          ? "功能开关：同一个部署，选择不同代码路径"
          : s === 1
            ? "金丝雀：先让少量真实流量进入新版本"
            : "蓝绿：两套完整环境之间切换生产入口"}
      </text>
      <IsoActorPlatform
        x={0}
        y={0}
        dx={2}
        dy={2}
        originX={140}
        originY={265}
        unit={25}
        label="用户请求"
        count={3}
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={520}
        originY={215}
        unit={25}
        dx={2}
        dy={2}
        dz={1.2}
        title={s === 0 ? "旧路径" : s === 1 ? "版本 v1" : "蓝环境"}
        glyph="server"
        spec={`${old} / 100 个请求`}
        tone={old ? "accent" : "ghost"}
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={520}
        originY={350}
        unit={25}
        dx={2}
        dy={2}
        dz={1.2}
        title={s === 0 ? "新路径" : s === 1 ? "版本 v2" : "绿环境"}
        glyph="server"
        spec={`${newer} / 100 个请求`}
        tone={newer ? "sage" : "ghost"}
      />
      <IsoFlow
        points={[
          point(197, 279),
          point(318, 279),
          point(318, 230),
          point(478, 230),
        ]}
        originX={400}
        originY={280}
        unit={25}
        active={old > 0}
        muted={!old}
        paused={paused}
        arrow
        label={`${old} 个`}
      />
      <IsoFlow
        points={[
          point(197, 294),
          point(292, 294),
          point(292, 365),
          point(478, 365),
        ]}
        originX={400}
        originY={280}
        unit={25}
        active={newer > 0}
        muted={!newer}
        paused={paused}
        arrow
        label={`${newer} 个`}
      />
      <foreignObject x={592} y={184} width={151} height={194}>
        <div className="vc-lab">
          <label>
            <input
              type="checkbox"
              checked={switched}
              onChange={(e) => setSwitched(e.target.checked)}
            />{" "}
            {s === 0
              ? "打开新路径"
              : s === 1
                ? "扩大到全部流量"
                : "切换到绿环境"}
          </label>
          <p style={{ marginTop: 20, fontSize: 13 }}>
            {s === 0
              ? "关闭开关不撤回同版其他改动。"
              : s === 1
                ? "扩大之前先观察错误、延迟与任务结果。"
                : "回切前确认旧环境仍能读懂当前数据。"}
          </p>
        </div>
      </foreignObject>
      <ArtifactWindow
        x={48}
        y={406}
        w={700}
        h={55}
        title="切换之外的边界"
        hue="yellow"
      >
        <text x={66} y={449} fontSize={13}>
          数据库迁移、已发通知与队列任务不会随入口自动回到过去。
        </text>
      </ArtifactWindow>
      <StageLegend
        x={48}
        y={474}
        items={[
          { label: "流量分配", color: "#e8bf67" },
          { label: "环境可回切，外部效果另行对账", color: "#7fa36c" },
        ]}
      />
    </>
  );
}

function Signals({ s }: { s: number }) {
  const [closed, setClosed] = useState(s === 2);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "把错误对到版本、请求与失败步骤，再找真正断点"
          : "同样每 100 个请求，发布前后错误数怎样变？"}
      </text>
      {s === 0 ? (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={264}
            title="request-7 · release C3"
            hue="blue"
          >
            <SlotTape
              x={65}
              y={141}
              cells={[
                { text: "14:02:18", w: 220, hue: "yellow" },
                { text: "op-17 / record-7", w: 220, hue: "blue" },
                { text: "write timeout", w: 220, hue: "peach" },
              ]}
            />
            <text x={66} y={238} fontSize={15}>
              validate ✓ → authorize ✓ → repository.write ✕
            </text>
            <text x={66} y={289} fontSize={14}>
              handler → service → repository：先找相关项目帧
            </text>
            <text x={66} y={329} fontSize={13}>
              请求关联与审计记录有不同职责，秘密字段不能直接落日志
            </text>
          </ArtifactWindow>
          <ArtifactWindow
            x={48}
            y={386}
            w={700}
            h={74}
            title="超时后核对操作事实"
            hue="yellow"
          >
            <text x={66} y={438} fontSize={14}>
              按 op-17 查实际写入状态；等待超时不会撤销远端已经发生的动作。
            </text>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <SlotTape
            x={48}
            y={99}
            label="固定分母：每个观察窗 100 个请求"
            cells={[
              { text: "14:00 · C2", sub: "发布前", w: 175, hue: "blue" },
              { text: "14:01 · C3", sub: "发布新版", w: 175, hue: "yellow" },
              { text: "14:02 · C3", sub: "继续观察", w: 175, hue: "peach" },
              {
                text: closed ? "14:03 · 旧路径" : "14:03 · C3",
                sub: closed ? "关闭新路径" : "异常持续",
                w: 175,
                hue: closed ? "sage" : "peach",
              },
            ]}
          />
          <BudgetBar
            x={48}
            y={232}
            w={700}
            h={34}
            title="14:00 · 错误 1 / 100"
            segments={[
              { label: "1", ratio: 1, hue: "peach" },
              { label: "成功 99", ratio: 99, hue: "sage" },
            ]}
          />
          <BudgetBar
            x={48}
            y={308}
            w={700}
            h={34}
            title="14:01 · 错误 18 / 100"
            segments={[
              { label: "错误 18", ratio: 18, hue: "peach" },
              { label: "成功 82", ratio: 82, hue: "sage" },
            ]}
          />
          <BudgetBar
            x={48}
            y={384}
            w={700}
            h={34}
            title={`14:03 · 错误 ${closed ? 1 : 19} / 100`}
            segments={[
              {
                label: closed ? "1" : "错误 19",
                ratio: closed ? 1 : 19,
                hue: "peach",
              },
              {
                label: closed ? "成功 99" : "成功 81",
                ratio: closed ? 99 : 81,
                hue: "sage",
              },
            ]}
          />
          <foreignObject x={48} y={440} width={700} height={37}>
            <div className="vc-lab">
              <label>
                <input
                  type="checkbox"
                  checked={closed}
                  onChange={(e) => setClosed(e.target.checked)}
                />{" "}
                14:03 关闭新路径；止损后继续核对未完成任务与数据完整性
              </label>
            </div>
          </foreignObject>
        </>
      )}
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-delivery",
    title: "从构建到线上读回",
    scene: "vc-delivery",
    steps: [
      S(
        "构建先产生明确的交付物",
        "源码、构建结果与运行版本分别保留关联。",
        "产物写入可追溯版本，再用目标地址核对资源指纹。",
        "部署后查入口",
        "检查：保留退出码和错误位置",
        "配置：确认目标环境与所需参数",
      ),
      S(
        "平台接受发布后，还要核对用户入口",
        "HTML、CDN 与静态资源可能处在不同更新阶段。",
        "先对入口与资源版本，再检查关键用户路径。",
        "核对用户新版",
        "地址：检查 DNS 与实际托管目标",
        "缓存：版本化文件与入口更新分别验证",
      ),
      S(
        "发布完成以真实任务走通为准",
        "让页面实际加载和用户操作共同提供证据。",
        "每次发布保存提交、产物、目标地址和关键验收结果。",
        "控制新版本流量",
        "运行：用户拿到正确 JS 与配置",
        "业务：主流程成功，错误和恢复也可用",
      ),
    ],
  },
  {
    id: "vc-release",
    title: "灰度、开关与回退",
    scene: "vc-release",
    steps: [
      S(
        "先限定变化影响的范围",
        "功能开关控制同一部署中的某条代码路径。",
        "关闭开关后复查入口和外部状态，再决定是否回滚。",
        "让少量流量先用",
        "区分：开关不移除同版其他修改",
        "维护：无用开关确认后清理，避免长期分叉",
      ),
      S(
        "小流量先暴露真实问题",
        "金丝雀发布要有明确的扩大和停止条件。",
        "先定健康指标与观察窗口，再逐步增加新版流量。",
        "切换完整环境",
        "衡量：错误、延迟与关键任务结果一起看",
        "恢复：保留快速回旧版或暂停的路径",
      ),
      S(
        "切应用前先检查数据兼容",
        "蓝绿能切入口，不能自动撤回已经发生的外部效果。",
        "破坏性迁移前独立备份并演练恢复。",
        "用信号定位故障",
        "应用：旧版仍需能理解当前数据结构",
        "外部：付款、发信与队列任务单独处理",
      ),
    ],
  },
  {
    id: "vc-observe",
    title: "上线怎样查问题",
    scene: "vc-observe",
    steps: [
      S(
        "一条错误要能找回执行现场",
        "给请求、版本和关键步骤稳定的关联线索。",
        "日志至少包含时间、请求标识、关键步骤和错误类别。",
        "把异常对到版本",
        "定位：从调用栈找到相关项目帧",
        "保护：限制私密字段与日志访问范围",
      ),
      S(
        "持续观察才能知道何时变坏",
        "同一口径的时间窗口才能解释变化。",
        "报警关联版本和响应动作，别只堆没有责任人的图表。",
        "止损后继续核验",
        "指标：分母、时间窗口与环境一致",
        "响应：明确何时降级、回退或调查",
      ),
      S(
        "曲线恢复后仍要补业务对账",
        "止住新错误以后，还要处理已有损伤。",
        "超时任务按稳定编号核对，必要时补偿遗漏效果。",
        "先确定产品目标",
        "止损：先限制新的影响范围",
        "收尾：检查未完成任务、错误记录与数据完整性",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-12",
  title: "本章导读",
  scene: "vc-guide-12",
  isOverview: true,
  steps: [
    S(
      "发布完成了，用户为什么还在看旧版",
      "产物、流量和业务结果要沿用户入口逐层核对。",
      "发布前定回退条件，发布后核实际版本与关键任务，异常后补业务对账。",
      "从提交开始构建",
      "到达：提交、构建产物、入口 HTML 和资源指纹相互对应。",
      "恢复：开关、灰度与环境回切各有边界，外部效果单独处理。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-12": [
    {
      label: "上线之后还需要三条可核验的路径",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            流水线绿了，用户却没更新；新错误又开始增长。
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "C3 → app-a3.js",
                sub: "版本产物可追溯",
                w: 232,
                hue: "blue",
              },
              {
                text: "流量先影响谁？",
                sub: "扩大与回退有边界",
                w: 232,
                hue: "yellow",
              },
              {
                text: "错误从哪步开始？",
                sub: "版本、请求与步骤对齐",
                w: 236,
                hue: "peach",
              },
            ]}
          />
          <Card
            x={48}
            y={235}
            w={216}
            h={150}
            title="用户拿到的是这版吗？"
            sub="构建、托管、入口与字节"
            hue="blue"
            onClick={() => select?.("vc-delivery")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="新变化先让谁试？"
            sub="开关、金丝雀与蓝绿"
            hue="yellow"
            onClick={() => select?.("vc-release")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="止住错误就结束了吗？"
            sub="观测定位与已有损伤对账"
            hue="peach"
            onClick={() => select?.("vc-observe")}
          />
          <text x={48} y={461} fontSize={14}>
            发布不是一个按钮，而是可追溯、可观察、能恢复的一条交付路径。
          </text>
        </>
      ),
    },
  ],
};
const pages = bind(
  [lessons[0], lessons[2]],
  [(s) => <Delivery s={s} />, (s) => <Signals s={s} />],
);
pages["vc-release"] = lessons[1].steps.map((item, s) => ({
  label: item.title,
  canvas: "iso",
  render: (paused: boolean) => <Releases s={s} paused={paused} />,
}));
lessons[1].steps.forEach((item) => {
  item.animated = true;
});
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-12",
    title: "12 · 发布、回退与线上排障",
    part: "AI 协作与工程交付",
    swatch: "#c2afd1",
    lessons: [guide, ...lessons],
  },
  pages: { ...pages, ...guides },
};
