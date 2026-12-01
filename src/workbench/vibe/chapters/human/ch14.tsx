import { useRef, useState } from "react";
import {
  ArtifactWindow,
  Arrow,
  Card,
  DiagramZone,
  SlotTape,
  VerdictBadge,
} from "../../shared";
import { bind, S, type VibeChapter, type VibePages } from "../../bookTypes";
import type { Lesson } from "../../../types";

function Mobile({ s }: { s: number }) {
  const [open, setOpen] = useState(s === 1),
    [reserve, setReserve] = useState(s === 2),
    [section, setSection] = useState("完整示例");
  const menu = useRef<HTMLButtonElement>(null),
    heading = useRef<HTMLHeadingElement>(null);
  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => menu.current?.focus());
  };
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        390 px 视口：导航能收起，主任务不能被盖住
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={422}
        h={343}
        title="旅程 · 窄屏窗口"
        badge="390 px"
        hue="yellow"
      >
        <foreignObject x={64} y={123} width={390} height={281}>
          <div
            className="vc-lab"
            style={{
              position: "relative",
              padding: 8,
              display: "flex",
              flexDirection: "column",
              paddingBottom: reserve ? 79 : 8,
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && open) {
                e.preventDefault();
                e.stopPropagation();
                close();
              }
            }}
          >
            <header
              className="vc-controls"
              style={{
                justifyContent: "space-between",
                borderBottom: "1px solid #c2b799",
                paddingBottom: 8,
              }}
            >
              <strong>JOURNEY</strong>
              <button
                ref={menu}
                style={{ minHeight: 44 }}
                aria-expanded={open}
                aria-controls="vc-small-menu"
                onClick={() => setOpen(!open)}
              >
                {open ? "关闭菜单" : "打开菜单"}
              </button>
            </header>
            {open ? (
              <nav
                id="vc-small-menu"
                aria-label="窄屏导航"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  marginTop: 12,
                }}
              >
                {["功能", "完整示例", "使用条件"].map((name) => (
                  <button
                    key={name}
                    style={{ minHeight: 44 }}
                    onClick={() => {
                      setSection(name);
                      setOpen(false);
                      requestAnimationFrame(() => heading.current?.focus());
                    }}
                  >
                    {name}
                  </button>
                ))}
              </nav>
            ) : (
              <>
                <h1
                  ref={heading}
                  tabIndex={-1}
                  style={{ fontSize: 21, lineHeight: 1.3, marginTop: 13 }}
                >
                  {section}：把内容留下来
                </h1>
                <p style={{ marginTop: 8, fontSize: 13 }}>
                  文字不缩成邮票，主要操作仍然能读懂。
                </p>
                <section
                  style={{
                    flex: "1 1 auto",
                    minHeight: 36,
                    marginTop: 12,
                    padding: 10,
                    background: "#dfeaf0",
                    borderRadius: 8,
                  }}
                >
                  路线 / 见闻 / 回顾
                </section>
                <p style={{ marginTop: 10, fontSize: 13 }}>
                  最后一段：资料可以按地点和关键词找回。
                </p>
              </>
            )}
            {!open && (
              <footer
                style={{
                  position: "absolute",
                  left: 8,
                  right: 8,
                  bottom: 0,
                  padding: "8px 12px 18px",
                  background: "#dde8cf",
                  borderTop: "2px solid #302c25",
                }}
              >
                <button
                  style={{ minHeight: 44, width: "100%" }}
                  onClick={() => {
                    setSection("使用条件");
                    requestAnimationFrame(() => heading.current?.focus());
                  }}
                >
                  查看使用条件
                </button>
              </footer>
            )}
          </div>
        </foreignObject>
      </ArtifactWindow>
      <DiagramZone
        x={505}
        y={104}
        w={243}
        h={276}
        title="保住哪三件事"
        hue="blue"
      >
        <SlotTape
          x={521}
          y={149}
          cells={[
            {
              text: "正文顺序",
              sub: "菜单选择后回到对应内容",
              w: 208,
              hue: "blue",
            },
          ]}
        />
        <SlotTape
          x={521}
          y={232}
          cells={[
            {
              text: "焦点接力",
              sub: "Escape 取消回到菜单入口",
              w: 208,
              hue: "yellow",
            },
          ]}
        />
        <text x={521} y={336} fontSize={13}>
          {reserve
            ? "底栏 + 系统手势区 = 预留空间"
            : "最后一句被固定底栏挡在后面"}
        </text>
      </DiagramZone>
      <foreignObject x={48} y={441} width={700} height={36}>
        <div className="vc-lab">
          <label>
            <input
              type="checkbox"
              checked={reserve}
              onChange={(e) => setReserve(e.target.checked)}
            />{" "}
            为底栏高度与 safe-area 预留正文空间
          </label>
        </div>
      </foreignObject>
    </>
  );
}

