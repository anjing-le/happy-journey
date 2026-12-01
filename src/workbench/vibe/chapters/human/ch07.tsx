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

function Login({ s }: { s: number }) {
  const [valid, setValid] = useState(s !== 2);
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        密码只在认证那一步，后续请求靠会话继续认人
      </text>
      <Card x={48} y={84} w={225} h={61} title="浏览器" hue="blue" />
      <Card x={522} y={84} w={226} h={61} title="身份与会话服务" hue="sage" />
      <Arrow
        points={[
          [163, 174],
          [628, 174],
        ]}
        label="① 提交身份材料"
      />
      <Arrow
        points={[
          [628, 231],
          [163, 231],
        ]}
        label="② Set-Cookie: sid=…; Secure; HttpOnly"
      />
      {s > 0 ? (
        <>
          <Arrow
            points={[
              [163, 288],
              [628, 288],
            ]}
            label="③ 后续请求携带 sid"
          />
          <ArtifactWindow
            x={398}
            y={323}
            w={350}
            h={102}
            title="会话状态表"
            hue={valid ? "sage" : "peach"}
          >
            <SlotTape
              x={415}
              y={368}
              cellH={36}
              cells={[
                { text: "sid-7", w: 100, hue: "blue" },
                {
                  text: valid ? "user-7 · 有效" : "已过期 / 已撤销",
                  w: 215,
                  hue: valid ? "sage" : "peach",
                },
              ]}
            />
          </ArtifactWindow>
          <foreignObject x={48} y={340} width={314} height={98}>
            <div className="vc-lab">
              <label>
                <input
                  type="checkbox"
                  checked={valid}
                  onChange={(e) => setValid(e.target.checked)}
                />{" "}
                会话仍有效
              </label>
              <p style={{ marginTop: 17 }}>
                {valid
                  ? "身份成立，继续查本次对象权限。"
                  : "返回 401，保留草稿后引导重新登录。"}
              </p>
            </div>
          </foreignObject>
        </>
      ) : (
        <>
          <DiagramZone
            x={48}
            y={295}
            w={700}
            h={125}
            title="后续状态怎么留下"
            hue="yellow"
          >
            <SlotTape
              x={65}
              y={341}
              cells={[
                { text: "浏览器持有临时标识", w: 330, hue: "blue" },
                { text: "服务端关联用户与有效期", w: 330, hue: "sage" },
              ]}
            />
            <text x={66} y={405} fontSize={13}>
              Cookie 的 Domain、Path、SameSite 与传输策略共同影响携带范围。
            </text>
          </DiagramZone>
        </>
      )}
      <text x={48} y={469} fontSize={14}>
        退出和撤销必须让后续请求失效；隐藏页面入口并不会撤销会话。
      </text>
    </>
  );
}

function Permissions({ s }: { s: number }) {
  const [admin, setAdmin] = useState(false),
    [paid, setPaid] = useState(false),
    [quota, setQuota] = useState(true);
  const [attempt, setAttempt] = useState("");
  const other = admin;
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        同一个 user-7，能看见入口不等于能改任何对象
      </text>
      <SlotTape
        x={48}
        y={89}
        cells={[
          { text: "身份 user-7", sub: "已认证主体", w: 232, hue: "blue" },
          {
            text: admin ? "管理员" : "普通成员",
            sub: "当前获授角色",
            w: 232,
            hue: "yellow",
          },
          {
            text: paid ? "有导出权益" : "无导出权益",
            sub: quota ? "剩余 1 次" : "剩余 0 次",
            w: 236,
            hue: paid && quota ? "sage" : "peach",
          },
        ]}
      />
      <ArtifactWindow
        x={48}
        y={193}
        w={700}
        h={167}
        title="服务端逐项判断"
        hue="sage"
      >
        <foreignObject x={65} y={237} width={666} height={104}>
          <div className="vc-lab">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 18,
              }}
            >
              <section>
                <strong>自己的记录 #7</strong>
                <p style={{ marginTop: 8 }}>owner_id = user-7</p>
                <p>✓ 可修改</p>
              </section>
              <section>
                <strong>他人的记录 #9</strong>
                <p style={{ marginTop: 8 }}>owner_id = user-9</p>
                <p>{other ? "✓ 获授跨对象管理权" : "✕ 越权修改，拒绝"}</p>
              </section>
              <section>
                <strong>导出记录</strong>
                <p style={{ marginTop: 8 }}>
                  {paid ? "权益通过" : "权益缺失"} ·{" "}
                  {quota ? "额度充足" : "额度耗尽"}
                </p>
                <p>{paid && quota ? "✓ 可以发起" : "✕ 条件未满足"}</p>
              </section>
            </div>
          </div>
        </foreignObject>
      </ArtifactWindow>
      <foreignObject x={48} y={389} width={700} height={84}>
        <div className="vc-lab">
          <div className="vc-controls">
            <label>
              <input
                type="checkbox"
                checked={admin}
                onChange={(e) => setAdmin(e.target.checked)}
              />{" "}
              获授管理员
            </label>
            {s === 2 && (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={paid}
                    onChange={(e) => setPaid(e.target.checked)}
                  />{" "}
                  已购买导出
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={quota}
                    onChange={(e) => setQuota(e.target.checked)}
                  />{" "}
                  仍有额度
                </label>
              </>
            )}
            {s === 1 && (
              <button
                onClick={() =>
                  setAttempt(
                    other
                      ? "请求允许：具备跨对象管理授权"
                      : "403：对象不属于当前用户",
                  )
                }
              >
                直接请求修改 #9
              </button>
            )}
          </div>
          <p role="status" style={{ marginTop: 13 }}>
            {attempt ||
              "主体、对象、动作、权益与额度分别判断，拒绝原因也分别表达。"}
          </p>
        </div>
      </foreignObject>
    </>
  );
}

