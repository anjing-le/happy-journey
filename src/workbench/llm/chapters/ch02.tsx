import { bind, type Section } from "../edition/bind";
import { T, R, A, H, N, Note, Sheet, Dot, C } from "../edition/ink";
import { IsoPrism } from "../../IsoPrimitives";

function F0(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "退款申请 R-702 的三张架构图"
          : s === 1
            ? "同一笔退款，三种不同的线路"
            : "从业务目标走到银行回执"}
      </H>
      {s === 0 ? (
        <>
          <R x={60} y={105} w={680} h={90} fill={C.purple} />
          <T x={80} y={140} bold>
            职责：客服定标准 · Agent 查证 · 财务授权
          </T>
          <T x={80} y={170}>
            运行：客服端 → 任务服务 → 财务 API → 银行
          </T>
          <N x={60} y={250} w={230}>
            Task R-702
          </N>
          <N x={440} y={250} w={300} fill={C.green}>
            业务完成：¥128 已退回
          </N>
          <A d="M290 277 H440" />
        </>
      ) : (
        <>
          {[
            "数据面：核对订单 → 提交退款",
            "控制面：客服身份 → 金额上限 → 审批",
            "观测面：任务 → Action → 支付回执",
          ].map((t, i) => (
            <g key={t}>
              <R
                x={65}
                y={105 + i * 110}
                w={665}
                h={78}
                fill={[C.blue, C.yellow, C.green][i]}
              />
              <T x={85} y={150 + i * 110} bold>
                {t}
              </T>
            </g>
          ))}
          {s === 2 ? (
            <>
              <Dot x={650} y={255} fill={C.red} r={25} />
              <T x={650} y={260} anchor="middle">
                拦截
              </T>
              <T x={470} y={410}>
                订单已退款 → 禁止再次扣款
              </T>
            </>
          ) : (
            <A d="M400 295 V326 M400 215 V184" />
          )}
        </>
      )}
      <Note>每条线都绑定 R-702；发生异常时按对象 ID 连接证据</Note>
    </>
  );
}
function F1(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "这一轮只带能做判断的信息"
          : s === 1
            ? "进程会换，工作区和任务事实要留下"
            : "内网数据与托管模型怎样连接"}
      </H>
      {s === 0 ? (
        <>
          <Sheet x={65} y={105} w={280} h={300}>
            <T x={85} y={150} bold>
              当前 Context
            </T>
            <T x={85} y={195}>
              目标：核对退款 R-702
            </T>
            <T x={85} y={235}>
              订单金额：¥128
            </T>
            <T x={85} y={275}>
              政策版本：refund-v4
            </T>
            <T x={85} y={315}>
              最近工具结果：待审批
            </T>
          </Sheet>
          <N x={470} y={120} w={250} fill={C.blue}>
            Task：已查订单、待批准
          </N>
          <N x={470} y={235} w={250} fill={C.green}>
            Knowledge：退款政策 v4
          </N>
          <N x={470} y={350} w={250} fill={C.yellow}>
            Memory：异常订单经验
          </N>
          <A d="M470 147 H390 V160 H350 M470 262 H350 M470 377 H390 V350 H350" />
        </>
      ) : (
        <>
          <R x={60} y={110} w={430} h={300} dash />
          <T x={80} y={145} bold>
            企业内网
          </T>
          <N x={85} y={190} w={175} fill={C.blue}>
            任务服务
          </N>
          <N x={285} y={190} w={175} fill={C.green}>
            状态 / 文件存储
          </N>
          <N x={85} y={305} w={375} fill={C.yellow}>
            {s === 1 ? "Sandbox：受控工具执行" : "受控出口：身份 / 去敏 / 配额"}
          </N>
          <A d="M260 217 H285 M175 244 V305" />
          <N x={550} y={190} w={185} fill={C.purple}>
            {s === 1 ? "Runtime 调度" : "托管模型"}
          </N>
          <A d={s === 1 ? "M550 217 H490" : "M460 332 H520 V217 H550"} />
          {s === 2 ? (
            <T x={550} y={320}>
              敏感原件不出内网
            </T>
          ) : (
            <T x={550} y={320}>
              重建实例后挂载原工作区
            </T>
          )}
        </>
      )}
      <Note>编排决定下一步，平台保证这一步在约定环境中执行</Note>
    </>
  );
}
function F2(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "Release r18 是一份锁定依赖的清单"
          : s === 1
            ? "把失败样本带回版本比较"
            : "让新旧版本面对同一道题"}
      </H>
      {s === 0 ? (
        <Sheet x={160} y={95} w={480} h={325}>
          <T x={185} y={140} bold>
            release: r18
          </T>
          {[
            "model: m3 / prompt: p12",
            "tools: refund-api-v2",
            "knowledge: refund-v4",
            "skill: dispute-v7 / policy: policy-v5",
            "hash: 79c2… / rollback: r17",
          ].map((t, i) => (
            <T key={t} x={185} y={185 + i * 43}>
              {t}
            </T>
          ))}
        </Sheet>
      ) : (
        <>
          <N x={60} y={110} w={240} fill={C.red}>
            R-702：重复退款被拦
          </N>
          <A d="M300 137 H395" />
          <N x={395} y={110} w={330} fill={C.yellow}>
            确认原因：未读已有支付回执
          </N>
          <Sheet x={80} y={235} w={260} h={170}>
            <T x={100} y={275} bold>
              r17 · 旧版本
            </T>
            <T x={100} y={320}>
              同一订单、相同工具回放
            </T>
            <T x={100} y={365}>
              重复请求：1 次
            </T>
          </Sheet>
          <Sheet x={450} y={235} w={260} h={170}>
            <T x={470} y={275} bold>
              r18 · 候选版本
            </T>
            <T x={470} y={320}>
              先读取支付状态
            </T>
            <T x={470} y={365}>
              {s === 2 ? "重复请求：0 次 → 小流量发布" : "待运行回归题库"}
            </T>
          </Sheet>
          {s === 2 ? <A d="M450 420 H340" /> : null}
        </>
      )}
      <Note>
        {s === 2
          ? "指标退化时回滚 r17；已发生的支付动作另外对账"
          : "版本比较需要固定数据、配置与工具环境"}
      </Note>
    </>
  );
}

