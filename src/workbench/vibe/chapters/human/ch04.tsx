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

function Fields({ s }: { s: number }) {
  const [member, setMember] = useState("007");
  const [people, setPeople] = useState("2");
  const [multiple, setMultiple] = useState(s === 2);
  const [selected, setSelected] = useState<string[]>(["音乐"]);
  const [asNumber, setAsNumber] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        先问它是什么数据，再问它长成哪种控件
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={440}
        h={337}
        title="旅行偏好"
        badge="字段与约束"
        hue="yellow"
      >
        <foreignObject x={65} y={126} width={406} height={273}>
          <form className="vc-lab" onSubmit={(e) => e.preventDefault()}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              <label>
                会员编号
                <input
                  value={member}
                  onChange={(e) => setMember(e.target.value)}
                  inputMode="numeric"
                />
              </label>
              <label>
                旅伴人数
                <input
                  type="number"
                  min={1}
                  max={8}
                  step={1}
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                />
              </label>
            </div>
            <fieldset style={{ border: 0, padding: 0, margin: "18px 0 12px" }}>
              <legend>
                {multiple
                  ? "希望包含哪些活动？可多选"
                  : "主要目的是什么？只能选一项"}
              </legend>
              <div className="vc-controls" style={{ marginTop: 10 }}>
                {["音乐", "摄影", "旅行"].map((value) => (
                  <label key={value}>
                    <input
                      type={multiple ? "checkbox" : "radio"}
                      name="purpose"
                      checked={selected.includes(value)}
                      onChange={() =>
                        setSelected(
                          multiple
                            ? selected.includes(value)
                              ? selected.filter((v) => v !== value)
                              : [...selected, value]
                            : [value],
                        )
                      }
                    />{" "}
                    {value}
                  </label>
                ))}
              </div>
            </fieldset>
            {s === 1 ? (
              <label>
                <input
                  type="checkbox"
                  checked={asNumber}
                  onChange={(e) => setAsNumber(e.target.checked)}
                />{" "}
                把会员编号转换成 Number
              </label>
            ) : (
              <label>
                <input
                  type="checkbox"
                  checked={multiple}
                  onChange={(e) => {
                    setMultiple(e.target.checked);
                    setSelected(["音乐"]);
                  }}
                />{" "}
                改为允许多选
              </label>
            )}
            <p className="vc-result" style={{ marginTop: 13 }}>
              {s === 1
                ? `提交编号：${asNumber ? Number(member) : `"${member}"`}`
                : `当前目的：${selected.join("、") || "未选择"}`}
            </p>
          </form>
        </foreignObject>
      </ArtifactWindow>
      <DiagramZone
        x={518}
        y={103}
        w={230}
        h={286}
        title={s === 1 ? "名字还是数量" : "控件承诺的规则"}
        hue="blue"
      >
        <SlotTape
          x={533}
          y={150}
          cells={[
            { text: '"007"', sub: "文本：保留前导零", w: 197, hue: "yellow" },
          ]}
        />
        <Arrow
          points={[
            [631, 215],
            [631, 234],
          ]}
        />
        <SlotTape
          x={533}
          y={248}
          cells={[
            { text: "7", sub: "Number：丢失前导零", w: 197, hue: "peach" },
          ]}
        />
        <text x={535} y={333} fontSize={13}>
          {s === 1 ? "电话与编号不参与加减" : "圆形单选互斥，复选各自独立"}
        </text>
        <text x={535} y={367} fontSize={13}>
          数量才需要范围与精度规则
        </text>
      </DiagramZone>
      <text x={48} y={466} fontSize={14}>
        {s === 1
          ? "切换类型转换，观察 007 怎样变成 7；外观像数字，不等于语义是数值。"
          : "点击标签也能选中控件；切换单选 / 复选后，实际选值规则随之改变。"}
      </text>
    </>
  );
}

