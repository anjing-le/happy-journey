import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageLoop({s,p}:{s:number;p:boolean}){
 return <HUD caption="五阶段循环共用一个权威任务，等待也有明确状态" metrics={[
  {label:"已执行步",value:["1", "4", "8"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"剩余步数",value:["11", "8", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"活跃执行",value:["1", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="进入队列" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="准备与判断" glyph="model" spec={["Prepare → Model", "重建任务视图", "预算检查"][s]} tone="lavender"/>
  <Block x={400} y={265} title="受控行动" glyph="server" spec={["Act", "动作已提交", "等待输入"][s]} tone="accent"/>
  <Block x={625} y={265} title="结果核验" glyph="shield" spec={["Observe → Verify", "证据引用", "终态判定"][s]} tone="peach"/>
  <Block x={625} y={410} title="权威任务" glyph="db" spec={["Task #42", "计划 / 产物", "waiting_input"][s]} tone="sage"/>
  <Block x={310} y={410} title="预算容量" glyph="queue" spec={["12 步", "剩余 8 步", "剩余 4 步"][s]} tone="yellow"/>
  <Snapshot title="五阶段迁移落在同一条任务记录里" kind="queue" fields={["Prepare", "Model", "Act", "Observe", "Verify"]} values={[["已装配", "动作意图", "待执行", "无回执", "未申请"], ["重建视图", "读状态", "op42 已存", "证据已存", "待验收"], ["暂停等待", "预算剩4", "禁止新动作", "等待输入", "未完成"]][s]}/>
 </HUD>;
}

function StageDelegate({s,p}:{s:number;p:boolean}){
 return <HUD caption="父任务持有交付责任，子角色只写自己的受限分支" metrics={[
  {label:"独立角色",value:["3", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"可写分支",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"待验结果",value:["0", "1", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="父任务" glyph="model" spec={["任务边界", "委派契约", "合并验收"][s]} tone="lavender"/>
  <Block x={170} y={370} title="分析角色" glyph="model" spec={["只读上下文", "事实与计划", "结果已提交"][s]} tone="lavender"/>
  <Block x={400} y={410} title="编写角色" glyph="server" spec={["隔离可写", "输入版本 v1", "补丁 v2"][s]} tone="accent"/>
  <Block x={635} y={370} title="评审角色" glyph="shield" spec={["独立只读", "验收条件", "退回旧补丁"][s]} tone="peach"/>
  <Block x={635} y={250} title="共享证据" glyph="db" spec={["task/child", "预算 / 责任", "固定差异 v2"][s]} tone="sage"/>
  <Snapshot title="角色拿到不同输入，评审不能自己改代码" kind="slots" fields={["分析 Context", "编写 Context", "评审 Context", "父任务"]} values={[["依赖清单", "未交接", "未交接", "T17"], ["计划 v1", "相关文件", "固定验收条件", "子任务已存"], ["结论已存", "补丁 v2", "差异v2待验", "拒绝旧v1"]][s]}/>
 </HUD>;
}

function StageContinue({s,p}:{s:number;p:boolean}){
 return <HUD caption="连接离线、执行暂停与任务完成是三种不同事件" metrics={[
  {label:"后台任务",value:["1", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"活跃Worker",value:["1", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"重复提交",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="运行操作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="客户端" glyph="server" spec={["连接在线", "连接已断", "重新订阅"][s]} tone="accent"/>
  <Block x={400} y={265} title="执行 Worker" glyph="cpu" spec={["扫描已提交", "释放资源", "重建环境"][s]} tone="accent"/>
  <Block x={625} y={265} title="外部扫描" glyph="server" spec={["scan-42", "后台继续", "结果可查"][s]} tone="accent"/>
  <Block x={625} y={410} title="持久继续点" glyph="db" spec={["task_id / 游标", "目标 + 事实", "核对后续跑"][s]} tone="sage"/>
  <Block x={310} y={410} title="交付校验" glyph="shield" spec={["等待中", "未宣告完成", "核验扫描产物"][s]} tone="peach"/>
  <Snapshot title="后台 scan-42 的身份不随连接变化" kind="record" fields={["Task", "后台调用", "继续点", "连接"]} values={[["T17", "scan42 运行", "cp8", "在线"], ["T17", "scan42 运行", "cp9 已存", "已断开"], ["T17", "scan42 已成", "核对后续行", "新连接"]][s]}/>
 </HUD>;
}

function StageKernel({s,p}:{s:number;p:boolean}){
 return <HUD caption="稳定内核只接受合法事件，扩展失败也不能绕过提交" metrics={[
  {label:"合法事件",value:["8", "8", "9"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"重复修改",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"测试实例",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="循环内核" glyph="model" spec={["固定生命周期", "安全点中断", "恢复同一Task"][s]} tone="lavender"/>
  <Block x={160} y={265} title="扩展钩子" glyph="server" spec={["明确顺序", "冲突拒绝", "统一提交"][s]} tone="accent"/>
  <Block x={640} y={265} title="行动控制" glyph="shield" spec={["权限 / 预算", "未放行后续", "重新检查"][s]} tone="peach"/>
  <Block x={640} y={410} title="事实日志" glyph="db" spec={["事件 #8", "补丁已写入", "查询原测试"][s]} tone="sage"/>
  <Block x={160} y={410} title="测试执行" glyph="cpu" spec={["test-42", "结果未返回", "原任务已完成"][s]} tone="accent"/>
  <Snapshot title="在补丁提交与测试回执之间强制中断" kind="queue" fields={["修改", "补丁提交", "测试执行", "回执应用"]} values={[["待执行", "未提交", "未启动", "未应用"], ["已执行", "v2 已存", "test42 运行", "未确认"], ["不重放", "读取原v2", "查test42结果", "已处理"]][s]}/>
 </HUD>;
}

function StageVerify({s,p}:{s:number;p:boolean}){
 return <HUD caption="同一个修复产物被核验、退回和再次检查，不靠口头结束" metrics={[
  {label:"补丁版本",value:["1", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"验收通过",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"擅自发布",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="模型判断" glyph="model" spec={["请求完成", "带缺口修复", "申请交付"][s]} tone="lavender"/>
  <Block x={400} y={265} title="隔离执行" glyph="server" spec={["补丁 v1", "补丁 v2", "差异已固定"][s]} tone="accent"/>
  <Block x={625} y={265} title="独立核验" glyph="shield" spec={["结果不明先查", "测试与扫描", "验收通过"][s]} tone="peach"/>
  <Block x={625} y={410} title="事实与产物" glyph="db" spec={["幂等号 / 回执", "保存失败证据", "可审批变更"][s]} tone="sage"/>
  <Block x={310} y={410} title="发布边界" glyph="shield" spec={["未授权", "仍不可发布", "另行批准"][s]} tone="peach"/>
  <Snapshot title="同一份补丁退回后只能按新版本验收" kind="record" fields={["补丁", "工具结果", "测试", "任务范围"]} values={[["v1", "先查op42", "未通过", "准备变更"], ["v2", "回执已存", "重新运行", "准备变更"], ["v2 固定", "已确认", "已验通过", "非生产发布"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch04-loop":(s,p)=><StageLoop s={s} p={p}/>,
 "llm-ch04-delegate":(s,p)=><StageDelegate s={s} p={p}/>,
 "llm-ch04-continue":(s,p)=><StageContinue s={s} p={p}/>,
 "llm-ch04-kernel":(s,p)=><StageKernel s={s} p={p}/>,
 "llm-ch04-verify":(s,p)=><StageVerify s={s} p={p}/>,
};
