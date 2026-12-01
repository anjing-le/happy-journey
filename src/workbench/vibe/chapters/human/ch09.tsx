import { useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  BudgetBar,
  Card,
  DiagramZone,
  SlotTape,
  StepBadge,
  VerdictBadge,
} from "../../shared";
import { bind, S, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Window({ s }: { s: number }) {
  const values =
    s === 0
      ? [16, 24, 16, 16, 56]
      : s === 1
        ? [16, 72, 32, 8, 0]
        : [16, 16, 8, 16, 72];
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        聊天记录还在，不等于这一轮都能装进去
      </text>
      <BudgetBar
        x={48}
        y={123}
        w={700}
        h={63}
        title="一次请求的总预算"
        capLabel="128K Token"
        segments={[
          {
            label: `规则 / 任务 ${values[0]}K`,
            ratio: (values[0] / 128) * 100,
            hue: "yellow",
          },
          {
            label: `历史 ${values[1]}K`,
            ratio: (values[1] / 128) * 100,
            hue: s === 1 ? "peach" : "sage",
          },
          {
            label: `资料 ${values[2]}K`,
            ratio: (values[2] / 128) * 100,
            hue: "blue",
          },
          {
            label: `输出 ${values[3]}K`,
            ratio: (values[3] / 128) * 100,
            hue: s === 1 ? "peach" : "yellow",
          },
          {
            label: `余量 ${values[4]}K`,
            ratio: (values[4] / 128) * 100,
            hue: "muted",
          },
        ]}
      />
      {s === 0 ? (
        <>
          <ArtifactWindow
            x={48}
            y={237}
            w={700}
            h={167}
            title="本轮请求实际包含"
            hue="blue"
          >
            <SlotTape
              x={65}
              y={290}
              cells={[
                { text: "目标：修收藏丢失", w: 220, hue: "yellow" },
                { text: "相关文件片段", w: 220, hue: "blue" },
                { text: "上一次失败观察", w: 220, hue: "sage" },
              ]}
            />
            <text x={66} y={376} fontSize={14}>
              生成结果也占预算；不能把全部容量都花在旧输入上。
            </text>
          </ArtifactWindow>
        </>
      ) : s === 1 ? (
        <>
          <ArtifactWindow
            x={48}
            y={237}
            w={700}
            h={167}
            title="历史与整段日志挤满了输入"
            hue="peach"
          >
            <SlotTape
              x={65}
              y={290}
              cells={[
                { text: "规则 / 任务 16K", w: 220, hue: "yellow" },
                { text: "旧历史 72K", w: 220, hue: "peach" },
                { text: "工具结果 32K", w: 220, hue: "blue" },
              ]}
            />
            <text x={66} y={376} fontSize={14}>
              输入已用 120K；想生成 16K，却只剩 8K，必须重新选择材料。
            </text>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow
            x={48}
            y={237}
            w={306}
            h={167}
            title="本轮短摘要"
            hue="sage"
          >
            <text x={66} y={299} fontSize={14}>
              目标：刷新后仍读到收藏
            </text>
            <text x={66} y={339} fontSize={14}>
              约束：共享组件只读
            </text>
            <text x={66} y={379} fontSize={14}>
              待查：op-17 的写入结果
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 318],
              [430, 318],
            ]}
            label="按需取回"
          />
          <ArtifactWindow
            x={444}
            y={237}
            w={304}
            h={167}
            title="外置完整材料"
            hue="blue"
          >
            <text x={462} y={299} fontSize={14}>
              logs/save-17.json · 第 42 行
            </text>
            <text x={462} y={339} fontSize={14}>
              src/SaveForm.tsx · 提交入口
            </text>
            <text x={462} y={379} fontSize={14}>
              摘要保留证据位置，不复制整份日志
            </text>
          </ArtifactWindow>
        </>
      )}
      <text x={48} y={465} fontSize={14}>
        Token
        取决于具体分词方式；截图、工具返回和历史是否计入，要核对本轮实际请求。
      </text>
    </>
  );
}