const sections: Section[] = [
  {
    id: "ch02-1",
    title: "2.1 三个视图看同一项任务",
    steps: [
      {
        title: "先画职责，再画部署",
        lead: "同一系统的业务责任、控制路径和机器分布需要分开看。",
        points: [
          {
            label: "能力视图",
            text: "能力视图说明谁准备信息、调用工具和检查结果",
          },
          {
            label: "运行视图",
            text: "运行视图说明请求经过哪些进程与存储",
          },
        ],
        takeaway: "用一张任务链核对职责遗漏，再决定部署位置。",
        anchor: "补上控制面",
      },
      {
        title: "检查必须在动作前生效",
        lead: "审批服务作出决定，执行入口强制执行决定。",
        points: [
          {
            label: "控制路径",
            text: "数据面传递模型和工具调用，控制面管理策略与预算",
          },
          {
            label: "观测路径",
            text: "观测面记录决策和执行事实，支持回放定位",
          },
        ],
        takeaway: "高风险动作必须经过统一执行入口。",
        anchor: "让三面咬合",
      },
      {
        title: "把一项业务串到底",
        lead: "完整链路应能追到身份、状态、动作与验收。",
        points: [
          {
            label: "稳定对象",
            text: "模型可以更换，任务 ID 和业务对象仍保持稳定",
          },
          {
            label: "责任链",
            text: "一次失败能落回明确的责任组件",
          },
        ],
        takeaway: "交付前沿一条真实任务检查每个跨层接口。",
        anchor: "配置执行内核",
      },
    ],
    draw: F0,
  },
  {
    id: "ch02-2",
    title: "2.2 编排内核和运行承载",
    steps: [
      {
        title: "编排需要的是工作视图",
        lead: "当前上下文只携带这一步需要的信息。",
        points: [
          {
            label: "信息分层",
            text: "Task 保存目标与进度，Memory 保存有条件的经验",
          },
          {
            label: "事实责任",
            text: "Knowledge 提供有责任人的业务事实",
          },
        ],
        takeaway: "把事实查询、经验召回和当前状态拆成三条读取路径。",
        anchor: "放进隔离环境",
      },
      {
        title: "运行时安排在哪里做",
        lead: "Runtime 负责调度续行，Sandbox 限制动作影响范围。",
        points: [
          {
            label: "调度隔离",
            text: "Workspace 保存文件，State Store 保存继续点",
          },
          {
            label: "存储网关",
            text: "网关控制模型与工具流量，避免配额被单任务耗尽",
          },
        ],
        takeaway: "沙箱回收前先确保持久状态和产物可恢复。",
        anchor: "比较部署方案",
      },
      {
        title: "部署方式不改变业务责任",
        lead: "自建、托管和混合方案都要交代状态与授权归属。",
        points: [
          {
            label: "部署边界",
            text: "敏感数据可以保留内网，模型经受控出口调用",
          },
          {
            label: "迁移约束",
            text: "托管产品能减少运维，也会增加接口和迁移约束",
          },
        ],
        takeaway: "选型表必须列恢复能力、数据位置和退出成本。",
        anchor: "绑定发布版本",
      },
    ],
    draw: F1,
  },
  {
    id: "ch02-3",
    title: "2.3 发布一个可复现版本",
    steps: [
      {
        title: "提示词不是全部发布内容",
        lead: "模型、工具、知识和策略共同决定实际行为。",
        points: [
          {
            label: "依赖绑定",
            text: "Release 清单固定每一项依赖的版本和内容摘要",
          },
          {
            label: "追溯入口",
            text: "临时改变一份 Skill 也可能改变线上结果",
          },
        ],
        takeaway: "每次任务记录所用 Release ID。",
        anchor: "把证据带回来",
      },
      {
        title: "运行事实回流到评估",
        lead: "生产轨迹先去敏、标注，再进入回归题库。",
        points: [
          {
            label: "反馈数据",
            text: "失败可能来自信息缺失、工具异常或任务设计",
          },
          {
            label: "原因定位",
            text: "先定位原因，再选择改提示词还是改运行机制",
          },
        ],
        takeaway: "每个候选变更必须能对应一类已确认失败。",
        anchor: "通过灰度门槛",
      },
      {
        title: "灰度失败退回整套版本",
        lead: "一致回滚能避免提示词与工具协议错配。",
        points: [
          {
            label: "完整回滚",
            text: "离线评测、灰度指标和审批共同决定扩大范围",
          },
          {
            label: "外部副作用",
            text: "回滚后继续核查已产生的外部动作",
          },
        ],
        takeaway: "发布清单要同时包含依赖版本和回滚办法。",
        anchor: "选择构建入口",
      },
    ],
    draw: F2,
  },
];
export const { lessons, pages } = bind(sections);
