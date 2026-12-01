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
import { bind, S, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Git({ s }: { s: number }) {
  const [includeStyle, setIncludeStyle] = useState(false),
    [pushed, setPushed] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        文件改了、暂存了、提交了，远端却未必知道
      </text>
      {s < 2 ? (
        <>
          <ArtifactWindow
            x={48}
            y={80}
            w={306}
            h={290}
            title="工作区差异"
            hue="yellow"
          >
            <text x={65} y={147} fontSize={14} fontFamily="monospace">
              SaveForm.tsx
            </text>
            <text x={65} y={186} fontSize={14}>
              + 等待回执后更新保存状态
            </text>
            <text x={65} y={242} fontSize={14} fontFamily="monospace">
              theme.css
            </text>
            <text x={65} y={281} fontSize={14}>
              + 与本次修复无关的配色调整
            </text>
            <text x={65} y={337} fontSize={13}>
              diff 先确认本次修改及其影响范围
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 217],
              [430, 217],
            ]}
            label={s === 0 ? "待选择" : "选定快照内容"}
          />
          <ArtifactWindow
            x={444}
            y={80}
            w={304}
            h={290}
            title="暂存区"
            hue={s === 0 ? "muted" : "sage"}
          >
            <SlotTape
              x={461}
              y={143}
              cells={[
                {
                  text: s === 0 ? "（空）" : "SaveForm.tsx",
                  sub: s === 0 ? "改文件不会自动进入这里" : "本次修复所需改动",
                  w: 270,
                  hue: s === 0 ? "muted" : "sage",
                },
              ]}
            />
            {s === 1 && (
              <SlotTape
                x={461}
                y={244}
                cells={[
                  {
                    text: includeStyle ? "theme.css" : "主题修改留在工作区",
                    sub: includeStyle
                      ? "无关变更也会进入本次提交"
                      : "未暂存内容不会随 commit 保存",
                    w: 270,
                    hue: includeStyle ? "peach" : "yellow",
                  },
                ]}
              />
            )}
          </ArtifactWindow>
          {s === 1 ? (
            <foreignObject x={48} y={405} width={700} height={58}>
              <div className="vc-lab">
                <label>
                  <input
                    type="checkbox"
                    checked={includeStyle}
                    onChange={(e) => setIncludeStyle(e.target.checked)}
                  />{" "}
                  把无关主题修改也放入暂存
                </label>
                <p style={{ marginTop: 12 }}>
                  提交前再看暂存差异，避免把整份工作区一股脑交出去。
                </p>
              </div>
            </foreignObject>
          ) : (
            <VerdictBadge
              x={48}
              y={421}
              ok
              text="git diff 看工作区，git diff --cached 看这次准备提交的内容"
            />
          )}
        </>
      ) : (
        <>
          <ArtifactWindow
            x={48}
            y={80}
            w={700}
            h={182}
            title="同一条修复历史"
            hue="blue"
          >
            <Card x={83} y={147} w={130} h={60} title="C1" hue="paper" />
            <Arrow
              points={[
                [224, 177],
                [291, 177],
              ]}
            />
            <Card x={303} y={147} w={130} h={60} title="C2" hue="blue" />
            <Arrow
              points={[
                [445, 177],
                [512, 177],
              ]}
            />
            <Card x={524} y={147} w={130} h={60} title="C3" hue="sage" />
            <text x={83} y={241} fontSize={13}>
              本地 main → C3；origin/main → {pushed ? "C3" : "C2"}
              ；网站版本另查部署。
            </text>
          </ArtifactWindow>
          <DiagramZone
            x={48}
            y={309}
            w={700}
            h={107}
            title="worktree 隔离文件，仍共享仓库历史"
            hue="yellow"
          >
            <SlotTape
              x={65}
              y={352}
              cellH={31}
              cells={[
                { text: "目录 A · fix/save", w: 330, hue: "blue" },
                { text: "目录 B · feature/layout", w: 330, hue: "yellow" },
              ]}
            />
            <text x={66} y={410} fontSize={13}>
              未提交文件各留在自己的目录；合并前理解冲突双方的实际意图。
            </text>
          </DiagramZone>
          <foreignObject x={48} y={437} width={700} height={36}>
            <div className="vc-lab">
              <label>
                <input
                  type="checkbox"
                  checked={pushed}
                  onChange={(e) => setPushed(e.target.checked)}
                />{" "}
                远端已经接受本次 push：引用从 C2 移到 C3
              </label>
            </div>
          </foreignObject>
        </>
      )}
    </>
  );
}

