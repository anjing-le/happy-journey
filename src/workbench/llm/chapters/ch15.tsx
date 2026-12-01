import { bind, type Section } from "../edition/bind";
import { T, R, A, H, N, Note, Sheet, Dot, C } from "../edition/ink";
import { IsoPrism } from "../../IsoPrimitives";

function F0(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "模板不仅是一段文字，还包括参数和评测"
          : s === 1
            ? "Skill 包先过准入，再进入可发现目录"
            : "资源目录提供地址，真实调用保留原生协议"}
      </H>
      {s === 0 ? (
        <Sheet x={115} y={100} w={570} h={310}>
          {[
            "prompt/refund@v8",
            "参数：订单信息、政策版本、用户意图",
            "评测：正常退款、缺字段、重复退款",
            "发布：5% 灰度 / rollback v7",
          ].map((t, i) => (
            <T key={t} x={140} y={155 + i * 65}>
              {t}
            </T>
          ))}
        </Sheet>
      ) : s === 1 ? (
        <>
          <Sheet x={70} y={110} w={285} h={280}>
            <T x={90} y={155}>
              skill/refund-check@v3
            </T>
            <T x={90} y={210}>
              说明 / 脚本 / 依赖
            </T>
            <T x={90} y={265}>
              来源签名与摘要
            </T>
            <T x={90} y={330}>
              适用范围：客服只读
            </T>
          </Sheet>
          <A d="M355 250 H445" />
          <N x={445} y={140} w={280} fill={C.yellow}>
            依赖扫描 + 隔离测试
          </N>
          <N x={445} y={310} w={280} fill={C.green}>
            业务回归 + 受控发布
          </N>
        </>
      ) : (
        <>
          <N x={65} y={120} w={280} fill={C.purple}>
            Registry：版本 / 端点 / 策略
          </N>
          <A d="M345 147 H445" />
          <N x={445} y={120} w={280}>
            客户端：资格校验
          </N>
          <N x={65} y={310} w={280} fill={C.blue}>
            MCP：工具调用
          </N>
          <N x={445} y={310} w={280} fill={C.green}>
            A2A：远程任务
          </N>
          <A d="M585 174 V250 H205 V310 M585 250 V310" />
        </>
      )}
      <Note>资源发布是一个有版本、有验证、有责任人的生命周期</Note>
    </>
  );
}
function F1(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "目录连接逻辑资源、版本和运行引用"
          : s === 1
            ? "稳定依赖按声明解析，启动时固定"
            : "任务先形成需求，候选经过资格筛选"}
      </H>
      {s === 0 ? (
        <>
          <N x={65} y={125} w={190}>
            refund-check
          </N>
          <N x={305} y={125} w={190} fill={C.blue}>
            v2 / v3 / v4
          </N>
          <N x={545} y={125} w={190} fill={C.green}>
            Release r18
          </N>
          <A d="M255 152 H305 M495 152 H545" />
          <R x={115} y={285} w={570} h={105} fill={C.yellow} />
          <T x={140} y={330}>
            权威目录：版本、所有者、作用域、生命周期
          </T>
          <T x={140} y={365}>
            派生检索索引可重建，运行引用保持可追踪
          </T>
        </>
      ) : s === 1 ? (
        <Sheet x={115} y={105} w={570} h={305}>
          {[
            "agent.yaml / dependencies",
            "refund-check: 3.x",
            "order-mcp: 2.1",
            "解析结果 → 固定版本与内容摘要",
          ].map((t, i) => (
            <T key={t} x={140} y={160 + i * 65}>
              {t}
            </T>
          ))}
        </Sheet>
      ) : (
        <>
          <N x={65} y={115} w={660} fill={C.purple}>
            需求：查询订单、只读、项目 A、低延迟
          </N>
          <A d="M400 169 V230" />
          <N x={65} y={250} w={200} fill={C.gray}>
            工具 B / 越权
          </N>
          <N x={300} y={250} w={200} fill={C.green}>
            工具 A / 合格
          </N>
          <N x={535} y={250} w={200} fill={C.gray}>
            工具 C / 版本旧
          </N>
          <T x={175} y={390}>
            先筛治理资格，再在合格候选中排序
          </T>
        </>
      )}
      <Note>稳定能力按声明绑定；动态能力按当前任务与治理资格选择</Note>
    </>
  );
}
function F2(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "Manifest 保存这轮实际装进来的资源"
          : s === 1
            ? "有风险的 v3 被撤回，依赖链逐个止读"
            : "从发现到撤回，完整跑一遍运营闭环"}
      </H>
      {s === 0 ? (
        <Sheet x={100} y={95} w={600} h={320}>
          {[
            "Task T-18 / Context Manifest #42",
            "refund-check@v3 / hash 8c21…",
            "scope: tenant-A / reason: 退款核对",
            "加载：步骤说明；未加载：无关脚本与旧版本",
          ].map((t, i) => (
            <T key={t} x={125} y={150 + i * 65}>
              {t}
            </T>
          ))}
        </Sheet>
      ) : s === 1 ? (
        <>
          <N x={65} y={115} w={210} fill={C.red}>
            Skill v3：停止发布
          </N>
          <A d="M275 142 H390 V220" />
          <N x={65} y={250} w={210} fill={C.gray}>
            索引 / 缓存止读
          </N>
          <N x={300} y={250} w={210} fill={C.yellow}>
            运行任务查引用
          </N>
          <N x={535} y={250} w={200} fill={C.green}>
            替换 v4 / 暂停
          </N>
          <A d="M390 220 H170 V250 M390 220 H400 V250 M390 220 H635 V250" />
        </>
      ) : (
        <>
          {[
            "发现：返回 3 个合格候选",
            "执行：固定 v4，记录成功与成本",
            "变更：回归、灰度、保留旧版",
            "撤回：定位依赖，验证不再装配",
          ].map((t, i) => (
            <N
              key={t}
              x={90 + i * 25}
              y={100 + i * 85}
              w={610 - i * 25}
              fill={[C.blue, C.green, C.yellow, C.purple][i]}
            >
              {t}
            </N>
          ))}
        </>
      )}
      <Note>统一治理负责资源可信可用，运行装配仍由当前任务的编排规则决定</Note>
    </>
  );
}

