import { bind, type Section } from "../edition/bind";
import { T, R, A, H, N, Note, Sheet, Dot, C } from "../edition/ink";
import { IsoPrism } from "../../IsoPrimitives";

function F0(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "退款质检表先保留四类判断材料"
          : s === 1
            ? "预览发现字段接反，先修映射"
            : "运行完以后，打开目标数据集读回"}
      </H>
      <R x={65} y={110} w={670} h={295} />
      {["input", "output", "tool_status", "source_id"].map((t, i) => (
        <g key={t}>
          <R x={80 + i * 160} y={135} w={150} h={50} fill={C.blue} />
          <T x={90 + i * 160} y={167} size={12} bold>
            {t}
          </T>
          <T x={90 + i * 160} y={240} size={12}>
            {
              [
                s === 1 ? "已提交退款" : "如何退款？",
                s === 1 ? "如何退款？" : "请进入订单页",
                "missing_reason",
                "tr-715",
              ][i]
            }
          </T>
          <T x={90 + i * 160} y={310} size={12}>
            {["到账时间？", "预计 3 天", "query_ok", "tr-716"][i]}
          </T>
        </g>
      ))}
      <T x={90} y={375} color={s === 1 ? "#a34d3e" : C.ink}>
        {s === 0
          ? "判断需要输入、答案、工具反馈及来源"
          : s === 1
            ? "× input 与 output 语义接反 → 修正后再运行"
            : "Dataset refund-check-v1：逐行核对数量、字段和来源"}
      </T>
      <Note>后台状态和目标样本分别检查，质量问题尽早在预览阶段解决</Note>
    </>
  );
}
function F1(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "频繁问题随机抽，高风险问题单独保留"
          : s === 1
            ? "模型提取标签，人工抽样检查"
            : "每条加工样本都能回到原始轨迹"}
      </H>
      {s === 0 ? (
        <>
          {[
            "普通问答 8,000 → 抽 100",
            "退款执行 500 → 抽 100",
            "越权与重复退款 20 → 全量保留",
          ].map((t, i) => (
            <N
              key={t}
              x={90}
              y={115 + i * 110}
              w={620}
              fill={[C.blue, C.yellow, C.red][i]}
            >
              {t}
            </N>
          ))}
        </>
      ) : s === 1 ? (
        <Sheet x={110} y={100} w={580} h={315}>
          {[
            "sample: S-17 / candidate_label",
            "intent: 操作指导 / issue: 缺少步骤",
            "evidence: 回答未包含操作入口",
            "review: 人工确认后转正式标签",
          ].map((t, i) => (
            <T key={t} x={135} y={155 + i * 65}>
              {t}
            </T>
          ))}
        </Sheet>
      ) : (
        <>
          <N x={70} y={115} w={250}>
            tr-715 / 原始轨迹
          </N>
          <A d="M320 142 H445" />
          <N x={445} y={115} w={280} fill={C.yellow}>
            Pipeline p3 / 去敏与提取
          </N>
          <A d="M585 169 V305 H445" />
          <N x={100} y={305} w={345} fill={C.green}>
            S-17 / source=tr-715 / p3
          </N>
        </>
      )}
      <Note>统计代表性、标签可信度与来源血缘，是加工数据的三条质量线</Note>
    </>
  );
}
function F2(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "增量水位和失败重跑分别记账"
          : s === 1
            ? "输入没少，输出空值暴增，定位映射步骤"
            : "输出题库进入人工确认和实际评估"}
      </H>
      {s === 0 ? (
        <Sheet x={110} y={100} w={580} h={315}>
          {[
            "本轮输入：事件 1,001…2,000",
            "幂等键：source_id + pipeline_version",
            "失败：1,248、1,249 → 保留原输入重跑",
            "新水位推进：所有记录均有明确处理结果",
          ].map((t, i) => (
            <T key={t} x={135} y={155 + i * 65}>
              {t}
            </T>
          ))}
        </Sheet>
      ) : s === 1 ? (
        <>
          {[
            "读取：1,000 条 / 正常",
            "映射：output 空值 800 条 / 异常",
            "原因：来源字段 answer 改成 response",
          ].map((t, i) => (
            <N
              key={t}
              x={85}
              y={115 + i * 110}
              w={630}
              fill={[C.green, C.red, C.yellow][i]}
            >
              {t}
            </N>
          ))}
        </>
      ) : (
        <>
          <N x={70} y={115} w={660} fill={C.blue}>
            候选集：200 条退款质检样本
          </N>
          <N x={70} y={280} w={280} fill={C.yellow}>
            业务复核 / 补充判据
          </N>
          <N x={445} y={280} w={280} fill={C.green}>
            同题评估 / 修复验证
          </N>
          <A d="M400 169 V225 H210 V280 M400 225 H585 V280" />
          <T x={180} y={405}>
            负责人每周处理一批，新题与旧题一起回归
          </T>
        </>
      )}
      <Note>先交付一批可读、可判、可用的数据，再扩大整理范围</Note>
    </>
  );
}

