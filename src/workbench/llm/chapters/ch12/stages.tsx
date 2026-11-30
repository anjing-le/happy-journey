import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageSemantics({s,p}:{s:number;p:boolean}){
 return <HUD caption="S1 到 S4 增加的是交互保证，持久投递仍须业务去重" metrics={[
  {label:"交互保证",value:["S1", "S2", "S3", "S4"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"任务身份",value:["1", "1", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"重连后核对",value:["1", "1", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="进入队列" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="请求发起" glyph="server" spec={["S1 直接返回", "S2 增量流", "S3 查询句柄", "S4 独立通道"][s]} tone="accent"/>
  <Block x={400} y={270} title="任务执行" glyph="model" spec={["超时结果未知", "断流仍可能跑", "离线独立继续", "持久推进"][s]} tone="lavender"/>
  <Block x={640} y={270} title="逻辑通道" glyph="queue" spec={["请求域", "连接域", "任务句柄", "按序号投递"][s]} tone="yellow"/>
  <Block x={160} y={410} title="状态与位置" glyph="db" spec={["按操作号查询", "分别查状态", "认证读结果", "游标 + 去重"][s]} tone="sage"/>
  <Block x={550} y={410} title="消费确认" glyph="shield" spec={["核对外部结果", "不能猜测已停", "获取实际产物", "处理后确认"][s]} tone="peach"/>
  <Snapshot title="四档语义改变结果如何被找回，不替代业务幂等" kind="queue" fields={["请求", "任务身份", "结果定位", "处理位置"]} values={[["S1", "op42", "超时先查询", "请求内"], ["S2", "op42", "断流仍要查", "流内游标"], ["S3", "task17", "认证查句柄", "独立执行"], ["S4", "channel7", "持久结果", "seq18已处理"]][s]}/>
 </HUD>;
}

function StageProtocol({s,p}:{s:number;p:boolean}){
 return <HUD caption="MCP 连接工具，A2A 委派任务，两者保留各自生命周期" metrics={[
  {label:"循环主体",value:["1", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"独立任务",value:["1", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"协议替授权",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="编排 Agent" glyph="model" spec={["能力调用", "远程委派", "组合编排"][s]} tone="lavender"/>
  <Block x={400} y={265} title="协议适配" glyph="shield" spec={["MCP 版本基线", "A2A Task", "两种映射都保存"][s]} tone="peach"/>
  <Block x={635} y={265} title="工具 Server" glyph="server" spec={["原生工具状态", "仍独立存在", "工具执行回执"][s]} tone="accent"/>
  <Block x={635} y={410} title="专业 Agent" glyph="model" spec={["未委派", "独立 Task", "再用 MCP 调工具"][s]} tone="lavender"/>
  <Block x={325} y={410} title="任务事实" glyph="db" spec={["应用另存状态", "流推送查分开", "验收产物引用"][s]} tone="sage"/>
  <Snapshot title="MCP请求与A2A任务各有明确对象标识" kind="record" fields={["编排Task", "委派Task", "工具调用", "业务验收"]} values={[["T17", "无", "MCP-call7", "本地核验"], ["T17", "remote9", "远程自管", "父方保留"], ["T17", "remote9", "MCP-call8", "产物已验"]][s]}/>
 </HUD>;
}

function StageChannel({s,p}:{s:number;p:boolean}){
 return <HUD caption="逻辑通道按业务键隔离，物理主题按容量复用" metrics={[
  {label:"逻辑通道",value:["4", "8", "8", "128"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"物理主题",value:["1", "1", "1", "2"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"活跃通道",value:["4", "5", "4", "8"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="通道索引" glyph="queue" spec={["voice/session", "user × model", "Brain / Hands", "活跃分片索引"][s]} tone="yellow"/>
  <Block x={160} y={265} title="请求发布" glyph="server" spec={["语音分区保序", "模型限流", "持久动作请求", "共享父主题"][s]} tone="accent"/>
  <Block x={640} y={265} title="消费调度" glyph="cpu" spec={["精确订阅", "用户额度", "原 Sandbox", "只调度活跃通道"][s]} tone="accent"/>
  <Block x={640} y={410} title="位置账本" glyph="db" spec={["逻辑序号", "用户元数据", "双侧执行事实", "持久消费位置"][s]} tone="sage"/>
  <Block x={160} y={410} title="结果接收" glyph="model" spec={["同一会话视图", "按用户隔离", "手脑独立恢复", "去重后交付"][s]} tone="lavender"/>
  <Snapshot title="逻辑分区复用物理主题，消费位置按业务键隔离" kind="partition" fields={["topic-A", "session/1", "session/2", "用户配额", "游标"]} values={[["4个通道", "seq12", "seq9", "按会话", "分别记录"], ["8个通道", "userA/model1", "userB/model1", "分别限流", "各自推进"], ["同一父主题", "Brain请求", "Hands结果", "同Task关联", "双侧持久"], ["2物理主题", "128逻辑键", "仅8个活跃", "活跃调度", "各自续传"]][s]}/>
 </HUD>;
}

function StageHuman({s,p}:{s:number;p:boolean}){
 return <HUD caption="前端断开只影响视图，审批等待独立于在线连接" metrics={[
  {label:"在线终端",value:["2", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"持久任务",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"审批状态",value:["无", "等待", "已核验"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="进入队列" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="用户终端" glyph="server" spec={["旧游标", "断线离开", "重新连接"][s]} tone="accent"/>
  <Block x={400} y={265} title="服务端任务" glyph="model" spec={["独立运行", "持久等待", "最低充分语义"][s]} tone="lavender"/>
  <Block x={625} y={265} title="事件收件箱" glyph="queue" spec={["快照 + 事件", "审批待处理", "消费后确认"][s]} tone="yellow"/>
  <Block x={625} y={410} title="任务存储" glyph="db" spec={["task_id", "批准范围", "游标已更新"][s]} tone="sage"/>
  <Block x={310} y={410} title="批准校验" glyph="shield" spec={["实时引导", "长期审批", "重新授权检查"][s]} tone="peach"/>
  <Snapshot title="多个终端只是观察同一个服务端任务" kind="record" fields={["服务端Task", "手机", "电脑", "审批"]} values={[["T17", "游标12", "游标10", "无"], ["T17", "已离线", "已离线", "持久等待"], ["T17", "补读到18", "旧视图失效", "批准重新核验"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch12-semantics":(s,p)=><StageSemantics s={s} p={p}/>,
 "llm-ch12-protocol":(s,p)=><StageProtocol s={s} p={p}/>,
 "llm-ch12-channel":(s,p)=><StageChannel s={s} p={p}/>,
 "llm-ch12-human":(s,p)=><StageHuman s={s} p={p}/>,
};
