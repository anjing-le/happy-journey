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

function Connection({ s }: { s: number }) {
  const [proxy, setProxy] = useState(s > 0),
    [duplicate, setDuplicate] = useState(s === 2);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        model-x 这个名字，不能告诉你请求实际经过了谁
      </text>
      <ArtifactWindow x={48} y={86} w={216} h={231} title="客户端配置" hue="yellow">
        <text x={65} y={150} fontSize={14}>
          Profile: work
        </text>
        <text x={65} y={195} fontSize={14}>
          model: model-x
        </text>
        <text x={65} y={240} fontSize={13}>
          Key 从受控配置读取
        </text>
        <text x={65} y={285} fontSize={13}>
          切档案不切分支与文件
        </text>
      </ArtifactWindow>
      {proxy && (
        <ArtifactWindow
          x={290}
          y={86}
          w={216}
          h={231}
          title="API 中转"
          hue={duplicate ? "peach" : "blue"}
        >
          <text x={307} y={150} fontSize={14}>
            gateway.test
          </text>
          <text x={307} y={195} fontSize={14}>
            校验本层签发的凭据
          </text>
          <text x={307} y={240} fontSize={13}>
            可能选路、转换与计费
          </text>
          <text x={307} y={285} fontSize={13}>
            材料多经过一层服务
          </text>
        </ArtifactWindow>
      )}
      <ArtifactWindow x={532} y={86} w={216} h={231} title="模型提供服务" hue="sage">
        <text x={549} y={150} fontSize={14}>
          文本 / 流式 / 工具
        </text>
        <text x={549} y={195} fontSize={14}>
          各项能力分别验证
        </text>
        <text x={549} y={240} fontSize={13}>
          账单方未必是训练方
        </text>
        <text x={549} y={285} fontSize={13}>
          接口格式也不证明模型身份
        </text>
      </ArtifactWindow>
      {proxy ? (
        <>
          <Arrow
            points={[
              [271, 198],
              [283, 198],
            ]}
          />
          <Arrow
            points={[
              [513, 198],
              [525, 198],
            ]}
          />
        </>
      ) : (
        <Arrow
          points={[
            [277, 198],
            [519, 198],
          ]}
          label="直接访问"
        />
      )}
      <ArtifactWindow
        x={48}
        y={352}
        w={700}
        h={111}
        title="最终拼接地址"
        hue={duplicate ? "peach" : "blue"}
      >
        <text x={65} y={408} fontSize={15} fontFamily="monospace">
          {proxy ? "gateway.test" : "provider.test"}
          {duplicate ? "/v1/v1/chat/completions" : "/v1/chat/completions"}
        </text>
        <foreignObject x={65} y={422} width={665} height={33}>
          <div className="vc-lab">
            <div className="vc-controls">
              <label>
                <input
                  type="checkbox"
                  checked={proxy}
                  onChange={(e) => setProxy(e.target.checked)}
                />{" "}
                多一跳中转
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={duplicate}
                  onChange={(e) => setDuplicate(e.target.checked)}
                />{" "}
                重复添加版本前缀
              </label>
            </div>
          </div>
        </foreignObject>
      </ArtifactWindow>
    </>
  );
}