function Validation({ s }: { s: number }) {
  const [email, setEmail] = useState(
    s === 1 ? "anjing" : s === 2 ? "a@example.test" : "",
  );
  const [attempted, setAttempted] = useState(s === 1);
  const [phase, setPhase] = useState<"editing" | "waiting" | "rejected">(
    "editing",
  );
  const field = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const error =
    attempted && !valid
      ? email
        ? "补全邮箱，例如 name@example.test"
        : "请输入用于接收更新的邮箱"
      : "";
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        拒绝之后，能不能在原地改好继续？
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={406}
        h={338}
        title="加入旅程更新名单"
        badge={phase === "waiting" ? "等待处理" : "填写中"}
        hue="yellow"
      >
        <foreignObject x={65} y={126} width={372} height={273}>
          <form
            className="vc-lab"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (phase === "waiting") return;
              setAttempted(true);
              if (!valid) {
                field.current?.focus();
                return;
              }
              setPhase("waiting");
              timer.current = setTimeout(() => setPhase("rejected"), 650);
            }}
          >
            <label htmlFor="vc-email">邮箱 · 必填</label>
            <input
              ref={field}
              id="vc-email"
              type="email"
              value={email}
              aria-invalid={Boolean(error)}
              aria-describedby="vc-email-hint vc-email-error"
              placeholder="name@example.test"
              onChange={(e) => {
                setEmail(e.target.value);
                setPhase("editing");
              }}
            />
            <p id="vc-email-hint" style={{ marginTop: 8, fontSize: 13 }}>
              只在这里接收你选择的旅程更新。
            </p>
            <p
              id="vc-email-error"
              role="alert"
              style={{ marginTop: 10, minHeight: 40 }}
            >
              {error ||
                (phase === "rejected"
                  ? "名单暂未开放，邮箱已保留，请稍后再试。"
                  : "")}
            </p>
            <button disabled={phase === "waiting"} type="submit">
              {phase === "waiting" ? "正在提交…" : "检查并提交"}
            </button>
            <p role="status" style={{ marginTop: 12, fontSize: 13 }}>
              {phase === "waiting"
                ? "格式通过，正在等待业务检查"
                : phase === "rejected"
                  ? "业务检查拒绝，尚未加入名单"
                  : "修正输入后可在原字段继续"}
            </p>
          </form>
        </foreignObject>
      </ArtifactWindow>
      <DiagramZone
        x={487}
        y={103}
        w={261}
        h={286}
        title="反馈留在哪一层"
        hue="sage"
      >
        <StepBadge x={515} y={151} num={1} />
        <text x={539} y={156} fontSize={14}>
          字段标签始终在
        </text>
        <Arrow
          points={[
            [515, 171],
            [515, 201],
          ]}
        />
        <StepBadge x={515} y={225} num={2} />
        <text x={539} y={230} fontSize={14}>
          错误紧跟对应字段
        </text>
        <Arrow
          points={[
            [515, 245],
            [515, 275],
          ]}
        />
        <StepBadge x={515} y={299} num={3} />
        <text x={539} y={304} fontSize={14}>
          通过后进入业务检查
        </text>
        <text x={505} y={367} fontSize={13}>
          输入保留，等待时锁住提交
        </text>
      </DiagramZone>
      <text x={48} y={467} fontSize={14}>
        试空值、错误格式和合法邮箱：表单分别给出字段错误、等待与业务拒绝。
      </text>
    </>
  );
}

