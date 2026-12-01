import { useState } from "react";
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

function Address({ s }: { s: number }) {
  const [local, setLocal] = useState(s === 1);
  const [external, setExternal] = useState(false);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        同一个地址里，四个部件各负责哪一段？
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={700}
        h={115}
        title="浏览器地址栏"
        hue="yellow"
      >
        <SlotTape
          x={65}
          y={130}
          cells={[
            { text: "https://", sub: "传输协议", w: 135, hue: "yellow" },
            {
              text: local ? "localhost" : "journey.test",
              sub: "访问的主机",
              w: 195,
              hue: local ? "peach" : "blue",
            },
            { text: ":443", sub: "目标服务端口", w: 100, hue: "sage" },
            { text: "/records/7", sub: "资源路径", w: 135, hue: "lavender" },
            { text: "?view=map", sub: "查询参数", w: 95, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={48}
        y={234}
        w={306}
        h={185}
        title={external ? "同事的浏览器" : "自己的浏览器"}
        hue="blue"
      >
        <foreignObject x={65} y={278} width={272} height={122}>
          <div className="vc-lab">
            <label>
              <input
                type="checkbox"
                checked={local}
                onChange={(e) => setLocal(e.target.checked)}
              />{" "}
              地址写 localhost
            </label>
            <label style={{ marginTop: 14 }}>
              <input
                type="checkbox"
                checked={external}
                onChange={(e) => setExternal(e.target.checked)}
              />{" "}
              在同事的电脑打开
            </label>
            <p style={{ marginTop: 14 }}>回环地址始终指当前访问者。</p>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 324],
          [430, 324],
        ]}
        label="先定位主机"
      />
      <ArtifactWindow
        x={444}
        y={234}
        w={304}
        h={185}
        title="请求实际去向"
        hue={local && external ? "peach" : "sage"}
      >
        <text x={464} y={302} fontSize={18}>
          {local
            ? external
              ? "同事自己的电脑"
              : "你自己的电脑"
            : "域名解析得到的服务主机"}
        </text>
        <text x={464} y={349} fontSize={13}>
          {local && external
            ? "不会穿过网络找到你的开发进程"
            : "主机可达之后，还要找到监听端口"}
        </text>
        <text x={464} y={390} fontSize={13}>
          随后才匹配方法、路径与访问规则
        </text>
      </ArtifactWindow>
      <text x={48} y={469} fontSize={14}>
        {s === 2
          ? "按 DNS → 网络 → 监听 → 协议 → 路由逐层查，不用一次改五种配置。"
          : "切换访问设备，再看同一个 localhost 怎样改变它实际指向的机器。"}
      </text>
    </>
  );
}

function Protocol({ s }: { s: number }) {
  const [allowed, setAllowed] = useState(s === 2);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "收到 200，还需要读懂哪份业务结果？"
          : "跨源有两条路径：先预检，或先发出再检查读取"}
      </text>
      {s === 0 ? (
        <>
          <ArtifactWindow
            x={48}
            y={87}
            w={300}
            h={297}
            title="请求"
            badge="POST"
            hue="blue"
          >
            <text x={66} y={151} fontSize={15}>
              /records/7
            </text>
            <SlotTape
              x={66}
              y={183}
              cells={[
                { text: "op-17", sub: "本次操作编号", w: 263, hue: "blue" },
              ]}
            />
            <text x={66} y={286} fontSize={14}>
              title: 沿海两日
            </text>
            <text x={66} y={337} fontSize={13}>
              对象、动作与输入按接口约定提供
            </text>
          </ArtifactWindow>
          <Arrow
            points={[
              [362, 227],
              [430, 227],
            ]}
            label="对应本次请求"
          />
          <ArtifactWindow
            x={444}
            y={87}
            w={304}
            h={297}
            title="响应"
            badge="200"
            hue="sage"
          >
            <SlotTape
              x={462}
              y={141}
              cells={[
                { text: "id: 7", w: 132, hue: "blue" },
                { text: "version: 9", w: 135, hue: "sage" },
              ]}
            />
            <SlotTape
              x={462}
              y={223}
              cells={[
                {
                  text: "operation: op-17",
                  sub: "不能拿其他请求的成功顶替",
                  w: 267,
                  hue: "yellow",
                },
              ]}
            />
            <text x={462} y={337} fontSize={14}>
              状态码 + 响应头 + 业务正文
            </text>
          </ArtifactWindow>
          <VerdictBadge
            x={48}
            y={430}
            ok
            text="身份错、权限拒绝、服务故障要分别处理"
          />
        </>
      ) : (
        <>
          <DiagramZone
            x={48}
            y={104}
            w={700}
            h={132}
            title="application/json · 先 OPTIONS 预检"
            hue="blue"
          >
            <Card
              x={65}
              y={141}
              w={177}
              h={64}
              title="网页 app.test"
              hue="blue"
            />
            <Arrow
              points={[
                [254, 171],
                [318, 171],
              ]}
              label="预检"
            />
            <Card
              x={332}
              y={141}
              w={188}
              h={64}
              title={allowed ? "来源许可通过" : "来源许可拒绝"}
              hue={allowed ? "sage" : "peach"}
            />
            <Arrow
              points={[
                [533, 171],
                [562, 171],
              ]}
              muted={!allowed}
            />
            <Card
              x={575}
              y={141}
              w={154}
              h={64}
              title={allowed ? "POST 发出" : "POST 未发"}
              hue={allowed ? "sage" : "muted"}
            />
          </DiagramZone>
          <DiagramZone
            x={48}
            y={277}
            w={700}
            h={126}
            title="符合简单请求条件 · 可先抵达再拦读取"
            hue="yellow"
          >
            <Card
              x={65}
              y={312}
              w={177}
              h={62}
              title="表单 POST"
              hue="yellow"
            />
            <Arrow
              points={[
                [254, 343],
                [318, 343],
              ]}
              label="请求可达"
            />
            <Card
              x={332}
              y={312}
              w={188}
              h={62}
              title="服务可能已处理"
              hue="sage"
            />
            <Arrow
              points={[
                [533, 343],
                [562, 343],
              ]}
            />
            <Card
              x={575}
              y={312}
              w={154}
              h={62}
              title={allowed ? "网页可读取" : "网页读不到"}
              hue={allowed ? "sage" : "peach"}
            />
          </DiagramZone>
          <foreignObject x={48} y={428} width={700} height={49}>
            <div className="vc-lab">
              <div className="vc-controls">
                <label>
                  <input
                    type="checkbox"
                    checked={allowed}
                    onChange={(e) => setAllowed(e.target.checked)}
                  />{" "}
                  允许 app.test 来源
                </label>
                <span>读取许可不替代登录、对象权限和业务校验。</span>
              </div>
            </div>
          </foreignObject>
        </>
      )}
    </>
  );
}

