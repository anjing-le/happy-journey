import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageTask({s,p}:{s:number;p:boolean}){
 return <HUD caption="请求受理、执行结束与任务验收，写入不同事实对象" metrics={[
  {label:"任务身份",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"执行代次",value:["1", "1", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"验收通过",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="进入队列" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="任务入口" glyph="server" spec={["Session A", "执行结果", "异步受理"][s]} tone="accent"/>
  <Block x={400} y={265} title="任务调度" glyph="queue" spec={["Task T17", "等待核验", "有界背压"][s]} tone="yellow"/>
  <Block x={625} y={265} title="执行Worker" glyph="cpu" spec={["Worker A", "交出候选材料", "Worker B"][s]} tone="accent"/>
  <Block x={625} y={410} title="权威账本" glyph="db" spec={["Task / Run", "证据引用", "按状态对账"][s]} tone="sage"/>
  <Block x={310} y={410} title="业务验收" glyph="shield" spec={["成功标准", "Outcome 未定", "结果已核验"][s]} tone="peach"/>
  <Snapshot title="同一业务Task跨Session与Worker，不复制任务身份" kind="record" fields={["Task", "Session", "Worker", "Outcome"]} values={[["T17", "S1", "A", "未定"], ["T17", "S1", "A 已交回", "待验"], ["T17", "S2", "B 接续", "已验"]][s]}/>
 </HUD>;
}

function StageSchedule({s,p}:{s:number;p:boolean}){
 return <HUD caption="定时与事件进入统一任务，持久等待释放执行槽位" metrics={[
  {label:"活动Worker",value:["1", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"等待任务",value:["0", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"重复触发",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="触发入口" glyph="queue" spec={["定时 / 事件", "错过触发策略", "审批回调"][s]} tone="yellow"/>
  <Block x={170} y={370} title="任务调度" glyph="shield" spec={["去重键", "并发互斥", "重新校验"][s]} tone="peach"/>
  <Block x={400} y={410} title="执行Worker" glyph="cpu" spec={["执行中", "排队等待", "资源已释放"][s]} tone="accent"/>
  <Block x={635} y={370} title="等待状态" glyph="db" spec={["尚未等待", "保存触发事实", "审批持久化"][s]} tone="sage"/>
  <Block x={635} y={250} title="唤醒事件" glyph="server" spec={["待到期", "跳过或补跑", "核对批准范围"][s]} tone="accent"/>
  <Snapshot title="触发事实入账后再排队，等待审批不占Worker" kind="queue" fields={["触发键", "并发状态", "Worker", "等待事实"]} values={[["timer42", "未运行", "分配A", "无"], ["timer42已存", "互斥阻塞", "不重复启动", "错过策略"], ["approve42", "重新准入", "已释放", "批准待核"]][s]}/>
 </HUD>;
}

function StageDurable({s,p}:{s:number;p:boolean}){
 return <HUD caption="五封邮件各有持久回执，恢复只推进未完成的工作" metrics={[
  {label:"已知已发",value:["2", "2", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"不明结果",value:["0", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"重复发送",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="进入队列" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="持久调度" glyph="shield" spec={["Entry / Task", "原子 Commit", "恢复同一Task"][s]} tone="peach"/>
  <Block x={400} y={265} title="邮件执行" glyph="server" spec={["发送 1–2", "发送 3 结果未知", "只发送 4–5"][s]} tone="accent"/>
  <Block x={625} y={265} title="业务文档" glyph="db" spec={["Document v1", "Document v2", "Document v3"][s]} tone="sage"/>
  <Block x={625} y={410} title="操作回执" glyph="memory" spec={["邮件 1–2 已存", "邮件 3 先查证", "复用已确认回执"][s]} tone="yellow"/>
  <Block x={310} y={410} title="待办队列" glyph="queue" spec={["尚余 3 封", "未定结果 1", "尚余 2 封"][s]} tone="yellow"/>
  <Snapshot title="每封邮件各有操作记录，未知结果先查原发送" kind="queue" fields={["邮件1", "邮件2", "邮件3", "邮件4", "邮件5"]} values={[["已发已存", "已发已存", "未发送", "未发送", "未发送"], ["复用回执", "复用回执", "发送未确认", "未发送", "未发送"], ["复用回执", "复用回执", "查询已确认", "开始发送", "排队"]][s]}/>
 </HUD>;
}

function StageScope({s,p}:{s:number;p:boolean}){
 return <HUD caption="提交、插话与查询共享持久任务，事件游标只决定观察位置" metrics={[
  {label:"任务身份",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"消费游标",value:["12", "18", "18"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"工具重放",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="交互终端" glyph="server" spec={["submit Turn", "按 Task 查询", "响应原工具请求"][s]} tone="accent"/>
  <Block x={400} y={270} title="会话调度" glyph="model" spec={["Session / Thread", "原身份关联", "安全点 steer"][s]} tone="lavender"/>
  <Block x={640} y={270} title="工具执行" glyph="cpu" spec={["意图已存", "原调用继续", "结果已应用"][s]} tone="accent"/>
  <Block x={160} y={410} title="任务事件" glyph="db" spec={["游标 12", "补读到 18", "三次持久交接"][s]} tone="sage"/>
  <Block x={550} y={410} title="观察快照" glyph="memory" spec={["当前状态", "替换旧快照", "不重复提交"][s]} tone="yellow"/>
  <Snapshot title="观察游标与执行意图分别持久化，重连不重发工具" kind="queue" fields={["Turn", "工具意图", "工具结果", "应用结果", "游标"]} values={[["submit17", "call7已存", "未返回", "未应用", "12"], ["查询原Turn", "查call7", "结果已存", "未应用", "18"], ["安全点steer", "不重发", "复用回执", "已处理", "18"]][s]}/>
 </HUD>;
}

function StageRuntime({s,p}:{s:number;p:boolean}){
 return <HUD caption="Brain 与 Hands 分别留账，租约切换不会凭空撤销外部操作" metrics={[
  {label:"执行代次",value:["4", "5", "5"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"独立账本",value:["2", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"旧代写入",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="进入队列" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="Brain" glyph="model" spec={["决策账本", "新实例 B", "持续业务Turn"][s]} tone="lavender"/>
  <Block x={400} y={265} title="Hands" glyph="server" spec={["原 Sandbox", "原执行仍在", "按操作号恢复"][s]} tone="accent"/>
  <Block x={635} y={265} title="持久通道" glyph="queue" spec={["请求 / 结果", "续传游标", "事件收件箱"][s]} tone="yellow"/>
  <Block x={635} y={410} title="任务账本" glyph="db" spec={["epoch 4", "epoch 5", "定时器已持久化"][s]} tone="sage"/>
  <Block x={325} y={410} title="写入围栏" glyph="shield" spec={["租约 A", "拒绝旧写", "原身份再授权"][s]} tone="peach"/>
  <Snapshot title="Brain与Hands都有账本，原Sandbox继续交付原动作" kind="partition" fields={["Brain账", "请求通道", "Hands账", "结果通道", "租约"]} values={[["turn8", "op42", "执行中", "未返回", "epoch4"], ["新Brain接管", "不重发op42", "原执行继续", "游标续传", "epoch5"], ["turn9持久化", "下一动作", "原结果已存", "已处理", "拒绝旧代"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch10-task":(s,p)=><StageTask s={s} p={p}/>,
 "llm-ch10-schedule":(s,p)=><StageSchedule s={s} p={p}/>,
 "llm-ch10-durable":(s,p)=><StageDurable s={s} p={p}/>,
 "llm-ch10-scope":(s,p)=><StageScope s={s} p={p}/>,
 "llm-ch10-runtime":(s,p)=><StageRuntime s={s} p={p}/>,
};
