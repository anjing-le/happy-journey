import { IsoCubeBlock,IsoActorPlatform,IsoFlow,IsoPrism,MetricStrip,StageLegend } from '../../IsoPrimitives';
import { Title,Note,Card,DiagramZone,type Pages } from '../shared';
import { lessons } from './saveData';
import { SavePlayground } from '../SavePlayground';
const camera={originY:285,unit:28};
function p(x:number,y:number):[number,number,number]{const d=(x-400)/(Math.sqrt(3)*14),s=(y-285)/14;return[(s+d)/2,(s-d)/2,0]}
function Block({x,y,title,spec,sub,glyph,tone='accent'}:{x:number;y:number;title:string;spec:string;sub:string;glyph:'memory'|'server'|'db'|'shield';tone?:'accent'|'sage'|'yellow'|'peach'|'ghost'}){const[a,b]=p(x,y);return <IsoCubeBlock {...camera} x={a} y={b} dx={2.2} dy={2.2} dz={1.4} title={title} spec={spec} sub={sub} glyph={glyph} tone={tone}/>}
function Flow({points,label,paused,failed=false,active=true}:{points:[number,number][];label:string;paused:boolean;failed?:boolean;active?:boolean}){return <IsoFlow {...camera} points={points.map(([x,y])=>p(x,y))} label={label} arrow active={active} failed={failed} paused={paused}/>}
function Guide({select}:{select?:(id:string)=>void}){return <><Title title="前端说成功时，数据可能还没保存" sub="把一枚按钮拆成手上的反馈、路上的请求和落地后的证据"/>
 {[
 ['能亲手试吗？','改昵称，试保存、失败和回执丢失','vc-save-ui'],
 ['谁有资格宣布成功？','沿请求走到写入，再把回执送回来','vc-save-receipt'],
 ['超时就等于没保存吗？','分别观察明确拒绝和结果未知','vc-save-failure'],
 ['重试会不会做两遍？','把防连点、操作去重与读回分开验收','vc-save-verify'],
 ].map(([title,sub,id],i)=><Card key={id} x={48+(i%2)*365} y={125+Math.floor(i/2)*150} w={337} h={117} title={title} sub={sub} hue={i%2?'sage':'yellow'} active onClick={()=>select?.(id)}/>)}
 <Note>同一份昵称、同一条记录，贯穿这四个小节。</Note></>}
function Run({kind,step,paused}:{kind:'receipt'|'failure'|'verify';step:number;paused:boolean}){
 const receipt=kind==='receipt',failure=kind==='failure';
 const version=receipt?(step===2?8:7):failure?(step?8:7):step===0?9:8;
 const writes=receipt?(step===2?1:0):failure?(step?1:0):step===0?2:1;
 const states=receipt?['界面先报成功？记录仍是 v7','服务端校验中，前端应该等待','写入提交，回执确认 v8']:failure?['写入前明确拒绝：记录没有改变','写入已生效，返回途中丢失回执','按操作编号读回，不再新建写入']:['两次独立提交，会形成两次变更','页面锁住等待，还要防网络重试','同编号重复到达，返回原结果'];
 const a=p(90,275),q=p(230,370);
 return <><MetricStrip items={[{label:'界面状态',value:receipt?(step===0?'误报成功':step===1?'等待':'成功'):failure?(step===0?'明确失败':step===1?'结果未知':'已核验'):(step===0?'无保护':'受控提交'),tone:(failure&&step===1)||(!receipt&&!failure&&step===0)?'peach':step===2?'sage':'neutral'},{label:'记录版本',value:`v${version}`},{label:'实际写入',value:`${writes} 次`,tone:(!receipt&&!failure&&step===0)?'peach':'sage'},{label:'教学操作',value:kind==='verify'&&step===0?'op-1 / op-2':'op-17'}]}/>
 <text x={400} y={95} textAnchor="middle" fontSize={15} fontWeight={700} fill="#654e26">{states[step]}</text>
 <Note y={119}>固定现场 · 数值为教学示例 · 连线表示请求、提交与回执</Note>
 <IsoActorPlatform {...camera} x={a[0]} y={a[1]} count={1} label="修改昵称"/>
 <Block x={300} y={225} title="页面草稿" glyph="memory" spec="草稿 ≠ 已存记录" sub={receipt&&step===0?'不能凭点击变绿':failure&&step===1?'保留未知状态':'保留用户输入'} tone="yellow"/>
 <Block x={620} y={225} title="保存接口" glyph="shield" spec="格式 / 身份 / 权限" sub={failure&&step===0?'明确拒绝，未写入':kind==='verify'&&step===2?'按同编号返回既有结果':'op-17 · 相同负载'} tone={failure&&step===0?'peach':'sage'}/>
 <Block x={620} y={374} title="昵称记录" glyph="db" spec={`记录版本 v${version}`} sub={writes?`教学写入 ${writes} 次`:'还没有本次写入'} tone={writes===2?'peach':'sage'}/>
 <Flow points={[[151,307],[240,273]]} label="发起意图" paused={paused}/>
 <Flow points={[[370,273],[555,273]]} label={failure&&step===2?'查 op-17 结果':'提交昵称 / 操作编号'} paused={paused} failed={failure&&step===0}/>
 <Flow points={[[685,292],[742,325],[742,423],[690,423]]} label={failure&&step===2?'读取记录':kind==='verify'&&step===2?'不再写入':'提交变更'} paused={paused} active={receipt?step===2:failure?step>0:step!==2}/>
 <Flow points={[[560,418],[422,418],[300,330]]} label={failure&&step===1?'回执丢失 → 未知':failure&&step===2?'查回已提交结果':receipt&&step<2?'等待可信回执':'核对回执与版本'} paused={paused} failed={failure&&step===1} active={!(receipt&&step<2)}/>
 {[0,1].map(i=><g key={i}><IsoPrism {...camera} x={q[0]+i*.8} y={q[1]} dx={.65} dy={.8} dz={.45} tone={kind==='verify'&&step===0?'peach':i?'ghost':'sage'}/></g>)}
 <Note x={267} y={436}>{kind==='verify'?(step===0?'两个意图 · 两个编号':'同一操作 · 稳定编号'):'操作记录：关联这一次保存'}</Note>
 <StageLegend items={[{label:'请求 / 结果',color:'#e0ba72'},{label:'拒绝 / 丢失',color:'#dd7666',failed:true}]}/>
 </>;
}
export const pages:Pages={
 'vc-save-guide':[{label:lessons[0].steps[0].title,render:(_p,select)=><Guide select={select}/>}],
 'vc-save-ui':lessons[1].steps.map((s,i)=>({label:s.title,render:()=> <SavePlayground step={i}/>})),
 ...Object.fromEntries((['receipt','failure','verify'] as const).map((kind,n)=>[`vc-save-${kind}`,lessons[n+2].steps.map((s,i)=>({label:s.title,canvas:'iso' as const,render:(paused:boolean)=><Run kind={kind} step={i} paused={paused}/>}))])),
};
