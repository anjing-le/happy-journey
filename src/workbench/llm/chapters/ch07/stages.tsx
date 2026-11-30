import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageSpace({s,p}:{s:number;p:boolean}){
 return <HUD caption="可编程沙箱既承载工具也限制影响，部署位置另选" metrics={[
  {label:"隔离任务",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"环境版本",value:["3", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"验收证据",value:["0", "1", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="模型编排" glyph="model" spec={["业务目标", "Agent use", "按反馈修正"][s]} tone="lavender"/>
  <Block x={400} y={265} title="工具沙箱" glyph="server" spec={["2 vCPU / 文件", "Agent in", "隔离执行"][s]} tone="accent"/>
  <Block x={635} y={265} title="操作入口" glyph="cpu" spec={["命令 / 浏览器", "共享环境", "真实工具输出"][s]} tone="accent"/>
  <Block x={635} y={410} title="环境证据" glyph="db" spec={["文件差异", "依赖版本", "测试产物"][s]} tone="sage"/>
  <Block x={325} y={410} title="业务核验" glyph="shield" spec={["成功标准", "边界未变", "验收后结束"][s]} tone="peach"/>
  <Snapshot title="工具在私有空间里工作，环境与产物按版本核验" kind="record" fields={["环境", "文件", "网络", "验收"]} values={[["Sandbox7", "repo-v1", "仅目标域", "待执行"], ["Sandbox7", "repo-v1", "同一策略", "未改变"], ["Sandbox7", "patch-v2", "访问已记录", "测试已验"]][s]}/>
 </HUD>;
}

function StageTools({s,p}:{s:number;p:boolean}){
 return <HUD caption="浏览器、代码与预览共享一份受控工作区，不各自造事实" metrics={[
  {label:"工作区副本",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"工具入口",value:["1", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"验证产物",value:["0", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="任务工作区" glyph="memory" spec={["输入 v4", "同一文件树", "依赖已固定"][s]} tone="yellow"/>
  <Block x={160} y={265} title="代码运行" glyph="cpu" spec={["脚本执行", "写入图表", "本地进程"][s]} tone="accent"/>
  <Block x={640} y={265} title="浏览器" glyph="server" spec={["页面输入", "读取新产物", "隔离访问"][s]} tone="accent"/>
  <Block x={640} y={410} title="预览入口" glyph="server" spec={["尚无成果", "展示同一产物", "访问受控"][s]} tone="accent"/>
  <Block x={160} y={410} title="能力接口" glyph="shield" spec={["MCP 入口", "工具不替事实", "远程协议适配"][s]} tone="peach"/>
  <Snapshot title="三个工具操作同一文件与同一图表版本" kind="slots" fields={["输入", "代码工具", "浏览器", "预览", "成果"]} values={[["data-v4", "script-v1", "读取输入", "未生成", "无"], ["data-v4", "chart-v2", "读取chart-v2", "chart-v2", "待核验"], ["data-v4", "版本固定", "原生协议", "chart-v2", "hash已验"]][s]}/>
 </HUD>;
}

function StageLong({s,p}:{s:number;p:boolean}){
 return <HUD caption="逻辑会话不绑单个进程，续行还要拒绝旧实例写入" metrics={[
  {label:"运行代次",value:["4", "4", "5"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"活跃Worker",value:["1", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"旧代写入",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="运行操作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="进入队列" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="会话路由" glyph="server" spec={["Session S1", "等待外部事件", "映射新实例"][s]} tone="accent"/>
  <Block x={400} y={265} title="执行环境" glyph="cpu" spec={["Worker A", "已暂停", "Worker B"][s]} tone="accent"/>
  <Block x={625} y={265} title="续行存储" glyph="db" spec={["接点 #9", "保存目标事实", "接点 #10"][s]} tone="sage"/>
  <Block x={625} y={410} title="外部事件" glyph="queue" spec={["尚未就绪", "结果已到", "唤醒已消费"][s]} tone="yellow"/>
  <Block x={310} y={410} title="写入围栏" glyph="shield" spec={["epoch 4", "租约已释放", "epoch 5"][s]} tone="peach"/>
  <Snapshot title="等待时释放实例，接管后拒绝旧代写入" kind="record" fields={["Session", "Worker", "Checkpoint", "Fencing"]} values={[["S1", "A 运行", "cp9", "epoch4"], ["S1", "无活跃实例", "cp10 已存", "租约已释"], ["S1", "B 接管", "cp10 续行", "epoch5拒旧"]][s]}/>
 </HUD>;
}

function StageEval({s,p}:{s:number;p:boolean}){
 return <HUD caption="同一模板分叉独立环境，评分不能把环境坏了算模型失败" metrics={[
  {label:"独立分支",value:["2", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"共用写目录",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"可比较样本",value:["0", "0", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="基准快照" glyph="memory" spec={["Template v3", "Snapshot S1", "相同输入"][s]} tone="yellow"/>
  <Block x={170} y={370} title="候选分支A" glyph="server" spec={["环境 A", "隔离重置", "模型候选 A"][s]} tone="accent"/>
  <Block x={400} y={410} title="候选分支B" glyph="server" spec={["环境 B", "外部影响清理", "模型候选 B"][s]} tone="accent"/>
  <Block x={635} y={370} title="外部依赖" glyph="db" spec={["独立数据库", "核对消息副作用", "已复位"][s]} tone="sage"/>
  <Block x={635} y={250} title="独立评分" glyph="shield" spec={["未评分", "执行证据齐", "归因后评分"][s]} tone="peach"/>
  <Snapshot title="分叉共享只读基底，各自核验外部重置" kind="partition" fields={["基底", "分支A", "分支B", "外部依赖", "评分"]} values={[["S1 固定", "私有层A", "私有层B", "隔离数据库", "未评分"], ["S1 固定", "Reset已验", "Reset已验", "消息已清理", "待运行"], ["S1 固定", "产物A", "产物B", "故障已归因", "独立评分"]][s]}/>
 </HUD>;
}

function StageResource({s,p}:{s:number;p:boolean}){
 return <HUD caption="等待释放计算资源，恢复成本必须在容量预算里计算" metrics={[
  {label:"等待任务",value:["2", "6", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"活跃vCPU",value:["4", "12", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"就绪实例",value:["1", "0", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="任务入口" glyph="queue" spec={["队列 2", "队列 6", "有界队列 4"][s]} tone="yellow"/>
  <Block x={400} y={270} title="活跃环境" glyph="server" spec={["运行中", "等待不释放", "深休眠恢复"][s]} tone="accent"/>
  <Block x={640} y={270} title="环境快照" glyph="memory" spec={["文件与状态", "保存继续点", "按需恢复"][s]} tone="yellow"/>
  <Block x={160} y={410} title="预热池" glyph="cpu" spec={["1 个就绪", "冷启动中", "2 个就绪"][s]} tone="accent"/>
  <Block x={550} y={410} title="资源控制" glyph="shield" spec={["租约 2", "容量报警", "排空回收"][s]} tone="peach"/>
  <Snapshot title="等待任务与活跃计算槽位分开计数" kind="queue" fields={["任务1", "任务2", "任务3", "任务4"]} values={[["运行", "等待输入", "未到达", "未到达"], ["等待审批", "等待输入", "排队", "排队"], ["深休眠", "事件唤醒", "运行", "排队"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch07-space":(s,p)=><StageSpace s={s} p={p}/>,
 "llm-ch07-tools":(s,p)=><StageTools s={s} p={p}/>,
 "llm-ch07-long":(s,p)=><StageLong s={s} p={p}/>,
 "llm-ch07-eval":(s,p)=><StageEval s={s} p={p}/>,
 "llm-ch07-resource":(s,p)=><StageResource s={s} p={p}/>,
};
