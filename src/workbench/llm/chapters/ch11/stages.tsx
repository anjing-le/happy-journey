import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageAccess({s,p}:{s:number;p:boolean}){
 return <HUD caption="不同 Harness 接入同一任务，控制能力按真实扩展点确认" metrics={[
  {label:"成员来源",value:["3", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"任务身份",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"已验能力",value:["0", "2", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="任务入口" glyph="server" spec={["代码 / 插件", "本地工作区", "接入探针"][s]} tone="accent"/>
  <Block x={400} y={270} title="成员 Agent" glyph="model" spec={["远端 API", "私有工具集", "连续交互"][s]} tone="lavender"/>
  <Block x={640} y={270} title="执行工作区" glyph="cpu" spec={["按控制面接入", "本机权限", "产物可读取"][s]} tone="accent"/>
  <Block x={160} y={410} title="成员描述" glyph="db" spec={["能力与限制", "跨机边界", "控制探测结果"][s]} tone="sage"/>
  <Block x={550} y={410} title="接入验收" glyph="shield" spec={["不假定全能", "真实交付条件", "验证状态控制"][s]} tone="peach"/>
  <Snapshot title="接入验收逐项探测真实控制能力" kind="slots" fields={["持续交互", "取消/暂停", "工作文件", "结果读取"]} values={[["接口待核", "接口待核", "位置待核", "格式待核"], ["保留会话ID", "按支持声明", "本机隔离", "跨机另验"], ["已验证", "限制已记录", "产物可读取", "证据已验"]][s]}/>
 </HUD>;
}

function StageOrganization({s,p}:{s:number;p:boolean}){
 return <HUD caption="协调角色分发任务，成员各自持有局部信息与权限" metrics={[
  {label:"独立角色",value:["4", "4", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"主任务负责",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"无主交付",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="主管角色" glyph="model" spec={["显式责任", "集中协调", "组长协调"][s]} tone="lavender"/>
  <Block x={170} y={370} title="编码成员" glyph="server" spec={["参与任务", "局部自主", "专业小组 A"][s]} tone="accent"/>
  <Block x={400} y={410} title="测试成员" glyph="cpu" spec={["执行身份", "独立样例", "专业小组 B"][s]} tone="accent"/>
  <Block x={635} y={370} title="评审成员" glyph="shield" spec={["审核责任", "结果可退回", "独立验收"][s]} tone="peach"/>
  <Block x={635} y={250} title="团队任务" glyph="db" spec={["成员不等于角色", "固定责任映射", "小组交付归档"][s]} tone="sage"/>
  <Snapshot title="成员身份不等于每项任务里的职责" kind="partition" fields={["主任务", "编码角色", "测试角色", "评审角色"]} values={[["T17", "成员A", "成员B", "成员C"], ["主管负责", "局部自主", "局部自主", "独立退回"], ["组长归并", "小组A交付", "小组B交付", "业务方验收"]][s]}/>
 </HUD>;
}

function StageTask({s,p}:{s:number;p:boolean}){
 return <HUD caption="编码与测试可并行准备，评审始终绑定具体补丁版本" metrics={[
  {label:"补丁版本",value:["0", "1", "2", "2"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"返工次数",value:["0", "0", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"用户验收",value:["0", "0", "0", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="父任务" glyph="model" spec={["Task T17", "派发子任务", "返工控制", "用户验收"][s]} tone="lavender"/>
  <Block x={170} y={370} title="编码角色" glyph="server" spec={["Run A", "隔离补丁 v1", "修订 v2", "固定最终差异"][s]} tone="accent"/>
  <Block x={400} y={410} title="测试角色" glyph="cpu" spec={["Run B", "准备测试", "核验 v2", "测试证据归档"][s]} tone="accent"/>
  <Block x={635} y={370} title="独立评审" glyph="shield" spec={["待输入", "等待固定版本", "退回 v1", "接受 v2"][s]} tone="peach"/>
  <Block x={635} y={250} title="团队账本" glyph="db" spec={["Task / Run", "版本依赖", "重试次数", "内部接受 ≠ 验收"][s]} tone="sage"/>
  <Snapshot title="评审只接受固定补丁，旧版本不能冒充新结果" kind="queue" fields={["补丁", "测试输入", "评审输入", "返工次数", "完成"]} values={[["未产生", "准备样例", "等待差异", "0", "未完成"], ["v1", "固定v1", "固定v1", "0", "待验"], ["v2", "固定v2", "拒绝旧v1", "1", "待验"], ["v2已存", "测试已验", "v2已接受", "1", "用户验收"]][s]}/>
 </HUD>;
}

function StageProtocol({s,p}:{s:number;p:boolean}){
 return <HUD caption="先用语义找候选，再用版本、权限和环境策略确定成员" metrics={[
  {label:"候选成员",value:["2", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"获准调用",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"产物已验",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="任务需求" glyph="model" spec={["业务任务", "语义候选", "产物验收"][s]} tone="lavender"/>
  <Block x={400} y={265} title="混合路由" glyph="shield" spec={["协议映射", "确定性过滤", "按事实接受"][s]} tone="peach"/>
  <Block x={635} y={265} title="专业成员A" glyph="server" spec={["远程 Task", "符合数据边界", "提交产物 v2"][s]} tone="accent"/>
  <Block x={635} y={410} title="专业成员B" glyph="server" spec={["远程 Session", "权限不符合", "拒绝调用"][s]} tone="accent"/>
  <Block x={325} y={410} title="委派账本" glyph="db" spec={["本地 / 远程ID", "关联事件", "保存验收依据"][s]} tone="sage"/>
  <Snapshot title="本地与远程任务显式映射，资格不随语义分数扩大" kind="record" fields={["本地子任务", "远程Task", "候选资格", "交付"]} values={[["child7", "remote9", "尚待核验", "无"], ["child7", "remote9", "A允许/B拒绝", "等待结果"], ["child7", "remote9", "权限已核", "产物v2已验"]][s]}/>
 </HUD>;
}

function StageGovernance({s,p}:{s:number;p:boolean}){
 return <HUD caption="人员、Agent 与执行主体各有身份，实际权限始终取交集" metrics={[
  {label:"身份类别",value:["3", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"越界放行",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"证据链段",value:["1", "3", "5"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="任务委托" glyph="model" spec={["用户授权", "限定当前任务", "根 Task 关联"][s]} tone="lavender"/>
  <Block x={160} y={265} title="身份策略" glyph="shield" spec={["用户 ∩ Agent", "入站出站校验", "责任链可追溯"][s]} tone="peach"/>
  <Block x={640} y={265} title="工具资源" glyph="server" spec={["短期身份", "资源端限制", "实际动作证据"][s]} tone="accent"/>
  <Block x={640} y={410} title="运行观测" glyph="db" spec={["委托记录", "权限判定", "跨 Trace 因果"][s]} tone="sage"/>
  <Block x={160} y={410} title="团队成果" glyph="memory" spec={["尚未验收", "拒绝不造结果", "保留接受记录"][s]} tone="yellow"/>
  <Snapshot title="委托链取权限交集，Trace只关联而不替代授权" kind="record" fields={["用户", "Agent版本", "执行主体", "实际范围"]} values={[["userA", "agent3", "svc17", "订单只读"], ["userA", "agent3", "临时token7", "task委托交集"], ["userA", "agent3", "token7撤回", "证据关联T17"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch11-access":(s,p)=><StageAccess s={s} p={p}/>,
 "llm-ch11-organization":(s,p)=><StageOrganization s={s} p={p}/>,
 "llm-ch11-task":(s,p)=><StageTask s={s} p={p}/>,
 "llm-ch11-protocol":(s,p)=><StageProtocol s={s} p={p}/>,
 "llm-ch11-governance":(s,p)=><StageGovernance s={s} p={p}/>,
};
