import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageCompact({s,p}:{s:number;p:boolean}){
 return <HUD caption="把大结果移出窗口，先保存事实再生成可核查摘要" metrics={[
  {label:"窗口Token",value:["118K", "42K", "36K"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"已存事实",value:["5", "8", "8"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"材料引用",value:["0", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="当前窗口" glyph="model" spec={["118K/128K", "42K/128K", "36K/128K"][s]} tone="lavender"/>
  <Block x={400} y={265} title="压缩门禁" glyph="shield" spec={["先提交事实", "摘要 + 引用", "重建后核对"][s]} tone="peach"/>
  <Block x={635} y={265} title="扫描原件" glyph="memory" spec={["30000 行", "按范围读取", "完整原件保留"][s]} tone="yellow"/>
  <Block x={635} y={410} title="任务事实" glyph="db" spec={["审批 / op-id", "事件已提交", "接点 #14"][s]} tone="sage"/>
  <Block x={325} y={410} title="下一窗口" glyph="model" spec={["尚未重建", "引用取回", "目标与证据齐"][s]} tone="lavender"/>
  <Snapshot title="活动窗口卸载材料，但完整扫描文件仍可寻址" kind="slots" fields={["规则", "目标", "审批", "扫描材料", "原件"]} values={[["保留", "保留", "尚在旧消息", "118K", "scan-v1"], ["保留", "保留", "已存Task", "42K 摘要", "scan-v1"], ["保留", "保留", "已存Task", "36K 引用", "校验已验"]][s]}/>
 </HUD>;
}

function StageState({s,p}:{s:number;p:boolean}){
 return <HUD caption="身份、交互与业务任务分别存活，产物另走发布门槛" metrics={[
  {label:"业务Task",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"会话入口",value:["1", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"成果状态",value:["草稿", "待验", "就绪"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="当前请求" glyph="server" spec={["Call A", "Call B", "Call B"][s]} tone="accent"/>
  <Block x={160} y={265} title="会话入口" glyph="model" spec={["Session S1", "Session S2", "Session S2"][s]} tone="lavender"/>
  <Block x={640} y={265} title="同一任务" glyph="db" spec={["Task T17", "日志 + 接点", "目标未变"][s]} tone="sage"/>
  <Block x={640} y={410} title="工作区" glyph="memory" spec={["草稿文件", "快照 + op-id", "不可变产物"][s]} tone="yellow"/>
  <Block x={160} y={410} title="发布验收" glyph="shield" spec={["Draft", "核验中", "Ready ≠ 发布"][s]} tone="peach"/>
  <Snapshot title="四个 ID 对应四种存活范围" kind="record" fields={["请求", "会话", "业务 Task", "成果"]} values={[["Call1", "Session1", "T17", "Draft"], ["Call2", "Session2", "T17", "接点已存"], ["Call2", "Session2", "T17", "Ready非发布"]][s]}/>
 </HUD>;
}

function StageAssets({s,p}:{s:number;p:boolean}){
 return <HUD caption="经历先经过证据筛选，不能覆盖当前权威业务事实" metrics={[
  {label:"候选经验",value:["6", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"直接升格",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"权威制度",value:["v3", "v4", "v4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="候选经验" glyph="memory" spec={["一次修复", "有条件成功", "四类分层"][s]} tone="yellow"/>
  <Block x={400} y={270} title="写入门禁" glyph="shield" spec={["检查结果证据", "来源与冲突", "验证适用范围"][s]} tone="peach"/>
  <Block x={640} y={270} title="长期记忆" glyph="db" spec={["项目范围", "条件 / 时效", "Episodic"][s]} tone="sage"/>
  <Block x={160} y={410} title="权威知识" glyph="db" spec={["发布制度 v3", "当前制度 v4", "所有者维护"][s]} tone="sage"/>
  <Block x={550} y={410} title="成熟方法" glyph="server" spec={["待复用", "仍须核对", "测试后 Skill"][s]} tone="accent"/>
  <Snapshot title="候选经验携带适用条件，不能直接盖过制度" kind="record" fields={["经验", "适用范围", "权威制度", "发布方法"]} values={[["修复一次", "项目A", "制度v3", "未形成"], ["结果已存", "项目A/版本3", "制度v4", "仍待验证"], ["有条件经验", "时效30日", "制度v4固定", "Skill待评估"]][s]}/>
 </HUD>;
}

function StageSkills({s,p}:{s:number;p:boolean}){
 return <HUD caption="先发现方法，再读依赖和脚本，执行权始终不外扩" metrics={[
  {label:"完整载入",value:["0", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"当前候选",value:["300", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"生产放行",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="请求判断" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="发现目录" glyph="memory" spec={["300 个摘要", "选中 1 项", "候选 v2"][s]} tone="yellow"/>
  <Block x={400} y={265} title="当前窗口" glyph="model" spec={["只读摘要", "加载执行说明", "固定版本"][s]} tone="lavender"/>
  <Block x={625} y={265} title="行动策略" glyph="shield" spec={["当前工具集", "脚本同样受控", "发布门禁"][s]} tone="peach"/>
  <Block x={625} y={410} title="隔离运行" glyph="server" spec={["未执行", "脚本 + 模板", "代表样例测试"][s]} tone="accent"/>
  <Block x={310} y={410} title="方法仓库" glyph="db" spec={["Skill v1", "锁定依赖", "Skill v2 已验"][s]} tone="sage"/>
  <Snapshot title="发现摘要与执行内容分层加载" kind="slots" fields={["候选目录", "摘要", "执行说明", "脚本依赖", "发布"]} values={[["300项", "当前已读", "未加载", "未加载", "v1"], ["选1项", "范围已核", "已加载", "锁定py3", "v1 固定"], ["选1项", "已修订", "候选v2", "样例已验", "v2 过门禁"]][s]}/>
 </HUD>;
}

function StageGovern({s,p}:{s:number;p:boolean}){
 return <HUD caption="撤回信息要沿派生关系清除，变更再走回归门禁" metrics={[
  {label:"残余引用",value:["8", "2", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"变更版本",value:["1", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"直接上线",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="查询索引" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="资源控制" glyph="shield" spec={["停止新读取", "候选版本", "灰度复核"][s]} tone="peach"/>
  <Block x={160} y={265} title="源与切片" glyph="db" spec={["撤回源 A", "清理派生", "版本 A2"][s]} tone="sage"/>
  <Block x={640} y={265} title="摘要与缓存" glyph="cache" spec={["旧引用仍在", "失效清理", "引用已更新"][s]} tone="sage"/>
  <Block x={640} y={410} title="运行窗口" glyph="model" spec={["禁止新注入", "候选装配", "同场景比较"][s]} tone="lavender"/>
  <Block x={160} y={410} title="回归样本" glyph="memory" spec={["受影响任务", "场景 / 租户", "核验泄漏退化"][s]} tone="yellow"/>
  <Snapshot title="撤回 source-A 必须覆盖全部派生引用" kind="queue" fields={["源文件", "切片", "向量", "摘要缓存", "运行注入"]} values={[["停止读取", "待清理", "待清理", "待清理", "禁止新读"], ["已删除", "已删除", "已删除", "待验证", "候选A2"], ["已删除", "已删除", "已删除", "失效已验", "回归已验"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch05-compact":(s,p)=><StageCompact s={s} p={p}/>,
 "llm-ch05-state":(s,p)=><StageState s={s} p={p}/>,
 "llm-ch05-assets":(s,p)=><StageAssets s={s} p={p}/>,
 "llm-ch05-skills":(s,p)=><StageSkills s={s} p={p}/>,
 "llm-ch05-govern":(s,p)=><StageGovern s={s} p={p}/>,
};
