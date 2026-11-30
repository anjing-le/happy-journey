import {HUD,Block,People,Route,Volume,Note,Snapshot} from './isoKit';
import type {ReactNode} from 'react';

function Tasks({s,p}:{s:number;p:boolean}){
 const pass=[0,0,3],queued=[0,1,0];
 return <HUD metrics={[{label:'核验项',value:`${pass[s]}/3`,tone:s===2?'sage':'yellow'},{label:'窗口',value:`${[24,118,46][s]}K/128K`,tone:s===1?'peach':'neutral'},{label:'未处理反馈',value:String(queued[s])}]} caption="同一份补丁从口头结论走到可检查的交付">
  <Snapshot title="补丁修复的当前事实" kind="queue" fields={["文件差异","测试调用","测试结果","任务验收"]} values={[["未产生","未启动","未核验","未完成"],["patch-v1","test42","失败已存","退回修复"],["patch-v2","test43","测试已验","产物已确认"]][s]}/>
  <Route points={[[150,275],[280,275]]} label="任务" active paused={p}/>
  <Route points={[[380,265],[520,265]]} label="改文件" active={s>0} paused={p}/>
  <Route points={[[640,265],[695,265],[695,398],[642,398]]} active={s>0} failed={s===1} paused={p}/>
  <Route points={[[525,405],[335,405],[335,315]]} label={s===2?'验证后交付':'报错回到判断'} active={s>0} failed={s===1} paused={p}/>
  <People x={105} y={275} label="用户定目标" count={1}/>
  <Block x={330} y={275} title="决策循环" spec="Context · 128K" load={[24/128*100,118/128*100,46/128*100][s]} glyph="model" tone="lavender"/>
  <Block x={580} y={275} title="隔离工作区" spec="repo · diff" glyph="server" tone="accent"/>
  <Block x={580} y={410} title="测试与构建" spec="3 项验收" glyph="cpu" tone={s===2?'sage':'peach'}/>
  <Note x={695} y={330}>运行测试</Note>
  <Volume x={185} y={375} amount={queued[s]} capacity={1} label="待处理失败"/>
 </HUD>;
}
function Forms({s,p}:{s:number;p:boolean}){
 return <HUD metrics={[{label:'独立角色',value:s===3?'3':'1'},{label:'持久接点',value:s>=2?'已保存':'会话内',tone:s>=2?'sage':'yellow'},{label:'人工确认',value:s===4?'写前审批':'目标 / 验收'}]} caption="持续、分工和固定流程是不同轴，不是逐级替代">
  <Snapshot title="同一个目标，不同的持续与分工边界" kind="slots" fields={["下一步决定","当前上下文","持久接点","评审权"]} values={[["人或代码","当前问答","未启用","人验收"],["单角色","单个窗口","会话内","同一角色"],["单角色","可重建窗口","cp3已存","人验收"],["按职责分工","A/B/C独立","共享Task","C可退回"],["固定加动态","仅调查子任务","Task已存","高风险审批"]][s]}/>
  <Route points={[[150,250],[280,250]]} label={s===0?'人定下一步':'任务目标'} active paused={p}/>
  <Route points={[[380,250],[530,250]]} label={s===4?'固定校验':'受限动作'} active={s>0} paused={p}/>
  <Route points={[[580,290],[580,380],[390,380],[335,300]]} label={s===3?'评审可退回':'执行反馈'} active={s>0} paused={p} failed={s===3}/>
  <Route points={[[275,290],[245,290],[245,393],[270,393]]} active={s===2} paused={p} dashed/>
  <Note x={160} y={340}>保存 / 恢复</Note>
  <People x={105} y={250} label="业务负责人" count={1}/>
  <Block x={330} y={250} title={s===3?'规划角色':'任务判断'} spec={s===3?'独立 Context A':'Context · 128K'} glyph="model" tone="lavender"/>
  <Block x={580} y={250} title={s===3?'编写角色':'工具执行'} spec={s===3?'Context B · 写库':'限定工作区'} glyph={s===3?'model':'server'} tone={s===0?'ghost':'accent'}/>
  <Block x={580} y={405} title={s===3?'独立评审':'结果核验'} spec={s===3?'Context C · 只读':'测试 / 证据'} glyph="shield" tone={s===0?'ghost':'sage'}/>
  <Block x={330} y={405} title="持久任务" spec={s>=2?'接点 #3':'未启用'} glyph="db" tone={s>=2?'yellow':'ghost'}/>
 </HUD>;
}
function Production({s,p}:{s:number;p:boolean}){
 return <HUD metrics={[{label:'业务任务',value:'1'},{label:'操作号',value:'op-42'},{label:'恢复 / 授权',value:['未定义','定责任','先对账','逐次验权'][s],tone:s>1?'sage':'yellow'}]} caption="同一个修改任务，增加可靠性不能扩大授权范围">
  <Snapshot title="op-42 的实际回执与恢复位置" kind="record" fields={["Task","执行实例","外部回执","批准"]} values={[["T17","A","未确认","未定义"],["T17","A","op42已存","范围已定"],["T17","B接管","查询已确认","重新核对"],["T17","B","不重复提交","参数变化拒绝"]][s]}/>
  <Route points={[[150,260],[280,260]]} label="执行请求" active paused={p}/>
  <Route points={[[380,260],[530,260]]} label={s===3?'参数 / 版本再校验':'外部动作'} active={s!==3} failed={s===3} paused={p}/>
  <Route points={[[635,295],[695,295],[695,393],[642,393]]} label="实际回执" active={s>=2} paused={p}/>
  <Route points={[[275,393],[240,393],[240,250],[273,250]]} active={s===2} paused={p}/>
  <Note x={180} y={340}>读接点再续跑</Note>
  <People x={100} y={260} label="业务授权人" count={1}/>
  <Block x={330} y={260} title="执行实例" spec={s===2?'新实例 B':'实例 A'} glyph="server" tone={s===2?'sage':'accent'}/>
  <Block x={580} y={260} title="操作边界" spec={s===3?'批准 ≠ 永久放行':'生产写入'} glyph="shield" tone={s===3?'peach':'yellow'}/>
  <Block x={330} y={405} title="任务接点" spec="进度 / 副作用号" glyph="db" tone="sage"/>
  <Block x={580} y={405} title="外部账本" spec="op-42 已提交" glyph="db" tone="lavender"/>
 </HUD>;
}
export const isoScenes:Record<string,(s:number,p:boolean)=>ReactNode>={
 'llm-tasks':(s,p)=><Tasks s={s} p={p}/>,
 'llm-forms':(s,p)=><Forms s={s} p={p}/>,
 'llm-production':(s,p)=><Production s={s} p={p}/>,
};