function Debounce({ s }: { s: number }) {
  const [merge, setMerge] = useState(s > 0);
  const [events, setEvents] = useState(0);
  const [calls, setCalls] = useState(0);
  const [pending, setPending] = useState(false);
  const [arrivals, setArrivals] = useState(0);
  const [effects, setEffects] = useState(0);
  const claimed = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const trigger = () => {
    setEvents((n) => n + 1);
    if (!merge) {
      setCalls((n) => n + 1);
      return;
    }
    if (timer.current) clearTimeout(timer.current);
    setPending(true);
    timer.current = setTimeout(() => {
      setCalls((n) => n + 1);
      setPending(false);
    }, 300);
  };
  const arrive = () => {
    setArrivals((n) => n + 1);
    if (!claimed.current) {
      claimed.current = true;
      setEffects((n) => n + 1);
    }
  };
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s < 2
          ? "连着触发五次，究竟执行几次回调？"
          : "两个入口各防抖一次，业务仍会收到两份请求"}
      </text>
      {s < 2 ? (
        <>
          <ArtifactWindow
            x={48}
            y={80}
            w={700}
            h={176}
            title="事件计数器"
            badge={merge ? "300 ms 防抖" : "每次立即执行"}
            hue="yellow"
          >
            <foreignObject x={65} y={124} width={666} height={112}>
              <div className="vc-lab">
                <div className="vc-controls">
                  <button onClick={trigger}>触发一次</button>
                  <button
                    onClick={() => {
                      for (let i = 0; i < 5; i++) trigger();
                    }}
                  >
                    连发五次
                  </button>
                  <label>
                    <input
                      type="checkbox"
                      checked={merge}
                      onChange={(e) => {
                        if (timer.current) clearTimeout(timer.current);
                        setMerge(e.target.checked);
                        setEvents(0);
                        setCalls(0);
                        setPending(false);
                      }}
                    />{" "}
                    300 ms 防抖
                  </label>
                </div>
                <p role="status" style={{ marginTop: 16 }}>
                  事件 {events} 次 → 回调 {calls} 次 ·{" "}
                  {pending ? "重置计时，等待停顿…" : "当前无待执行计时器"}
                </p>
              </div>
            </foreignObject>
          </ArtifactWindow>
          <SlotTape
            x={48}
            y={293}
            label="连续输入发生在同一个等待窗口"
            cells={[
              { text: "0 ms", sub: "触发 1", w: 140, hue: "yellow" },
              { text: "50 ms", sub: "触发 2", w: 140, hue: "yellow" },
              { text: "100 ms", sub: "触发 3", w: 140, hue: "yellow" },
              { text: "150 ms", sub: "触发 4", w: 140, hue: "yellow" },
              { text: "200 ms", sub: "触发 5", w: 140, hue: "yellow" },
            ]}
          />
          {merge ? (
            <>
              <Arrow
                points={[
                  [398, 360],
                  [398, 380],
                ]}
                label="最后一次 + 300 ms"
              />
              <Card
                x={252}
                y={403}
                w={292}
                h={57}
                title="500 ms：执行最后一次回调"
                hue="sage"
              />
            </>
          ) : (
            <SlotTape
              x={48}
              y={398}
              cells={[
                {
                  text: "5 次事件 → 5 次调用",
                  sub: "短时输入放大成重复工作",
                  w: 700,
                  hue: "peach",
                },
              ]}
            />
          )}
        </>
      ) : (
        <>
          <ArtifactWindow
            x={48}
            y={80}
            w={297}
            h={302}
            title="同一操作 op-17"
            hue="blue"
          >
            <foreignObject x={65} y={124} width={263} height={238}>
              <div className="vc-lab">
                <p>两端的计时器互相看不见。</p>
                <button style={{ marginTop: 18 }} onClick={arrive}>
                  电脑提交 op-17
                </button>
                <button style={{ marginTop: 18 }} onClick={arrive}>
                  手机重试 op-17
                </button>
                <p style={{ marginTop: 20 }}>抵达请求：{arrivals} 次</p>
              </div>
            </foreignObject>
          </ArtifactWindow>
          <Arrow
            points={[
              [358, 221],
              [425, 221],
            ]}
            label="同一幂等键"
          />
          <ArtifactWindow
            x={439}
            y={80}
            w={309}
            h={302}
            title="共享处理账本"
            hue="sage"
          >
            <SlotTape
              x={457}
              y={144}
              cells={[
                {
                  text: "op-17",
                  sub: claimed.current ? "已占有并完成" : "尚未登记",
                  w: 270,
                  hue: claimed.current ? "sage" : "paper",
                },
              ]}
            />
            <text x={458} y={233} fontSize={17}>
              业务效果：{effects} 次
            </text>
            <text x={458} y={278} fontSize={14}>
              先原子占有处理权，再执行
            </text>
            <text x={458} y={321} fontSize={14}>
              重复请求读取同一份结果
            </text>
          </ArtifactWindow>
          <VerdictBadge
            x={48}
            y={425}
            ok
            text="事件合并与业务幂等是两道不同的机制"
          />
        </>
      )}
    </>
  );
}

