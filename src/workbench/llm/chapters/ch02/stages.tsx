import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageCore({s,p}:{s:number;p:boolean}){
 return <HUD caption="编排做决定，状态记录事实，实例承载一次执行" metrics={[
  {label:"路由候选",value:["2", "2", "2", "2"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"独立事实",value:["1", "1", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"窗口材料",value:["8", "8", "4", "3"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="运行操作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="任务编排" glyph="model" spec={["主模型", "运行时", "重建视图", "按需取用"][s]} tone="lavender"/>
  <Block x={400} y={265} title="模型端点" glyph="cpu" spec={["候选 A", "候选 B", "128K", "128K"][s]} tone="accent"/>
  <Block x={625} y={265} title="运行实例" glyph="server" spec={["Worker A", "Worker B", "Worker B", "Worker B"][s]} tone="accent"/>
  <Block x={625} y={410} title="任务事实" glyph="db" spec={["Task #17", "独立存储", "已提交", "资产引用"][s]} tone="sage"/>
  <Block x={310} y={410} title="知识技能" glyph="memory" spec={["未载入", "按需读取", "摘要引用", "版本锁定"][s]} tone="yellow"/>
  <Snapshot title="同一 Task 的事实与当前视野分开" kind="record" fields={["Task", "动作记录", "当前视野", "模型版本"]} values={[["T17", "op42 待查", "8份文件", "M-A"], ["T17", "op42 已存", "8份文件", "M-B"], ["T17", "op42 已存", "4份摘要", "M-B"], ["T17", "op42 已存", "3条引用", "M-B"]][s]}/>
 </HUD>;
}

function StageAction({s,p}:{s:number;p:boolean}){
 return <HUD caption="同一条退款请求穿过执行边界后才形成外部事实" metrics={[
  {label:"候选能力",value:["6", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"允许写入",value:["0", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"重复提交",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="能力入口" glyph="queue" spec={["发现 6 项", "选择 1 项", "选择 1 项"][s]} tone="yellow"/>
  <Block x={400} y={265} title="逐次授权" glyph="shield" spec={["身份 + 参数", "审批摘要", "重新核对"][s]} tone="peach"/>
  <Block x={635} y={265} title="隔离环境" glyph="server" spec={["限文件网络", "凭证已收窄", "新实例恢复"][s]} tone="accent"/>
  <Block x={635} y={410} title="外部账本" glyph="db" spec={["退款未提交", "允许后提交", "op-17 已存在"][s]} tone="sage"/>
  <Block x={325} y={410} title="任务接点" glyph="memory" spec={["行动意图", "结果回执", "核对后续跑"][s]} tone="yellow"/>
  <Snapshot title="退款操作号与授权版本跟随实际动作" kind="record" fields={["动作", "当前参数", "批准", "资源回执"]} values={[["refund-17", "金额80", "未批准", "未执行"], ["refund-17", "金额80", "v1 已确认", "提交中"], ["refund-17", "金额80", "重查 v1", "op17 已存"]][s]}/>
 </HUD>;
}

function StagePlatform({s,p}:{s:number;p:boolean}){
 return <HUD caption="一个任务跨执行、资源、控制三面，所有权始终可查" metrics={[
  {label:"策略对象",value:["3", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"责任平面",value:["3", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"业务验收",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="控制中心" glyph="shield" spec={["策略 v3", "三类策略", "统一默认"][s]} tone="peach"/>
  <Block x={160} y={265} title="模型网关" glyph="model" spec={["128K", "模型预算", "按需共享"][s]} tone="lavender"/>
  <Block x={640} y={265} title="工具网关" glyph="server" spec={["最小权限", "工具凭证", "域内执行"][s]} tone="accent"/>
  <Block x={640} y={410} title="任务资源" glyph="db" spec={["持久事实", "租户配额", "共享状态"][s]} tone="sage"/>
  <Block x={160} y={410} title="应用任务" glyph="queue" spec={["定义成功", "任务预算", "保留业务规则"][s]} tone="yellow"/>
  <Snapshot title="同一任务中的三份策略不能相互顶替" kind="slots" fields={["模型预算", "工具范围", "任务槽位", "最终验收"]} values={[["8次调用", "只读订单", "占1个", "业务方"], ["预算剩6", "退款需批", "仍占1个", "业务方"], ["预算剩5", "退款已批", "释放槽位", "已验到账"]][s]}/>
 </HUD>;
}

function StageLifecycle({s,p}:{s:number;p:boolean}){
 return <HUD caption="同一发布组合接受运行证据与治理门禁的双向约束" metrics={[
  {label:"发布版本",value:["7", "7", "8", "7"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"已验组合",value:["1", "1", "2", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"直改生产",value:["0", "0", "0", "0"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="候选版本" glyph="memory" spec={["Release 7", "Release 7", "Release 8", "结构重审"][s]} tone="yellow"/>
  <Block x={400} y={265} title="评估门禁" glyph="shield" spec={["六类要素", "回归测试", "准入通过", "风险分级"][s]} tone="peach"/>
  <Block x={625} y={265} title="生产运行" glyph="server" spec={["绑定版本", "运行事实", "小流量灰度", "仍用旧版"][s]} tone="accent"/>
  <Block x={625} y={410} title="生产证据" glyph="db" spec={["关联 task", "错误轨迹", "对照样本", "结构性风险"][s]} tone="sage"/>
  <Block x={310} y={410} title="架构决策" glyph="model" spec={["边界已定", "反馈待审", "局部补丁", "重新定边界"][s]} tone="lavender"/>
  <Snapshot title="发布物是固定组合，候选补丁另起版本" kind="record" fields={["模型", "配置", "工具", "评估", "发布"]} values={[["M-A", "cfg7", "tool3", "set4", "R7 固定"], ["M-A", "cfg7", "tool3", "失败已存", "R7 固定"], ["M-A", "cfg8", "tool3", "set5 已验", "R8 灰度"], ["M-A", "cfg7", "tool3", "结构待查", "R7 保留"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch02-core":(s,p)=><StageCore s={s} p={p}/>,
 "llm-ch02-action":(s,p)=><StageAction s={s} p={p}/>,
 "llm-ch02-platform":(s,p)=><StagePlatform s={s} p={p}/>,
 "llm-ch02-lifecycle":(s,p)=><StageLifecycle s={s} p={p}/>,
};
