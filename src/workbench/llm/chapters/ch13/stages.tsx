import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageIngest({s,p}:{s:number;p:boolean}){
 return <HUD caption="埋点、Hook 与系统事件互证，采集游标不等于远端交付" metrics={[
  {label:"采集来源",value:["2", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"重复Span",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"缺失当零",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="应用语义" glyph="model" spec={["手动 Entry", "Hook 通知", "补业务目的"][s]} tone="lavender"/>
  <Block x={400} y={270} title="采集进程" glyph="server" spec={["SDK 插桩", "Daemon 游标", "eBPF 事件"][s]} tone="accent"/>
  <Block x={640} y={270} title="事实探针" glyph="cpu" spec={["受支持调用", "原生调用ID", "进程 / 文件 / 网"][s]} tone="accent"/>
  <Block x={160} y={410} title="归一化存储" glyph="db" spec={["去重后的 Span", "半条记录不推进", "保留事实来源"][s]} tone="sage"/>
  <Block x={550} y={410} title="边界核验" glyph="shield" spec={["一套Provider", "后端确认另查", "加密语义有限"][s]} tone="peach"/>
  <Snapshot title="采集游标推进不代表后端已经确认收到" kind="queue" fields={["原生调用", "配对记录", "读取游标", "远端交付"]} values={[["call7", "单一Provider", "0", "待交付"], ["call7", "请求响应已配", "12已读", "仍待确认"], ["call7", "内核事件互证", "12已存", "后端已确认"]][s]}/>
 </HUD>;
}

function StageAnalysis({s,p}:{s:number;p:boolean}){
 return <HUD caption="并行步骤看关键路径，用量合并要保留去重与计价口径" metrics={[
  {label:"并行工具",value:["2", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"工具关键路径",value:["5", "5", "5"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"重复计量",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="运行操作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="任务 Entry" glyph="model" spec={["真实父子关系", "整体等待 8 段", "独立质量判断"][s]} tone="lavender"/>
  <Block x={170} y={370} title="模型调用" glyph="cpu" spec={["意图不是 TOOL", "首Token独立", "输入含缓存"][s]} tone="accent"/>
  <Block x={400} y={410} title="工具 A" glyph="server" spec={["实际执行", "并行 3 段", "按调用计费"][s]} tone="accent"/>
  <Block x={635} y={370} title="工具 B" glyph="server" spec={["同级并行", "关键路径 5 段", "缺失用量未知"][s]} tone="accent"/>
  <Block x={635} y={250} title="观测账本" glyph="db" spec={["真实 Span", "不相加并行耗时", "保留价格版本"][s]} tone="sage"/>
  <Snapshot title="模型3段 + 并行工具max(3,5) = 共8段" kind="partition" fields={["Entry", "模型", "工具A", "工具B", "成本记录"]} values={[["真实根节点", "生成意图", "实际执行", "同级执行", "去重ID"], ["路径总长8", "先执行3段", "耗时3段", "耗时5段", "非8段相加"], ["质量另验", "输入含缓存", "按调用计", "缺失非零", "保留价版"]][s]}/>
 </HUD>;
}

function StageAudit({s,p}:{s:number;p:boolean}){
 return <HUD caption="可疑信号先调查，授权与外部事实齐全后才能下结论" metrics={[
  {label:"待查事件",value:["3", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"缺证结论",value:["未判", "未知", "已核验"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"直改策略",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="候选信号" glyph="queue" spec={["危险命令", "上下文待核验", "同类事件复测"][s]} tone="yellow"/>
  <Block x={400} y={265} title="关联调查" glyph="model" spec={["查任务授权", "三种判断结论", "误报漏报复查"][s]} tone="lavender"/>
  <Block x={625} y={265} title="执行证据" glyph="db" spec={["身份 / 策略", "进程文件网络", "保留追加事实"][s]} tone="sage"/>
  <Block x={625} y={410} title="处置入口" glyph="shield" spec={["尚未定性", "暂停 / 收权", "确认旧凭证失效"][s]} tone="peach"/>
  <Block x={310} y={410} title="策略候选" glyph="memory" spec={["不自动阻断", "保留证据引用", "影子 / 灰度"][s]} tone="yellow"/>
  <Snapshot title="三种研判结论都必须保留证据边界" kind="record" fields={["信号", "授权证据", "实际影响", "结论"]} values={[["危险命令", "待查", "待查", "未判定"], ["可疑操作", "证据不足", "外部事实待查", "暂时未知"], ["旧凭证复测", "收权已核", "请求被拒绝", "处置已验"]][s]}/>
 </HUD>;
}

function StageInfra({s,p}:{s:number;p:boolean}){
 return <HUD caption="同一 Task 下钻网关、推理竞争和沙箱实际影响" metrics={[
  {label:"同批请求",value:["2", "8", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"推理槽位",value:["2", "8", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"沙箱事件",value:["0", "2", "6"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="Agent 执行" glyph="model" spec={["Task / Trace", "同批请求", "工具动作目的"][s]} tone="lavender"/>
  <Block x={400} y={265} title="网关路由" glyph="shield" spec={["策略 / Fallback", "队列与路由", "关联调用 ID"][s]} tone="peach"/>
  <Block x={635} y={265} title="推理引擎" glyph="cpu" spec={["Prefill / Decode", "长输入竞争", "独立资源事实"][s]} tone="accent"/>
  <Block x={635} y={410} title="沙箱进程" glyph="server" spec={["尚未执行", "执行已调度", "退出 / OOM / 网络"][s]} tone="accent"/>
  <Block x={325} y={410} title="联合证据" glyph="db" spec={["实际模型", "同批并发轨迹", "副作用与峰值"][s]} tone="sage"/>
  <Snapshot title="同一慢任务关联真实竞争与进程副作用" kind="record" fields={["Task/Trace", "引擎队列", "沙箱", "实际终止"]} values={[["T17/tr7", "2个请求", "未执行", "无"], ["T17/tr7", "8个请求", "sb7执行中", "尚未返回"], ["T17/tr7", "4个请求", "进程pid42", "OOM已记录"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch13-ingest":(s,p)=><StageIngest s={s} p={p}/>,
 "llm-ch13-analysis":(s,p)=><StageAnalysis s={s} p={p}/>,
 "llm-ch13-audit":(s,p)=><StageAudit s={s} p={p}/>,
 "llm-ch13-infra":(s,p)=><StageInfra s={s} p={p}/>,
};
