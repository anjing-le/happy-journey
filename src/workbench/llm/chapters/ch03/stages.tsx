import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageFramework({s,p}:{s:number;p:boolean}){
 return <HUD caption="高代码修漏洞：计划、信息、执行保障按缺口装配" metrics={[
  {label:"写入范围",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"事实副本",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"活动实例",value:["1", "1", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="业务内核" glyph="model" spec={["Loop 可改", "计划先行", "服务化"][s]} tone="lavender"/>
  <Block x={400} y={265} title="计划门禁" glyph="shield" spec={["目标约束", "获批才写", "身份与配额"][s]} tone="peach"/>
  <Block x={635} y={265} title="隔离工作区" glyph="server" spec={["repo 分支", "沙箱执行", "租户 A"][s]} tone="accent"/>
  <Block x={635} y={410} title="任务存储" glyph="db" spec={["Session", "Task + 租约", "共享接点"][s]} tone="sage"/>
  <Block x={325} y={410} title="工具大结果" glyph="memory" spec={["完整输出", "引用卸载", "按需取回"][s]} tone="yellow"/>
  <Snapshot title="高代码构建也要明确提交对象" kind="record" fields={["计划", "写入权限", "执行环境", "续行记录"]} values={[["草稿 v1", "禁止写入", "未分配", "Task17"], ["v1 已批准", "仅隔离分支", "Sandbox7", "op42 已存"], ["v1 固定", "租户A分支", "Worker B", "接点14"]][s]}/>
 </HUD>;
}

function StageProductized({s,p}:{s:number;p:boolean}){
 return <HUD caption="复用助手的循环，不把会话历史误当完整任务状态" metrics={[
  {label:"工具范围",value:["6", "2", "2", "2"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"生产凭证",value:["0", "0", "0", "0"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"恢复材料",value:["1", "3", "4", "4"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="宿主应用" glyph="server" spec={["CLI / SDK", "权限回调", "Task 映射", "企业控制"][s]} tone="accent"/>
  <Block x={400} y={270} title="成熟助手" glyph="model" spec={["已有循环", "工具收窄", "Session 恢复", "QwenPaw"][s]} tone="lavender"/>
  <Block x={640} y={270} title="隔离分支" glyph="server" spec={["工作区", "无生产凭证", "核对快照", "配置共享"][s]} tone="accent"/>
  <Block x={160} y={410} title="企业任务" glyph="db" spec={["task-17", "审批状态", "外部事实", "独立验收"][s]} tone="sage"/>
  <Block x={550} y={410} title="环境与成果" glyph="memory" spec={["文件快照", "网络阻断", "产物校验", "恢复另验"][s]} tone="yellow"/>
  <Snapshot title="企业任务不等于产品 Session" kind="record" fields={["业务 Task", "产品会话", "文件快照", "权限"]} values={[["T17", "S1", "ws-v1", "只读"], ["T17", "S1", "ws-v2", "补丁已批"], ["T17", "S2", "核对ws-v2", "重新校验"], ["T17", "共享工作区", "独立产物", "不含生产权"]][s]}/>
 </HUD>;
}

function StageManaged({s,p}:{s:number;p:boolean}){
 return <HUD caption="托管环境推进任务，宿主负责可靠消费与业务验收" metrics={[
  {label:"独立任务",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"已存游标",value:["0", "12", "18"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"业务验收",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="企业应用" glyph="server" spec={["业务 task", "绑定 Session", "事件去重"][s]} tone="accent"/>
  <Block x={400} y={265} title="托管循环" glyph="model" spec={["运行协议", "Agent v4", "独立推进"][s]} tone="lavender"/>
  <Block x={625} y={265} title="运行环境" glyph="cpu" spec={["隔离资源", "Environment", "Session 17"][s]} tone="accent"/>
  <Block x={625} y={410} title="事件日志" glyph="db" spec={["状态回传", "Event ID", "游标 18"][s]} tone="sage"/>
  <Block x={310} y={410} title="成果验证" glyph="shield" spec={["成功标准", "任务映射", "核验差异"][s]} tone="peach"/>
  <Snapshot title="订阅事件与接收任务分成可恢复的交接" kind="queue" fields={["订阅", "发送", "消费游标", "产物"]} values={[["未就绪", "未发送", "0", "未产生"], ["已建立", "task17", "12 已处理", "待核验"], ["重新建立", "不重发", "18 已处理", "测试已验"]][s]}/>
 </HUD>;
}

function StagePlatform({s,p}:{s:number;p:boolean}){
 return <HUD caption="多源构建保留内部循环，共享平台只统一公共契约" metrics={[
  {label:"来源类型",value:["1", "1", "4", "4"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"准入门",value:["1", "2", "2", "2"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"业务责任",value:["1", "1", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="业务应用" glyph="model" spec={["任务装配", "独立验收", "多源接入", "选择入口"][s]} tone="lavender"/>
  <Block x={160} y={265} title="云运行面" glyph="server" spec={["共享资源", "发布可调用", "SDK Worker", "按边界选择"][s]} tone="accent"/>
  <Block x={640} y={265} title="发布控制" glyph="shield" spec={["配置版本", "定义准入", "统一策略", "授权保留"][s]} tone="peach"/>
  <Block x={640} y={410} title="任务账本" glyph="db" spec={["任务身份", "实际证据", "公共 Task", "责任清单"][s]} tone="sage"/>
  <Block x={160} y={410} title="框架实例" glyph="cpu" spec={["按需组合", "运行验证", "保留内部Loop", "扩展点核对"][s]} tone="accent"/>
  <Snapshot title="多来源归一的是公共对象，不是内部循环" kind="record" fields={["Task", "版本", "事件", "验收"]} values={[["T17", "草稿", "ev0", "未通过"], ["T17", "R7 已准入", "ev12", "仍待验"], ["T17", "各源保留", "统一ID关联", "业务方"], ["T17", "选定R7", "ev18 已存", "证据已验"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch03-framework":(s,p)=><StageFramework s={s} p={p}/>,
 "llm-ch03-productized":(s,p)=><StageProductized s={s} p={p}/>,
 "llm-ch03-managed":(s,p)=><StageManaged s={s} p={p}/>,
 "llm-ch03-platform":(s,p)=><StagePlatform s={s} p={p}/>,
};
