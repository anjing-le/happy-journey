import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageCapabilities({s,p}:{s:number;p:boolean}){
 return <HUD caption="模型提出意图，Host 连接能力，远程任务仍要独立验收" metrics={[
  {label:"当前工具",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"远程任务",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"父任务责任",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="模型意图" glyph="model" spec={["Function Call", "MCP 方法", "A2A 委派"][s]} tone="lavender"/>
  <Block x={170} y={370} title="连接 Host" glyph="server" spec={["Schema 校验", "会话与发现", "任务映射"][s]} tone="accent"/>
  <Block x={400} y={410} title="本地工具" glyph="cpu" spec={["确定性函数", "change.create", "同一业务约束"][s]} tone="accent"/>
  <Block x={635} y={370} title="远程 Agent" glyph="model" spec={["尚未委派", "仅发现能力", "独立任务 #7"][s]} tone="lavender"/>
  <Block x={635} y={250} title="结果证据" glyph="db" spec={["返回结构", "工具版本", "验收后采用"][s]} tone="sage"/>
  <Snapshot title="三种协议对应不同交接对象" kind="record" fields={["模型意图", "Host调用", "远程任务", "采用结果"]} values={[["函数参数", "本地函数", "无", "校验结构"], ["change.create", "MCP request7", "无", "查change17"], ["委派目标", "A2A消息", "Task remote9", "父方已验"]][s]}/>
 </HUD>;
}

function StageEnvironment({s,p}:{s:number;p:boolean}){
 return <HUD caption="可写工作区与凭证出口共同决定一次动作能影响哪里" metrics={[
  {label:"vCPU额度",value:["2", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"长期密钥",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"活动租约",value:["1", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="环境配置" glyph="memory" spec={["镜像 / 资源", "任务工作区", "生命周期契约"][s]} tone="yellow"/>
  <Block x={400} y={265} title="任务沙箱" glyph="server" spec={["2 vCPU", "无生产密钥", "短期凭证"][s]} tone="accent"/>
  <Block x={635} y={265} title="网络出口" glyph="shield" spec={["可达性待审", "允许目标域", "撤回凭证"][s]} tone="peach"/>
  <Block x={635} y={410} title="成果存储" glyph="db" spec={["临时文件", "待验证产物", "转存后销毁"][s]} tone="sage"/>
  <Block x={325} y={410} title="宿主资源" glyph="cpu" spec={["共享机器", "任务外不可达", "租约已释放"][s]} tone="accent"/>
  <Snapshot title="环境生命周期同时管理文件、凭证与产物" kind="queue" fields={["分配", "注入凭证", "执行", "产物转存", "销毁"]} values={[["镜像v3", "无生产密钥", "待执行", "无", "未销毁"], ["私有分支", "仅测试范围", "补丁v2", "待核验", "未销毁"], ["环境已停", "已撤销", "结果已存", "hash已验", "临时层清除"]][s]}/>
 </HUD>;
}

function StageControl({s,p}:{s:number;p:boolean}){
 return <HUD caption="审批绑定实际对象与参数，批准后仍需重新检查" metrics={[
  {label:"实际写入",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"待审批",value:["0", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"批准版本",value:["0", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="任务意图" glyph="model" spec={["修改订单", "请求预览", "收到纠偏"][s]} tone="lavender"/>
  <Block x={400} y={265} title="策略判定" glyph="shield" spec={["ALLOW / ASK", "等待批准", "更新权威状态"][s]} tone="peach"/>
  <Block x={625} y={265} title="操作执行" glyph="server" spec={["尚未放行", "参数摘要 v1", "重新准入"][s]} tone="accent"/>
  <Block x={625} y={410} title="审批收件箱" glyph="db" spec={["风险分级", "Preview ID", "批准已落盘"][s]} tone="sage"/>
  <Block x={310} y={410} title="结果核验" glyph="shield" spec={["动作未发生", "仍未执行", "Verify 回执"][s]} tone="peach"/>
  <Snapshot title="同意草稿不能被用于另一次发布请求" kind="record" fields={["对象", "参数摘要", "批准类型", "重新准入"]} values={[["order42", "金额80", "未批准", "ASK"], ["order42/v1", "摘要h7", "仅退款", "待执行"], ["order42/v2", "摘要已变", "旧批准失效", "拒绝执行"]][s]}/>
 </HUD>;
}

function StageInteraction({s,p}:{s:number;p:boolean}){
 return <HUD caption="业务语义事件保存在服务端，各终端只拿授权视图" metrics={[
  {label:"最新事件",value:["12", "15", "18"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"已消费游标",value:["12", "12", "18"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"执行任务",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="进入队列" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="Harness" glyph="model" spec={["语义状态", "界面声明", "恢复原任务"][s]} tone="lavender"/>
  <Block x={400} y={270} title="事件通道" glyph="queue" spec={["task / event-id", "AG-UI 事件", "关联响应 ID"][s]} tone="yellow"/>
  <Block x={640} y={270} title="受信组件" glyph="server" spec={["身份裁剪", "A2UI 组件", "requires_action"][s]} tone="accent"/>
  <Block x={160} y={410} title="事件存储" glyph="db" spec={["持久事实", "游标 12", "补读到 18"][s]} tone="sage"/>
  <Block x={550} y={410} title="用户终端" glyph="shield" spec={["受限视图", "渲染受信组件", "响应原请求"][s]} tone="peach"/>
  <Snapshot title="终端只读取授权事件，工具响应关联原调用" kind="queue" fields={["事件12", "事件13", "事件14", "响应关联"]} values={[["进度已读", "工具待确认", "未消费", "call7"], ["受信表单", "用户批准", "已消费", "call7"], ["确认已存", "工具结果", "游标14", "call7已应用"]][s]}/>
 </HUD>;
}

function StageQuality({s,p}:{s:number;p:boolean}){
 return <HUD caption="单次核验与跨版本评估分别取证，候选修复不能直改生产" metrics={[
  {label:"候选版本",value:["1", "1", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"失败样本",value:["1", "4", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"绕过门禁",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="任务执行" glyph="model" spec={["输入版本 v1", "同一输入", "候选 v2"][s]} tone="lavender"/>
  <Block x={400} y={265} title="动作环境" glyph="server" spec={["Action + 环境", "执行已结束", "隔离复跑"][s]} tone="accent"/>
  <Block x={625} y={265} title="任务Verifier" glyph="shield" spec={["核对Outcome", "本次不通过", "修复后核验"][s]} tone="peach"/>
  <Block x={625} y={410} title="证据仓库" glyph="db" spec={["Trace + 回执", "失败样本", "对照结果"][s]} tone="sage"/>
  <Block x={310} y={410} title="发布评估" glyph="cpu" spec={["尚未准入", "多样本评估", "安全回归门禁"][s]} tone="accent"/>
  <Snapshot title="错误审批产生样本，最小修复进入新发布组合" kind="record" fields={["失败样本", "Policy", "本次核验", "跨版本评估"]} values={[["草稿误当发布", "v1", "Outcome失败", "待分析"], ["证据已固定", "v1", "单次Verifier", "固定测试集"], ["保留反例", "v2 候选", "修复已验", "安全回归已验"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch06-capabilities":(s,p)=><StageCapabilities s={s} p={p}/>,
 "llm-ch06-environment":(s,p)=><StageEnvironment s={s} p={p}/>,
 "llm-ch06-control":(s,p)=><StageControl s={s} p={p}/>,
 "llm-ch06-interaction":(s,p)=><StageInteraction s={s} p={p}/>,
 "llm-ch06-quality":(s,p)=><StageQuality s={s} p={p}/>,
};