function Tests({ s }: { s: number }) {
  const [normalize, setNormalize] = useState(false),
    [version, setVersion] = useState(true),
    [written, setWritten] = useState(false);
  const actual = normalize ? Number("100") + 20 : "100" + 20;
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "覆盖到这一行，还得断言结果真的正确"
          : s === 1
            ? "字段兼容与真实写入，要由两种检查分别负责"
            : "从一次填写走到新页面读回，跨层结果才能连起来"}
      </text>
      {s === 0 ? (
        <>
          <ArtifactWindow
            x={48}
            y={80}
            w={306}
            h={264}
            title="单元输入与断言"
            hue="blue"
          >
            <SlotTape
              x={65}
              y={139}
              cells={[
                { text: '"100"', sub: "外部文本", w: 130, hue: "yellow" },
                { text: "20", sub: "附加值", w: 140, hue: "blue" },
              ]}
            />
            <text x={65} y={246} fontSize={15}>
              期望：120
            </text>
            <text x={65} y={303} fontSize={13}>
              同一前提、明确输入、明确断言
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 208],
              [430, 208],
            ]}
            label="运行纯函数"
          />
          <ArtifactWindow
            x={444}
            y={80}
            w={304}
            h={264}
            title="实际表达式结果"
            hue={normalize ? "sage" : "peach"}
          >
            <text x={463} y={151} fontSize={15} fontFamily="monospace">
              {normalize ? "Number(price) + fee" : "price + fee"}
            </text>
            <text x={463} y={218} fontSize={25}>
              {JSON.stringify(actual)}
            </text>
            <VerdictBadge
              x={463}
              y={277}
              ok={actual === 120}
              text={actual === 120 ? "断言通过" : "结果类型和值都错了"}
            />
          </ArtifactWindow>
          <foreignObject x={48} y={385} width={700} height={81}>
            <div className="vc-lab">
              <label>
                <input
                  type="checkbox"
                  checked={normalize}
                  onChange={(e) => setNormalize(e.target.checked)}
                />{" "}
                在边界转换并校验输入类型
              </label>
              <p style={{ marginTop: 16 }}>
                覆盖率能告诉你走过哪里；有效断言才判断这条路径做得对不对。
              </p>
            </div>
          </foreignObject>
        </>
      ) : s === 1 ? (
        <>
          <ArtifactWindow
            x={48}
            y={80}
            w={306}
            h={262}
            title="契约检查"
            hue="yellow"
          >
            <SlotTape
              x={65}
              y={139}
              cells={[
                { text: "id: 7", w: 135, hue: "blue" },
                {
                  text: version ? "version: 9" : "version: 缺失",
                  w: 135,
                  hue: version ? "sage" : "peach",
                },
              ]}
            />
            <text x={65} y={244} fontSize={15}>
              {version ? "✓ 满足调用方依赖" : "✕ 接口约定被破坏"}
            </text>
            <text x={65} y={302} fontSize={13}>
              不负责证明实际写入是否发生
            </text>
          </ArtifactWindow>
          <ArtifactWindow
            x={444}
            y={80}
            w={304}
            h={262}
            title="数据库集成检查"
            hue={written ? "sage" : "peach"}
          >
            <SlotTape
              x={461}
              y={139}
              cells={[
                {
                  text: "#7 · v9",
                  sub: written
                    ? "写入后新事务读回一致"
                    : "响应说成功，库里仍旧值",
                  w: 270,
                  hue: written ? "sage" : "peach",
                },
              ]}
            />
            <text x={461} y={244} fontSize={15}>
              {written
                ? "✓ 记录映射与提交路径通过"
                : "✕ 持久结果与契约回执不符"}
            </text>
            <text x={461} y={302} fontSize={13}>
              依赖前提准备好，测试后负责清理
            </text>
          </ArtifactWindow>
          <foreignObject x={48} y={385} width={700} height={81}>
            <div className="vc-lab">
              <div className="vc-controls">
                <label>
                  <input
                    type="checkbox"
                    checked={version}
                    onChange={(e) => setVersion(e.target.checked)}
                  />{" "}
                  响应保留必需版本字段
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={written}
                    onChange={(e) => setWritten(e.target.checked)}
                  />{" "}
                  数据库提交实际成功
                </label>
              </div>
              <p style={{ marginTop: 16 }}>
                一层通过不替另一层作证；失败应阻止相应变更继续合并或发布。
              </p>
            </div>
          </foreignObject>
        </>
      ) : (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={133}
            title="测试前提"
            hue="yellow"
          >
            <SlotTape
              x={65}
              y={138}
              cells={[
                { text: "对象 #7", sub: "测试记录可清理", w: 220, hue: "blue" },
                {
                  text: "旧值：待定",
                  sub: "固定初始状态",
                  w: 220,
                  hue: "yellow",
                },
                {
                  text: "新值：沿海两日",
                  sub: "本轮操作意图",
                  w: 220,
                  hue: "sage",
                },
              ]}
            />
          </ArtifactWindow>
          <SlotTape
            x={48}
            y={270}
            cellH={55}
            label="端到端的可检查路径"
            cells={[
              { text: "填写新标题", sub: "浏览器输入", w: 175, hue: "yellow" },
              { text: "提交 op-17", sub: "等待约定回执", w: 175, hue: "blue" },
              { text: "#7 写入 v9", sub: "业务提交", w: 175, hue: "sage" },
              {
                text: "新页面读回",
                sub: "对象与版本一致",
                w: 175,
                hue: "lavender",
              },
            ]}
          />
          <ArtifactWindow
            x={48}
            y={383}
            w={700}
            h={76}
            title="最终断言"
            hue="sage"
          >
            <text x={66} y={437} fontSize={14}>
              新页面取得
              id=7、version=9、title=沿海两日；拒绝与超时路径另有用例。
            </text>
          </ArtifactWindow>
        </>
      )}
    </>
  );
}