const sections: Section[] = [
  {
    id: "ch15-1",
    title: "15.1 把能力做成有版本的资产",
    steps: [
      {
        title: "Prompt 变成可发布模板",
        lead: "模板参数、依赖和评测结果一起管理。",
        points: [
          {
            label: "观察",
            text: "区分内容变更、参数变更和模型变更",
          },
          {
            label: "设计",
            text: "发布版本固定有效文本，出问题能回滚",
          },
        ],
        takeaway: "任务记录实际模板与参数摘要，保证行为可复现。",
        anchor: "技能经过准入",
      },
      {
        title: "Skill 发布前先验证",
        lead: "方法包包括适用条件、步骤、脚本与依赖。",
        points: [
          {
            label: "观察",
            text: "外部包先检查来源、依赖和危险行为",
          },
          {
            label: "设计",
            text: "可执行部分经过隔离验证，使用范围由策略限制",
          },
        ],
        takeaway: "上线绑定固定 Skill 版本，停用时追踪所有引用。",
        anchor: "登记工具智能体",
      },
      {
        title: "登记与调用各有边界",
        lead: "资源中心保存定义和版本，原生协议执行真实调用。",
        points: [
          {
            label: "观察",
            text: "MCP 资源记录工具、端点和兼容性",
          },
          {
            label: "设计",
            text: "Agent 资源区分声明、运行端点和实际身份",
          },
        ],
        takeaway: "发现结果必须经过资格与权限检查才能调用。",
        anchor: "统一资源目录",
      },
    ],
    draw: F0,
  },
  {
    id: "ch15-2",
    title: "15.2 从目录到按意图发现",
    steps: [
      {
        title: "逻辑资源和运行版本分开",
        lead: "统一目录连接对象、版本、血缘和发布状态。",
        points: [
          {
            label: "观察",
            text: "权威记录负责一致信息，检索索引可以重建",
          },
          {
            label: "设计",
            text: "变更评审按资源类型运行对应检查与评测",
          },
        ],
        takeaway: "发布流水线把评测结果和明确资源版本绑定。",
        anchor: "声明式依赖解析",
      },
      {
        title: "稳定依赖提前声明",
        lead: "已知要用什么时，按版本范围解析和绑定。",
        points: [
          {
            label: "观察",
            text: "构建期、启动期和运行期分别选择绑定时机",
          },
          {
            label: "设计",
            text: "更新失败保留旧的可用版本并发出异常",
          },
        ],
        takeaway: "关键工具固定兼容版本，避免自动漂移。",
        anchor: "按任务寻找能力",
      },
      {
        title: "动态发现先筛资格",
        lead: "任务形成能力需求后，在允许范围里做混合检索。",
        points: [
          {
            label: "观察",
            text: "ARD 描述能力需求，RAD 组织可发现资源",
          },
          {
            label: "设计",
            text: "相似度只排序，权限、环境和版本决定能否使用",
          },
        ],
        takeaway: "动态发现返回少量合格候选，再加载执行细节。",
        anchor: "装配运行上下文",
      },
    ],
    draw: F1,
  },
  {
    id: "ch15-3",
    title: "15.3 装配、撤回与运营",
    steps: [
      {
        title: "发现摘要和执行内容分离",
        lead: "上下文编译器按任务预算装配真正需要的材料。",
        points: [
          {
            label: "观察",
            text: "资源中心提供版本和策略，编排层决定本轮选择",
          },
          {
            label: "设计",
            text: "Manifest 记录来源、作用域、版本和选择原因",
          },
        ],
        takeaway: "排查误用先读本轮 Manifest。",
        anchor: "撤回风险技能",
      },
      {
        title: "发现风险就沿依赖链止读",
        lead: "一份 Skill 下线会影响目录、缓存和运行任务。",
        points: [
          {
            label: "观察",
            text: "先阻止新装配，再定位已绑定的任务与版本",
          },
          {
            label: "设计",
            text: "运行中按风险暂停、替换或交给人接管",
          },
        ],
        takeaway: "紧急撤回同时更新索引、缓存和运行时引用。",
        anchor: "用指标检验目录",
      },
      {
        title: "资源中心要减少误选和维护",
        lead: "运营看发现成功、调用失败、过期引用与评测退化。",
        points: [
          {
            label: "观察",
            text: "先登记稳定资产，再补发布验证与动态发现",
          },
          {
            label: "设计",
            text: "原生调用协议保持清楚，治理入口统一",
          },
        ],
        takeaway: "用真实任务验证发现、执行、撤回的完整闭环。",
        anchor: "模拟复杂行为",
      },
    ],
    draw: F2,
  },
];
export const { lessons, pages } = bind(sections);