type Saved = { title: string; version: number };
function Save({ s }: { s: number }) {
  const [phase, setPhase] = useState(s),
    [lost, setLost] = useState(s === 2),
    [known, setKnown] = useState(s !== 2);
  const [ledger, setLedger] = useState<Record<string, Saved>>(
    (): Record<string, Saved> =>
      s === 2 ? { "op-17": { title: "沿海两日", version: 9 } } : {},
  );
  const [notice, setNotice] = useState("");
  const effects = Object.keys(ledger).length;
  const record = Object.values(ledger).at(-1) ?? {
    title: "旧标题",
    version: 8,
  };
  const request = () => {
    setPhase(1);
    setKnown(false);
    setNotice("同一意图使用 op-17；请求已经进入等待。");
  };
  const commit = (key = "op-17") => {
    const saved = ledger[key];
    if (!saved) {
      setLedger({
        ...ledger,
        [key]: { title: "沿海两日", version: record.version + 1 },
      });
    }
    setPhase(2);
    setKnown(!lost);
    setNotice(
      saved
        ? `${key} 已有结果，复用原版本，不再产生写入。`
        : lost
          ? "业务已提交，回执丢失：界面仍不知道结果。"
          : "回执关联本次编号、对象与版本，画面可以确认。",
    );
  };
  const query = () => {
    setKnown(true);
    setNotice(
      `查询 op-17：${ledger["op-17"] ? `已完成，版本 v${ledger["op-17"].version}` : "仍在等待处理"}`,
    );
  };
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        记录 #7 · op-17：界面、请求、处理与记录各有状态
      </text>
      <ArtifactWindow
        x={48}
        y={90}
        w={160}
        h={243}
        title="界面"
        hue={phase === 2 && !known ? "peach" : "yellow"}
      >
        <text x={65} y={156} fontSize={16}>
          {phase === 0
            ? "新标题 / 草稿"
            : phase === 1
              ? "等待保存"
              : known
                ? "结果已确认"
                : "结果未知"}
        </text>
        <text x={65} y={207} fontSize={13}>
          保留输入与旧状态
        </text>
        <text x={65} y={256} fontSize={13}>
          {known && phase === 2
            ? `已取得 v${record.version}`
            : "不提前宣布成功"}
        </text>
        <text x={65} y={307} fontSize={13}>
          新标题：沿海两日
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [213, 212],
          [222, 212],
        ]}
      />
      <ArtifactWindow x={228} y={90} w={160} h={243} title="请求" hue="blue">
        <text x={245} y={156} fontSize={16}>
          {phase === 0 ? "尚未发出" : "op-17"}
        </text>
        <text x={245} y={207} fontSize={13}>
          record_id: 7
        </text>
        <text x={245} y={256} fontSize={13}>
          同一编号、同一负载
        </text>
        <text x={245} y={307} fontSize={13}>
          {phase === 1 ? "等待回执" : "按编号查询和重试"}
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [393, 212],
          [402, 212],
        ]}
      />
      <ArtifactWindow
        x={408}
        y={90}
        w={160}
        h={243}
        title="处理"
        hue={effects ? "sage" : "paper"}
      >
        <text x={425} y={156} fontSize={16}>
          {effects ? "op-17 已完成" : phase === 1 ? "检查并执行" : "尚未接受"}
        </text>
        <text x={425} y={207} fontSize={13}>
          共享操作结果账本
        </text>
        <text x={425} y={256} fontSize={13}>
          写入效果：{effects} 次
        </text>
        <text x={425} y={307} fontSize={13}>
          重试先查已有结果
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [573, 212],
          [582, 212],
        ]}
      />
      <ArtifactWindow
        x={588}
        y={90}
        w={160}
        h={243}
        title="记录"
        hue={effects ? "sage" : "blue"}
      >
        <text x={605} y={156} fontSize={16}>
          #7 · v{record.version}
        </text>
        <text x={605} y={207} fontSize={13}>
          {record.title}
        </text>
        <text x={605} y={256} fontSize={13}>
          提交后供新页面读取
        </text>
        <text x={605} y={307} fontSize={13}>
          回执丢失不撤回写入
        </text>
      </ArtifactWindow>
      <foreignObject x={48} y={366} width={700} height={107}>
        <div className="vc-lab">
          <div className="vc-controls">
            <label>
              <input
                type="checkbox"
                checked={lost}
                onChange={(e) => setLost(e.target.checked)}
              />{" "}
              丢掉回执
            </label>
            {phase === 0 ? (
              <button onClick={request}>按 op-17 提交</button>
            ) : phase === 1 ? (
              <button onClick={() => commit()}>处理这次保存</button>
            ) : (
              <>
                <button onClick={query}>查询 op-17</button>
                <button onClick={() => commit()}>按原编号重试</button>
              </>
            )}
          </div>
          <p className="vc-result" role="status" style={{ marginTop: 15 }}>
            {notice || "改变回执条件，再核对业务事实与界面知道的事实是否一致。"}
          </p>
        </div>
      </foreignObject>
    </>
  );
}