function Boundaries({ s }: { s: number }) {
  const [approved, setApproved] = useState(false),
    [changed, setChanged] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s < 2
          ? "同一次代码修复，读文件和发布生产是两种权力"
          : "换角色名称还不够，材料、工具与退回权要一起拆"}
      </text>
      {s < 2 ? (
        <>
          <ArtifactWindow x={48} y={87} w={306} h={271} title="执行环境边界" hue="blue">
            <SlotTape
              x={65}
              y={139}
              cells={[
                {
                  text: "workspace/",
                  sub: "允许读取与写入",
                  w: 270,
                  hue: "sage",
                },
              ]}
            />
            <SlotTape
              x={65}
              y={219}
              cells={[
                {
                  text: "其他项目 / 生产秘密",
                  sub: "未挂载，不可访问",
                  w: 270,
                  hue: "peach",
                },
              ]}
            />
            <text x={65} y={325} fontSize={13}>
              提示词约束之外，工具端也要强制校验
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 217],
              [430, 217],
            ]}
            label="发布前停住"
          />
          <ArtifactWindow x={444} y={87} w={304} h={271} title="动作摘要与批准" dimmed={s === 0} hue="yellow">
            <text x={462} y={150} fontSize={14}>
              target: production / app
            </text>
            <text x={462} y={197} fontSize={14}>
              commit: {changed ? "C4" : "C3"} · diff: {changed ? "h4" : "h3"}
            </text>
            <text x={462} y={244} fontSize={14}>
              预计影响：当前站点用户
            </text>
            <text x={462} y={325} fontSize={14}>
              {approved && !changed ? "✓ 本次 C3 摘要已批准" : "✕ 等待针对当前摘要的批准"}
            </text>
          </ArtifactWindow>
          {s === 1 ? (
            <foreignObject x={48} y={395} width={700} height={77}>
              <div className="vc-lab">
                <div className="vc-controls">
                  <label>
                    <input
                      type="checkbox"
                      checked={approved}
                      onChange={(e) => setApproved(e.target.checked)}
                    />{" "}
                    批准 C3 / h3
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={changed}
                      onChange={(e) => setChanged(e.target.checked)}
                    />{" "}
                    操作摘要变为 C4 / h4
                  </label>
                </div>
                <p style={{ marginTop: 14 }}>批准对准对象、版本与范围；摘要改变后不沿用旧批准。</p>
              </div>
            </foreignObject>
          ) : (
            <VerdictBadge x={48} y={417} ok text="先限制能访问的资源，再在关键动作前核对批准" />
          )}
        </>
      ) : (
        <>
          <ArtifactWindow x={48} y={87} w={306} h={269} title="实现者" hue="blue">
            <SlotTape
              x={65}
              y={140}
              cells={[
                { text: "相关源码", w: 135, hue: "blue" },
                { text: "修改要求", w: 135, hue: "yellow" },
              ]}
            />
            <text x={65} y={228} fontSize={14}>
              工具：限定目录读写、运行测试
            </text>
            <text x={65} y={280} fontSize={14}>
              产出：补丁、检查结果与未决项
            </text>
            <text x={65} y={327} fontSize={13}>
              不把自己的结论当成独立审查
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 210],
              [430, 210],
            ]}
            label="提交可核验结果"
          />
          <ArtifactWindow x={444} y={87} w={304} h={269} title="独立评审者" hue="sage">
            <SlotTape
              x={461}
              y={140}
              cells={[
                { text: "差异与规范", w: 135, hue: "sage" },
                { text: "验收用例", w: 135, hue: "yellow" },
              ]}
            />
            <text x={461} y={228} fontSize={14}>
              工具：只读差异、独立检查
            </text>
            <text x={461} y={280} fontSize={14}>
              权力：可退回并指出证据缺口
            </text>
            <text x={461} y={327} fontSize={13}>
              每个角色有自己的上下文与边界
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [597, 369],
              [597, 405],
              [201, 405],
              [201, 369],
            ]}
            label="不通过：退回修正，不是相互附和"
          />
          <text x={48} y={467} fontSize={14}>
            主任务仍负责汇总与最终验收；增加角色也会增加交接和协调成本。
          </text>
        </>
      )}
    </>
  );
}