function Tools({ s }: { s: number }) {
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        “刷新后收藏消失”，先用观察纠正下一步
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={306}
        h={188}
        title={s === 0 ? "仓库读取" : "请求观察"}
        hue="blue"
      >
        {s === 0 ? (
          <>
            <text x={66} y={147} fontSize={14} fontFamily="monospace">
              onSave → setTitle(next)
            </text>
            <text x={66} y={192} fontSize={14}>
              只更新页面状态，没有持久写入
            </text>
            <text x={66} y={237} fontSize={14}>
              工具返回文件路径与相关行号
            </text>
          </>
        ) : (
          <>
            <SlotTape
              x={66}
              y={138}
              cells={[
                { text: "POST /records/7", w: 170, hue: "blue" },
                {
                  text: s === 1 ? "401" : "200",
                  w: 97,
                  hue: s === 1 ? "peach" : "sage",
                },
              ]}
            />
            <text x={66} y={224} fontSize={14}>
              {s === 1
                ? "会话未携带：先修认证链路"
                : "op-17 已提交：返回 version 9"}
            </text>
          </>
        )}
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 170],
          [430, 170],
        ]}
        label="更新判断"
      />
      <ArtifactWindow
        x={444}
        y={80}
        w={304}
        h={188}
        title="下一次受控动作"
        hue={s === 1 ? "yellow" : "sage"}
      >
        <text x={462} y={147} fontSize={16}>
          {s === 0
            ? "补上保存接口调用"
            : s === 1
              ? "检查会话传递与对象权限"
              : "新页面按同一编号重新读取"}
        </text>
        <text x={462} y={192} fontSize={14}>
          {s === 0
            ? "限定只改收藏表单"
            : s === 1
              ? "不再继续改按钮的颜色"
              : "记录 #7 · version 9 · 新标题"}
        </text>
        <text x={462} y={237} fontSize={13}>
          参数、目录与权限先检查，再执行
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [593, 280],
          [593, 308],
          [202, 308],
          [202, 280],
        ]}
        label="下一轮继续利用真实结果"
      />
      <DiagramZone
        x={48}
        y={355}
        w={700}
        h={97}
        title="循环什么时候结束"
        hue={s === 2 ? "sage" : "peach"}
      >
        <SlotTape
          x={65}
          y={397}
          cells={[
            {
              text: "完成：操作与读回一致",
              w: 220,
              hue: s === 2 ? "sage" : "muted",
            },
            { text: "暂停：权限不足 / 事实缺失", w: 220, hue: "yellow" },
            { text: "停止：同类失败达到上限", w: 220, hue: "peach" },
          ]}
        />
      </DiagramZone>
    </>
  );
}

