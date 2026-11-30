import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageLlm({s,p}:{s:number;p:boolean}){
 return <HUD caption="两层路由与同一尝试账本，防止重试乘积与并发超支" metrics={[
  {label:"尝试上限",value:["3", "3", "3", "3"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"可用预算",value:["100", "100", "100", "20"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"未归因用量",value:["0", "1", "1", "0"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="逻辑调用" glyph="queue" spec={["Call #17", "SSE 增量", "共享尝试额度", "原子预算"][s]} tone="yellow"/>
  <Block x={170} y={370} title="能力路由" glyph="model" spec={["任务模型", "实际版本", "能力兼容", "获准候选"][s]} tone="lavender"/>
  <Block x={400} y={410} title="推理端点A" glyph="cpu" spec={["实例 A", "分片重组", "尝试 A1", "预留 80"][s]} tone="accent"/>
  <Block x={635} y={370} title="推理端点B" glyph="cpu" spec={["实例 B", "可选端点", "预算拒绝重放", "余额仅 20"][s]} tone="accent"/>
  <Block x={635} y={250} title="用量账本" glyph="db" spec={["路由关联", "未知 ≠ 0", "尝试去重", "幂等结算"][s]} tone="sage"/>
  <Snapshot title="同一次逻辑调用有尝试与预留账，重试不能各算各的" kind="queue" fields={["Call17", "Attempt1", "Attempt2", "预算", "usage"]} values={[["模型M-A", "未发送", "未发送", "余额100", "未知"], ["模型M-A", "流式进行", "未发送", "预留80", "待结算"], ["共享上限3", "失败已存", "兼容重试", "剩余20", "未知非零"], ["同一Call", "结算70", "新80被拒", "释放余10", "已对账"]][s]}/>
 </HUD>;
}

function StageMcp({s,p}:{s:number;p:boolean}){
 return <HUD caption="能力可见不代表有权执行，策略必须落到真实资源入口" metrics={[
  {label:"可见工具",value:["6", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"实际授权",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"旁路通道",value:["1", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="能力目录" glyph="memory" spec={["公开描述", "只返回可见", "协议版本锁定"][s]} tone="yellow"/>
  <Block x={400} y={265} title="调用网关" glyph="shield" spec={["逐次鉴权", "禁止直连", "重构合法请求"][s]} tone="peach"/>
  <Block x={635} y={265} title="实际资源" glyph="server" spec={["当前主体", "最小凭证", "资源端校验"][s]} tone="accent"/>
  <Block x={635} y={410} title="凭证出口" glyph="shield" spec={["不进 Context", "仅目标域", "不透传 Cookie"][s]} tone="peach"/>
  <Block x={325} y={410} title="执行审计" glyph="db" spec={["当前调用", "参数 / 资源", "适配版本"][s]} tone="sage"/>
  <Snapshot title="目录、当前授权与实际资源端身份逐项关联" kind="record" fields={["Tool目录", "调用主体", "资源目标", "实际执行"]} values={[["refund@2", "userA", "order42", "待鉴权"], ["仅可见1项", "task委托", "租户A/order42", "拒绝旁路"], ["版本已核", "窄化凭证", "参数重构已验", "记录回执"]][s]}/>
 </HUD>;
}

function StageAgent({s,p}:{s:number;p:boolean}){
 return <HUD caption="同一 Task 跨会话和尝试归因，亲和路由不包办恢复" metrics={[
  {label:"业务任务",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"会话数",value:["1", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"活动槽位",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="查询索引" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="任务入口" glyph="server" spec={["Task T17", "可信路由", "认证身份"][s]} tone="accent"/>
  <Block x={160} y={265} title="执行槽位" glyph="cpu" spec={["Worker A", "目标不可用", "活动任务仍占位"][s]} tone="accent"/>
  <Block x={640} y={265} title="任务账本" glyph="db" spec={["Task → Attempt", "恢复契约", "任务状态权威"][s]} tone="sage"/>
  <Block x={640} y={410} title="会话缓存" glyph="cache" spec={["Session S1", "缓存未命中", "可重建视图"][s]} tone="sage"/>
  <Block x={160} y={410} title="配额控制" glyph="shield" spec={["入口在途", "无恢复则拒绝", "财务归属独立"][s]} tone="peach"/>
  <Snapshot title="入口短请求结束后，活动Task仍占执行槽位" kind="record" fields={["Task", "Session", "Call/Attempt", "执行槽位"]} values={[["T17", "S1", "C1/A1", "占1"], ["T17", "S2", "C2/A1", "恢复待核"], ["T17", "S2", "C2/A2", "仍占1"]][s]}/>
 </HUD>;
}

function StageGovern({s,p}:{s:number;p:boolean}){
 return <HUD caption="批准不复用旧权限，运行证据也不能直接变成发布指令" metrics={[
  {label:"已批准",value:["0", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"实际执行",value:["0", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"直改生产",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="审批请求" glyph="queue" spec={["参数摘要 v1", "批准已保存", "候选策略 v2"][s]} tone="yellow"/>
  <Block x={400} y={265} title="重新准入" glyph="shield" spec={["等待批准", "核验身份预算", "回归 / 灰度"][s]} tone="peach"/>
  <Block x={625} y={265} title="外部执行" glyph="server" spec={["未执行", "执行成功", "旧版仍在生产"][s]} tone="accent"/>
  <Block x={625} y={410} title="审计账本" glyph="db" spec={["申请事实", "四种状态分记", "发布批次确认"][s]} tone="sage"/>
  <Block x={310} y={410} title="评估建议" glyph="model" spec={["暂无变更", "证据待分析", "只提出候选"][s]} tone="lavender"/>
  <Snapshot title="相同批准回调不能重放同一退款操作" kind="queue" fields={["审批摘要", "批准", "实际执行", "用量结算", "Outcome"]} values={[["h17", "等待", "未执行", "未发生", "待验"], ["h17固定", "已确认", "op17 已存", "待对账", "待验"], ["版本已存", "不得复用", "不重放", "结算已存", "业务方核验"]][s]}/>
 </HUD>;
}

function StageRouting({s,p}:{s:number;p:boolean}){
 return <HUD caption="主线保留上下文，经济组路由必须接受独立交付验收" metrics={[
  {label:"证据步数",value:["0", "30", "30", "30"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"案例复跑",value:["0", "0", "3", "3"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"独立验收",value:["0", "0", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="主线任务" glyph="model" spec={["三问信号", "历史回放", "固定缺陷复跑", "保留核心改造"][s]} tone="lavender"/>
  <Block x={400} y={270} title="确定性路由" glyph="shield" spec={["阈值决定", "低分保护", "同一验收", "按阶段换模"][s]} tone="peach"/>
  <Block x={640} y={270} title="经济模型" glyph="cpu" spec={["候选组", "多会话证据", "3 次样本", "独立旁支"][s]} tone="accent"/>
  <Block x={160} y={410} title="主力模型" glyph="cpu" spec={["兜底候选", "失败收回", "3 次样本", "主线必要回退"][s]} tone="accent"/>
  <Block x={550} y={410} title="验收证据" glyph="db" spec={["任务质量", "至少 30 步", "14 条并发流", "交回可核对摘要"][s]} tone="sage"/>
  <Snapshot title="路由证据与交付样本使用不同计数" kind="record" fields={["当前判断", "保护状态", "评分证据", "独立验收"]} values={[["三问信号", "默认保护", "尚未积累", "未复跑"], ["历史回放", "低分收回", "30步已覆盖", "跨会话"], ["同一缺陷", "候选固定", "非通用阈值", "3次样本"], ["主线保留", "旁支可委派", "父子用量合计", "交付后验收"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch09-llm":(s,p)=><StageLlm s={s} p={p}/>,
 "llm-ch09-mcp":(s,p)=><StageMcp s={s} p={p}/>,
 "llm-ch09-agent":(s,p)=><StageAgent s={s} p={p}/>,
 "llm-ch09-govern":(s,p)=><StageGovern s={s} p={p}/>,
 "llm-ch09-routing":(s,p)=><StageRouting s={s} p={p}/>,
};