const lessons: Lesson[] = [
  {
    id: "vc-fields",
    title: "输入控件听谁的",
    scene: "vc-fields",
    steps: [
      step(
        "控件服从值的含义",
        "字段先定义规则，控件再表达怎样填写。",
        "格式",
        "文本、数量与日期有不同约束。",
        "关系",
        "选项是否互斥，决定单选还是复选。",
        "先写出字段含义、有效值和空值规则，再选控件。",
        "保留编号格式",
      ),
      step(
        "看起来是数字，也可能只是名字",
        "标识通常不需要参与加减运算。",
        "保留",
        "前导零、国家区号等属于标识内容。",
        "计算",
        "金额与数量才需要业务精度和范围。",
        "不参与计算的编号优先用文本保存。",
        "改变选择规则",
      ),
      step(
        "选择关系要和行为一致",
        "互斥与独立选择需要不同控件承诺。",
        "单选",
        "同组保留一个值，选新项替换旧项。",
        "复选",
        "每个选项可以独立加入或移除。",
        "父选项改变时，清理已经不再有效的子选值。",
        "提交一个空值",
      ),
    ],
  },
  {
    id: "vc-form-recovery",
    title: "错误应该留在哪里",
    scene: "vc-form-recovery",
    steps: [
      step(
        "出错之后先帮用户继续",
        "字段旁的具体提示比飞走的红字更有效。",
        "标签",
        "名字常驻，填写例子只做补充。",
        "定位",
        "错误紧跟字段，并说明怎么改。",
        "保留已填内容，把焦点送到首个需要修正的字段。",
        "修正错误邮箱",
      ),
      step(
        "拒绝输入，不要抹掉输入",
        "恢复路径决定表单是否真的可用。",
        "修正",
        "用户修改时重新检查相关约束。",
        "状态",
        "等待、字段错误与业务拒绝分别说明。",
        "把后端字段错误映射回原字段，避免用户满页找。",
        "进入业务检查",
      ),
      step(
        "格式通过后还要等业务判断",
        "前端校验缩短反馈时间，后端校验守住可信边界。",
        "前端",
        "减少明显错误的提交和来回等待。",
        "后端",
        "重新检查权限、范围与业务条件。",
        "等待时锁住当前提交，业务拒绝后保留可修正的输入。",
        "观察连续触发",
      ),
    ],
  },
  {
    id: "vc-debounce",
    title: "防抖和防重复各管什么",
    scene: "vc-debounce",
    steps: [
      step(
        "输入频率可能放大工作量",
        "每次事件都执行，会把短时输入变成多次工作。",
        "搜索",
        "键入过程通常只需要最后一个完整条件。",
        "提交",
        "重复动作可能进一步产生重复业务效果。",
        "搜索型输入可合并事件，提交型动作先建立同步锁。",
        "引入等待窗口",
      ),
      step(
        "取消旧等待，保留最后一次",
        "防抖在输入停顿之后才执行回调。",
        "计时",
        "新事件取消前一轮计时器并重新等待。",
        "代价",
        "执行延后，持续输入期间可能一直不触发。",
        "离开组件时取消计时器，避免过期回调继续修改状态。",
        "跨端重复抵达",
      ),
      step(
        "防抖管事件，幂等管业务",
        "不同设备和重试请求不会共享页面计时器。",
        "页面",
        "本次等待中的操作用同步锁约束。",
        "服务端",
        "稳定幂等键与原子处理权共同限制重复效果。",
        "重试前保留同一操作编号，别为每次重试生成新幂等键。",
        "让状态驱动图",
      ),
    ],
  },
];
const guide: Lesson = {
  id: "vc-guide-4",
  title: "本章导读",
  scene: "vc-guide-4",
  isOverview: true,
  steps: [
    step(
      "填错一次，为什么又得从头来",
      "输入规则、恢复路径与重复触发要一起设计。",
      "填写",
      "控件表达合法值与选项关系。",
      "恢复",
      "错误和等待保留上下文，重试不放大业务效果。",
      "把空值、填错、等待和重试都走完，再交付表单。",
      "选对输入规则",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-4": [
    {
      label: "一次填错怎样变成三种不同问题",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            邮箱填错、编号丢零、连点五次：不能用同一句“失败”。
          </text>
          <ArtifactWindow
            x={48}
            y={85}
            w={700}
            h={130}
            title="三类现场"
            hue="peach"
          >
            <SlotTape
              x={65}
              y={140}
              cells={[
                { text: "007 → 7", sub: "字段语义错配", w: 220, hue: "yellow" },
                { text: "anjing", sub: "缺少完整邮箱", w: 220, hue: "peach" },
                {
                  text: "5 次点击",
                  sub: "回调被重复触发",
                  w: 220,
                  hue: "blue",
                },
              ]}
            />
          </ArtifactWindow>
          <Card
            x={48}
            y={255}
            w={216}
            h={140}
            title="值究竟允许怎样选？"
            sub="文本、数量与互斥关系"
            hue="yellow"
            onClick={() => select?.("vc-fields")}
          />
          <Card
            x={290}
            y={255}
            w={216}
            h={140}
            title="错了能在原地改吗？"
            sub="标签、错误与等待状态"
            hue="peach"
            onClick={() => select?.("vc-form-recovery")}
          />
          <Card
            x={532}
            y={255}
            w={216}
            h={140}
            title="为什么会执行五次？"
            sub="计时窗口与业务幂等"
            hue="blue"
            onClick={() => select?.("vc-debounce")}
          />
          <text x={48} y={458} fontSize={14}>
            先给问题定层次，才不会靠一条提示条掩盖所有失败。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-04",
    title: "04 · 表单、反馈与防呆",
    part: "状态交互与防呆",
    swatch: "#c8acbd",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Fields s={s} />,
      (s) => <Validation s={s} />,
      (s) => <Debounce s={s} />,
    ]),
    ...guides,
  },
};
