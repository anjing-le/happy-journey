import type {ReactNode} from 'react';
import {HUD,Block,People,Route,Volume,Note,Snapshot} from '../ch01/isoKit';

function StageSkill({s,p}:{s:number;p:boolean}){
 return <HUD caption="完整能力包先隔离检查再内部发布，运行权限仍按任务授予" metrics={[
  {label:"包内文件",value:["8", "8", "8"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"生产凭证",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"可分发版本",value:["0", "0", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="候选能力包" glyph="memory" spec={["说明 + 脚本", "外部候选隔离", "固定包摘要"][s]} tone="yellow"/>
  <Block x={400} y={265} title="准入检查" glyph="shield" spec={["依赖与声明", "静态 + 隔离验证", "运行最小权限"][s]} tone="peach"/>
  <Block x={625} y={265} title="隔离样例" glyph="server" spec={["运行时依赖", "禁止生产凭证", "持续重新检查"][s]} tone="accent"/>
  <Block x={625} y={410} title="内部仓库" glyph="db" spec={["完整包摘要", "候选不可见", "已准入版本"][s]} tone="sage"/>
  <Block x={310} y={410} title="消费者" glyph="model" spec={["按需读参考", "尚不可安装", "只装获准版本"][s]} tone="lavender"/>
  <Snapshot title="准入对象是完整能力包，脚本也被摘要与权限约束" kind="queue" fields={["完整包", "静态检查", "隔离样例", "内部发布", "运行授权"]} values={[["8个文件", "待扫描", "未运行", "不可见", "未授予"], ["摘要h17", "已检查", "无生产凭据", "待评审", "仍未授予"], ["摘要固定", "依赖已锁", "行为已验", "v2已上线", "仅当前Task"]][s]}/>
 </HUD>;
}

function StageService({s,p}:{s:number;p:boolean}){
 return <HUD caption="定义版本、运行端点与可调用资格分别变化" metrics={[
  {label:"定义版本",value:["3", "3", "3"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"在线端点",value:["2", "2", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"当前授权",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[222, 258], [338, 258]]} label="保存记录" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 258], [578, 258]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 258], [260, 258], [260, 398], [222, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[702, 258], [740, 258], [740, 398], [612, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <Route points={[[222, 398], [488, 398]]} label="检查权限" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={270} title="能力定义" glyph="memory" spec={["MCP Schema v3", "AgentSpec v2", "RAD 调用描述"][s]} tone="yellow"/>
  <Block x={400} y={270} title="资源注册" glyph="db" spec={["固定定义版本", "组合资源引用", "Watch 更新端点"][s]} tone="sage"/>
  <Block x={640} y={270} title="运行端点A" glyph="server" spec={["实例健康", "Agent 入口", "当前可调用"][s]} tone="accent"/>
  <Block x={160} y={410} title="运行端点B" glyph="server" spec={["实例扩缩容", "另一部署环境", "端点已注销"][s]} tone="accent"/>
  <Block x={550} y={410} title="发现授权" glyph="shield" spec={["在线 ≠ 授权", "绑定任务策略", "候选再过滤"][s]} tone="peach"/>
  <Snapshot title="扩缩端点不更改能力定义版本" kind="record" fields={["定义版本", "端点A", "端点B", "可调用资格"]} values={[["MCP@3", "健康", "健康", "身份另验"], ["Spec@2", "地域A", "地域B", "按环境过滤"], ["定义固定", "仍在线", "已注销", "当前重新校验"]][s]}/>
 </HUD>;
}

function StageRegistry({s,p}:{s:number;p:boolean}){
 return <HUD caption="固定摘要的候选经门禁发布，派生索引不持有权威资格" metrics={[
  {label:"候选摘要",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"权威来源",value:["1", "1", "1"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
  {label:"无门禁发布",value:["0", "0", "0"][s],tone:(false)?"peach":s===2?"sage":"neutral"},
 ]}>
  <Route points={[[237, 253], [338, 253]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [563, 253]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[687, 253], [725, 253], [725, 398], [687, 398]]} label="查询索引" active={s>=1} failed={false} paused={p}/>
  <Route points={[[563, 398], [372, 398]]} label="请求判断" active={s>=1} failed={false} paused={p}/>
  <Route points={[[248, 398], [90, 398], [90, 253], [113, 253]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={175} y={265} title="待发布版本" glyph="memory" spec={["固定候选摘要", "权威注册资源", "同一摘要"][s]} tone="yellow"/>
  <Block x={400} y={265} title="发布门禁" glyph="shield" spec={["按类型检查", "版本与可见性", "资格即时核对"][s]} tone="peach"/>
  <Block x={625} y={265} title="权威Registry" glyph="db" spec={["候选草稿", "正式发布记录", "最新在线状态"][s]} tone="sage"/>
  <Block x={625} y={410} title="发现索引" glyph="cache" spec={["不可见候选", "可重建派生", "旧缓存失效"][s]} tone="sage"/>
  <Block x={310} y={410} title="消费端" glyph="model" spec={["不可调用", "原生协议消费", "按现资格使用"][s]} tone="lavender"/>
  <Snapshot title="派生索引可重建，但在线资格仍查权威记录" kind="queue" fields={["候选摘要", "发布检查", "Registry", "派生索引", "消费"]} values={[["h17固定", "待验", "草稿", "不可见", "不允许"], ["h17固定", "通过准入", "v3上线", "建立索引", "原生协议"], ["h17固定", "版本状态已核", "当前权威", "旧缓存失效", "重新校验"]][s]}/>
 </HUD>;
}

function StageDiscovery({s,p}:{s:number;p:boolean}){
 return <HUD caption="任务需求先形成约束，候选资源过滤后才进入装配" metrics={[
  {label:"召回候选",value:["2", "8", "2", "2"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"合格候选",value:["2", "2", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"实际绑定",value:["1", "1", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[338, 243], [232, 358]]} label="检查权限" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 243], [500, 243], [500, 398], [462, 398]]} label="取回材料" active={s>=1} failed={false} paused={p}/>
  <Route points={[[462, 243], [573, 358]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 358], [735, 358], [735, 238], [697, 238]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 238], [462, 243]]} label="返回结果" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={400} y={255} title="任务需求" glyph="model" spec={["构建时依赖", "形成能力需求", "当前身份范围", "按需补充"][s]} tone="lavender"/>
  <Block x={170} y={370} title="发现与过滤" glyph="shield" spec={["锁定清单", "混合召回", "分页前过滤", "核对调用资格"][s]} tone="peach"/>
  <Block x={400} y={410} title="能力候选A" glyph="memory" spec={["固定版本", "关键词命中", "环境符合", "ARD 资源内容"][s]} tone="yellow"/>
  <Block x={635} y={370} title="能力候选B" glyph="server" spec={["启动时解析", "向量命中", "权限不符", "RAD 远程快照"][s]} tone="accent"/>
  <Block x={635} y={250} title="依赖锁定" glyph="db" spec={["LockManifest", "保留选择依据", "精确版本", "装配快照"][s]} tone="sage"/>
  <Snapshot title="召回候选先过滤，再绑定精确版本" kind="slots" fields={["Task需求", "候选A", "候选B", "合格集", "绑定"]} values={[["修退款", "Skill@2", "MCP@3", "尚待核", "lock-v1"], ["退款工具", "关键词命中", "向量命中", "2项候选", "尚未选定"], ["只允许租户A", "环境符合", "权限拒绝", "只剩A", "A@2固定"], ["补充远程能力", "ARD内容", "RAD描述", "资格已核", "调用快照"]][s]}/>
 </HUD>;
}

function StageContext({s,p}:{s:number;p:boolean}){
 return <HUD caption="当前输入固定有效组合，撤回风险版本须沿引用定位" metrics={[
  {label:"有效组合",value:["1", "1", "1", "1"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"版本混用",value:["0", "0", "0", "0"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
  {label:"新加载风险",value:["0", "0", "0", "0"][s],tone:(false)?"peach":s===3?"sage":"neutral"},
 ]}>
  <Route points={[[222, 253], [338, 253]]} label="取回材料" active={s>=0} failed={false} paused={p}/>
  <Route points={[[462, 253], [573, 253]]} label="检查权限" active={s>=1} failed={s===1} paused={p}/>
  <Route points={[[462, 253], [500, 253], [500, 398], [387, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <Route points={[[697, 253], [735, 253], [735, 398], [697, 398]]} label="保存记录" active={s>=1} failed={false} paused={p}/>
  <Route points={[[573, 398], [387, 398]]} label="提交动作" active={s>=1} failed={false} paused={p}/>
  <People x={65} y={390} label="任务参与者" count={2}/>
  <Block x={160} y={265} title="Context编译" glyph="model" spec={["信任分层装配", "精确组合版本", "输入指纹", "阻止新注入"][s]} tone="lavender"/>
  <Block x={400} y={265} title="资产解析" glyph="memory" spec={["摘要与执行分开", "依赖已锁定", "来源清单", "撤回版本 v2"][s]} tone="yellow"/>
  <Block x={635} y={265} title="一致性门" glyph="shield" spec={["按预算裁剪", "拒绝混用组合", "记录裁剪方式", "新版本重新准入"][s]} tone="peach"/>
  <Block x={635} y={410} title="组合账本" glyph="db" spec={["资源版本", "LockManifest", "ContextManifest", "反向定位 Task"][s]} tone="sage"/>
  <Block x={325} y={410} title="运行消费" glyph="server" spec={["最小必要材料", "验证后执行", "当前输入已定", "已发请求另处置"][s]} tone="accent"/>
  <Snapshot title="锁定清单、输入清单与撤回清单各自保留对象身份" kind="record" fields={["LockManifest", "Context版本", "运行引用", "撤回"]} values={[["候选组合", "摘要先载入", "最小材料", "无"], ["依赖已锁", "拒绝混用", "固定组合", "无"], ["精确版本", "P17输入指纹", "Task可追溯", "反向关系已存"], ["新版本再审", "停止旧注入", "已发请求另查", "Skill-v2撤回"]][s]}/>
 </HUD>;
}

export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 "llm-ch15-skill":(s,p)=><StageSkill s={s} p={p}/>,
 "llm-ch15-service":(s,p)=><StageService s={s} p={p}/>,
 "llm-ch15-registry":(s,p)=><StageRegistry s={s} p={p}/>,
 "llm-ch15-discovery":(s,p)=><StageDiscovery s={s} p={p}/>,
 "llm-ch15-context":(s,p)=><StageContext s={s} p={p}/>,
};
