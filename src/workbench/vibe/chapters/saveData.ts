import type { Lesson } from '../../types';
export const lessons:Lesson[]=[
 {id:'vc-save-guide',title:'本章导读',scene:'vc-save-guide',isOverview:true,steps:[
 {anchor:'亲手保存',title:'一个按钮牵着三种不同的事实',lead:'界面显示、请求结果与存储状态必须分开判断。',points:[{label:'手上',text:'输入是否保留，等待能否感知，能否重复点击'},{label:'路上',text:'请求是否成功，失败是否代表一定没有写入'},{label:'落地',text:'核对操作编号、写入结果与保存后的读回'}],takeaway:'把判断迁移到接口、权限、数据库与测试。'}]},
 {id:'vc-save-ui',title:'1.1 按下按钮以后',scene:'vc-save-ui',steps:[
 {anchor:'进入等待',title:'输入框里的新值，首先只是一份草稿',lead:'输入改变了页面状态，尚未证明任何保存发生。',points:[{label:'输入',text:'昵称有可见标签，空白不能提交'}, {label:'边界',text:'草稿与模拟服务端记录分开显示'}],takeaway:'试着改昵称，观察右侧记录是否跟着改变。'},
 {anchor:'核对返回',title:'等待状态先出现，成功消息要晚一点',lead:'提交后锁住重复动作，等待这次请求的实际结果。',points:[{label:'反馈',text:'按钮显示保存中，输入暂时锁定'}, {label:'防连点',text:'同一轮等待只允许一个提交进入'}],takeaway:'连续点两次，检查请求数和写入数。'},
 {anchor:'看回执',title:'给失败留位置，才算把保存做完整',lead:'成功、明确失败与结果未知，需要三种不同反馈。',points:[{label:'成功',text:'回执确认操作编号与记录版本'}, {label:'失败',text:'保留输入，说明原因并提供重试'}, {label:'未知',text:'回执丢失时先查询，不能瞎报成功'}],takeaway:'切换三种场景；它们都是本地教学模拟。'}]},
 {id:'vc-save-receipt',title:'1.2 回执从哪里来',scene:'vc-save-receipt',steps:[
 {anchor:'等服务端',title:'按钮变绿，不能替代写入结果',lead:'点击只是发起意图，前端不能凭动作猜成功。',points:[{label:'草稿',text:'昵称从安静改成新昵称'}, {label:'现实',text:'记录仍是 v7，这一刻还没有写入'}],takeaway:'提交触发等待，不直接触发成功。',animated:true},
 {anchor:'等待提交',title:'接口先检查，再执行受约束的变更',lead:'格式、身份与权限通过后，服务端才允许写入。',points:[{label:'检查',text:'昵称合法不代表用户能修改任意账号'}, {label:'状态',text:'前端保持等待，记录还没有提交'}],takeaway:'HTTP 请求发出，与业务写入完成是两件事。',animated:true},
 {anchor:'核对证据',title:'确认回执后，再展示本次保存成功',lead:'服务端提交结果，前端核对对应回执后更新反馈。',points:[{label:'回执',text:'核对操作编号、保存值与记录版本'}, {label:'读回',text:'必要时再读取，检查后续能否看到新值'}],takeaway:'这证明一次写入，不自动证明所有副本已同步。',animated:true}]},
 {id:'vc-save-failure',title:'1.3 失败还是未知',scene:'vc-save-failure',steps:[
 {anchor:'丢掉回执',title:'明确拒绝时，草稿要留给用户',lead:'教学中的明确拒绝没有写入，用户可以修正后重试。',points:[{label:'记录',text:'模拟服务在写入前返回明确失败'}, {label:'恢复',text:'保留输入与原因，别让用户重填'}],takeaway:'实际错误码是否承诺未写入，要看接口契约。',animated:true},
 {anchor:'先查结果',title:'写入已完成，回执却在途中丢失',lead:'超时只能说明没拿到结果，不能推出没有写入。',points:[{label:'两边',text:'记录已变成 v8，前端仍然结果未知'}, {label:'风险',text:'直接创建新操作重试，可能造成重复副作用'}],takeaway:'“未知”要独立显示，不能冒充明确失败。',animated:true},
 {anchor:'验证防重',title:'按这次操作查回，而不是重新做一遍',lead:'关联同一个操作编号，找回已经提交的事实。',points:[{label:'关联',text:'查询原操作与当前记录，避免错认别次保存'}, {label:'确认',text:'读回结果后更新界面，不新增一次写入'}],takeaway:'查不到也不一定未执行，仍需遵守服务端契约。',animated:true}]},
 {id:'vc-save-verify',title:'1.4 防重与验收',scene:'vc-save-verify',steps:[
 {anchor:'把入口锁住',title:'两次点击，可能送出两次独立变更',lead:'缺少控制时，重复提交可能真的执行两次。',points:[{label:'入口',text:'两个独立操作各有自己的编号'}, {label:'事故',text:'昵称重复写会涨版本，扣款则可能重复扣'}],takeaway:'不能从按钮只有一个，推导服务端只执行一次。',animated:true},
 {anchor:'服务端去重',title:'防连点负责体验，去重负责重复请求',lead:'界面锁只约束这个页面，服务端仍要处理重试。',points:[{label:'界面',text:'提交中禁用，减少意外重复动作'}, {label:'服务端',text:'同一业务操作的重试复用稳定编号'}],takeaway:'跨页面、重连和网络重试不受一枚按钮控制。',animated:true},
 {anchor:'回看样板',title:'同编号返回原结果，再逐项验收',lead:'重复请求不应增加副作用，结果仍能关联并读回。',points:[{label:'去重',text:'同一编号与相同负载返回既有结果'}, {label:'冲突',text:'同编号却换了参数，应拒绝或明确报冲突'}, {label:'验收',text:'成功、拒绝、未知、重试与读回都要检查'}],takeaway:'幂等范围、并发与保存期限要由服务端定义。',animated:true}]},
];
