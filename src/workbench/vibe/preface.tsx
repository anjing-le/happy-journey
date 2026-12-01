import {
  ArtifactWindow,
  Arrow,
  Card,
  DiagramZone,
  SlotTape,
  StepBadge,
  VerdictBadge,
} from "./shared";
import { S, type VibePages } from "./bookTypes";
import type { Lesson } from "../types";

export const preface: Lesson = {
  id: "vc-preface",
  title: "前言与学习地图",
  scene: "vc-preface",
  isOverview: true,
  steps: [
    S(
      "画面完成之后，事情真的做成了吗",
      "交付需要从用户动作一路检查到可读回的结果。",
      "保存后核对对象编号、记录版本，再从新页面读回。",
      "沿交付链看全局",
      "起点：一句保存成功可能只来自浏览器里的提示。",
      "结果：请求、写入与重新读取要对上同一个对象。",
    ),
    S(
      "知识沿着一次产品交付咬合",
      "需求、界面、数据与发布共同决定用户能否完成任务。",
      "从当前故障切入，沿经过的层次补齐知识。",
      "找到眼前阻碍",
      "主线：16 章按做产品时真正遇到的问题组织。",
      "读法：看具体结构怎样改变，再提炼能复用的判断。",
    ),
    S(
      "先带一个真实问题进来",
      "不必从头背术语，先找到眼下卡住的那一层。",
      "写下操作、观察到的结果与预期差异，再选排查入口。",
      "从页面骨架开始",
      "入口：布局、保存、AI、发布与品控各有对应现场。",
      "练习：改变一个条件，再核对结果是否按机制变化。",
    ),
  ],
};

export const prefacePages: VibePages = {
  "vc-preface": [
    {
      label: "一枚保存按钮与四层不同的事实",
      render: (_paused, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            按钮已经变绿，刷新后为什么还是旧标题？
          </text>
          <ArtifactWindow
            x={48}
            y={80}
            w={318}
            h={170}
            title="浏览器里的对象"
            badge="#7"
            hue="yellow"
          >
            <text x={68} y={147} fontSize={19}>
              标题：沿海两日
            </text>
            <text x={68} y={190} fontSize={14}>
              界面提示：保存成功
            </text>
            <text x={68} y={228} fontSize={13}>
              内存里已经显示了新内容
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [378, 168],
              [425, 168],
            ]}
            label="刷新"
          />
          <ArtifactWindow
            x={439}
            y={80}
            w={309}
            h={170}
            title="重新读取的记录"
            badge="#7 · v8"
            hue="peach"
          >
            <text x={459} y={147} fontSize={19}>
              标题：待定行程
            </text>
            <text x={459} y={190} fontSize={14}>
              持久记录没有跟着改变
            </text>
            <text x={459} y={228} fontSize={13}>
              提示语无法替数据库写入作证
            </text>
          </ArtifactWindow>
          <SlotTape
            x={48}
            y={294}
            label="把成功拆成四层检查"
            cells={[
              { text: "画面", sub: "输入变了吗", w: 175, hue: "yellow" },
              { text: "请求", sub: "带对对象了吗", w: 175, hue: "blue" },
              { text: "写入", sub: "事务提交了吗", w: 175, hue: "sage" },
              { text: "读回", sub: "新页面取得了吗", w: 175, hue: "lavender" },
            ]}
          />
          <Card
            x={48}
            y={381}
            w={700}
            h={70}
            title="沿一次保存，找出真正断掉的那一层"
            sub="从点击到读回，而不是从绿色提示猜结果"
            hue="sage"
            onClick={() => select?.("vc-site-save")}
          />
        </>
      ),
    },
    {
      label: "从用户问题到线上交付的六个相接环节",
      render: (_paused, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            每层都过关，一件产品才算抵达了用户。
          </text>
          <Card
            x={48}
            y={89}
            w={216}
            h={120}
            title="需求：解决谁的阻碍？"
            sub="从用户当前做不成的事开始"
            hue="yellow"
            onClick={() => select?.("vc-product")}
          />
          <Card
            x={290}
            y={89}
            w={216}
            h={120}
            title="界面：下一步看得懂吗？"
            sub="内容、布局与具体操作"
            hue="sage"
            onClick={() => select?.("vc-page-structure")}
          />
          <Card
            x={532}
            y={89}
            w={216}
            h={120}
            title="反馈：填错还能继续吗？"
            sub="表单、状态与错误恢复"
            hue="blue"
            onClick={() => select?.("vc-form-recovery")}
          />
          <Arrow
            points={[
              [270, 146],
              [284, 146],
            ]}
          />
          <Arrow
            points={[
              [512, 146],
              [526, 146],
            ]}
          />
          <Arrow
            points={[
              [640, 220],
              [640, 247],
              [156, 247],
              [156, 274],
            ]}
          />
          <Card
            x={48}
            y={285}
            w={216}
            h={120}
            title="数据：落在哪条记录？"
            sub="接口、权限、事务与幂等"
            hue="blue"
            onClick={() => select?.("vc-transaction")}
          />
          <Card
            x={290}
            y={285}
            w={216}
            h={120}
            title="AI：谁约束它的行动？"
            sub="上下文、工具与审批边界"
            hue="lavender"
            onClick={() => select?.("vc-ai-tools")}
          />
          <Card
            x={532}
            y={285}
            w={216}
            h={120}
            title="交付：用户拿到哪版？"
            sub="测试、发布、观测与回退"
            hue="peach"
            onClick={() => select?.("vc-delivery")}
          />
          <Arrow
            points={[
              [270, 342],
              [284, 342],
            ]}
          />
          <Arrow
            points={[
              [512, 342],
              [526, 342],
            ]}
          />
          <text x={48} y={467} fontSize={14}>
            360 个概念放回 16 章产品主线里：词汇帮助判断，不代替真实任务。
          </text>
        </>
      ),
    },
    {
      label: "按正在发生的故障选择起点",
      render: (_paused, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            先说清现在卡在哪，再决定从哪一层查。
          </text>
          <Card
            x={48}
            y={83}
            w={700}
            h={60}
            title="手机的最后一个按钮不见了 → 看尺寸与换行"
            hue="yellow"
            onClick={() => select?.("vc-flex")}
          />
          <Card
            x={48}
            y={161}
            w={700}
            h={60}
            title="保存超时，不知道还能不能重试 → 追一次写入"
            hue="blue"
            onClick={() => select?.("vc-site-save")}
          />
          <Card
            x={48}
            y={239}
            w={700}
            h={60}
            title="AI 忘了边界，越改越偏 → 拆本轮上下文"
            hue="lavender"
            onClick={() => select?.("vc-ai-window")}
          />
          <Card
            x={48}
            y={317}
            w={700}
            h={60}
            title="发布绿灯，用户还是旧画面 → 核产物到达路径"
            hue="sage"
            onClick={() => select?.("vc-delivery")}
          />
          <Card
            x={48}
            y={395}
            w={700}
            h={60}
            title="文案像口号，控件又让人猜 → 走一次真实任务"
            hue="peach"
            onClick={() => select?.("vc-editorial-use")}
          />
        </>
      ),
    },
  ],
};
