import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageRuntime({s,p}:{s:number;p:boolean}){
 return <HUD caption="日志解释经过，接点缩短恢复，围栏阻止旧写" metrics={[
  {label:"事件水位",value:["8", "12", "12", "12"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"快照水位",value:["8", "10", "10", "12"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"重复副作用",value:["0", "0", "0", "0"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="保存记录" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="执行实例" glyph="server" spec={["Worker A", "事件追加", "租约过期", "Worker B"][s]} tone="accent"/>
  <Block x={400} y={265} title="事件日志" glyph="db" spec={["序号 8", "序号 12", "序号 12", "重放 11–12"][s]} tone="sage"/>
  <Block x={625} y={265} title="检查点" glyph="memory" spec={["接点 #8", "接点 #10", "接点 #10", "重建到 #12"][s]} tone="yellow"/>
  <Block x={625} y={410} title="外部系统" glyph="db" spec={["op-42 未知", "回执已存", "先查询", "已确认提交"][s]} tone="sage"/>
  <Block x={310} y={410} title="写入围栏" glyph="shield" spec={["epoch 4", "epoch 4", "拒绝旧代", "epoch 5"][s]} tone="peach"/>
  <Snapshot title="快照只到10，接管后还要重放11与12" kind="queue" fields={["event9", "event10", "event11", "event12", "接点"]} values={[["未写入", "未写入", "未写入", "未写入", "cp8"], ["已存", "已存", "已存", "已存", "cp10"], ["已存", "已存", "结果待查", "结果待查", "cp10"], ["已包含", "已包含", "已重放", "已重放", "cp12"]][s]}/>
 </HUD>;
}

function StageWorkspace({s,p}:{s:number;p:boolean}){
 return <HUD caption="只读基底共享，写入进入私有分支，成果另行提升" metrics={[
  {label:"物理基底",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"私有分支",value:["2", "2", "2"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"稳定成果",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="提交动作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="只读镜像" glyph="memory" spec={["Base v3", "Base v3", "不可变来源"][s]} tone="yellow"/>
  <Block x={170} y={370} title="任务分支A" glyph="server" spec={["CoW 私有层", "代次 7", "成果已固定"][s]} tone="accent"/>
  <Block x={400} y={410} title="任务分支B" glyph="server" spec={["CoW 私有层", "代次 8", "独立不互写"][s]} tone="accent"/>
  <Block x={635} y={370} title="文件入口" glyph="shield" spec={["租户边界", "拒绝旧句柄", "验证摘要"][s]} tone="peach"/>
  <Block x={635} y={250} title="产物仓库" glyph="db" spec={["临时成果", "待核验", "Artifact hash"][s]} tone="sage"/>
  <Snapshot title="共享Base不能被任务分支覆写" kind="partition" fields={["Base-v3", "私有层A", "私有层B", "写入代次", "产物"]} values={[["只读", "仅A可写", "仅B可写", "epoch7", "临时文件"], ["只读", "拒绝旧句柄", "继续私有写", "epoch8", "待验证"], ["只读", "不再修改", "独立保留", "已核对", "hash固定"]][s]}/>
 </HUD>;
}

function StageMemory({s,p}:{s:number;p:boolean}){
 return <HUD caption="候选经验经合并与冲突核对后写入，撤回沿派生传播" metrics={[
  {label:"候选记忆",value:["8", "3", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"有效来源",value:["4", "4", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"旧派生项",value:["6", "6", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="查询索引" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="查询索引" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="经验入口" glyph="memory" spec={["来源 + 时效", "候选合并", "撤回请求"][s]} tone="yellow"/>
  <Block x={400} y={265} title="冲突复核" glyph="shield" spec={["稳定性判断", "验证适用条件", "先停止召回"][s]} tone="peach"/>
  <Block x={635} y={265} title="长期存储" glyph="db" spec={["Persona 基底", "保留版本", "标记撤回"][s]} tone="sage"/>
  <Block x={635} y={410} title="召回重排" glyph="model" spec={["多路候选", "按场景精排", "禁止旧引用"][s]} tone="lavender"/>
  <Block x={325} y={410} title="派生缓存" glyph="cache" spec={["摘要 / 索引", "已更新来源", "清理后重建"][s]} tone="sage"/>
  <Snapshot title="同一记忆条目保留来源，删除传播到派生资产" kind="record" fields={["entry17", "来源", "适用条件", "摘要缓存"]} values={[["候选", "任务T17", "项目A", "未发布"], ["已合并", "T17/证据e4", "项目A/v3", "版本m2"], ["已撤回", "来源已失效", "禁止新召回", "已删除"]][s]}/>
 </HUD>;
}

function StageKnowledge({s,p}:{s:number;p:boolean}){
 return <HUD caption="文档更新走版本水位，权限过滤在检索前就生效" metrics={[
  {label:"可用水位",value:["3", "3", "4"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"索引版本",value:["1", "2", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"越界召回",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="运行操作" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="文档源" glyph="memory" spec={["文档 v3", "文档 v4", "当前权限"][s]} tone="yellow"/>
  <Block x={400} y={270} title="解析索引" glyph="cpu" spec={["切片 8", "新索引构建", "已切换水位"][s]} tone="accent"/>
  <Block x={640} y={270} title="检索入口" glyph="model" spec={["查旧水位", "仍查旧索引", "身份过滤后排"][s]} tone="lavender"/>
  <Block x={160} y={410} title="索引存储" glyph="db" spec={["水位 3", "水位 3 + 4", "水位 4"][s]} tone="sage"/>
  <Block x={550} y={410} title="权限决策" glyph="shield" spec={["租户 A", "删除传播中", "授权命中"][s]} tone="peach"/>
  <Snapshot title="构建新索引时仍读旧水位，切换后统一版本" kind="partition" fields={["文档", "旧索引", "新索引", "读水位", "授权"]} values={[["v3", "index3", "无", "3", "租户A"], ["v4", "继续可读", "index4构建", "3", "租户A"], ["v4固定", "待回收", "index4已验", "4", "先过滤"]][s]}/>
 </HUD>;
}

function StageGovern({s,p}:{s:number;p:boolean}){
 return <HUD caption="统一对象契约不等于一种数据库，容灾同时检验语义与权限" metrics={[
  {label:"权威事实",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"恢复水位",value:["12", "12", "12"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"悬空引用",value:["2", "1", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 313]]} label="返回结果" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 253]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 313], [578, 398]]} label="查询索引" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [338, 313]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={325} title="统一契约" glyph="shield" spec={["对象标识", "一致性分层", "恢复校验"][s]} tone="peach"/>
  <Block x={160} y={265} title="运行事实" glyph="db" spec={["顺序事件", "主副本同步", "任务水位 12"][s]} tone="sage"/>
  <Block x={640} y={265} title="工作产物" glyph="memory" spec={["文件与摘要", "版本快照", "不可变引用"][s]} tone="yellow"/>
  <Block x={640} y={410} title="语义资产" glyph="cache" spec={["索引可重建", "权限随版本", "重建后核验"][s]} tone="sage"/>
  <Block x={160} y={410} title="备用执行" glyph="server" spec={["未接管", "切到新区域", "按事实续跑"][s]} tone="accent"/>
  <Snapshot title="容灾核验的不只有数据库活着，还有跨对象引用" kind="record" fields={["Task水位", "工作文件", "产物摘要", "权限版本"]} values={[["event12", "ws-v7", "hash17", "policy3"], ["副本12", "快照v7", "核对hash17", "policy3"], ["恢复已验", "引用可读", "摘要已验", "授权已验"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch08-runtime":(s,p)=><StageRuntime s={s} p={p}/>,
 "llm-ch08-workspace":(s,p)=><StageWorkspace s={s} p={p}/>,
 "llm-ch08-memory":(s,p)=><StageMemory s={s} p={p}/>,
 "llm-ch08-knowledge":(s,p)=><StageKnowledge s={s} p={p}/>,
 "llm-ch08-govern":(s,p)=><StageGovern s={s} p={p}/>,
};