function Contract({ s }: { s: number }) {
  const [complete, setComplete] = useState(s > 0);
  const [badType, setBadType] = useState(false);
  const [owner, setOwner] = useState(s < 2);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        能解析 JSON，离“可以安全使用”还有几道检查？
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={306}
        h={293}
        title="消费者依赖"
        hue="blue"
      >
        <SlotTape
          x={65}
          y={134}
          cells={[
            { text: "id", w: 90, hue: "blue" },
            { text: "整数", w: 179, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={212}
          cells={[
            { text: "title", w: 90, hue: "yellow" },
            { text: "文本", w: 179, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={290}
          cells={[
            { text: "version", w: 90, hue: "sage" },
            { text: "整数 · 必需", w: 179, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 223],
          [430, 223],
        ]}
        label="逐项核对"
      />
      <ArtifactWindow
        x={444}
        y={80}
        w={304}
        h={293}
        title="实际响应"
        hue={complete && !badType ? "sage" : "peach"}
      >
        <text x={464} y={150} fontSize={16}>
          id: 7
        </text>
        <text x={464} y={207} fontSize={16}>
          title: 沿海两日
        </text>
        <text x={464} y={264} fontSize={16}>
          {complete
            ? badType
              ? 'version: "nine"'
              : "version: 9"
            : "version: 缺失"}
        </text>
        <text x={464} y={329} fontSize={13}>
          {!complete
            ? "缺少关键字段，明确拒绝"
            : badType
              ? "字段存在，但类型不满足契约"
              : owner
                ? "结构通过，再查业务关系"
                : "结构通过，归属不符仍要拒绝"}
        </text>
      </ArtifactWindow>
      <foreignObject x={48} y={401} width={700} height={70}>
        <div className="vc-lab">
          <div className="vc-controls">
            <label>
              <input
                type="checkbox"
                checked={complete}
                onChange={(e) => setComplete(e.target.checked)}
              />{" "}
              包含版本
            </label>
            <label>
              <input
                type="checkbox"
                checked={badType}
                onChange={(e) => setBadType(e.target.checked)}
              />{" "}
              版本改成文本
            </label>
            {s === 2 && (
              <label>
                <input
                  type="checkbox"
                  checked={owner}
                  onChange={(e) => setOwner(e.target.checked)}
                />{" "}
                对象属于当前用户
              </label>
            )}
          </div>
          <p style={{ marginTop: 12 }}>
            类型与必填字段是一层；归属、金额范围、日期关系是另一层。
          </p>
        </div>
      </foreignObject>
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-address",
    title: "请求真正去哪了",
    scene: "vc-address",
    steps: [
      step(
        "连接问题要从完整地址拆起",
        "域名、端口、路径和参数各负责一段定位。",
        "名称",
        "DNS 为名称找到可连接的记录",
        "服务",
        "端口与监听范围共同决定入口",
        "排错时记录完整请求地址，不只问域名对不对。",
        "把本机发给同事",
      ),
      step(
        "本机地址只指访问者自己",
        "别人打开 localhost，会访问他们自己的设备。",
        "监听",
        "只监听回环地址时，外部设备连不上",
        "网络",
        "局域网与公网的可达范围不同",
        "共享开发服务前，核对实际地址、监听范围和访问控制。",
        "逐层检查连接",
      ),
      step(
        "按顺序拆，避免乱改配置",
        "先定位连接失败在哪一段，再动对应设置。",
        "先查",
        "名称解析、路由和端口监听",
        "再查",
        "协议、目标路径与请求条件",
        "连接未建立前先查网络链路，别急着改数据库。",
        "看看请求回执",
      ),
    ],
  },
  {
    id: "vc-http-cors",
    title: "回执与跨源读取",
    scene: "vc-http-cors",
    steps: [
      step(
        "响应需要按契约读取",
        "状态码给出处理类别，正文说明业务结果。",
        "对应",
        "把回执关联到本次操作和对象",
        "处理",
        "身份、权限与服务错误分开诊断",
        "保存成功以约定回执和记录版本为准。",
        "拆开跨源路径",
      ),
      step(
        "CORS 决定网页能否读响应",
        "接口允许哪些来源，需要明确配置。",
        "区分",
        "简单请求可能已经抵达，预检失败则不发正式请求",
        "风险",
        "不要因为读不到就无条件重新提交",
        "跨源提交出错时，先查询业务结果再决定重试。",
        "补上来源许可",
      ),
      step(
        "开放来源后，权限照样逐次检查",
        "跨源许可不会替代身份和业务授权。",
        "来源",
        "只放行真实使用的受信前端来源",
        "凭据",
        "按 Cookie 和浏览器规则配置传递",
        "来源、凭据和对象权限三项分别验证。",
        "核对字段契约",
      ),
    ],
  },
  {
    id: "vc-contract",
    title: "字段齐了才好接",
    scene: "vc-contract",
    steps: [
      step(
        "双方依赖要写成明确约定",
        "可解析的结构还要满足字段和类型要求。",
        "字段",
        "清楚标明哪些必需、哪些可空",
        "错误",
        "缺少版本等关键证据时明确报错",
        "把调用方真正依赖的字段写进契约检查。",
        "补齐响应字段",
      ),
      step(
        "先防接口变更伤到调用方",
        "提供方变化应兼容仍在使用的调用者。",
        "检查",
        "保留一组真实请求与响应约定",
        "发布",
        "新增和删除字段分别评估兼容性",
        "删改字段前先跑消费者契约，再安排迁移窗口。",
        "再查业务条件",
      ),
      step(
        "结构对了，再核对含义",
        "时间、金额和归属还需要业务规则。",
        "格式",
        "Schema 检查值能否按约定读取",
        "规则",
        "服务端继续检查业务范围与关系",
        "外部输入在进入业务逻辑前做类型和规则校验。",
        "建立登录状态",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-6",
  title: "本章导读",
  scene: "vc-guide-6",
  isOverview: true,
  steps: [
    step(
      "地址能打开，为什么接口还是接不通",
      "连接、浏览器读取与字段约定要逐层排查。",
      "链路",
      "先确认完整地址真正指向哪个服务。",
      "约定",
      "请求到达后继续核对来源许可、响应结构和业务结果。",
      "跨源读不到结果时先查是否已处理，别盲目重发修改。",
      "拆开完整地址",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-6": [
    {
      label: "一份保存请求在哪层断掉",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            连不上、读不到、字段不对，是三类不同的失败。
          </text>
          <ArtifactWindow
            x={48}
            y={89}
            w={700}
            h={115}
            title="POST /records/7"
            hue="blue"
          >
            <SlotTape
              x={65}
              y={139}
              cells={[
                {
                  text: "主机与监听",
                  sub: "请求去哪儿",
                  w: 220,
                  hue: "yellow",
                },
                {
                  text: "HTTP 与来源",
                  sub: "怎样发出与读取",
                  w: 220,
                  hue: "blue",
                },
                {
                  text: "Schema 与规则",
                  sub: "哪些结果可被使用",
                  w: 220,
                  hue: "sage",
                },
              ]}
            />
          </ArtifactWindow>
          <Card
            x={48}
            y={250}
            w={216}
            h={145}
            title="localhost 指向谁？"
            sub="协议、主机、端口与路径"
            hue="yellow"
            onClick={() => select?.("vc-address")}
          />
          <Card
            x={290}
            y={250}
            w={216}
            h={145}
            title="回执为何在网页里消失？"
            sub="请求预检与响应读取"
            hue="blue"
            onClick={() => select?.("vc-http-cors")}
          />
          <Card
            x={532}
            y={250}
            w={216}
            h={145}
            title="JSON 读懂就能用吗？"
            sub="字段、类型与业务关系"
            hue="sage"
            onClick={() => select?.("vc-contract")}
          />
          <text x={48} y={461} fontSize={14}>
            定位哪一段不成立，再改这一段；不要从报错弹窗一路猜到数据库。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-06",
    title: "06 · 地址、协议与接口契约",
    part: "后端接口与数据安全",
    swatch: "#aec2a1",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Address s={s} />,
      (s) => <Protocol s={s} />,
      (s) => <Contract s={s} />,
    ]),
    ...guides,
  },
};