function Budget({ s }: { s: number }) {
  const [output, setOutput] = useState(1000);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s < 2 ? "每一轮输入、输出分别计费，再把各轮相加" : "首段出现得早，整份答案仍可能还要很久"}
      </text>
      {s < 2 ? (
        <>
          <ArtifactWindow x={48} y={85} w={700} h={94} title="假设计价" hue="yellow">
            <SlotTape
              x={65}
              y={130}
              cellH={31}
              cells={[
                { text: "输入 ¥ 1 / 百万 Token", w: 330, hue: "blue" },
                { text: "输出 ¥ 5 / 百万 Token", w: 330, hue: "yellow" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={48} y={218} w={700} h={97} title="第 1 轮" hue="blue">
            <SlotTape
              x={65}
              y={264}
              cellH={32}
              cells={[
                { text: "20,000 输入 → ¥ 0.020", w: 330, hue: "blue" },
                { text: "2,000 输出 → ¥ 0.010", w: 330, hue: "yellow" },
              ]}
            />
          </ArtifactWindow>
          {s === 1 ? (
            <ArtifactWindow
              x={48}
              y={349}
              w={700}
              h={97}
              title="第 2 轮 · 背景再次进入请求"
              hue="sage"
            >
              <SlotTape
                x={65}
                y={395}
                cellH={32}
                cells={[
                  { text: "25,000 输入 → ¥ 0.025", w: 330, hue: "blue" },
                  { text: "3,000 输出 → ¥ 0.015", w: 330, hue: "yellow" },
                ]}
              />
            </ArtifactWindow>
          ) : (
            <VerdictBadge x={48} y={366} ok text="本轮 ¥ 0.030；工具与缓存按各自计价规则另算" />
          )}
          {s === 1 && (
            <text x={48} y={475} fontSize={14}>
              总计 ¥ 0.070；轮次越多，重复传入的大段背景也越值得压缩。
            </text>
          )}
        </>
      ) : (
        <>
          <SlotTape
            x={48}
            y={104}
            cells={[
              { text: "发出请求", sub: "t = 0 s", w: 175, hue: "blue" },
              { text: "首段可见", sub: "TTFT = 1 s", w: 175, hue: "yellow" },
              { text: "持续输出", sub: "50 Token/s", w: 175, hue: "sage" },
              {
                text: "完整结束",
                sub: `约 ${1 + output / 50} s`,
                w: 175,
                hue: "lavender",
              },
            ]}
          />
          <BudgetBar
            x={48}
            y={237}
            w={700}
            h={48}
            title="完整等待由两段组成"
            segments={[
              {
                label: "首段等待",
                ratio: (1 / (1 + output / 50)) * 100,
                hue: "yellow",
              },
              {
                label: `输出 ${output} ÷ 50 = ${output / 50} s`,
                ratio: (output / 50 / (1 + output / 50)) * 100,
                hue: "sage",
              },
            ]}
          />
          <foreignObject x={48} y={327} width={700} height={132}>
            <div className="vc-lab">
              <label>
                输出长度
                <select value={output} onChange={(e) => setOutput(Number(e.target.value))}>
                  <option value={500}>500 Token</option>
                  <option value={1000}>1,000 Token</option>
                  <option value={2000}>2,000 Token</option>
                </select>
              </label>
              <p style={{ marginTop: 16 }}>
                TTFT 相同，长输出仍更晚完成；流式改变可见时机，不替代独立质量验收。
              </p>
              <p style={{ marginTop: 10 }}>遇到 429 按服务提示退避，限制并发与重试次数。</p>
            </div>
          </foreignObject>
        </>
      )}
    </>
  );
}
function Quality({ s }: { s: number }) {
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "格式、事实与任务完成，不能用一个“输出成功”混过去"
          : s === 1
            ? "当前规则要从可更新资料取，不能靠旧样例背出来"
            : "微调学表达习惯，推理仍需工具与独立任务验收"}
      </text>
      {s === 0 ? (
        <>
          <ArtifactWindow x={48} y={85} w={306} h={272} title="结构化输出" hue="blue">
            <SlotTape
              x={65}
              y={140}
              cells={[
                {
                  text: "date: 2026-02-30",
                  sub: "满足字符串格式",
                  w: 270,
                  hue: "blue",
                },
              ]}
            />
            <text x={65} y={250} fontSize={14}>
              Schema 接受 date 是字符串
            </text>
            <VerdictBadge x={65} y={300} ok text="能够解析，不等于日期真实存在" />
          </ArtifactWindow>
          <Arrow
            points={[
              [367, 216],
              [430, 216],
            ]}
            label="再查领域规则"
          />
          <ArtifactWindow x={444} y={85} w={304} h={272} title="日历与动作检查" hue="peach">
            <text x={462} y={151} fontSize={16}>
              2 月没有第 30 天
            </text>
            <text x={462} y={208} fontSize={14}>
              拒绝创建，返回待修正字段
            </text>
            <text x={462} y={265} fontSize={14}>
              引用、函数名与业务事实也要核对
            </text>
            <text x={462} y={327} fontSize={13}>
              低温采样也不能保证事实正确
            </text>
          </ArtifactWindow>
          <text x={48} y={459} fontSize={14}>
            采样参数调整表达的多样性；是否可靠，仍由可检查的依据和结果决定。
          </text>
        </>
      ) : s === 1 ? (
        <>
          <ArtifactWindow x={48} y={85} w={306} h={261} title="旧训练样例" hue="muted">
            <text x={65} y={151} fontSize={14}>
              export-policy v3
            </text>
            <SlotTape
              x={65}
              y={194}
              cells={[
                {
                  text: "上限：100 条",
                  sub: "旧规则不能当当前事实",
                  w: 270,
                  hue: "peach",
                },
              ]}
            />
            <text x={65} y={314} fontSize={13}>
              微调不会自动跟上业务资料变化
            </text>
          </ArtifactWindow>
          <ArtifactWindow x={444} y={85} w={304} h={261} title="检索到的当前资料" hue="sage">
            <text x={462} y={151} fontSize={14}>
              export-policy v5 · 当前有效
            </text>
            <SlotTape
              x={461}
              y={194}
              cells={[
                {
                  text: "上限：500 条",
                  sub: "带版本与适用条件进入本轮",
                  w: 270,
                  hue: "sage",
                },
              ]}
            />
            <text x={462} y={314} fontSize={13}>
              检查来源权限、更新日期与相关性
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [597, 359],
              [597, 388],
              [399, 388],
            ]}
            label="相关片段进入请求"
          />
          <Card
            x={48}
            y={397}
            w={700}
            h={63}
            title="按 v5 回答 500 条，同时保留适用条件与材料位置"
            hue="blue"
          />
        </>
      ) : (
        <>
          <ArtifactWindow x={48} y={85} w={306} h={275} title="用样例训练稳定习惯" hue="yellow">
            <text x={65} y={151} fontSize={14}>
              输入：怎样检查保存失败？
            </text>
            <text x={65} y={203} fontSize={14}>
              期望：先给判断，再列排查步骤
            </text>
            <text x={65} y={255} fontSize={14}>
              SFT 学格式、语气与重复任务模式
            </text>
            <text x={65} y={327} fontSize={13}>
              训练样例与验收任务分开保留
            </text>
          </ArtifactWindow>
          <ArtifactWindow x={444} y={85} w={304} h={275} title="新任务仍要独立核对" hue="sage">
            <text x={462} y={151} fontSize={14}>
              输入：本次保存为何没生效？
            </text>
            <text x={462} y={203} fontSize={14}>
              查看请求 → 定位拒绝 → 修正 → 读回
            </text>
            <text x={462} y={255} fontSize={14}>
              推理提出假设，工具提供新观察
            </text>
            <text x={462} y={327} fontSize={13}>
              拿未参与训练的任务检查行为变化
            </text>
          </ArtifactWindow>
          <VerdictBadge
            x={48}
            y={419}
            ok
            text="格式用校验，动态知识用检索，多步行动用工具结果验收"
          />
        </>
      )}
    </>
  );
}