function Secrets({ s }: { s: number }) {
  const [quantity, setQuantity] = useState("-1");
  const accepted =
    /^\d+$/.test(quantity) && Number(quantity) >= 1 && Number(quantity) <= 8;
  return (
    <>
      <text x={48} y={48} fontSize={21} fontWeight={750}>
        {s === 0
          ? "构建进 bundle 的配置，访问者都能读"
          : "可信边界要放在真正执行规则的一侧"}
      </text>
      <ArtifactWindow
        x={48}
        y={80}
        w={304}
        h={307}
        title="公开客户端"
        badge="任何人可检查"
        hue={s === 0 ? "peach" : "blue"}
      >
        <SlotTape
          x={65}
          y={137}
          cells={[
            {
              text: s === 0 ? "SERVICE_KEY = …" : "API_BASE = /api",
              sub: s === 0 ? "密钥进入了公开产物" : "仅公开调用入口",
              w: 270,
              hue: s === 0 ? "peach" : "blue",
            },
          ]}
        />
        <text x={65} y={248} fontSize={14}>
          页面按钮和输入校验都能绕过
        </text>
        <text x={65} y={302} fontSize={14}>
          用户可以重新构造请求参数
        </text>
        <text x={65} y={356} fontSize={13}>
          压缩或混淆代码都不能把秘密藏住
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [365, 227],
          [430, 227],
        ]}
        label="不信任输入"
      />
      <ArtifactWindow
        x={444}
        y={80}
        w={304}
        h={307}
        title="受信服务端"
        hue="sage"
      >
        <SlotTape
          x={461}
          y={137}
          cells={[
            {
              text: "受控秘密配置",
              sub: "服务进程读取，浏览器拿不到",
              w: 270,
              hue: "sage",
            },
          ]}
        />
        <text x={461} y={248} fontSize={14}>
          认证 → 对象权限 → 范围校验
        </text>
        <text x={461} y={302} fontSize={14}>
          {s === 2
            ? accepted
              ? "quantity 通过范围检查"
              : "quantity 非法，禁止执行"
            : "只开放完成任务必需的有限能力"}
        </text>
        <text x={461} y={356} fontSize={13}>
          审计记动作与结果，不记秘密正文
        </text>
      </ArtifactWindow>
      {s === 2 ? (
        <foreignObject x={48} y={417} width={700} height={57}>
          <div className="vc-lab">
            <div className="vc-controls">
              <label style={{ display: "flex", alignItems: "center", gap: 12 }}>
                篡改 quantity
                <input
                  aria-label="篡改数量"
                  style={{ width: 100 }}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </label>
              <span>
                {accepted ? "✓ 1～8 的整数" : "✕ 非法输入在执行侧被拒绝"}
              </span>
            </div>
          </div>
        </foreignObject>
      ) : (
        <VerdictBadge
          x={48}
          y={431}
          ok={s !== 0}
          text={
            s === 0
              ? "进入客户端的密钥要吊销轮换，删代码不够"
              : "后端按最小能力代理调用，密钥不交给用户"
          }
        />
      )}
    </>
  );
}
const lessons: Lesson[] = [
  {
    id: "vc-login",
    title: "登录后怎样续认",
    scene: "vc-login",
    steps: [
      step(
        "先认出人，再建立后续关联",
        "认证通过后，应用保存后续可检查的登录状态。",
        "认证",
        "核验密码、验证码或身份提供方结果",
        "会话",
        "将临时标识关联到已知用户",
        "会话标识设置合适的作用域、有效期与传输保护。",
        "带上会话标识",
      ),
      step(
        "每个请求都重新检查状态",
        "后续请求按规则携带标识，服务端判断是否仍有效。",
        "传递",
        "域、路径和浏览器策略影响 Cookie",
        "服务端",
        "检查过期、撤销以及主体是否有效",
        "排查反复掉登录时，先核对标识传递与会话有效期。",
        "让会话过期",
      ),
      step(
        "过期后把恢复路径讲明白",
        "重新认证要能回到用户刚才的任务。",
        "反馈",
        "区分凭据错误和登录状态到期",
        "恢复",
        "保留可安全恢复的操作上下文",
        "登录过期时保存可恢复草稿，认证后再确认提交。",
        "检查对象归属",
      ),
    ],
  },
  {
    id: "vc-permission",
    title: "我能改谁的记录",
    scene: "vc-permission",
    steps: [
      step(
        "登录之后仍要检查操作范围",
        "权限判断必须包含具体对象。",
        "主体",
        "先确认本次请求来自哪个用户",
        "对象",
        "核对记录归属和允许执行的动作",
        "每次敏感请求都在服务端检查主体、对象与动作。",
        "绕过隐藏按钮",
      ),
      step(
        "把权限放在真正执行的一侧",
        "页面入口只负责表达当前可用动作。",
        "校验",
        "服务端用稳定身份与对象标识判断",
        "拒绝",
        "越权请求不能进入真实变更阶段",
        "接口测试加入修改他人对象的拒绝用例。",
        "继续核对权益",
      ),
      step(
        "套餐和额度是另一层条件",
        "角色允许访问，还可能缺少对应功能权益。",
        "权益",
        "当前方案允许使用哪些能力",
        "额度",
        "本次动作是否还有足够资源",
        "权限、权益与额度独立建模，给用户准确的拒绝原因。",
        "把秘密留在后端",
      ),
    ],
  },
  {
    id: "vc-trust",
    title: "客户端信任边界",
    scene: "vc-trust",
    steps: [
      step(
        "浏览器不是秘密保险箱",
        "交给客户端的代码和配置可以被读取。",
        "位置",
        "服务密钥留在服务端受控配置",
        "泄露",
        "已泄露密钥需要吊销轮换",
        "检查客户端产物和仓库历史，发现密钥泄露立即轮换。",
        "建立受信边界",
      ),
      step(
        "用有限接口代替交出密钥",
        "后端只开放完成任务必需的能力。",
        "限制",
        "校验输入、身份和具体目标",
        "记录",
        "保留必要审计字段，不记录秘密正文",
        "按最小能力设计代理接口，并限制可调用的操作范围。",
        "篡改输入再提交",
      ),
      step(
        "所有外部数据都先过规则",
        "接口不能假设请求一定经过了你的页面。",
        "输入",
        "格式、范围和跨字段关系分别检查",
        "文件",
        "类型、大小与安全检查在接收侧重做",
        "服务端拒绝用例覆盖负数、空值、越权对象与异常文件。",
        "看看数据落地",
      ),
    ],
  },
];

