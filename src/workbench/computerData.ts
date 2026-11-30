import type { TrackJourneyConfig } from './types';

export const computerJourney: TrackJourneyConfig = {
  id: 'computer',
  name: '图解计算机基础',
  theme: {
    accent: '#78aed3',
    accentSoft: '#e4eff7',
    accentMid: '#abd0ea',
    accentInk: '#234763',
    tabFill: '#bdd7eb',
    tabRest: 'rgba(155, 190, 219, 0.16)',
  },
  chapters: [
    {
      id: 'scale',
      title: '规模直觉',
      swatch: '#f3d478',
      lessons: [
        {
          id: 'big-o',
          title: '大 O 表示法',
          scene: 'big-o',
          steps: [
            {
              anchor: '输入翻倍',
              title: '不看单次耗时，看膨胀速度',
              lead: '大 O 衡量的是：数据规模 n 变大时，计算步数按什么轨迹涨。',
              points: [
                { label: '忽略常数', text: '机器新旧只差几毫秒，改变不了曲线形态' },
                { label: '盯住增速', text: 'n 很小时大家都快，n 翻倍后高阶算法会瞬间失控' },
              ],
              bars: [
                { label: 'O(1)', valueText: '1', ratio: 8 },
                { label: 'O(log n)', valueText: '1', ratio: 8 },
                { label: 'O(n)', valueText: '2', ratio: 16 },
                { label: 'O(n²)', valueText: '4', ratio: 30, active: true },
              ],
            },
            {
              anchor: '再翻一倍',
              title: '规模翻倍，差距第一次显形',
              lead: '输入只从 2 翻到 4，平方级已经从 4 步飙到 16 步。',
              points: [
                { label: '温和增长', text: 'O(1)、O(log n)、O(n) 步数仍在个位数区间' },
                { label: '四倍放大', text: '规模每 ×2，O(n²) 的工作量都会 ×4' },
              ],
              bars: [
                { label: 'O(1)', valueText: '1', ratio: 6 },
                { label: 'O(log n)', valueText: '2', ratio: 12 },
                { label: 'O(n)', valueText: '4', ratio: 25 },
                { label: 'O(n²)', valueText: '16', ratio: 72, active: true },
              ],
            },
            {
              anchor: '四种阶对比',
              title: '再翻一倍，平方级直接堆成高墙',
              lead: 'n = 8 时最右侧已堆出 64 块，这就是接口在数据量上涨后突然卡死的根源。',
              points: [
                { label: 'O(1) 常数', text: '按编号下标或哈希表直取，永远 1 步' },
                { label: 'O(log n) 折半', text: '有序序列二分查找，100 万条也只需砍 20 刀' },
                { label: 'O(n²) 嵌套', text: '双层循环两两比对，线上大表严禁裸跑' },
              ],
              takeaway: '选型底线：数据量可能过千时，先用哈希表或排序折半换掉双层嵌套循环。',
              code: '// O(1) 直取 vs O(n²) 嵌套\nconst hit = map.get(id);\nfor (a of xs) for (b of xs) fn(a, b);',
              bars: [
                { label: 'O(1)', valueText: '1', ratio: 4 },
                { label: 'O(log n)', valueText: '3', ratio: 12 },
                { label: 'O(n)', valueText: '8', ratio: 28 },
                { label: 'O(n²)', valueText: '64', ratio: 100, active: true },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'flow',
      title: '系统流转',
      swatch: '#a6c8a3',
      lessons: [
        {
          id: 'request-journey',
          title: '一次请求的旅程',
          scene: 'request-journey',
          steps: [
            {
              anchor: '寻址与握手',
              title: '出发前：域名还不是机器坐标',
              lead: '按下回车后，浏览器必须先问清 IP 并立起加密通道，业务请求才能发出去。',
              animated: false,
              points: [
                { label: '域名寻址', text: '网络层只认数字 IP，需先向 DNS 查询目标坐标' },
                { label: '安全通道', text: '与边缘网关完成 TCP/TLS 握手后，后续请求可复用连接' },
              ],
            },
            {
              anchor: '定位慢瓶颈',
              title: '寻址与网关转发都在毫秒级完成',
              lead: '就近命中 DNS 与边缘网关时，网络前半程通常只花三四十毫秒。',
              animated: true,
              points: [
                { label: 'DNS 解析', text: '约 14 ms 换回网关入口 IP，结果会被本地缓存' },
                { label: 'TLS 握手', text: '约 24 ms 协商密钥，网关挑一台健康应用节点转交' },
              ],
              bars: [
                { label: 'DNS 寻址', valueText: '14 ms', ratio: 14 },
                { label: 'TLS 握手', valueText: '24 ms', ratio: 24, active: true },
                { label: '应用逻辑', valueText: '18 ms', ratio: 18 },
              ],
            },
            {
              anchor: '下一节：缓存',
              title: '整趟旅程大半时间花在磁盘数据库',
              lead: '总耗时 198 ms 里，单是数据库磁盘检索就占了 130 ms。',
              animated: true,
              points: [
                { label: '内存极快', text: '应用服务纯内存计算只花了 18 ms' },
                { label: '磁盘最重', text: '索引扫描、过滤与拼装落盘数据是天然慢瓶颈' },
              ],
              takeaway: '调优铁律：先看耗时分布条里哪一段最长，十有八九要先治数据库读写。',
              bars: [
                { label: '网络往返', valueText: '50 ms', ratio: 26 },
                { label: '应用计算', valueText: '18 ms', ratio: 12 },
                { label: '数据库读取', valueText: '130 ms', ratio: 88, active: true },
              ],
            },
          ],
        },
        {
          id: 'cache-leap',
          title: '缓存为什么快两个量级',
          scene: 'cache-leap',
          steps: [
            {
              anchor: '加前置内存',
              title: '痛点：千人同问把磁盘队列堵满',
              lead: '同一份热门数据每秒被查上千次，全穿透到磁盘数据库会拖垮整条链路。',
              animated: true,
              points: [
                { label: '重复劳动', text: '95% 的请求其实在索要完全相同的热门结果' },
                { label: '队列雪崩', text: '磁盘并发度有限，负载飙到 96% 后所有请求一起排队' },
              ],
              bars: [
                { label: '直查数据库', valueText: '145 ms', ratio: 95, active: true },
                { label: '磁盘负载', valueText: '96%', ratio: 96 },
              ],
            },
            {
              anchor: '命中与回源',
              title: '解法：在必经之路上挡一层内存缓存',
              lead: '把刚查出的热门结果存一份在内存里，寻址速度直接比磁盘快两个数量级。',
              animated: true,
              points: [
                { label: '命中折返', text: '95% 流量在内存层 2 ms 内直接拿走答案，数据库降回 7% 空闲' },
                { label: '冷数据回源', text: '首次未命中时查一次库并顺手回填（Cache-Aside）' },
              ],
              code: 'const hit = await cache.get(key);\nif (hit) return hit;\nconst row = await db.query(key);\nawait cache.set(key, row, { ttl: 60 });',
              bars: [
                { label: '缓存命中响应', valueText: '8 ms', ratio: 9, active: true },
                { label: '数据库负载', valueText: '7%', ratio: 10 },
              ],
            },
            {
              anchor: '回到首课',
              title: '代价：用短暂旧数据窗口换百倍吞吐',
              lead: '天下没有白来的加速——引入缓存唯独要管好“底层改了、缓存还没变”的窗口。',
              animated: false,
              points: [
                { label: 'TTL 过期', text: '设合理过期时间兜底，允许短暂读到几秒前的旧值' },
                { label: '写后失效', text: '更新数据库后主动删缓存键，避免长期脏读' },
              ],
              takeaway: '架构取舍：读多写少用缓存收益极高；强一致扣款账本绝不能直接信缓存余额。',
              bars: [
                { label: '吞吐提速收益', valueText: '≈ 20×', ratio: 92, active: true },
                { label: '一致性窗口', valueText: 'TTL 内', ratio: 26 },
              ],
            },
          ],
        },
      ],
    },
  ],
};
