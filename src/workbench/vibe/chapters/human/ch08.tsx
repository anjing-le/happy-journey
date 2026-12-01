import { useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  Card,
  DiagramZone,
  SlotTape,
  VerdictBadge,
  MetricStrip,
  IsoCubeBlock,
  IsoActorPlatform,
  IsoFlow,
  StageLegend,
} from "../../shared";
import { bind, step, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Records({ s }: { s: number }) {
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        两位成员都叫安静，更新条件必须分得清
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={222}
        title="members"
        badge="2 行"
        hue="blue"
      >
        <SlotTape
          x={65}
          y={130}
          cells={[
            { text: "id · 主键", w: 135, hue: "blue" },
            { text: "name", w: 260, hue: "yellow" },
            { text: "role", w: 265, hue: "sage" },
          ]}
        />
        <SlotTape
          x={65}
          y={190}
          cells={[
            { text: "7", w: 135, hue: s > 0 ? "sage" : "peach" },
            { text: "安静", w: 260, hue: s > 0 ? "sage" : "peach" },
            { text: "editor", w: 265, hue: s > 0 ? "sage" : "peach" },
          ]}
        />
        <SlotTape
          x={65}
          y={250}
          cells={[
            { text: "8", w: 135, hue: s > 0 ? "paper" : "peach" },
            { text: "安静", w: 260, hue: s > 0 ? "paper" : "peach" },
            { text: "viewer", w: 265, hue: s > 0 ? "paper" : "peach" },
          ]}
        />
      </ArtifactWindow>
      {s < 2 ? (
        <>
          <ArtifactWindow
            x={48}
            y={335}
            w={700}
            h={116}
            title="更新条件"
            hue={s === 0 ? "peach" : "sage"}
          >
            <text x={66} y={397} fontSize={17} fontFamily="monospace">
              {s === 0
                ? "WHERE name = $1  ·  参数：安静"
                : "WHERE id = $1  ·  参数：7"}
            </text>
            <text x={66} y={432} fontSize={14}>
              {s === 0
                ? "匹配 2 行；姓名不足以表达操作对象"
                : "匹配 1 行；参数单独绑定，不拼入 SQL 指令"}
            </text>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <Arrow
            points={[
              [181, 314],
              [181, 342],
            ]}
          />
          <ArtifactWindow
            x={48}
            y={355}
            w={318}
            h={101}
            title="orders · 关系引用"
            hue="sage"
          >
            <SlotTape
              x={65}
              y={401}
              cellH={34}
              cells={[
                { text: "order_id: 32", w: 141, hue: "yellow" },
                { text: "user_id: 7", w: 141, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow
            x={399}
            y={355}
            w={349}
            h={101}
            title="attachments · 对象键"
            hue="yellow"
          >
            <text x={417} y={412} fontSize={14}>
              owner_id: 7 · key: records/7/a.png
            </text>
            <text x={417} y={443} fontSize={13}>
              字节在对象存储，读取仍检查权限
            </text>
          </ArtifactWindow>
        </>
      )}
    </>
  );
}

function Transaction({ s }: { s: number }) {
  const [atomic, setAtomic] = useState(s === 2),
    [secondFails, setSecondFails] = useState(s > 0);
  const [ran, setRan] = useState(s > 0);
  const stock = !ran ? 1 : secondFails && atomic ? 1 : 0;
  const orders = ran && !secondFails ? 1 : 0;
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        扣库存和建订单，中间任何一步都可能失败
      </text>
      <DiagramZone
        x={48}
        y={105}
        w={700}
        h={210}
        title={atomic ? "同一个数据库事务" : "两次各自提交"}
        hue={atomic ? "sage" : "peach"}
      >
        <ArtifactWindow
          x={66}
          y={143}
          w={261}
          h={144}
          title="库存行"
          hue="yellow"
        >
          <SlotTape
            x={83}
            y={193}
            cells={[
              { text: "sku: 7", w: 113, hue: "yellow" },
              {
                text: `stock: ${stock}`,
                w: 113,
                hue: stock ? "sage" : "peach",
              },
            ]}
          />
          <text x={83} y={266} fontSize={13}>
            {ran ? "步骤 A 已执行扣减" : "开始时剩余一件"}
          </text>
        </ArtifactWindow>
        <Arrow
          points={[
            [340, 216],
            [430, 216],
          ]}
          label="再写订单"
        />
        <ArtifactWindow
          x={444}
          y={143}
          w={286}
          h={144}
          title="订单行"
          hue={ran && secondFails ? "peach" : "blue"}
        >
          <SlotTape
            x={461}
            y={193}
            cells={[
              {
                text: `orders: ${orders}`,
                sub:
                  ran && secondFails
                    ? "步骤 B 被约束拒绝"
                    : "等待创建 / 已提交",
                w: 251,
                hue: ran && secondFails ? "peach" : "blue",
              },
            ]}
          />
        </ArtifactWindow>
      </DiagramZone>
      <foreignObject x={48} y={345} width={700} height={116}>
        <div className="vc-lab">
          <div className="vc-controls">
            <label>
              <input
                type="checkbox"
                checked={atomic}
                onChange={(e) => {
                  setAtomic(e.target.checked);
                  setRan(false);
                }}
              />{" "}
              使用同库事务
            </label>
            <label>
              <input
                type="checkbox"
                checked={secondFails}
                onChange={(e) => {
                  setSecondFails(e.target.checked);
                  setRan(false);
                }}
              />{" "}
              订单写入失败
            </label>
            <button onClick={() => setRan(true)}>执行 A → B</button>
          </div>
          <p className="vc-result" role="status" style={{ marginTop: 10, padding: "6px 10px", fontSize: 13 }}>
            {!ran
              ? "改变提交边界后，再执行一轮。"
              : !secondFails
                ? "两条变更提交：库存 0，订单 1。"
                : atomic
                  ? "订单失败，整组回退：库存 1，订单 0。"
                  : "订单失败，库存已单独提交为 0：留下半份结果。"}
          </p>
          <p style={{ marginTop: 6, fontSize: 13 }}>
            同库事务不撤回外部付款；跨系统仍要状态、幂等与补偿。
          </p>
        </div>
      </foreignObject>
    </>
  );
}

// Convert screen-space waypoints into this chapter's fixed isometric coordinate system.
const point = (x: number, y: number): [number, number, number] => [
  (y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)),
  (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)),
  0,
];
function Queue({ s, paused }: { s: number; paused: boolean }) {
  const [dedup, setDedup] = useState(true);
  const queued = s === 0 ? 3 : 2;
  return (
    <>
      <MetricStrip
        x={48}
        y={18}
        items={[
          {
            label: "待处理任务",
            value: `${queued} / 3`,
            tone: s === 0 ? "yellow" : "sage",
          },
          {
            label: "job-7 投递",
            value: s === 0 ? "1 次" : "2 次",
            tone: s === 0 ? "neutral" : "peach",
          },
          {
            label: "业务写入",
            value:
              s === 0 ? "0 次" : s === 1 ? "1 次" : dedup ? "1 次" : "2 次",
            tone: s === 2 && !dedup ? "peach" : "sage",
          },
        ]}
      />
      <text x={48} y={103} fontSize={20} fontWeight={750}>
        {s === 0
          ? "202 接受 job-7，消费者还没把文件做完"
          : s === 1
            ? "文件已生成，确认丢失后 job-7 再次抵达"
            : "重投任务先查共享处理权，不要再写一次"}
      </text>
      <IsoCubeBlock
        x={0}
        y={0}
        originX={138}
        originY={254}
        unit={25}
        dx={2}
        dy={2}
        dz={1.25}
        title="提交方"
        glyph="server"
        spec="POST /exports"
        tone="accent"
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={400}
        originY={254}
        unit={25}
        dx={2}
        dy={2}
        dz={1.25}
        title="任务队列"
        glyph="queue"
        spec="3 个待取槽位"
        tone="yellow"
        loadPct={(queued / 3) * 100}
        loadLabel={`${queued} / 3`}
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={660}
        originY={254}
        unit={25}
        dx={2}
        dy={2}
        dz={1.25}
        title="消费者"
        glyph="cpu"
        spec={s === 0 ? "等待取得任务" : "生成 exports/7.csv"}
        tone={s === 1 ? "peach" : "sage"}
      />
      <IsoFlow
        points={[point(192, 271), point(341, 271)]}
        originX={400}
        originY={280}
        unit={25}
        active
        paused={paused}
        arrow
        label="入队"
      />
      <IsoFlow
        points={[point(453, 271), point(600, 271)]}
        originX={400}
        originY={280}
        unit={25}
        active
        paused={paused}
        arrow
        label={s === 0 ? "取得任务" : "重投 job-7"}
        failed={s === 1}
      />
      {s > 0 && (
        <IsoFlow
          points={[
            point(650, 316),
            point(650, 340),
            point(405, 340),
            point(405, 316),
          ]}
          originX={400}
          originY={280}
          unit={25}
          active
          paused={paused}
          arrow
          failed={s === 1}
          label={s === 1 ? "ACK 丢失，重新投递" : "重复请求读既有结果"}
        />
      )}
      <ArtifactWindow
        x={48}
        y={369}
        w={700}
        h={83}
        title={
          s === 0
            ? "结果查询：job-7 · QUEUED"
            : s === 1
              ? "处理事实：文件已写，但消息尚未确认"
              : "共享账本：同任务键、同参数、同结果"
        }
        hue={s === 1 ? "peach" : "sage"}
      >
        {s === 2 ? (
          <foreignObject x={65} y={407} width={666} height={37}>
            <div className="vc-lab">
              <div className="vc-controls">
                <label>
                  <input
                    type="checkbox"
                    checked={dedup}
                    onChange={(e) => setDedup(e.target.checked)}
                  />{" "}
                  原子领取 job-7 处理权
                </label>
                <span>
                  {dedup
                    ? "已有结果 → 复用 exports/7.csv"
                    : "再次执行 → 多出一份写入效果"}
                </span>
              </div>
            </div>
          </foreignObject>
        ) : (
          <text x={66} y={426} fontSize={14}>
            {s === 0
              ? "轮询 QUEUED → RUNNING → SUCCEEDED，完成后取得文件位置。"
              : "副作用完成 ≠ 确认已送达；消费者必须接受再次收到同一任务。"}
          </text>
        )}
      </ArtifactWindow>
      <StageLegend
        x={48}
        y={474}
        items={[
          { label: "任务投递", color: "#e8bf67" },
          { label: "确认丢失 / 重投风险", color: "#dc7564" },
        ]}
      />
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-records",
    title: "按主键找对记录",
    scene: "vc-records",
    steps: [
      step(
        "名字能重复，操作对象不能靠猜",
        "字段内容与记录身份要分开设计。",
        "定位",
        "使用唯一且非空的主键",
        "检查",
        "修改前确认条件与受影响范围",
        "批量改数据前先用同一条件查询并核对匹配数。",
        "换成主键定位",
      ),
      step(
        "把输入和查询指令分开传",
        "参数绑定让值按数据处理。",
        "指令",
        "查询结构由受信代码定义",
        "参数",
        "外部输入单独绑定到占位符",
        "所有外部输入使用参数化查询，拒绝字符串拼接 SQL。",
        "关联订单与文件",
      ),
      step(
        "关联靠稳定标识，文件另有位置",
        "结构化数据与大块文件各有合适的管理方式。",
        "记录",
        "表中保存归属、状态和对象键",
        "文件",
        "对象存储保存字节并检查访问期限",
        "导出和文件地址都要核对对象权限与有效期。",
        "把写入捆起来",
      ),
    ],
  },
  {
    id: "vc-transaction",
    title: "别留下半份成功",
    scene: "vc-transaction",
    steps: [
      step(
        "相关操作先画出共同边界",
        "库存和订单需要共同成立才能完成购买。",
        "联系",
        "写清哪些数据必须一起改变",
        "异常",
        "考虑两步之间发生崩溃或拒绝",
        "把必须共同成立的同库变更放入同一事务。",
        "让第二步失败",
      ),
      step(
        "顺序执行也会留下中间结果",
        "先成功的一步可能在后续失败后残留。",
        "故障",
        "前一步已提交，后一步无法完成",
        "恢复",
        "必须能判断哪些效果已经发生",
        "不要用多条独立提交来冒充一个原子业务操作。",
        "整体提交或回退",
      ),
      step(
        "事务保护的是你划定的范围",
        "外部支付和通知需要自己的状态与补偿。",
        "范围",
        "同库写入一起提交或回退",
        "外部",
        "对账、幂等与补偿处理跨系统效果",
        "先提交可追踪的业务状态，再可靠触发外部动作。",
        "接受后台任务",
      ),
    ],
  },
  {
    id: "vc-queue",
    title: "队列、重试与幂等",
    scene: "vc-queue",
    steps: [
      step(
        "把接受和完成分成两种状态",
        "队列缓冲任务，让请求不用等到后台做完。",
        "入口",
        "返回可查询的任务编号",
        "后续",
        "明确排队、处理、成功与失败",
        "长任务返回任务编号，并提供结果查询和失败恢复。",
        "确认丢失后重投",
      ),
      step(
        "重投能保交付，也会带来重复",
        "消费者不能假设消息只到达一次。",
        "时机",
        "副作用完成后，确认也可能丢失",
        "风险",
        "重复生成、通知或扣款",
        "执行外部副作用前设计稳定业务编号与去重记录。",
        "建立原子去重",
      ),
      step(
        "同一个任务只取得一次处理权",
        "并发重复请求要在共享范围内原子协调。",
        "处理",
        "同编号和同参数返回已有结果",
        "冲突",
        "同编号换参数需要拒绝或说明冲突",
        "多实例把去重依据放到共享存储，别只依赖进程内锁。",
        "看看本轮上下文",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-8",
  title: "本章导读",
  scene: "vc-guide-8",
  isOverview: true,
  steps: [
    step(
      "接口接受了，后台真的做完了吗",
      "定位、提交和重试分别保护不同的业务边界。",
      "对象",
      "稳定主键把操作落到正确记录。",
      "结果",
      "事务管共同成立，任务状态管后台进度，幂等管重复效果。",
      "先定义成功与恢复的判据，再安排后台异步执行。",
      "按主键找记录",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-8": [
    {
      label: "三种看似成功却可能出错的业务边界",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            改错人、只成功一半、重试做两次：分别怎样挡住？
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "WHERE name=安静",
                sub: "同名匹配两行",
                w: 232,
                hue: "peach",
              },
              {
                text: "库存扣了，订单失败",
                sub: "独立提交留下中间结果",
                w: 232,
                hue: "yellow",
              },
              {
                text: "job-7 又到了",
                sub: "投递确认可能丢失",
                w: 236,
                hue: "blue",
              },
            ]}
          />
          <Card
            x={48}
            y={235}
            w={216}
            h={150}
            title="究竟想改哪一行？"
            sub="主键、参数绑定与对象键"
            hue="blue"
            onClick={() => select?.("vc-records")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="哪些变更必须共同成立？"
            sub="同库事务与外部边界"
            hue="yellow"
            onClick={() => select?.("vc-transaction")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="相同任务再来一次呢？"
            sub="任务状态、重投与原子去重"
            hue="sage"
            onClick={() => select?.("vc-queue")}
          />
          <text x={48} y={461} fontSize={14}>
            对上对象、提交范围与处理编号，才有办法判断一次操作该不该重试。
          </text>
        </>
      ),
    },
  ],
};
const pages = bind(lessons.slice(0, 2), [
  (s) => <Records s={s} />,
  (s) => <Transaction s={s} />,
]);
pages["vc-queue"] = lessons[2].steps.map((item, s) => ({
  label: item.title,
  canvas: "iso",
  render: (paused: boolean) => <Queue s={s} paused={paused} />,
}));
lessons[2].steps.forEach((item) => {
  item.animated = true;
});
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-08",
    title: "08 · 数据、事务与异步任务",
    part: "后端接口与数据安全",
    swatch: "#aec2a1",
    lessons: [guide, ...lessons],
  },
  pages: { ...pages, ...guides },
};