function Rules({ s }: { s: number }) {
  const [loaded, setLoaded] = useState(s === 2);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        上一轮说过的话，下一轮从哪里取回来？
      </text>
      <ArtifactWindow
        x={48}
        y={86}
        w={216}
        h={246}
        title="这一次任务"
        hue="yellow"
      >
        <text x={65} y={151} fontSize={15}>
          Prompt
        </text>
        <text x={65} y={197} fontSize={13}>
          只修收藏表单
        </text>
        <text x={65} y={240} fontSize={13}>
          验收提交、拒绝与读回
        </text>
        <text x={65} y={293} fontSize={13}>
          随当前任务变化
        </text>
      </ArtifactWindow>
      <ArtifactWindow
        x={290}
        y={86}
        w={216}
        h={246}
        title="稳定规则与方法"
        hue={s > 0 ? "sage" : "muted"}
      >
        <text x={307} y={151} fontSize={15}>
          {s === 0 ? "尚未持久保存" : "AGENTS.md / Skill"}
        </text>
        <text x={307} y={197} fontSize={13}>
          共享组件只读
        </text>
        <text x={307} y={240} fontSize={13}>
          步骤、材料与验收清单
        </text>
        <text x={307} y={293} fontSize={13}>
          版本化维护，而非重复口述
        </text>
      </ArtifactWindow>
      <ArtifactWindow
        x={532}
        y={86}
        w={216}
        h={246}
        title="新请求的材料"
        hue={loaded ? "sage" : "peach"}
      >
        <text x={549} y={151} fontSize={15}>
          {loaded ? "约束已加载" : "只收到“继续改”"}
        </text>
        <text x={549} y={197} fontSize={13}>
          {loaded ? "目标与边界一起可见" : "共享组件限制缺席"}
        </text>
        <text x={549} y={240} fontSize={13}>
          {loaded ? "按检查清单执行" : "保存过不等于已取回"}
        </text>
        <text x={549} y={293} fontSize={13}>
          工具权限仍由运行环境控制
        </text>
      </ArtifactWindow>
      <foreignObject x={48} y={370} width={700} height={91}>
        <div className="vc-lab">
          <label>
            <input
              type="checkbox"
              checked={loaded}
              onChange={(e) => setLoaded(e.target.checked)}
            />{" "}
            新会话实际取回规则和方法
          </label>
          <p className="vc-result" style={{ marginTop: 16 }}>
            {loaded
              ? "有材料才可能遵守；交付仍需核对真实改动与检查结果。"
              : "没有进入请求的规则，不会因为以前聊过就自动被模型知道。"}
          </p>
        </div>
      </foreignObject>
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-ai-window",
    title: "本轮带了什么",
    scene: "vc-ai-window",
    steps: [
      S(
        "资料不是越多越好",
        "模型只能利用本轮实际获得的材料。",
        "每轮先保目标与约束，再选择相关证据。",
        "把窗口塞满",
        "输入：规则、任务、历史与工具结果共同占空间",
        "预算：为结果生成预留足够容量",
      ),
      S(
        "把旧日志全带上，会挤走关键内容",
        "容量用满以后，任务就更容易偏离。",
        "长日志留完整文件，本轮只传必要片段和位置。",
        "摘要后按需取回",
        "挤压：重复材料消耗预算并冲淡重点",
        "排查：核对本轮实际请求，而不是聊天界面长度",
      ),
      S(
        "摘要要保留继续工作所需的依据",
        "压缩历史，同时保留取回细节的路径。",
        "摘要记录决定、约束、未决问题与证据位置。",
        "让工具返回证据",
        "本轮：短摘要说明任务做到哪、还缺什么",
        "外置：完整资料需要时再检索与读取",
      ),
    ],
  },
  {
    id: "vc-ai-tools",
    title: "从建议到行动",
    scene: "vc-ai-tools",
    steps: [
      S(
        "有工具才有可核验的行动",
        "模型给出调用请求，应用决定是否执行。",
        "所有工具参数先校验范围，再进入真实动作。",
        "按观察改变行动",
        "模型：根据目标选择需要的动作",
        "应用：检查参数、权限并返回执行结果",
      ),
      S(
        "先看新证据，再决定下一步",
        "工具观察能纠正最初的错误假设。",
        "修故障时先拿到日志或请求事实，再修改代码。",
        "用结果决定结束",
        "调整：发现接口拒绝，就检查输入和权限",
        "限制：不要把模型的猜测当成已确认原因",
      ),
      S(
        "结束条件要由外部结果支撑",
        "Agent 循环需要明确的继续、暂停与完成条件。",
        "设置失败上限与明确验收，避免无限循环修复。",
        "把规则留给下次",
        "完成：构建、操作和读回都达到约定",
        "暂停：越界、反复失败或关键事实不足",
      ),
    ],
  },
  {
    id: "vc-ai-rules",
    title: "规则怎样接力",
    scene: "vc-ai-rules",
    steps: [
      S(
        "一次聊天的约定容易失去上下文",
        "稳定要求需要有可维护的存放位置。",
        "把长期协作边界写进项目规则，并检查是否被读取。",
        "保存稳定的约束",
        "任务：Prompt 说清这一次的对象和结果",
        "规则：技术栈、边界和检查要求集中维护",
      ),
      S(
        "存下的方法还得按任务加载",
        "Skill 提供步骤、资料与可复用检查方法。",
        "关键检查写成清单，交付时留下实际结果。",
        "到新会话核对",
        "方法：明确何时使用以及产出是什么",
        "范围：加载方法不会扩大工具访问权限",
      ),
      S(
        "记忆只有被取回才会影响工作",
        "新会话要核对实际加载了哪些约束。",
        "迁移任务时附目标、现状、限制和下一步证据。",
        "核对模型连接",
        "取回：按项目与任务检索相关偏好",
        "验收：看行动是否遵守，不靠模型自称记住",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-9",
  title: "本章导读",
  scene: "vc-guide-9",
  isOverview: true,
  steps: [
    S(
      "AI 又忘了边界，先别急着重写提示词",
      "行动取决于本轮材料、真实观察与执行约束。",
      "核对实际请求和工具结果，再判断问题出在材料还是行动边界。",
      "打开本轮窗口",
      "材料：关键目标和限制优先入窗，长资料保留取回路径。",
      "循环：每次新观察都要影响下一步与停止条件。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-9": [
    {
      label: "同样说继续改为何越改越偏",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            “继续改”三个字，没带上限制，也没带上新证据。
          </text>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={120}
            title="本轮输入检查"
            hue="peach"
          >
            <SlotTape
              x={65}
              y={137}
              cells={[
                { text: "目标还在吗？", w: 220, hue: "yellow" },
                { text: "刚才哪里失败？", w: 220, hue: "blue" },
                { text: "哪些地方不能动？", w: 220, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <Card
            x={48}
            y={246}
            w={216}
            h={148}
            title="窗口里实际带了什么？"
            sub="容量、相关性与摘要取回"
            hue="yellow"
            onClick={() => select?.("vc-ai-window")}
          />
          <Card
            x={290}
            y={246}
            w={216}
            h={148}
            title="谁真正执行和验收？"
            sub="工具观察纠正行动"
            hue="blue"
            onClick={() => select?.("vc-ai-tools")}
          />
          <Card
            x={532}
            y={246}
            w={216}
            h={148}
            title="新会话凭什么记得？"
            sub="规则、Skill 与实际加载"
            hue="sage"
            onClick={() => select?.("vc-ai-rules")}
          />
          <text x={48} y={461} fontSize={14}>
            先让任务、约束和证据有位置，再谈自动化能走多远。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-09",
    title: "09 · 上下文与受控行动",
    part: "AI 协作与工程交付",
    swatch: "#c2afd1",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Window s={s} />,
      (s) => <Tools s={s} />,
      (s) => <Rules s={s} />,
    ]),
    ...guides,
  },
};