export function ApplicationPlatform({paused}:{paused:boolean}){
 return <HUD metrics={[{label:'业务任务',value:'1'},{label:'共享职责',value:'3'},{label:'最终验收',value:'业务方',tone:'sage'}]} caption="框架提供抽象，平台提供共享保障，业务仍定义目的与成功">
  <Snapshot title="同一条交付记录中的三个责任归属" fields={["业务Task","框架Session","平台环境","验收依据"]} values={["T17/目标","S7/循环","sb7/隔离","测试与差异"]}/>
  <Route points={[[150,275],[280,275]]} label="任务契约" active paused={paused}/>
  <Route points={[[390,275],[535,275]]} label="受控运行" active paused={paused}/>
  <Route points={[[645,305],[710,305],[710,393],[652,393]]} label="结果证据" active paused={paused}/>
  <People x={100} y={275} label="业务使用者" count={2}/>
  <Block x={335} y={275} title="业务应用" spec="目标 / 业务规则" glyph="model" tone="lavender"/>
  <Block x={590} y={275} title="框架与运行" spec="循环 / 工具抽象" glyph="server" tone="accent"/>
  <Route points={[[535,405],[390,405]]} label="交回证据" active paused={paused}/>
  <Block x={335} y={405} title="业务验收" spec="本次结果判定" glyph="shield" tone="sage"/>
  <Block x={590} y={405} title="共享平台" spec="身份 / 状态 / 资源" glyph="db" tone="yellow"/>
 </HUD>;
}
