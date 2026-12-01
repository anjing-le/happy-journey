import type { Lesson } from "../types";
import { H, T, R, N, A, Sheet, Note, C } from "./edition/ink";
import type { IllustrationPages, SelectLesson } from "./shared";
export const llmBookOverview: Lesson = {
  id: "llm-book-overview",
  title: "前言与阅读地图",
  scene: "llm-book-overview",
  isOverview: true,
  steps: [
    {
      title: "用户要的是办成一件事",
      lead: "会生成回答以后，下一道难题是可靠执行和交付。",
      points: [
        { label: "任务", text: "先约定结果、期限、权限与验收方式" },
        { label: "工程", text: "围绕上下文、行动、状态和反馈组织持续工作" },
      ],
      takeaway: "先选一项能验收的真实任务，再决定需要哪些 Agent 能力。",
      anchor: "围绕任务分工",
    },
    {
      title: "七篇围绕同一条交付链",
      lead: "架构定边界，构建组织行动，运行托住长期任务。",
      points: [
        { label: "治理", text: "让行动有身份、有证据、有质量门槛" },
        { label: "调优", text: "把真实失败变成可重复实验与受控改进" },
      ],
      takeaway: "沿任务链找最薄弱的环节，优先补足影响交付的能力。",
      anchor: "按真实问题读",
    },
    {
      title: "从当前遇到的问题切入",
      lead: "不必照目录顺序读，每条路线都有明确的问题入口。",
      points: [
        { label: "先定位", text: "区分信息、工具、运行、权限与质量问题" },
        { label: "再验证", text: "读懂机制后，用一条完整任务核对实际实现" },
      ],
      takeaway: "带着具体故障、目标产物和现有证据进入对应章节。",
      anchor: "从回答到交付",
    },
  ],
};
const routes = [
  ["不知道该选哪种架构", "先用最低充分方案做一项任务", "ch01-1"],
  ["对话越长越容易忘事", "检查窗口预算与持久状态", "ch05-1"],
  ["重启以后动作反复执行", "五封邮件的逐封对账恢复", "ch10-1"],
  ["换了模型却不知道好不好", "建立同题比较与业务判据", "ch18-1"],
  ["准备把多个应用统一管理", "明确共享系统与业务责任", "ch30-1"],
];
function Intro({ s, select }: { s: number; select?: SelectLesson }) {
  return (
    <>
      <H>
        {s === 0
          ? "五位客户，要的是五封正确的行程邮件"
          : s === 1
            ? "同一项任务，从意图走到可核查结果"
            : "带着你手头的真实问题，选择阅读入口"}
      </H>
      {s === 0 ? (
        <>
          <Sheet x={65} y={110} w={285} h={285}>
            <T x={85} y={155} bold>
              用户委托
            </T>
            <T x={85} y={210}>
              名单：陈、林、周、何、吴
            </T>
            <T x={85} y={265}>
              附件：确认版行程 v7
            </T>
            <T x={85} y={330}>
              期限：周五 17:00 前
            </T>
          </Sheet>
          <A d="M350 250 H445" />
          <Sheet x={445} y={110} w={285} h={285}>
            <T x={465} y={155} bold>
              最终验收
            </T>
            <T x={465} y={210}>
              五个正确收件地址
            </T>
            <T x={465} y={265}>
              五份投递回执
            </T>
            <T x={465} y={330}>
              没有重复发送与越权
            </T>
          </Sheet>
        </>
      ) : s === 1 ? (
        <>
          {[
            ["架构 · 定目标和边界", 65, 110, C.purple],
            ["构建 · 准备材料与动作", 420, 110, C.blue],
            ["运行 · 持久状态与恢复", 420, 220, C.green],
            ["治理 · 权限、追踪与验证", 420, 330, C.red],
            ["调优 · 失败回归和实验", 65, 330, C.yellow],
            ["实践 · 各行业的具体取舍", 65, 220, C.gray],
          ].map(([t, x, y, c]) => (
            <N
              key={String(t)}
              x={Number(x)}
              y={Number(y)}
              w={310}
              fill={String(c)}
            >
              {String(t)}
            </N>
          ))}
          <A d="M375 137 H420 M575 164 V220 M575 274 V330 M420 357 H375 M220 330 V274 M220 220 V164" />
          <T x={295} y={430}>
            展望：共享系统承接跨应用保障
          </T>
        </>
      ) : (
        <>
          {routes.map(([question, sub, id], i) => (
            <g
              key={id}
              role="button"
              tabIndex={0}
              onClick={() => select?.(id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  select?.(id);
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <R
                x={65}
                y={85 + i * 70}
                w={670}
                h={58}
                fill={i % 2 ? C.green : C.blue}
              />
              <T x={85} y={109 + i * 70} bold>
                {question}
              </T>
              <T x={85} y={131 + i * 70} size={12}>
                {sub}
              </T>
              <T x={705} y={121 + i * 70} anchor="end">
                →
              </T>
            </g>
          ))}
        </>
      )}
      <Note>
        {s === 2
          ? "点击任一问题卡片，直接进入对应章节"
          : "整本书沿这一项任务，逐层拆开工程机制与实际取舍"}
      </Note>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-book-overview": llmBookOverview.steps.map((p, i) => ({
    label: p.title,
    render: (_paused, select) => <Intro s={i} select={select} />,
  })),
};