const sections: Section[] = [
  {
    id: "ch20-1",
    title: "20.1 把轨迹整理成业务样本",
    steps: [
      {
        title: "从用途反推字段",
        lead: "退款质检需要问题、回答、动作和实际状态。",
        points: [
          {
            label: "观察",
            text: "来源可以是轨迹检索、已有数据集或文件",
          },
          {
            label: "设计",
            text: "先保留判断问题所需字段，少搬无关长内容",
          },
        ],
        takeaway: "管线第一版只服务一项明确业务质检。",
        anchor: "映射并预览",
      },
      {
        title: "预览先确认表能不能用",
        lead: "把用户问题、最终回答和工具状态放在同一行。",
        points: [
          {
            label: "观察",
            text: "逐行检查字段语义与长文本截断",
          },
          {
            label: "设计",
            text: "检查失败、多轮、缺失字段等代表样本",
          },
        ],
        takeaway: "创建后台任务前，人工读过一组代表预览。",
        anchor: "运行并读回",
      },
      {
        title: "后台运行后查看实际输出",
        lead: "管线创建、运行结束和样本可用是连续三个步骤。",
        points: [
          {
            label: "观察",
            text: "查询任务状态、失败数和输出数据集",
          },
          {
            label: "设计",
            text: "核对实际记录数量、字段和来源关联",
          },
        ],
        takeaway: "验收打开目标 Dataset 读取实际样本。",
        anchor: "选择采样方式",
      },
    ],
    draw: F0,
  },
  {
    id: "ch20-2",
    title: "20.2 采样、模型加工与质量控制",
    steps: [
      {
        title: "人工看不过来就分层采样",
        lead: "随机抽样之外，保留高风险与稀有失败。",
        points: [
          {
            label: "观察",
            text: "按意图、工具、版本和结果状态分组",
          },
          {
            label: "设计",
            text: "样本保留采样规则和入选概率等统计依据",
          },
        ],
        takeaway: "别让高频简单问题淹没低频高风险失败。",
        anchor: "模型候选标签",
      },
      {
        title: "模型标签先作为候选",
        lead: "自动提取意图和缺陷类型，减少重复整理。",
        points: [
          {
            label: "观察",
            text: "提示词说明字段定义与未知值处理",
          },
          {
            label: "设计",
            text: "用人工确认样本检查一致性和误标",
          },
        ],
        takeaway: "AI 标签经过抽样复核后再进入正式评估。",
        anchor: "保留数据血缘",
      },
      {
        title: "加工结果可追到来源",
        lead: "脱敏、去重、摘要和标注都改变了数据。",
        points: [
          {
            label: "观察",
            text: "记录管线版本、输入范围和变换配置",
          },
          {
            label: "设计",
            text: "保留原始 ID，让人工能回到必要证据",
          },
        ],
        takeaway: "每条结果带来源和加工版本，避免无法解释的标签。",
        anchor: "变成日常质检",
      },
    ],
    draw: F1,
  },
  {
    id: "ch20-3",
    title: "20.3 增量运行与日常运营",
    steps: [
      {
        title: "重复运行需要去重",
        lead: "同一条轨迹不能在每次任务里被重复计入。",
        points: [
          {
            label: "观察",
            text: "按稳定来源 ID 和加工版本维护幂等写入",
          },
          {
            label: "设计",
            text: "增量水位与失败重试范围分开记录",
          },
        ],
        takeaway: "重跑失败批次时复用原输入快照。",
        anchor: "处理质量异常",
      },
      {
        title: "质量变化先查管线",
        lead: "字段空值和数量突变可能来自接入或映射变化。",
        points: [
          {
            label: "观察",
            text: "按阶段统计输入、过滤、失败和输出数量",
          },
          {
            label: "设计",
            text: "新字段和工具 schema 改动触发预览复核",
          },
        ],
        takeaway: "输出异常先暂停扩大使用，定位变换步骤。",
        anchor: "交付可用数据",
      },
      {
        title: "数据整理要接上下一步",
        lead: "业务能确认样本、补标准和运行评估，才形成价值。",
        points: [
          {
            label: "观察",
            text: "标明负责人、更新周期与质量门槛",
          },
          {
            label: "设计",
            text: "先稳定一批退款质检题，再扩展更多任务",
          },
        ],
        takeaway: "以样本实际被评估和复用的比例判断管线收益。",
        anchor: "建设黄金题库",
      },
    ],
    draw: F2,
  },
];
export const { lessons, pages } = bind(sections);
