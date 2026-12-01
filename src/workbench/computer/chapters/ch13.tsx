import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch13.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>GET /photo：一层一层套上交付信息</H><B x={80} y={95} w={640} h={64} fill={C.blue}>HTTP：GET /photo HTTP/1.1 · Host: example.com</B>{s > 0 && <><B x={80} y={195} w={190} h={64} fill={C.yellow}>TCP 20 B</B><B x={270} y={195} w={450} h={64} fill={C.blue}>HTTP 字节流的一段</B><A points={[[400, 159], [400, 185]]}/></>}{s === 2 && <><B x={80} y={295} w={110} h={64} fill={C.red}>MAC 14 B</B><B x={190} y={295} w={100} h={64} fill={C.green}>IP 20 B</B><B x={290} y={295} w={100} h={64} fill={C.yellow}>TCP 20 B</B><B x={390} y={295} w={330} h={64} fill={C.blue}>HTTP payload</B><A points={[[400, 259], [400, 285]]}/></>}<Note>抓包从外向内解码；应用消息边界不会自动成为 TCP 段边界</Note></>;
    if (q === 1)
        return <><H>报文头：每个字段回答一个交付问题</H><T x={400} y={85}>不带选项的 IPv4 与 TCP 基本头</T><Row x={70} y={135} values={s === 0 ? ['源端口 51514', '目的端口 443', 'SEQ 1001', 'ACK 5001'] : s === 1 ? ['src 10.0.0.8', 'dst 203.0.113.9', 'TTL 64', '协议 6 = TCP'] : ['dst MAC 网关', 'src MAC 本机', '类型 0x0800', 'FCS 检错']} w={165} active={[s]}/><B x={120} y={285} w={560} h={95} fill={[C.yellow, C.green, C.blue][s]}/><T x={400} y={320}>{['端口定位应用，序号标记字节位置', 'IP 地址定位端点，TTL 限制转发寿命', 'MAC 只管本跳邻居，过路由器重新封装'][s]}</T><T x={400} y={353} size={12}>0 … 15 位 | 16 … 31 位；按协议字段宽度解释字节</T><Note>排查错投先核对五元组，再看序号、标志和当前跳的链路地址</Note></>;
    if (q === 2)
        return <><H>路由器剥掉本跳帧，再为下一跳重新封装</H><B x={70} y={120} w={190} h={85} fill={C.blue}>主机 A：10.0.0.8</B><B x={310} y={120} w={180} h={85} fill={C.yellow}>路由器 R</B><B x={540} y={120} w={190} h={85} fill={C.green}>主机 B：203.0.113.9</B><A points={[[260, 163], [300, 163]]}/><A points={[[490, 163], [530, 163]]}/><Row x={80} y={290} values={s === 0 ? ['MAC A → R', 'IP A → B', 'TTL 64'] : s === 1 ? ['丢弃旧 MAC 头', '查路由表', 'TTL 63'] : ['MAC R → B', 'IP A → B', 'TTL 63']} w={213} active={[s]}/><T x={400} y={400}>普通转发时 TCP 字节不变；IPv4 头校验和随 TTL 更新</T><Note>跨网段时先 ARP 找网关 MAC，不会直接 ARP 远端服务器</Note></>;
    return <><H>MTU 1,500 B：TCP 先把长字节流切段</H><T x={400} y={95}>无选项 IPv4 20 B + TCP 20 B → MSS 1,460 B</T><B x={90} y={140} w={620} h={60} fill={C.blue}>应用连续写入 4,000 B</B>{s > 0 && <><A points={[[400, 200], [400, 255]]}/><Row x={70} y={265} values={['1,460 B', '1,460 B', '1,080 B']} w={220} active={s === 2 ? [2] : [0, 1, 2]}/></>}{s === 2 && <T x={400} y={375}>链路 MTU 更小时，通过 PMTUD 调整有效包长</T>}<Note>大请求卡住而小包正常时，检查路径 MTU 与 ICMP 过滤</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'从应用字节一路包到帧'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
