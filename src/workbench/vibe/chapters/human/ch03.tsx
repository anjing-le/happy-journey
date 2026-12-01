import { useEffect, useRef, useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  Card,
  DiagramZone,
  SlotTape,
  StepBadge,
  VerdictBadge,
} from "../../shared";
import { bind, step, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

const records = [
  {
    id: 7,
    title: "旅行",
    amount: 120,
    status: "进行中",
    detail: "3 段路线 · 沿海见闻",
  },
  {
    id: 12,
    title: "音乐",
    amount: 80,
    status: "已完成",
    detail: "4 次练习 · 录音回顾",
  },
  {
    id: 19,
    title: "摄影",
    amount: 160,
    status: "进行中",
    detail: "6 组照片 · 拍摄地点",
  },
];

function Objects({ s }: { s: number }) {
  const [sorted, setSorted] = useState(s === 1);
  const [chosen, setChosen] = useState(7);
  const rows = sorted
    ? [...records].sort((a, b) => b.amount - a.amount)
    : records;
  const record = records.find((r) => r.id === chosen)!;
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        同三条记录：比较字段，还是深入一个对象？
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={310}
        title={s === 2 ? "按项目浏览" : "逐列比较"}
        badge="3 条记录"
        hue={s === 2 ? "sage" : "blue"}
      >
        <foreignObject x={65} y={124} width={666} height={248}>
          <div className="vc-lab">
            {s < 2 ? (
              <>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    textAlign: "left",
                  }}
                >
                  <thead>
                    <tr>
                      <th style={{ padding: 10 }}>编号 / 项目</th>
                      <th style={{ padding: 10 }}>
                        <button
                          aria-pressed={sorted}
                          onClick={() => setSorted(!sorted)}
                        >
                          金额 {sorted ? "↓" : "默认"}
                        </button>
                      </th>
                      <th style={{ padding: 10 }}>状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.id} style={{ borderTop: "1px solid #c8bfae" }}>
                        <td style={{ padding: 12 }}>
                          #{r.id} / {r.title}
                        </td>
                        <td style={{ padding: 12 }}>¥ {r.amount}</td>
                        <td style={{ padding: 12 }}>{r.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p style={{ marginTop: 8 }}>
                  排序只移动行，记录编号和金额不变。
                </p>
              </>
            ) : (
              <>
                <div className="vc-controls" style={{ alignItems: "stretch" }}>
                  {records.map((r) => (
                    <button
                      key={r.id}
                      style={{ flex: 1, textAlign: "left" }}
                      aria-pressed={chosen === r.id}
                      onClick={() => setChosen(r.id)}
                    >
                      <strong>{r.title}</strong>
                      <p style={{ marginTop: 8 }}>
                        #{r.id} · {r.status}
                      </p>
                      <p style={{ marginTop: 8 }}>{r.detail}</p>
                    </button>
                  ))}
                </div>
                <div
                  className="vc-result"
                  role="status"
                  style={{ marginTop: 20 }}
                >
                  当前项目 #{record.id}：{record.title} · ¥ {record.amount} ·{" "}
                  {record.detail}
                </div>
              </>
            )}
          </div>
        </foreignObject>
      </ArtifactWindow>
      <SlotTape
        x={48}
        y={414}
        cells={[
          {
            text: s === 2 ? "一个项目" : "同一字段",
            sub: s === 2 ? "收拢自己的上下文" : "上下对齐方便比较",
            w: 232,
            hue: "yellow",
          },
          {
            text: s === 2 ? "稳定编号" : "明确排序",
            sub: s === 2 ? "点击后仍指向同一对象" : "金额降序 160 → 120 → 80",
            w: 232,
            hue: "blue",
          },
          {
            text: "手机仍保留字段名",
            sub: "不能只剩一排无名数字",
            w: 236,
            hue: "sage",
          },
        ]}
      />
    </>
  );
}

