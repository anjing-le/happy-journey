import { useEffect, useRef, useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  Card,
  DiagramZone,
  SlotTape,
  VerdictBadge,
} from "../../shared";
import { bind, step, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function State({ s }: { s: number }) {
  const [items, setItems] = useState<string[]>([]);
  const display = useRef<HTMLSpanElement>(null);
  const [renders, setRenders] = useState(0);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        同一个收藏数量，应该从哪里改？
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={302}
        h={310}
        title="状态来源"
        badge="React"
        hue="blue"
      >
        <SlotTape
          x={65}
          y={139}
          cells={[
            { text: "items", sub: items.length ? `[${items.slice(0, 3).join("、")}${items.length > 3 ? "…" : ""}]` : "[]", w: 267, hue: "blue" },
          ]}
        />
        <foreignObject x={65} y={226} width={267} height={142}>
          <div className="vc-lab">
            <button
              onClick={() => {
                setItems((v) => [...v, `记录 ${v.length + 1}`]);
                setRenders((n) => n + 1);
              }}
            >
              加入一条收藏
            </button>
            <p style={{ marginTop: 16 }}>集合长度：{items.length}</p>
            <p style={{ marginTop: 10 }}>重绘次数：{renders}</p>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <Arrow
        points={[
          [363, 225],
          [430, 225],
        ]}
        label="从状态计算"
      />
      <ArtifactWindow
        x={444}
        y={80}
        w={304}
        h={310}
        title="读者看到的画面"
        hue={s === 1 ? "peach" : "sage"}
      >
        <foreignObject x={461} y={126} width={270} height={243}>
          <div className="vc-lab">
            <h2 style={{ fontSize: 23 }}>
              已收藏 <span ref={display}>{items.length}</span> 条
            </h2>
            <p style={{ marginTop: 16 }}>
              {items.length ? "列表中已经有内容" : "还没有记录，先加入第一条"}
            </p>
            {s === 1 && (
              <>
                <button
                  style={{ marginTop: 20 }}
                  onClick={() => {
                    if (display.current) display.current.textContent = "99";
                  }}
                >
                  只把 DOM 改为 99
                </button>
                <button
                  style={{ marginTop: 14 }}
                  onClick={() => {
                    setItems((v) => [...v, `记录 ${v.length + 1}`]);
                    setRenders((n) => n + 1);
                  }}
                >
                  再从集合加入一条
                </button>
              </>
            )}
            {s === 2 && (
              <p className="vc-result" style={{ marginTop: 20 }}>
                按钮文案、计数与空状态都读取 items，不另存 count。
              </p>
            )}
          </div>
        </foreignObject>
      </ArtifactWindow>
      <SlotTape
        x={48}
        y={421}
        cells={[
          { text: "事件", sub: "动作发生在哪里", w: 232, hue: "yellow" },
          { text: "状态", sub: "唯一可修改的事实", w: 232, hue: "blue" },
          { text: "派生视图", sub: "从集合算数量与空态", w: 236, hue: "sage" },
        ]}
      />
    </>
  );
}

function Storage({ s }: { s: number }) {
  const [memory, setMemory] = useState("未保存标题");
  const [browser, setBrowser] = useState("paper");
  useEffect(() => {
    setBrowser(window.localStorage.getItem("vc-lab-theme") ?? "paper");
  }, []);
  const [device, setDevice] = useState(false);
  const [reloaded, setReloaded] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        刷新、清理浏览器、换设备，是三种不同的边界
      </text>
      <ArtifactWindow
        x={48}
        y={85}
        w={216}
        h={264}
        title="页面内存"
        hue="yellow"
      >
        <text x={65} y={153} fontSize={16}>
          {memory || "（空草稿）"}
        </text>
        <text x={65} y={203} fontSize={13}>
          组件重新创建就归零
        </text>
        <text x={65} y={249} fontSize={13}>
          {reloaded ? "已重新创建运行状态" : "只活在这次打开期间"}
        </text>
      </ArtifactWindow>
      <ArtifactWindow
        x={290}
        y={85}
        w={216}
        h={264}
        title="当前浏览器"
        hue={s > 0 ? "sage" : "paper"}
      >
        <text x={307} y={153} fontSize={16}>
          theme = {device ? "默认" : browser}
        </text>
        <text x={307} y={203} fontSize={13}>
          同一来源下刷新可读
        </text>
        <text x={307} y={249} fontSize={13}>
          {device ? "另一个设备没有这份值" : "用户清理后也可能消失"}
        </text>
      </ArtifactWindow>
      <ArtifactWindow
        x={532}
        y={85}
        w={216}
        h={264}
        title="共同业务记录"
        hue={s === 2 ? "blue" : "paper"}
      >
        <SlotTape
          x={548}
          y={138}
          cells={[
            {
              text: "#7 · v8",
              sub: "按身份和对象权限读取",
              w: 182,
              hue: "blue",
            },
          ]}
        />
        <text x={549} y={251} fontSize={13}>
          需要共同的持久化服务
        </text>
        <text x={549} y={295} fontSize={13}>
          主题偏好不等于业务记录
        </text>
      </ArtifactWindow>
      <foreignObject x={48} y={378} width={700} height={86}>
        <div className="vc-lab">
          <div className="vc-controls">
            <button
              onClick={() => {
                setMemory("");
                setReloaded(true);
                setBrowser(
                  window.localStorage.getItem("vc-lab-theme") ?? "默认",
                );
              }}
            >
              重新读取本机状态
            </button>
            {s > 0 && (
              <button
                onClick={() => {
                  const next = browser === "paper" ? "night" : "paper";
                  window.localStorage.setItem("vc-lab-theme", next);
                  setBrowser(next);
                  setDevice(false);
                }}
              >
                更换本机主题
              </button>
            )}
            {s === 2 && (
              <label>
                <input
                  type="checkbox"
                  checked={device}
                  onChange={(e) => setDevice(e.target.checked)}
                />{" "}
                换设备视角
              </label>
            )}
          </div>
          <p style={{ marginTop: 12 }}>
            主题真正写入本浏览器存储；业务记录不能拿客户端缓存代替。
          </p>
        </div>
      </foreignObject>
    </>
  );
}

