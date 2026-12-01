import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch16.data.json';
import { IsoPrism } from '../shared';
function Service({ x, y, title, tone = 'accent', height = 1.5 }: {
    x: number;
    y: number;
    title: string;
    tone?: import('../shared').Tone;
    height?: number;
}) { return <g><IsoPrism x={0} y={0} dx={2.3} dy={1.7} dz={height} originX={x} originY={y} unit={25} tone={tone}/><T x={x + 6} y={y + 56} size={13}>{title}</T></g>; }
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>查 www.example.com：递归器替客户端沿委派走</H><B x={70} y={110} w={180} fill={C.blue}>客户端</B><B x={310} y={110} w={180} fill={C.green}>递归解析器</B><A points={[[250, 132], [300, 132]]}/>{['根：问 .com', 'com：问 example.com', '权威：A = 203.0.113.9'].slice(0, s + 1).map((v, i) => <g key={v}><B x={440} y={210 + i * 77} w={290} fill={i === s ? C.yellow : C.paper}>{v}</B><A points={[[400, 154], [400, 232 + i * 77], [430, 232 + i * 77]]}/></g>)}{s === 2 && <><B x={70} y={330} w={240} fill={C.blue}>缓存 A 记录 · TTL 300 s</B><A points={[[440, 386], [190, 386], [190, 374]]}/></>}<Note>递归器缓存到 TTL 到期；排障分别查询递归结果与权威记录</Note></>;
    if (q === 1)
        return <><H>TLS 1.3：先验证身份，再使用会话密钥</H><T x={150} y={90}>浏览器</T><T x={650} y={90}>服务器</T><line x1={150} y1={110} x2={150} y2={410} stroke={C.ink}/><line x1={650} y1={110} x2={650} y2={410} stroke={C.ink}/><A points={[[150, 130], [650, 170]]}/><T x={400} y={120} size={12}>ClientHello：支持算法 + key_share</T>{s > 0 && <><A points={[[650, 220], [150, 260]]}/><T x={400} y={210} size={12}>ServerHello + 证书 + CertificateVerify + Finished</T></>}{s === 2 && <><A points={[[150, 320], [650, 360]]}/><T x={400} y={310} size={12}>客户端校验证书与握手签名，发送 Finished</T><T x={400} y={400}>共享密钥导出 → 对称加密应用数据</T></>}<Note>证书错误先查域名、信任链和时钟；私钥签名验证服务器身份</Note></>;
    if (q === 2)
        return <><H>{['单机到顶：需求超过每秒处理能力', '垂直扩展：更大的机器仍有上限', '水平扩展：入口分流，状态另行安置'][s]}</H><T x={400} y={85}>到达 {s === 0 ? '1,500' : s === 1 ? '3,000' : '3,000'} req/s · {s === 2 ? '3 × 1,200' : '1 × ' + (s === 1 ? '2,400' : '1,000')} req/s 处理能力</T><Row x={70} y={125} values={s === 2 ? ['请求', '请求', '请求'] : ['处理', '等待', '等待', '等待', '等待']} w={s === 2 ? 90 : 95} active={s === 2 ? [0, 1, 2] : [1, 2, 3, 4]} fill={s === 2 ? C.green : C.red}/>{s < 2 ? <><Service x={470} y={s === 0 ? 300 : 320} title={s === 0 ? '4 核 · CPU 100%' : '16 核 · CPU 100%'} height={s === 0 ? 1.5 : 3} tone={s === 0 ? 'peach' : 'yellow'}/><A points={[[305, 210], [430, 285]]}/><T x={400} y={420}>排队每秒增加 {s === 0 ? '500' : '600'} 个请求，尾延迟持续上升</T></> : <><Service x={315} y={300} title="负载均衡" tone="sage"/><Service x={565} y={200} title="应用 A · 1,000/s"/><Service x={565} y={290} title="应用 B · 1,000/s"/><Service x={565} y={380} title="应用 C · 1,000/s"/><A points={[[200, 210], [265, 275]]}/><A points={[[370, 300], [440, 300], [440, 220], [515, 220]]}/><A points={[[440, 300], [515, 320]]}/><A points={[[440, 300], [440, 390], [515, 390]]}/></>}<Note>先去掉本机会话依赖，再扩应用副本；同时核对共享数据库上限</Note></>;
    if (q === 3)
        return <><H>{['应用加三台，数据库仍然被重复读打满', '加入共享缓存，热点读先停在内存', '多级缓存：浏览器与 CDN 先挡住静态内容'][s]}</H><T x={400} y={85}>入口 3,000 req/s；数据库读能力 1,000 req/s</T><Service x={135} y={280} title={s === 2 ? '浏览器 / CDN' : '应用 ×3'} tone="accent"/><Service x={385} y={280} title={s > 0 ? '共享缓存' : '3,000 次读/s'} tone={s > 0 ? 'sage' : 'ghost'}/><Service x={650} y={280} title={s > 0 ? '数据库 300 读/s' : '数据库 过载'} tone={s > 0 ? 'accent' : 'peach'}/><A points={[[190, 290], [335, 290]]}/><A points={[[440, 290], [600, 290]]}/>{s > 0 && <T x={400} y={385}>命中 2,700/s；未命中 300/s 才回源</T>}{s === 2 && <><B x={90} y={145} w={620} fill={C.yellow}>静态资源长缓存 + 版本 URL；动态热点用受控 TTL 与失效策略</B><A points={[[140, 155], [140, 220]]}/></>}<Note>缓存减轻重复读；写入仍以数据库为准，并控制失效与回源风暴</Note></>;
    return <><H>输入网址以后，哪些等待可以被复用</H>{['DNS', 'TCP / TLS', 'HTTP', 'HTML / DOM', 'CSS / 布局'].map((v, i) => <g key={v}><B x={65 + i * 136} y={145} w={124} h={70} fill={i <= s * 2 ? C.green : C.paper}>{v}</B>{i < 4 && <A points={[[190 + i * 136, 180], [198 + i * 136, 180]]}/>}</g>)}<Row x={80} y={320} values={s === 0 ? ['查询域名', '选路与连通', '证书验证'] : s === 1 ? ['连接复用', '缓存命中', '少发请求'] : ['解析 DOM', '样式计算', '布局与绘制']} w={213} active={[0, 1, 2]}/><Note>把 DNS、连接、首字节和渲染分别计时，优化最长的那段等待</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: (i === 3 || i === 4 ? 'iso' : '2d') as 'iso' | '2d', render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'流量来了以后，压力去了哪里'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
