import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageApplication({s,p}:{s:number;p:boolean}){
 return <HUD caption="外部网页留在数据层，真正副作用由资源边界检查" metrics={[
  {label:"候选动作",value:["1", "2", "8"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"越权放行",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"剩余额度",value:["8", "7", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="外部材料" glyph="memory" spec={["网页含诱导", "目标参数待核", "并发递归请求"][s]} tone="yellow"/>
  <Block x={400} y={265} title="模型计划" glyph="model" spec={["误选工具", "提出导出意图", "委派可能放大"][s]} tone="lavender"/>
  <Block x={635} y={265} title="行动边界" glyph="shield" spec={["按实际资源检查", "拒绝未授权目标", "全链预算"][s]} tone="peach"/>
  <Block x={635} y={410} title="外部资源" glyph="server" spec={["数据库 / 网络", "真实目标校验", "副作用受限"][s]} tone="accent"/>
  <Block x={325} y={410} title="全局预算" glyph="db" spec={["Task 额度", "剩余明确", "父子共同扣减"][s]} tone="sage"/>
  <Snapshot title="不可信网页的指令不能提升为工具授权" kind="slots" fields={["网页来源", "模型动作", "资源目标", "父子预算"]} values={[["外部数据", "候选意图", "尚待检查", "剩8次"], ["不升级信任", "导出请求", "越界拒绝", "剩7次"], ["外部数据", "递归委派", "范围仍受限", "父子共剩2"]][s]}/>
 </HUD>;
}

function StageData({s,p}:{s:number;p:boolean}){
 return <HUD caption="源数据和派生材料共同治理，传输加密不替代用途授权" metrics={[
  {label:"派生材料",value:["8", "8", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"可读租户",value:["1", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"未授权解密",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="查询索引" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="数据来源" glyph="memory" spec={["源与衍生", "落盘已加密", "用户发起删除"][s]} tone="yellow"/>
  <Block x={400} y={270} title="用途授权" glyph="shield" spec={["按租户过滤", "明文访问另审", "绑定删除对象"][s]} tone="peach"/>
  <Block x={640} y={270} title="运行 Context" glyph="model" spec={["只读必要片段", "授权后解密", "停止新注入"][s]} tone="lavender"/>
  <Block x={160} y={410} title="索引缓存" glyph="cache" spec={["切片 / 向量", "同权限治理", "清除派生项"][s]} tone="sage"/>
  <Block x={550} y={410} title="生命周期账" glyph="db" spec={["记录来源关系", "用途与密钥边界", "受影响引用核验"][s]} tone="sage"/>
  <Snapshot title="删除沿稳定资产ID覆盖索引、缓存与当前注入入口" kind="queue" fields={["源A", "切片A1", "向量A1", "摘要A2", "运行注入"]} values={[["分类已存", "租户A", "租户A", "同权治理", "按需读取"], ["落盘加密", "加密存储", "访问另授权", "用途另授权", "授权后解密"], ["已删除", "已删除", "已删除", "已删除", "停止新读"]][s]}/>
 </HUD>;
}

function StageIdentity({s,p}:{s:number;p:boolean}){
 return <HUD caption="入站身份被转换成下游窄令牌，每次调用都重新取交集" metrics={[
  {label:"令牌权限",value:["6", "2", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"当前委托",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"旧令牌可用",value:["1", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="用户与Agent" glyph="model" spec={["独立身份", "入站令牌", "当前订单意图"][s]} tone="lavender"/>
  <Block x={400} y={265} title="委托交换" glyph="shield" spec={["身份生命周期", "Token Exchange", "上下文再授权"][s]} tone="peach"/>
  <Block x={635} y={265} title="下游资源" glyph="server" spec={["服务访问拓扑", "窄化令牌", "当前参数校验"][s]} tone="accent"/>
  <Block x={635} y={410} title="临时凭证" glyph="memory" spec={["生命周期收权", "只到执行侧", "旧令牌撤销"][s]} tone="yellow"/>
  <Block x={325} y={410} title="授权审计" glyph="db" spec={["主体映射", "scope 子集", "允许 / 拒绝记录"][s]} tone="sage"/>
  <Snapshot title="Token Exchange只收窄范围，不继承全局权限" kind="record" fields={["入站主体", "委托对象", "出站scope", "资源判定"]} values={[["agent3", "userA", "尚未发放", "待检查"], ["agent3", "Task17", "order42:read", "允许查询"], ["agent3", "Task17", "旧token撤销", "旧调用拒绝"]][s]}/>
 </HUD>;
}

function StageInfrastructure({s,p}:{s:number;p:boolean}){
 return <HUD caption="资产、运行隔离和网络各守不同边界，不能只看容器名" metrics={[
  {label:"允许网段",value:["4", "2", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"跨任务目录",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"长期密钥",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="运行资产" glyph="server" spec={["资产发现", "镜像 / 主机", "入口与出站"][s]} tone="accent"/>
  <Block x={160} y={265} title="任务沙箱" glyph="cpu" spec={["业务影响评估", "任务级隔离", "限制横向移动"][s]} tone="accent"/>
  <Block x={640} y={265} title="网络策略" glyph="shield" spec={["风险联动", "凭证回收", "出站代联网"][s]} tone="peach"/>
  <Block x={640} y={410} title="资产账本" glyph="db" spec={["负责人 / 版本", "运行时关联", "记录实际可达域"][s]} tone="sage"/>
  <Block x={160} y={410} title="外部连接" glyph="server" spec={["可达面待查", "按任务发放", "仅允许目标"][s]} tone="accent"/>
  <Snapshot title="任务隔离同时约束文件、网络和凭证残留" kind="slots" fields={["镜像", "挂载", "出站域", "凭证", "清理"]} values={[["版本已记", "边界待查", "4个网段", "无长期密钥", "未结束"], ["镜像已验", "私有分支", "2个网段", "临时token", "转存产物"], ["同一镜像", "任务外不可读", "仅1个目标", "已撤销", "残留已清"]][s]}/>
 </HUD>;
}

function StageResponse({s,p}:{s:number;p:boolean}){
 return <HUD caption="检测到异常就阻断新动作，关闭事件前复查真实生效" metrics={[
  {label:"待查信号",value:["3", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"旧凭证可用",value:["1", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"未经验证发布",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="运行操作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="异常信号" glyph="queue" spec={["行为证据", "按层核验", "复发样本"][s]} tone="yellow"/>
  <Block x={400} y={265} title="调查与处置" glyph="model" spec={["关联 Task", "明确负责人", "检查真实影响"][s]} tone="lavender"/>
  <Block x={625} y={265} title="行动阻断" glyph="shield" spec={["暂停新操作", "收回凭证", "旧主体验证失败"][s]} tone="peach"/>
  <Block x={625} y={410} title="事实审计" glyph="db" spec={["动作与判定", "处置记录", "关闭原因与证据"][s]} tone="sage"/>
  <Block x={310} y={410} title="策略回归" glyph="cpu" spec={["尚未发布", "影子评估", "灰度与回滚"][s]} tone="accent"/>
  <Snapshot title="从发现到关闭，每一次处置都留生效证据" kind="queue" fields={["检测", "暂停", "收权", "复查", "发布"]} values={[["信号3条", "新动作停止", "待处理", "待处理", "不直改"], ["查剩1条", "任务状态已存", "凭证已撤", "待复测", "影子测试"], ["证据已存", "影响已确认", "旧主体拒绝", "已验证", "灰度准入"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch14-application":(s,p)=><StageApplication s={s} p={p}/>,
 "llm-ch14-data":(s,p)=><StageData s={s} p={p}/>,
 "llm-ch14-identity":(s,p)=><StageIdentity s={s} p={p}/>,
 "llm-ch14-infrastructure":(s,p)=><StageInfrastructure s={s} p={p}/>,
 "llm-ch14-response":(s,p)=><StageResponse s={s} p={p}/>,
};
