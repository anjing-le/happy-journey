import type { ComputerChapterModule } from "../registry";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  DiagramZone,
  StepBadge,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch05.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="同一串 100，为什么有时是 4，有时却是 −4？"
        sub="位模式没有天然含义：位宽、编码和运算规则一起决定答案"
      />
      <ArtifactWindow
        x={54}
        y={106}
        w={692}
        h={91}
        title="三个位置，只能装下八种状态"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={30}
          cells={[
            { text: "无符号：0 … 7", w: 322, hue: "blue" },
            { text: "补码：−4 … 3", w: 322, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="负数怎么和正数共用加法器？"
        sub="5.1 固定位宽、补码与溢出"
        hue="blue"
        onClick={() => select?.("cs-ch05-1")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="1 + 1 的零与进位，分别从哪来？"
        sub="5.2 三路输入、一位全加器"
        hue="yellow"
        onClick={() => select?.("cs-ch05-2")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="为什么 0.1 + 0.2 不总等于 0.3？"
        sub="5.3 有限位与舍入"
        hue="peach"
        onClick={() => select?.("cs-ch05-3")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="32 位里怎样装下 1.5、极小数与 NaN？"
        sub="5.4 IEEE 754 三段位域"
        hue="sage"
        onClick={() => select?.("cs-ch05-4")}
      />
      <Caption y={474}>
        接口不只约定一个 number，还要约定位宽、符号、单位和舍入方式
      </Caption>
    </>
  );
}

function Complement({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="三位补码：算术电路只保留最低三位"
        sub="同一位模式既可按无符号解释，也可按补码解释；加法仍按模 8 进行"
      />
      <ArtifactWindow
        x={54}
        y={110}
        w={692}
        h={156}
        title="八种位模式与两种解释"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={151}
          cells={["000", "001", "010", "011", "100", "101", "110", "111"].map(
            (text, i) => ({
              text,
              sub: `无符号 ${i}`,
              w: 80,
              hue: i === 3 || i === 4 ? "yellow" : "paper",
            }),
          )}
        />
        <SlotTape
          x={78}
          y={229}
          cellH={25}
          cells={[0, 1, 2, 3, -4, -3, -2, -1].map((v) => ({
            text: `${v}`,
            w: 80,
            hue: v < 0 ? "peach" : "sage",
          }))}
        />
      </ArtifactWindow>
      {step === 0 ? (
        <>
          <Caption y={287}>
            下排按补码解释：最高位权重为 −4，其余两位分别为 +2、+1
          </Caption>
          <SlotTape
            x={180}
            y={331}
            cells={[
              { text: "1 × (−4)", w: 145, hue: "peach" },
              { text: "0 × 2", w: 145 },
              { text: "0 × 1", w: 145 },
            ]}
          />
          <Card
            x={227}
            y={411}
            w={346}
            h={40}
            title="100₂ → −4 + 0 + 0 = −4"
            hue="peach"
          />
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow
            x={104}
            y={302}
            w={592}
            h={115}
            title="011 + 001 → 100"
            hue="peach"
          >
            <SlotTape
              x={129}
              y={352}
              cellH={35}
              cells={[
                { text: "+3", w: 180, hue: "sage" },
                { text: "+1", w: 180, hue: "sage" },
                { text: "结果解释成 −4", w: 182, hue: "peach" },
              ]}
            />
          </ArtifactWindow>
          <VerdictBadge
            x={168}
            y={446}
            ok={false}
            text="两个正数得到负数：有符号范围已经溢出"
          />
        </>
      ) : (
        <>
          <ArtifactWindow
            x={104}
            y={294}
            w={592}
            h={143}
            title="3 − 1，改写成 3 + (−1)"
            hue="sage"
          >
            <SlotTape
              x={128}
              y={344}
              cellH={35}
              cells={[
                { text: "001 取反 → 110", w: 180, hue: "blue" },
                { text: "再加 1 → 111", w: 180, hue: "yellow" },
                { text: "111 即 −1", w: 184, hue: "peach" },
              ]}
            />
            <Caption y={415}>
              011 + 111 = 1 010；丢弃最高进位，保留 010 = 2
            </Caption>
          </ArtifactWindow>
          <Caption y={474}>
            减法复用加法通路；有无进位，不能单独判定有符号溢出
          </Caption>
        </>
      )}
    </>
  );
}

function FullAdder({ step }: { step: number }) {
  const a = step === 0 ? 0 : 1,
    b = 1,
    cin = step === 2 ? 1 : 0;
  const p = a ^ b,
    s = p ^ cin,
    c = (a & b) | (cin & p);
  return (
    <>
      <Heading
        title="一位全加器：奇偶留在本位，满二就向高位进一"
        sub="A、B 与低位进位 Cin 一起参与；三个输入一共八种组合"
      />
      <SlotTape
        x={80}
        y={112}
        cells={[
          { text: `A = ${a}`, w: 213, hue: "blue" },
          { text: `B = ${b}`, w: 213, hue: "yellow" },
          { text: `Cin = ${cin}`, w: 214, hue: "peach" },
        ]}
      />
      <Arrow
        points={[
          [187, 158],
          [187, 221],
        ]}
      />
      <Arrow
        points={[
          [613, 158],
          [613, 221],
        ]}
      />
      <Card
        x={73}
        y={225}
        w={280}
        h={70}
        title={`p = A XOR B = ${p}`}
        sub="输入不同，p 为 1"
        hue="blue"
      />
      <Card
        x={447}
        y={225}
        w={280}
        h={70}
        title={`(A AND B) OR (Cin AND p) = ${c}`}
        sub="至少两路为 1 就产生进位"
        hue="yellow"
      />
      <Arrow
        points={[
          [213, 299],
          [213, 367],
        ]}
      />
      <Arrow
        points={[
          [587, 299],
          [587, 367],
        ]}
      />
      <Card
        x={73}
        y={371}
        w={280}
        h={61}
        title={`S = p XOR Cin = ${s}`}
        sub="写入当前位"
        hue="sage"
      />
      <Card
        x={447}
        y={371}
        w={280}
        h={61}
        title={`Cout = ${c}`}
        sub="接到下一位 Cin"
        hue="peach"
      />
      <Caption
        y={474}
      >{`${a} + ${b} + ${cin} = ${c}${s}₂；结果的高位和低位不能漏掉任何一边`}</Caption>
    </>
  );
}

function Precision({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          step === 2
            ? "金额先统一单位，再决定在哪里舍入"
            : "0.1 的二进制展开，不会在有限格子里停下"
        }
        sub={
          step === 2
            ? "换表示能解决一类误差，但除法分摊仍需要明确规则"
            : "二进制分母必须是 2 的幂，十分之一只能保存为附近的可表示值"
        }
      />
      {step === 0 ? (
        <>
          <ArtifactWindow
            x={54}
            y={116}
            w={692}
            h={168}
            title="0.1₁₀ = 0.00011001100110011…₂"
            hue="blue"
          >
            <SlotTape
              x={78}
              y={170}
              cellH={43}
              cells={"0001100110011001".split("").map((text, i) => ({
                text,
                w: 40,
                hue: i >= 12 ? "yellow" : "blue",
              }))}
            />
            <Caption y={258}>
              从左到右权重依次是 2⁻¹、2⁻²、2⁻³ …，末尾的 0011 继续循环
            </Caption>
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 288],
              [400, 335],
            ]}
            label="位数用完"
          />
          <Card
            x={139}
            y={341}
            w={522}
            h={76}
            title="只能选邻近的有限位模式"
            sub="舍入改变的是存下的值，不只是屏幕上的小数位数"
            hue="yellow"
          />
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow
            x={54}
            y={117}
            w={692}
            h={142}
            title="binary64 · 一次表达式的结果"
            hue="peach"
          >
            <Caption y={179}>0.1 + 0.2 → 0.30000000000000004</Caption>
            <Caption y={222}>
              两个输入先被近似表示，加法结果还要再舍入一次
            </Caption>
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 263],
              [400, 309],
            ]}
          />
          <ArtifactWindow
            x={105}
            y={315}
            w={590}
            h={119}
            title="比较规则要跟着量级与业务误差走"
            hue="yellow"
          >
            <SlotTape
              x={129}
              y={368}
              cells={[
                { text: "接近零：绝对容差", w: 270, hue: "yellow" },
                { text: "大数：考虑相对容差", w: 272, hue: "blue" },
              ]}
            />
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow
            x={54}
            y={115}
            w={692}
            h={123}
            title="统一为整数分"
            hue="sage"
          >
            <SlotTape
              x={78}
              y={170}
              cells={[
                { text: "0.10 元 → 10 分", w: 214, hue: "blue" },
                { text: "0.20 元 → 20 分", w: 214, hue: "blue" },
                { text: "合计 30 分", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 242],
              [400, 296],
            ]}
            label="再遇到分摊"
          />
          <ArtifactWindow
            x={105}
            y={302}
            w={590}
            h={123}
            title="100 分分给三份，余下的 1 分必须有归属"
            hue="yellow"
          >
            <SlotTape
              x={129}
              y={355}
              cells={[
                { text: "33 分", w: 180 },
                { text: "33 分", w: 180 },
                { text: "34 分", w: 182, hue: "yellow" },
              ]}
            />
            <Caption y={412}>
              统一单位后精确计数；按规则分配余数，保证总和仍是 100 分
            </Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>
        数值范围、舍入时机和比较尺度，是接口契约的一部分
      </Caption>
    </>
  );
}