function Navigation({ s }: { s: number }) {
  const [place, setPlace] = useState("项目");
  const [tab, setTab] = useState("概览");
  const [board, setBoard] = useState(false);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const visible = records.filter((r) => !onlyOpen || r.status === "进行中");
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "目的地需要能定位，也能返回"
          : s === 1
            ? "对象没有换，只换正在查看的内容"
            : "换个视图，别丢掉已经选好的条件"}
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={333}
        title="项目工作区"
        badge={s === 0 ? "导航" : s === 1 ? "标签页" : "分段视图"}
        hue="yellow"
      >
        <foreignObject x={65} y={123} width={666} height={272}>
          <div
            className="vc-lab"
            style={{
              display: "grid",
              gridTemplateColumns: "119px 1fr",
              gap: 18,
            }}
          >
            <nav
              aria-label="工作区位置"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 13,
                paddingRight: 12,
                borderRight: "1px solid #c5b99d",
              }}
            >
              {["项目", "成员", "设置"].map((name) => (
                <button
                  key={name}
                  aria-current={place === name ? "page" : undefined}
                  aria-pressed={place === name}
                  onClick={() => setPlace(name)}
                >
                  {name}
                </button>
              ))}
            </nav>
            <section>
              <p style={{ fontSize: 13, marginBottom: 12 }}>
                工作区 / {place}
                {s === 1 && place === "项目" ? " / 旅行 #7" : ""}
              </p>
              {place !== "项目" ? (
                <div className="vc-result">
                  {place === "成员"
                    ? "成员：安静 · 维护者"
                    : "工作区设置：语言 · 简体中文"}
                </div>
              ) : s === 0 ? (
                <>
                  <code>/projects</code>
                  <p style={{ marginTop: 14 }}>项目 #7 · 旅行</p>
                  <p style={{ marginTop: 12 }}>项目 #12 · 音乐</p>
                  <p style={{ marginTop: 12 }}>项目 #19 · 摄影</p>
                </>
              ) : s === 1 ? (
                <>
                  <div
                    role="tablist"
                    aria-label="旅行项目内容"
                    className="vc-controls"
                  >
                    {["概览", "日志", "配置"].map((name) => (
                      <button
                        key={name}
                        role="tab"
                        aria-selected={tab === name}
                        onClick={() => setTab(name)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                  <div
                    role="tabpanel"
                    className="vc-result"
                    style={{ marginTop: 18 }}
                  >
                    {tab === "概览"
                      ? "旅行 #7 · 3 段路线 · 进行中"
                      : tab === "日志"
                        ? "14:00 修改标题；14:02 核对记录版本 v8"
                        : "项目可见范围：仅本人"}
                  </div>
                </>
              ) : (
                <>
                  <div className="vc-controls">
                    <button
                      aria-pressed={!board}
                      onClick={() => setBoard(false)}
                    >
                      列表
                    </button>
                    <button aria-pressed={board} onClick={() => setBoard(true)}>
                      看板
                    </button>
                    <label>
                      <input
                        type="checkbox"
                        checked={onlyOpen}
                        onChange={(e) => setOnlyOpen(e.target.checked)}
                      />{" "}
                      仅进行中
                    </label>
                  </div>
                  <div
                    style={{
                      display: board ? "grid" : "block",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                      marginTop: 18,
                    }}
                  >
                    {visible.map((r) => (
                      <p
                        key={r.id}
                        style={{
                          padding: 9,
                          marginBottom: 7,
                          background: "#e2ebd8",
                        }}
                      >
                        #{r.id} {r.title} · {r.status}
                      </p>
                    ))}
                  </div>
                  <p>当前集合：{visible.map((r) => `#${r.id}`).join("、")}</p>
                </>
              )}
            </section>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <text x={48} y={463} fontSize={14}>
        {s === 0
          ? "切换菜单会换位置；正式目的地使用可分享的 URL，而不是只有按钮状态。"
          : s === 1
            ? "标签页分开同一个对象的内容；有草稿的标签还要决定离开时怎样保留。"
            : "先筛选再换列表 / 看板：当前集合保持一致，改变的只是呈现方式。"}
      </text>
    </>
  );
}

function Overlay({ s }: { s: number }) {
  const [open, setOpen] = useState(s === 1);
  const [deleted, setDeleted] = useState(false);
  const [result, setResult] = useState(
    s === 2 ? "已取消，保留旅行 #7 及 3 条记录" : "旅行 #7 · 3 条记录",
  );
  const trigger = useRef<HTMLButtonElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const confirm = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) cancel.current?.focus();
  }, [open]);
  const close = (remove: boolean) => {
    setOpen(false);
    setDeleted(remove);
    setResult(
      remove
        ? "旅行 #7 及 3 条记录已从当前列表移除"
        : "已取消，保留旅行 #7 及 3 条记录",
    );
    requestAnimationFrame(() => trigger.current?.focus());
  };
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        确认的不是一个红按钮，而是一组明确的后果
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={322}
        title="项目列表"
        badge={open ? "对话框打开" : "背景可操作"}
        hue="blue"
      >
        <foreignObject x={65} y={123} width={666} height={262}>
          <div className="vc-lab" style={{ position: "relative" }}>
            <div
              inert={open || undefined}
              style={{ padding: 15, opacity: open ? 0.3 : 1 }}
            >
              <h2 style={{ fontSize: 20 }}>
                {deleted ? "项目已移除" : "旅行笔记 #7"}
              </h2>
              <p role="status" style={{ marginTop: 12 }}>
                {result}
              </p>
              <button
                ref={trigger}
                style={{ marginTop: 22 }}
                onClick={() => {
                  if (deleted) {
                    setDeleted(false);
                    setResult("旅行 #7 · 3 条记录");
                  } else setOpen(true);
                }}
              >
                {deleted ? "恢复练习记录" : "删除旅行笔记"}
              </button>
            </div>
            {open && (
              <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="vc-delete-title"
                aria-describedby="vc-delete-desc"
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.preventDefault();
                    e.stopPropagation();
                    close(false);
                  }
                  if (e.key === "Tab") {
                    e.preventDefault();
                    (document.activeElement === cancel.current
                      ? confirm.current
                      : cancel.current
                    )?.focus();
                  }
                }}
                style={{
                  position: "absolute",
                  inset: "8px 65px",
                  padding: 20,
                  border: "2px solid #302c25",
                  borderRadius: 12,
                  background: "#fffaf0",
                  boxShadow: "4px 4px #302c25",
                }}
              >
                <h2 id="vc-delete-title" style={{ fontSize: 18 }}>
                  删除旅行 #7 及其 3 条记录？
                </h2>
                <p id="vc-delete-desc" style={{ marginTop: 12 }}>
                  删除后不能从项目列表找回。
                </p>
                <div className="vc-controls" style={{ marginTop: 20 }}>
                  <button ref={cancel} onClick={() => close(false)}>
                    取消，保留记录
                  </button>
                  <button
                    ref={confirm}
                    style={{ background: "#f2cbb8" }}
                    onClick={() => close(true)}
                  >
                    确认删除 #7
                  </button>
                </div>
                <p style={{ marginTop: 12, fontSize: 12 }}>
                  Tab 循环 · Escape 取消 · 关闭回原入口
                </p>
              </section>
            )}
          </div>
        </foreignObject>
      </ArtifactWindow>
      <SlotTape
        x={48}
        y={416}
        cells={[
          { text: "打开", sub: "焦点进入取消按钮", w: 232, hue: "yellow" },
          { text: "停留", sub: "背景 inert，Tab 不逃逸", w: 232, hue: "peach" },
          { text: "关闭", sub: "恢复背景和入口焦点", w: 236, hue: "sage" },
        ]}
      />
    </>
  );
}