function Optimistic({ s }: { s: number }) {
  const [optimistic, setOptimistic] = useState(s > 0),
    [fail, setFail] = useState(s === 2);
  const [phase, setPhase] = useState<"idle" | "pending" | "saved" | "rejected">(
    "idle",
  );
  const [ui, setUi] = useState("旧标题"),
    [record, setRecord] = useState("旧标题");
  const [calls, setCalls] = useState(0);
  const busy = useRef(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const save = () => {
    if (busy.current) return;
    busy.current = true;
    setCalls((n) => n + 1);
    setPhase("pending");
    const old = record;
    if (optimistic) setUi("沿海两日");
    timer.current = setTimeout(() => {
      if (fail) {
        setUi(old);
        setPhase("rejected");
      } else {
        setUi("沿海两日");
        setRecord("沿海两日");
        setPhase("saved");
      }
      busy.current = false;
    }, 700);
  };
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        先把标题显示出来，要付出怎样的恢复成本？
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={302}
        h={253}
        title="显示状态"
        badge={phase === "pending" ? "等待回执" : "当前画面"}
        hue={ui === record ? "sage" : "yellow"}
      >
        <text x={68} y={155} fontSize={24}>
          {ui}
        </text>
        <text x={68} y={209} fontSize={14}>
          {phase === "pending"
            ? optimistic
              ? "期望值已显示，仍未确认"
              : "保持旧值，等待处理"
            : phase === "rejected"
              ? "已恢复旧值，修改被拒绝"
              : phase === "saved"
                ? "回执已确认新值"
                : "等待提交"}
        </text>
        <text x={68} y={276} fontSize={13}>
          操作编号 op-17 · 回调 {calls} 次
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [363, 196],
          [430, 196],
        ]}
        label={phase === "pending" ? "请求在途" : "结果回执"}
      />
      <ArtifactWindow
        x={444}
        y={80}
        w={304}
        h={253}
        title="提交后的记录"
        badge="#7"
        hue={phase === "rejected" ? "peach" : "blue"}
      >
        <text x={464} y={155} fontSize={24}>
          {record}
        </text>
        <text x={464} y={209} fontSize={14}>
          本次处理：{fail ? "拒绝修改" : "允许修改"}
        </text>
        <text x={464} y={276} fontSize={13}>
          同一次操作不能靠新提示替代确认
        </text>
      </ArtifactWindow>
      <foreignObject x={48} y={367} width={700} height={96}>
        <div className="vc-lab">
          <div className="vc-controls">
            <button onClick={save} disabled={phase === "pending"}>
              {phase === "pending" ? "提交中…" : "提交修改"}
            </button>
            <label>
              <input
                type="checkbox"
                checked={optimistic}
                disabled={phase === "pending"}
                onChange={(e) => setOptimistic(e.target.checked)}
              />{" "}
              乐观更新
            </label>
            <label>
              <input
                type="checkbox"
                checked={fail}
                disabled={phase === "pending"}
                onChange={(e) => setFail(e.target.checked)}
              />{" "}
              拒绝本次修改
            </label>
          </div>
          <p style={{ marginTop: 16 }}>
            {phase === "rejected"
              ? "修改未生效；旧值保留，可修正后重试。"
              : "切换是否提前更新，再核对等待期间画面与记录的差异。"}
          </p>
        </div>
      </foreignObject>
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-state",
    title: "让状态驱动画面",
    scene: "vc-state",
    steps: [
      step(
        "给变化找一个明确来源",
        "界面应从同一份状态计算出来。",
        "事件",
        "用户动作修改明确的数据",
        "呈现",
        "标题、数量与空状态随之更新",
        "同一个事实只保留一个可修改来源，其余从它计算。",
        "绕开状态改图",
      ),
      step(
        "直接改画面容易失去同步",
        "框架渲染会重新采用它持有的数据。",
        "风险",
        "一处文字变了，其他位置仍读旧值",
        "排查",
        "检查事件、状态更新与渲染链路",
        "先找状态来源，别用临时 DOM 修改掩盖错误。",
        "从集合算显示",
      ),
      step(
        "少存一份，就少一次对账",
        "可计算的显示值不必重复维护。",
        "来源",
        "集合数据负责条目是否存在",
        "派生",
        "计数与空态直接根据集合计算",
        "把数量和空态从实际集合派生，避免手工双向同步。",
        "比较三种存放处",
      ),
    ],
  },
  {
    id: "vc-storage",
    title: "刷新以后还剩什么",
    scene: "vc-storage",
    steps: [
      step(
        "页面内存适合暂时的工作状态",
        "刷新会重新创建页面里的运行状态。",
        "适合",
        "输入草稿与临时展开位置",
        "风险",
        "未保存内容可能随页面关闭消失",
        "重要草稿要约定自动保存和恢复策略。",
        "留在当前浏览器",
      ),
      step(
        "浏览器存储适合本机偏好",
        "它能跨刷新保留，但仍属于这个客户端。",
        "适合",
        "主题、非敏感偏好与可恢复缓存",
        "边界",
        "用户可以清除，脚本可能读取",
        "服务密钥和敏感凭证不要当普通本地配置存放。",
        "换一台设备读取",
      ),
      step(
        "跨设备内容需要共同来源",
        "账号下的收藏需要服务端持久记录。",
        "一致性",
        "明确写入何时生效、读到哪个版本",
        "权限",
        "按用户和对象校验访问范围",
        "把持久业务记录与可清除的缓存分开设计。",
        "试一次乐观更新",
      ),
    ],
  },
  {
    id: "vc-optimistic",
    title: "先更新还是先等",
    scene: "vc-optimistic",
    steps: [
      step(
        "阻塞等待让状态更容易解释",
        "提交期间保留旧结果，确认后再更新。",
        "适合",
        "风险较高或结果难以预测的操作",
        "体验",
        "及时表达等待，锁住重复提交",
        "高风险动作优先等明确结果，再宣布完成。",
        "提前更新画面",
      ),
      step(
        "乐观更新换来更快的手感",
        "先显示期望结果，就必须准备失败恢复。",
        "代价",
        "保留旧快照与本次操作的关联",
        "冲突",
        "防止旧响应覆盖更新的用户动作",
        "乐观更新必须同时设计回滚、并发冲突和错误反馈。",
        "让拒绝触发回滚",
      ),
      step(
        "回滚要把人带回可继续的位置",
        "恢复数据时仍要保留用户的意图。",
        "恢复",
        "将失败绑定到这次操作并给出下一步",
        "谨慎",
        "不可逆的副作用不要假装能一键撤回",
        "收藏可回滚，付款与发信要另设确认和查询方案。",
        "把地址拆开看",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-5",
  title: "本章导读",
  scene: "vc-guide-5",
  isOverview: true,
  steps: [
    step(
      "刷新以后，标题为什么又变回去了",
      "显示、状态和持久记录有不同的更新边界。",
      "来源",
      "同一个事实保留一个可修改来源。",
      "寿命",
      "先决定数据需要跨过刷新还是跨过设备。",
      "提前更新画面时，同时设计拒绝、回滚与并发响应处理。",
      "追踪状态来源",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-5": [
    {
      label: "刷新揭开了三份互相矛盾的值",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            画面新了，内存变了，持久记录却没跟上。
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "眼前：新标题",
                sub: "可能只是改了 DOM",
                w: 232,
                hue: "yellow",
              },
              {
                text: "状态：旧标题",
                sub: "重绘会重新采用它",
                w: 232,
                hue: "peach",
              },
              {
                text: "记录：旧标题",
                sub: "新页面又从这里读取",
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
            title="变化从哪里发起？"
            sub="事件、状态与派生显示"
            hue="yellow"
            onClick={() => select?.("vc-state")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="要留到什么时候？"
            sub="页面、本机与共同来源"
            hue="blue"
            onClick={() => select?.("vc-storage")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="提前变画面，失败怎么办？"
            sub="等待、确认与恢复旧值"
            hue="sage"
            onClick={() => select?.("vc-optimistic")}
          />
          <text x={48} y={461} fontSize={14}>
            先决定哪个值负责什么，再决定什么时候向用户宣布完成。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-05",
    title: "05 · 状态、存储与乐观更新",
    part: "状态交互与防呆",
    swatch: "#c8acbd",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <State s={s} />,
      (s) => <Storage s={s} />,
      (s) => <Optimistic s={s} />,
    ]),
    ...guides,
  },
};