function Acceptance({ s }: { s: number }) {
  const [checks, setChecks] = useState<string[]>([]),
    [scope, setScope] = useState(true),
    [fresh, setFresh] = useState(false);
  const items = [
    "空邮箱被拒绝，填写内容保留",
    "等待期间重复操作被锁住",
    "保存后新页面读回同一编号与版本",
    "390 px 菜单可进入、选择、关闭与返回",
  ];
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "把“好用了”，写成别人也能重复走的检查"
          : s === 1
            ? "只改一处文案，为什么共享组件也被重排？"
            : "源码、产物、目标地址与实际任务要指向同一版"}
      </text>
      <ArtifactWindow
        x={48}
        y={85}
        w={700}
        h={326}
        title={s === 0 ? "走查记录" : s === 1 ? "本轮差异范围" : "交付证据"}
        hue={s === 1 && !scope ? "peach" : "blue"}
      >
        {s === 0 ? (
          <foreignObject x={65} y={132} width={666} height={258}>
            <div className="vc-lab">
              <p>执行每一项后再记录，不拿勾选本身代替检查。</p>
              {items.map((item) => (
                <label key={item} style={{ marginTop: 20 }}>
                  <input
                    type="checkbox"
                    checked={checks.includes(item)}
                    onChange={(e) =>
                      setChecks(
                        e.target.checked
                          ? [...checks, item]
                          : checks.filter((v) => v !== item),
                      )
                    }
                  />{" "}
                  {item}
                </label>
              ))}
              <p role="status" style={{ marginTop: 19 }}>
                本人已走查：{checks.length} / 4；保留对应的输入、步骤和结果。
              </p>
            </div>
          </foreignObject>
        ) : s === 1 ? (
          <>
            <SlotTape
              x={65}
              y={140}
              cells={[
                { text: "Hero.tsx", w: 220, hue: "yellow" },
                { text: "+1 / −1", w: 220, hue: "blue" },
                { text: "更新主按钮文案", w: 220, hue: "sage" },
              ]}
            />
            <SlotTape
              x={65}
              y={230}
              cells={[
                { text: "Navbar.tsx", w: 330, hue: "blue" },
                {
                  text: scope ? "无变化" : "被顺手重排",
                  w: 330,
                  hue: scope ? "sage" : "peach",
                },
              ]}
            />
            <SlotTape
              x={65}
              y={320}
              cells={[
                { text: "shared.css", w: 330, hue: "blue" },
                {
                  text: scope ? "无变化" : "全局字号被修改",
                  w: 330,
                  hue: scope ? "sage" : "peach",
                },
              ]}
            />
          </>
        ) : (
          <>
            <SlotTape
              x={65}
              y={140}
              cells={[
                { text: "源码 C3", w: 220, hue: "yellow" },
                { text: "构建 app-a3.js", w: 220, hue: "blue" },
                { text: "目标地址", w: 220, hue: "sage" },
              ]}
            />
            <text x={66} y={258} fontSize={20}>
              入口正在服务：{fresh ? "app-a3.js" : "app-a2.js"}
            </text>
            <text x={66} y={321} fontSize={15}>
              {fresh
                ? "版本对应，继续核验保存与手机主流程"
                : "发布动作已接受，但用户仍拿到旧资源"}
            </text>
            <text x={66} y={377} fontSize={13}>
              记录提交、产物指纹、地址、环境与关键操作结果
            </text>
          </>
        )}
      </ArtifactWindow>
      {s > 0 && (
        <foreignObject x={48} y={436} width={700} height={40}>
          <div className="vc-lab">
            <label>
              <input
                type="checkbox"
                checked={s === 1 ? scope : fresh}
                onChange={(e) =>
                  s === 1
                    ? setScope(e.target.checked)
                    : setFresh(e.target.checked)
                }
              />{" "}
              {s === 1 ? "限定在已约定的组件范围" : "目标入口已经切到本次产物"}
            </label>
          </div>
        </foreignObject>
      )}
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-site-mobile",
    title: "手机上的路走通",
    scene: "vc-site-mobile",
    steps: [
      S(
        "窄屏先保证主任务连续",
        "导航和宽内容要按任务重排。",
        "在真实窄屏内容下复查标题、图片、表格与主要动作。",
        "展开手机菜单",
        "布局：多列改排，不把桌面整页缩小",
        "内容：长词允许换行，宽表格单独查看",
      ),
      S(
        "菜单开闭要有完整路径",
        "打开、选择、关闭与焦点恢复一起设计。",
        "菜单选择后自动收起，并把用户带到准确的目标位置。",
        "给底部留空间",
        "可达：触屏和键盘都能进入操作",
        "退出：取消后回到原入口和浏览位置",
      ),
      S(
        "固定操作不能盖住正文",
        "底栏、正文和系统手势区要共同留出空间。",
        "固定栏高度和 safe-area 一起计入底部留白。",
        "顺着保存看四层",
        "布局：区分 sticky 与 fixed 的参照和滚动行为",
        "检查：看最后一段和输入焦点是否被遮挡",
      ),
    ],
  },
  {
    id: "vc-site-save",
    title: "一次保存的四层",
    scene: "vc-site-save",
    steps: [
      S(
        "点击先表达意图",
        "输入变化和提交动作尚未带来持久结果。",
        "提交先进入等待，回执确认之后再宣布保存成功。",
        "请求进入等待",
        "草稿：保留输入及需要恢复的旧状态",
        "关联：为同一业务操作保留稳定编号",
      ),
      S(
        "等待时别让同一动作重复进入",
        "界面防连点与服务端幂等需要一起配合。",
        "页面用同步锁，服务端按稳定编号原子处理重复。",
        "丢掉返回回执",
        "界面：立即锁定进行中的提交",
        "服务端：同编号重试返回既有结果",
      ),
      S(
        "超时后先查，别再做一次",
        "结果未知时，重试必须遵守接口的幂等和查询契约。",
        "把超时作为独立状态，提供按原操作查询的恢复入口。",
        "对照发布清单",
        "已知：明确拒绝时帮助用户修正",
        "未知：查回已提交结果，不新增副作用",
      ),
    ],
  },
  {
    id: "vc-site-check",
    title: "交付怎样复查",
    scene: "vc-site-check",
    steps: [
      S(
        "把“好用了”写成客观条件",
        "别人应能按同一份步骤重复检查。",
        "把关键成功、拒绝、未知与恢复路径写进验收清单。",
        "限制单次修改",
        "操作：写明前提、输入和预期结果",
        "范围：桌面、手机与键盘都覆盖关键任务",
      ),
      S(
        "每轮改动只围绕一个问题",
        "修改越聚焦，发现回归和恢复版本越容易。",
        "指定组件、保留边界和检查点，再审阅实际差异。",
        "关联发布证据",
        "指令：说明对象、变化与验收",
        "复用：已有视觉变量与组件规则保持一致",
      ),
      S(
        "结果与版本对上才完成这一轮",
        "源码、检查、产物和线上表现都能互相追溯。",
        "发布后保留对应提交和主流程证据，异常时能迅速回查。",
        "比较风格与阅读",
        "复查：关键任务在目标地址真正走通",
        "反馈：根据可复现的阻碍继续下一轮改进",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-14",
  title: "本章导读",
  scene: "vc-guide-14",
  isOverview: true,
  steps: [
    S(
      "电脑能用，手机上的主任务为什么断了",
      "窄屏、等待与恢复要沿同一条任务路径重新走通。",
      "用真实长内容与失败条件走查，最后核对版本和新页面读回。",
      "走一遍手机任务",
      "操作：菜单开闭、选择与焦点返回不能断。",
      "结果：界面、请求、处理与记录各自留有可核验状态。",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-14": [
    {
      label: "手机能操作和数据真落地是两种验收",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            按钮够大了，结果却未知；发布绿了，版本仍旧。
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              {
                text: "手指能走完整条路？",
                sub: "导航、焦点与底部空间",
                w: 232,
                hue: "yellow",
              },
              {
                text: "保存到底到了哪层？",
                sub: "请求、账本与持久记录",
                w: 232,
                hue: "blue",
              },
              {
                text: "别人能重复核验？",
                sub: "步骤、差异与上线版本",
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
            title="菜单关了，能接着做吗？"
            sub="窄屏任务与安全区"
            hue="yellow"
            onClick={() => select?.("vc-site-mobile")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="超时后还敢再点吗？"
            sub="四层状态与按编号查询"
            hue="blue"
            onClick={() => select?.("vc-site-save")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="这次交付该怎样复查？"
            sub="客观步骤与完整版本证据"
            hue="sage"
            onClick={() => select?.("vc-site-check")}
          />
          <text x={48} y={461} fontSize={14}>
            成功、拒绝、未知和恢复都走通，才不会只交付一张顺利状态的截图。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-14",
    title: "14 · 官网交互与上线验收",
    part: "实战：从零上线产品官网",
    swatch: "#c4cea2",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Mobile s={s} />,
      (s) => <Save s={s} />,
      (s) => <Acceptance s={s} />,
    ]),
    ...guides,
  },
};