function Stack({ s }: { s: number }) {
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 2
          ? "package.json 说允许范围，锁文件说本次究竟装了什么"
          : "语言、框架、运行时与输入校验分工不同"}
      </text>
      {s === 0 ? (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={322}
            title="沿一次点击向下看"
            hue="blue"
          >
            <SlotTape
              x={65}
              y={143}
              cells={[
                {
                  text: "React / Vue",
                  sub: "组织组件与状态呈现",
                  w: 660,
                  hue: "blue",
                },
              ]}
            />
            <SlotTape
              x={65}
              y={227}
              cells={[
                {
                  text: "JavaScript / TypeScript",
                  sub: "表达逻辑，开发期检查类型",
                  w: 660,
                  hue: "yellow",
                },
              ]}
            />
            <SlotTape
              x={65}
              y={311}
              cells={[
                {
                  text: "前端：浏览器 / JS 服务：Node.js / Python 服务：解释器",
                  sub: "各自执行自己的程序，浏览器不直接运行 Python 服务",
                  w: 660,
                  hue: "sage",
                },
              ]}
            />
          </ArtifactWindow>
          <text x={48} y={467} fontSize={14}>
            同一语言在不同运行环境有不同
            API；框架不会替你完成持久写入和业务授权。
          </text>
        </>
      ) : s === 1 ? (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={306}
            h={289}
            title="开发期类型"
            hue="blue"
          >
            <text x={65} y={151} fontSize={14} fontFamily="monospace">
              type Person = {"{ age: number }"}
            </text>
            <text x={65} y={207} fontSize={14}>
              代码把文本传给 age → 提前报错
            </text>
            <text x={65} y={263} fontSize={14}>
              Lint 再检查静态规则与一致性
            </text>
            <text x={65} y={337} fontSize={13}>
              编译后的类型声明不在运行时守门
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 223],
              [430, 223],
            ]}
            label="外部数据另查"
          />
          <ArtifactWindow
            x={444}
            y={85}
            w={304}
            h={289}
            title="运行期输入"
            hue="peach"
          >
            <SlotTape
              x={461}
              y={140}
              cells={[
                {
                  text: 'age: "twenty"',
                  sub: "接口仍可能送来错误类型",
                  w: 270,
                  hue: "peach",
                },
              ]}
            />
            <text x={461} y={264} fontSize={14}>
              typeof age === 'number' ?
            </text>
            <VerdictBadge
              x={461}
              y={314}
              ok={false}
              text="不满足类型与范围，拒绝进入业务"
            />
          </ArtifactWindow>
          <text x={48} y={467} fontSize={14}>
            终端退出码、浏览器请求和运行时断言提供不同证据，不能互相顶替。
          </text>
        </>
      ) : (
        <>
          <ArtifactWindow
            x={48}
            y={85}
            w={306}
            h={133}
            title="package.json"
            hue="yellow"
          >
            <text x={65} y={150} fontSize={15} fontFamily="monospace">
              react: ^19.0.0
            </text>
            <text x={65} y={192} fontSize={13}>
              声明可接受的版本范围
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 151],
              [430, 151],
            ]}
            label="解析并锁定"
          />
          <ArtifactWindow
            x={444}
            y={85}
            w={304}
            h={133}
            title="package-lock.json"
            hue="sage"
          >
            <text x={461} y={150} fontSize={15} fontFamily="monospace">
              react: 19.3.0
            </text>
            <text x={461} y={192} fontSize={13}>
              固定具体版本与完整依赖树
            </text>
          </ArtifactWindow>
          <DiagramZone
            x={48}
            y={268}
            w={700}
            h={153}
            title="直接依赖还会带入间接依赖"
            hue="blue"
          >
            <Card
              x={66}
              y={319}
              w={263}
              h={59}
              title="react-dom 19.3.0"
              hue="blue"
            />
            <Arrow
              points={[
                [342, 348],
                [430, 348],
              ]}
              label="依赖"
            />
            <Card
              x={444}
              y={319}
              w={286}
              h={59}
              title="scheduler 0.28.0"
              hue="sage"
            />
          </DiagramZone>
          <text x={48} y={469} fontSize={14}>
            按锁文件在干净环境安装并构建，再核实际产物；语义版本承诺仍要靠兼容性检查。
          </text>
        </>
      )}
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-git",
    title: "改动究竟保存在哪",
    scene: "vc-git",
    steps: [
      S(
        "先看变化，再决定提交什么",
        "一个提交应围绕一件能说清的改动。",
        "暂存前检查 diff，把无关修改留在这次提交之外。",
        "挑选本次变更",
        "工作区：文件可以继续改动",
        "差异：核对真实修改范围与副作用",
      ),
      S(
        "暂存区是这次快照的候选清单",
        "选择进入暂存的内容，才会进入接下来的提交。",
        "按任务拆提交，让审查和回退都能理解这次变化。",
        "保存成本地快照",
        "范围：相关代码与必要检查一起提交",
        "协作：分支、PR 和审阅负责整合不同工作线",
      ),
      S(
        "本地、远端与线上各自有进度",
        "推送后还要检查发布是否使用了正确提交。",
        "共享历史优先用反向提交修正，别直接重写别人依赖的提交。",
        "给不同层做检查",
        "推送：更新目标远端引用",
        "发布：核对产物、地址和实际运行版本",
      ),
    ],
  },
  {
    id: "vc-tests",
    title: "绿灯检查哪一层",
    scene: "vc-tests",
    steps: [
      S(
        "小范围检查负责快速定位",
        "单元测试围绕独立责任覆盖正常和边界输入。",
        "先写有效断言，再看覆盖率有没有遗漏重要分支。",
        "检查接口与存储",
        "数据：每次准备一致且可清理的前提",
        "替身：用可控依赖测试超时与失败",
      ),
      S(
        "协作边界需要单独检查",
        "契约和集成检查捕捉不同类型的接入错误。",
        "字段兼容和真实写入分别测试，别让一层绿灯替代另一层。",
        "从浏览器走到底",
        "契约：保护调用方依赖的请求响应约定",
        "集成：检查模块与真实选定依赖能否配合",
      ),
      S(
        "少量关键旅程串起各层结果",
        "端到端测试检查用户真正能否完成任务。",
        "把关键旅程接入发布门禁，失败时阻止版本继续。",
        "分清工具职责",
        "冒烟：先判断核心路径是否基本可用",
        "回归：确认这次修改没有伤到相关旧能力",
      ),
    ],
  },
  {
    id: "vc-stack",
    title: "工具怎样接力",
    scene: "vc-stack",
    steps: [
      S(
        "技术选择围绕项目需要来组合",
        "语言、框架和运行时解决不同层的问题。",
        "先沿用项目已验证的技术选择，新增依赖说明必要性。",
        "检查外部数据",
        "呈现：框架组织组件和状态更新",
        "执行：运行时决定代码能使用哪些能力",
      ),
      S(
        "编译检查挡不住所有外部输入",
        "开发期的类型约定仍需运行时验证配合。",
        "外部响应进入业务逻辑前做明确的结构与范围检查。",
        "锁定依赖版本",
        "静态：类型与 Lint 提前发现部分问题",
        "运行：真实输入和目标环境还要单独验证",
      ),
      S(
        "依赖树也是交付的一部分",
        "包版本、间接依赖和锁文件共同影响可重复构建。",
        "在干净环境按锁文件重装并构建，核对实际产物。",
        "从源码走到线上",
        "管理：记录需要哪些包及其版本",
        "验证：语义版本承诺仍要通过实际兼容检查",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-11",
  title: "本章导读",
  scene: "vc-guide-11",
  isOverview: true,
  steps: [
    S(
      "本地一片绿，别人为什么还是复现失败",
      "版本范围、检查层次与环境依赖要分别留下证据。",
      "一个提交说清改动范围，一组检查说清覆盖层次，一份锁文件固定依赖。",
      "查看工作区变化",
      "版本：工作区、暂存区、本地历史和远端各有自己的进度。",
      "检查：单元、契约、集成与端到端各自拦住不同风险。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-11": [
    {
      label: "变更、验证与环境三份不同的证据",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            “我这里能跑”，少了哪些别人可以复查的前提？
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "哪一份改动？",
                sub: "diff、提交与远端引用",
                w: 232,
                hue: "yellow",
              },
              {
                text: "查过哪些风险？",
                sub: "断言、契约与真实依赖",
                w: 232,
                hue: "blue",
              },
              {
                text: "用了什么环境？",
                sub: "运行时、版本与锁文件",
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
            title="commit 之后还缺什么？"
            sub="选范围、存快照与推远端"
            hue="yellow"
            onClick={() => select?.("vc-git")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="这个绿灯替谁作证？"
            sub="断言与跨层验证边界"
            hue="blue"
            onClick={() => select?.("vc-tests")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="换台机器还能重现吗？"
            sub="类型、运行时与依赖树"
            hue="sage"
            onClick={() => select?.("vc-stack")}
          />
          <text x={48} y={461} fontSize={14}>
            审查真实差异，保留检查结果，再让目标环境按同一前提重建。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-11",
    title: "11 · Git、测试与技术工具",
    part: "AI 协作与工程交付",
    swatch: "#c2afd1",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Git s={s} />,
      (s) => <Tests s={s} />,
      (s) => <Stack s={s} />,
    ]),
    ...guides,
  },
};