function Ieee({ step }: { step: number }) {
  const exponent =
    step === 0 ? "01111111" : step === 1 ? "00000000" : "11111111";
  const fraction = step === 0 ? "1" + "0".repeat(22) : "0".repeat(22) + "1";
  return (
    <>
      <Heading
        title="binary32：符号 1 位、指数 8 位、小数域 23 位"
        sub="先判断指数属于哪一类，再决定是否存在隐含首位 1"
      />
      <Caption x={90} y={117}>
        31
      </Caption>
      <Caption x={180} y={117}>
        30 … 23
      </Caption>
      <Caption x={490} y={117}>
        22 … 0
      </Caption>
      <SlotTape
        x={80}
        y={138}
        cellH={49}
        cells={("0" + exponent + fraction).split("").map((text, i) => ({
          text,
          w: 20,
          hue: i === 0 ? "peach" : i < 9 ? "yellow" : "blue",
        }))}
      />
      <BudgetBar
        x={80}
        y={229}
        w={640}
        h={34}
        segments={[
          { label: "", ratio: 100 / 32, hue: "peach" },
          { label: "指数", ratio: 25, hue: "yellow" },
          { label: "小数域 · 23 位", ratio: 2300 / 32, hue: "blue" },
        ]}
      />
      <ArtifactWindow
        x={80}
        y={308}
        w={640}
        h={126}
        title={
          step === 0
            ? "正规数 · 1.5"
            : step === 1
              ? "最小正次正规数"
              : "特殊数 · NaN"
        }
        hue={step === 0 ? "sage" : step === 1 ? "yellow" : "peach"}
      >
        <Caption y={366}>
          {step === 0
            ? "(−1)⁰ × 2^(127−127) × 1.1₂ = 1.5"
            : step === 1
              ? "指数取 −126，首位改为 0：2⁻¹²⁶ × 2⁻²³ = 2⁻¹⁴⁹"
              : "指数全 1 且小数域非零 → NaN"}
        </Caption>
        <Caption y={410}>
          {step === 0
            ? "小数域只存 .1，前面的 1 由正规数规则补上"
            : step === 1
              ? "指数和小数域都全零时，得到带符号的零"
              : "把小数域改成全零 → 无穷；符号位区分 +∞ 与 −∞"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        位域顺序不等于内存字节序；传输 binary32 时还要约定字节序
      </Caption>
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch05-guide": [
    {
      label: "数据表示的四个问题入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch05-1": [
    { label: "三位模式与补码解释", render: () => <Complement step={0} /> },
    { label: "正数相加超出有符号范围", render: () => <Complement step={1} /> },
    {
      label: "取反加一把减法接到同一加法通路",
      render: () => <Complement step={2} />,
    },
  ],
  "cs-ch05-2": [
    {
      label: "全加器零一零输入的和与进位",
      render: () => <FullAdder step={0} />,
    },
    { label: "全加器一一零输入产生进位", render: () => <FullAdder step={1} /> },
    { label: "全加器带入低位进位", render: () => <FullAdder step={2} /> },
  ],
  "cs-ch05-3": [
    { label: "十分之一的无限二进制小数", render: () => <Precision step={0} /> },
    {
      label: "binary64加法舍入与比较尺度",
      render: () => <Precision step={1} />,
    },
    { label: "金额整数单位与余数分配", render: () => <Precision step={2} /> },
  ],
  "cs-ch05-4": [
    { label: "1.5的32个真实IEEE754位", render: () => <Ieee step={0} /> },
    { label: "最小次正规数的位域解释", render: () => <Ieee step={1} /> },
    { label: "全一指数区分无穷和NaN", render: () => <Ieee step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs05">
        <style>{`.golden-cs05 path[marker-end]{filter:none}.golden-cs05 text[font-size="10.5"],.golden-cs05 text[font-size="10.8"],.golden-cs05 text[font-size="11"],.golden-cs05 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