const guide: Lesson = {
  id: "vc-guide-7",
  title: "本章导读",
  scene: "vc-guide-7",
  isOverview: true,
  steps: [
    step(
      "已经登录，为什么仍不能改那条记录",
      "认出请求者之后，还要判断对象和动作范围。",
      "身份",
      "会话提供主体，过期与撤销持续生效。",
      "执行",
      "权限和输入校验必须在受信一侧重新落实。",
      "每个敏感接口都加入越权对象与篡改参数的拒绝用例。",
      "建立会话关联",
    ),
  ],
};
const guides: VibePages = {
  "vc-guide-7": [
    {
      label: "身份成立以后还需要哪些检查",
      render: (_p, select) => (
        <>
          <text x={48} y={48} fontSize={21} fontWeight={750}>
            拿着自己的通行证，不等于能打开别人的柜子。
          </text>
          <SlotTape
            x={48}
            y={108}
            cells={[
              { text: "user-7", sub: "先知道你是谁", w: 232, hue: "blue" },
              { text: "record-9", sub: "再查对象属于谁", w: 232, hue: "peach" },
              { text: "update", sub: "最后判断这个动作", w: 236, hue: "sage" },
            ]}
          />
          <Card
            x={48}
            y={235}
            w={216}
            h={150}
            title="下一次请求怎样认人？"
            sub="会话、Cookie 与有效期"
            hue="blue"
            onClick={() => select?.("vc-login")}
          />
          <Card
            x={290}
            y={235}
            w={216}
            h={150}
            title="认出人就能改吗？"
            sub="归属、角色、权益与额度"
            hue="yellow"
            onClick={() => select?.("vc-permission")}
          />
          <Card
            x={532}
            y={235}
            w={216}
            h={150}
            title="按钮藏起来就安全了？"
            sub="受信校验与秘密配置"
            hue="sage"
            onClick={() => select?.("vc-trust")}
          />
          <text x={48} y={461} fontSize={14}>
            前端表达可用动作；执行端决定请求究竟能不能生效。
          </text>
        </>
      ),
    },
  ],
};
export const chapter: VibeChapter = {
  chapter: {
    id: "vc-human-07",
    title: "07 · 身份、权限与输入边界",
    part: "后端接口与数据安全",
    swatch: "#aec2a1",
    lessons: [guide, ...lessons],
  },
  pages: {
    ...bind(lessons, [
      (s) => <Login s={s} />,
      (s) => <Permissions s={s} />,
      (s) => <Secrets s={s} />,
    ]),
    ...guides,
  },
};