const lessons: Lesson[] = [
  {
    id: "vc-content-objects",
    title: "表格还是卡片",
    scene: "vc-content-objects",
    steps: [
      step(
        "先确定用户在比较什么",
        "容器的选择取决于阅读任务。",
        "比较",
        "表格把同字段对齐，减少跨对象记忆。",
        "浏览",
        "卡片把一个对象的内容与入口收拢。",
        "金额、时间和状态需要横向比对时，保留字段对齐。",
        "按金额重排行",
      ),
      step(
        "重排之后仍是原来的对象",
        "排序改的是位置，不是身份。",
        "提示",
        "当前排序方向要让人看得出来。",
        "全局",
        "后端分页时，应排序整个查询结果而非当前几行。",
        "筛选或排序变化后重置页码，避免落进无结果的窗口。",
        "围绕对象浏览",
      ),
      step(
        "对象卡不是给每句话套框",
        "独立对象值得边界，连续说明更适合留白。",
        "入口",
        "整卡可点时，内部操作不能互相争抢点击。",
        "密度",
        "卡片要保留判断对象所需的核心信息。",
        "同一段解释优先用标题与间距，不要层层套卡。",
        "分清目的地",
      ),
    ],
  },
  {
    id: "vc-navigation",
    title: "导航与视图如何分工",
    scene: "vc-navigation",
    steps: [
      step(
        "当前位置应该能被说清",
        "导航连接目的地，也给返回留下线索。",
        "地址",
        "关键页面拥有稳定 URL，可分享和重新打开。",
        "定位",
        "菜单高亮与面包屑共同交代当前层次。",
        "用链接表达位置，用按钮执行动作，不让名字掩盖副作用。",
        "查看同一项目",
      ),
      step(
        "同一个对象有不同侧面",
        "标签页适合组织平级内容。",
        "状态",
        "切换内容时仍保留对象编号与上下文。",
        "草稿",
        "离开未保存的内容前要有保留或确认策略。",
        "有编辑内容的标签页先约定草稿寿命，再做视觉切换。",
        "保留筛选换图",
      ),
      step(
        "视图换了，条件别丢",
        "列表和看板应展示同一批符合条件的对象。",
        "独立",
        "筛选与视图各自保存，不因切换互相重置。",
        "一致",
        "同一记录在不同视图中的状态保持同步。",
        "切换视图后核对对象数量、筛选条件与当前选中项。",
        "打开危险操作",
      ),
    ],
  },
  {
    id: "vc-overlay",
    title: "浮层别把人困住",
    scene: "vc-overlay",
    steps: [
      step(
        "高风险动作先展示影响范围",
        "确认层让用户在执行前看清后果。",
        "对象",
        "指明项目、记录数量和是否能恢复。",
        "动作",
        "永久删除不用陌生图标或模糊的确定代称。",
        "确认文案写出动作与对象，别把后果藏进帮助链接。",
        "跟住键盘焦点",
      ),
      step(
        "遮住背景，也要隔开操作",
        "模态窗口要同时管理视觉和键盘范围。",
        "进入",
        "焦点送到合适位置，危险操作优先聚焦取消。",
        "停留",
        "Tab 不逃进背景，Escape 提供明确退路。",
        "用 Tab、Shift+Tab 和 Escape 实际走完一次开关。",
        "关闭回到入口",
      ),
      step(
        "退出之后能接着刚才的事",
        "恢复焦点和上下文才能完成闭环。",
        "位置",
        "关闭后回到原入口或合理的邻近对象。",
        "背景",
        "筛选、列表位置与滚动权限都恢复。",
        "删除入口消失时，把焦点送到仍存在的合理位置。",
        "按规则选控件",
      ),
    ],
  },
];
const guide: Lesson = {
  id: "vc-guide-3",
  title: "本章导读",
  scene: "vc-guide-3",
  isOverview: true,
  steps: [
    step(
      "东西都有，为什么还是找不到",
      "先区分找位置、看对象和执行动作。",
      "组织",
      "阅读任务决定表格、卡片与视图的选择。",
      "返回",
      "切换和浮层都要留住用户刚才的位置。",
      "从入口走到返回，检查对象、条件与焦点能否接续。",
      "先比较三条记录",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-3": [
    {
      label: "三种入口承担三种不同任务",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            “找不到”可能卡在三个完全不同的位置。
          </text>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={129}
            title="项目 #7 的一次查看"
            hue="yellow"
          >
            <SlotTape
              x={65}
              y={139}
              cells={[
                { text: "项目列表", sub: "先找到对象", w: 220, hue: "blue" },
                {
                  text: "项目详情",
                  sub: "再查看不同侧面",
                  w: 220,
                  hue: "yellow",
                },
                {
                  text: "确认操作",
                  sub: "退出仍能回原位",
                  w: 220,
                  hue: "peach",
                },
              ]}
            />
          </ArtifactWindow>
          <Card
            x={48}
            y={255}
            w={216}
            h={140}
            title="怎样比较才不累？"
            sub="对齐字段还是围绕对象"
            hue="blue"
            onClick={() => select?.("vc-content-objects")}
          />
          <Card
            x={290}
            y={255}
            w={216}
            h={140}
            title="这次到底换了什么？"
            sub="目的地、内容与呈现分开"
            hue="yellow"
            onClick={() => select?.("vc-navigation")}
          />
          <Card
            x={532}
            y={255}
            w={216}
            h={140}
            title="关掉以后回哪里？"
            sub="危险操作与焦点的往返"
            hue="peach"
            onClick={() => select?.("vc-overlay")}
          />
          <text x={48} y={458} fontSize={14}>
            名称和视觉样式必须让人预期下一步会发生什么。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-03",
    title: "03 · 信息、导航与浮层",
    part: "前端界面与布局",
    swatch: "#d6bc7b",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Objects s={s} />,
      (s) => <Navigation s={s} />,
      (s) => <Overlay s={s} />,
    ]),
    ...guides,
  },
};