const lessons: Lesson[] = [
  {
    id: "vc-ai-connection",
    title: "配置真正连向谁",
    scene: "vc-ai-connection",
    steps: [
      S(
        "连接要看最终链路",
        "提供方、模型和接口格式需要分别核对。",
        "排错时一起记录提供方、完整地址、模型与凭据归属。",
        "在链路中加中转",
        "接口：兼容格式仍需分别测工具与流式能力",
        "档案：Profile 切参数，不切文件和 Git 历史",
      ),
      S(
        "多一跳就多一层信任",
        "中转可能改变路由、凭据和数据经过的范围。",
        "换中转前确认运营主体、数据处理与能力支持。",
        "检查路径拼接",
        "流向：提示和文件片段可能经过网关",
        "责任：账单方和模型训练方可能不同",
      ),
      S(
        "先看实际请求，再改配置",
        "地址拼接规则由客户端和服务端共同决定。",
        "基准地址、端点路径与版本前缀逐项核对。",
        "设定访问边界",
        "地址：避免路径重复或缺少版本前缀",
        "验证：配置后检查实际响应与可用能力",
      ),
    ],
  },
  {
    id: "vc-ai-boundary",
    title: "权限、审批与分工",
    scene: "vc-ai-boundary",
    steps: [
      S(
        "安全边界要在执行环境生效",
        "提示词中的要求需要外部权限机制配合。",
        "只挂载任务所需目录，限制网络与敏感工具。",
        "走到发布暂停点",
        "沙箱：限制能碰到哪些资源",
        "策略：说明哪些动作需要批准",
      ),
      S(
        "关键批准要对准具体动作",
        "审批前明确对象、版本、范围和可逆性。",
        "操作摘要变化后，重新确认受影响的授权范围。",
        "拆成独立角色",
        "时机：资料齐全后、外部变更之前",
        "恢复：拒绝或取消后保留可继续的状态",
      ),
      S(
        "分工要连同上下文和工具一起拆",
        "子 Agent 需要明确输入、权限与交回结果。",
        "评审角色保留独立材料与退回权，不只换一个称呼。",
        "算一轮真实用量",
        "隔离：分别给角色提供所需材料",
        "协作：交回可核验结果，主任务负责汇总",
      ),
    ],
  },
  {
    id: "vc-ai-budget",
    title: "速度费用与质量",
    scene: "vc-ai-budget",
    steps: [
      S(
        "先把输入输出分开计价",
        "相同 Token 数也可能有不同费用。",
        "按模型、输入、输出与缓存分别累计各轮费用。",
        "再追加一轮",
        "用量：历史、工具结果也进入输入预算",
        "范围：外部工具可能有独立账单",
      ),
      S(
        "多轮任务会重复消耗背景预算",
        "每次继续都需要重新选择必要上下文。",
        "保留关键结论并缩短重复材料，同时设定重试上限。",
        "区分首字总时长",
        "累加：各轮输入输出分别求和",
        "取舍：不要为节约资料删掉关键约束",
      ),
      S(
        "首段与完整耗时分开看",
        "更快出现文字，并不自动让结果更可靠。",
        "比较速度时固定输出长度与场景，限流后按提示退避并限制重试。",
        "核验模型输出",
        "速度：TTFT 与生成速度分别观察",
        "结果：生成结束以后，格式和事实仍要独立验收",
      ),
    ],
  },

  {
    id: "vc-ai-quality",
    title: "模型结果怎样验",
    scene: "vc-ai-quality",
    steps: [
      S(
        "能解析不等于事情正确",
        "结构约定、事实依据与业务规则需要分开检查。",
        "结构化输出之后继续核对日期、对象、范围与真实动作结果。",
        "取回当前资料",
        "格式：Schema 约束结构，不能替代领域校验。",
        "采样：温度调整表达倾向，低温不保证事实无误。",
      ),
      S(
        "动态知识要能跟上版本",
        "检索把当前材料带进请求，旧样例不能代替现行规则。",
        "检索资料同时核对权限、时效与适用范围，保留可追溯位置。",
        "分清训练用途",
        "检索：选相关片段，再交给模型组织回答。",
        "训练：样例学习稳定习惯，不自动同步最新业务事实。",
      ),
      S(
        "改模型也要独立测任务",
        "更合适的输出倾向仍需要真实任务的结果支持。",
        "训练样例和验收任务严格分开，比较关键成功条件与失败边界。",
        "保存代码改动",
        "微调：改善重复任务的格式与行为模式。",
        "推理：提出更好的假设，仍靠工具观察纠正并验收。",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-10",
  title: "本章导读",
  scene: "vc-guide-10",
  isOverview: true,
  steps: [
    S(
      "同一个模型名，行为和账单为什么变了",
      "连接、执行边界和用量是三组不同的配置。",
      "同时核对最终主机、能力支持、批准范围和各轮实际用量。",
      "核对连接链路",
      "连接：名字相同，不代表走同一提供方和数据路径。",
      "控制：能调用不等于获准执行，输入输出也要分别计价。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-10": [
    {
      label: "模型接入不是只填一个名字",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            换了一个地址，就可能换掉数据流向、批准边界和账单。
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "请求实际到谁？",
                sub: "主机、凭据与能力",
                w: 232,
                hue: "blue",
              },
              {
                text: "哪些动作能执行？",
                sub: "资源边界与具体批准",
                w: 232,
                hue: "yellow",
              },
              {
                text: "几轮花了多少？",
                sub: "输入、输出与等待",
                w: 236,
                hue: "sage",
              },
            ]}
          />
          <Card
            x={48}
            y={224}
            w={330}
            h={94}
            title="多出的中转改变什么？"
            sub="提供方与最终 URL"
            hue="blue"
            onClick={() => select?.("vc-ai-connection")}
          />
          <Card
            x={416}
            y={224}
            w={330}
            h={94}
            title="批准到底覆盖哪一次？"
            sub="沙箱、动作摘要与分工"
            hue="yellow"
            onClick={() => select?.("vc-ai-boundary")}
          />
          <Card
            x={48}
            y={340}
            w={330}
            h={94}
            title="快出字就更省吗？"
            sub="轮次计费与完整耗时"
            hue="sage"
            onClick={() => select?.("vc-ai-budget")}
          />
          <Card
            x={416}
            y={340}
            w={330}
            h={94}
            title="输出漂亮就一定正确？"
            sub="格式、检索、训练与验收"
            hue="peach"
            onClick={() => select?.("vc-ai-quality")}
          />
          <text x={48} y={461} fontSize={14}>
            配置写进文件之后，还要沿实际请求、权限与结果逐项验证。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-10",
    title: "10 · 模型连接、权限与成本",
    part: "AI 协作与工程交付",
    swatch: "#c2afd1",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Connection s={s} />,
      (s) => <Boundaries s={s} />,
      (s) => <Budget s={s} />,
      (s) => <Quality s={s} />,
    ]),
    ...guides,
  },
};
