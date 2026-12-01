import { bind, type Section } from "../edition/bind";
import { T, R, A, H, N, Note, Sheet, Dot, C } from "../edition/ink";
import { IsoPrism } from "../../IsoPrimitives";

function F0(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "Python 写出的图，浏览器直接打开"
          : s === 1
            ? "每项任务挂载自己的可写层"
            : "审批等待中，机器可以先休眠"}
      </H>
      <R x={70} y={110} w={660} h={285} dash />
      <T x={90} y={150} bold>
        {s === 2 ? "Task T-72 / waiting_approval" : "Sandbox / tenant-A / T-72"}
      </T>
      {s === 0 ? (
        <>
          <N x={100} y={200} w={230} fill={C.blue}>
            Python → chart.png
          </N>
          <N x={440} y={200} w={250} fill={C.green}>
            浏览器 → 查看图表
          </N>
          <R x={100} y={310} w={590} h={55} fill={C.yellow} />
          <T x={120} y={345}>
            共享 /workspace ：数据.csv · chart.png · report.html
          </T>
          <A d="M330 227 H440" />
        </>
      ) : (
        <>
          <R x={100} y={190} w={590} h={65} fill={C.gray} />
          <T x={120} y={230}>
            只读基础镜像：Python / 浏览器 / 字体
          </T>
          <R x={100} y={290} w={270} h={70} fill={C.blue} />
          <T x={120} y={330}>
            T-72 私有文件层
          </T>
          <R x={420} y={290} w={270} h={70} fill={s === 2 ? C.gray : C.green} />
          <T x={440} y={330}>
            {s === 2 ? "进程释放，文件保留" : "T-73 私有文件层"}
          </T>
        </>
      )}
      <Note>同一任务跨工具连续工作，不同任务的可写内容始终隔离</Note>
    </>
  );
}
function F1(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "从同一个快照，试两种不同做法"
          : s === 1
            ? "8 个执行槽位满了，新任务只能等待"
            : "扩到 12 槽后排队下降，任务结束及时归还"}
      </H>
      {s === 0 ? (
        <>
          <N x={270} y={105} w={260} fill={C.purple}>
            Snapshot S-11：干净基线
          </N>
          <A d="M400 159 V220 H200 V265 M400 220 H600 V265" />
          <Sheet x={70} y={265} w={270} h={140}>
            <T x={90} y={310}>
              Fork A：筛选后再聚合
            </T>
            <T x={90} y={360}>
              产物 A / 独立可写层
            </T>
          </Sheet>
          <Sheet x={460} y={265} w={270} h={140}>
            <T x={480} y={310}>
              Fork B：先聚合再筛选
            </T>
            <T x={480} y={360}>
              产物 B / 独立可写层
            </T>
          </Sheet>
        </>
      ) : (
        <>
          <T x={65} y={110}>
            每个方格 = 1 个沙箱执行槽
          </T>
          {Array.from({ length: s === 1 ? 8 : 12 }, (_, i) => (
            <g key={i}>
              <R
                x={70 + (i % 6) * 110}
                y={150 + Math.floor(i / 6) * 90}
                w={90}
                h={65}
                fill={i < (s === 1 ? 8 : 10) ? C.blue : C.green}
              />
              <T x={90 + (i % 6) * 110} y={190 + Math.floor(i / 6) * 90}>
                {i < (s === 1 ? 8 : 10) ? "运行" : "空闲"}
              </T>
            </g>
          ))}
          <N x={70} y={355} w={660} fill={s === 1 ? C.red : C.green}>
            {s === 1
              ? "队列 6 项 · 容量 8 / 8 · 启动需等待"
              : "队列 0 项 · 占用 10 / 12 · 空闲实例按期回收"}
          </N>
        </>
      )}
      <Note>并发容量按实际槽位计数，隔离环境的启动耗时也进入任务账单</Note>
    </>
  );
}
function F2(s: number) {
  return (
    <>
      <H>
        {s === 0
          ? "三份职责，对应不同生命周期接口"
          : s === 1
            ? "旧实例回来后，也不能抢写新工作区"
            : "完整任务验收覆盖四条不同路径"}
      </H>
      {s === 0 ? (
        <>
          {[
            "Harness：选择下一步动作",
            "Runtime：分配实例、续行、撤销",
            "Sandbox：执行、隔离、保存文件",
          ].map((t, i) => (
            <N
              key={t}
              x={80 + i * 40}
              y={110 + i * 110}
              w={600 - i * 40}
              fill={[C.purple, C.blue, C.green][i]}
            >
              {t}
            </N>
          ))}
        </>
      ) : s === 1 ? (
        <>
          <N x={65} y={130} w={260} fill={C.gray}>
            旧实例 / token 41
          </N>
          <N x={65} y={300} w={260} fill={C.green}>
            新实例 / token 42
          </N>
          <R x={465} y={160} w={265} h={210} fill={C.yellow} />
          <T x={485} y={205}>
            Workspace W-72
          </T>
          <T x={485} y={250}>
            当前围栏令牌：42
          </T>
          <T x={485} y={305}>
            拒绝 token 41 写入
          </T>
          <A d="M325 157 H395 V205 H465 M325 327 H395 V300 H465" />
        </>
      ) : (
        <>
          {[
            "成功：产物可读取",
            "失败：错误和继续点可查",
            "等待：释放实例，批准后续行",
            "取消：进程、挂载和凭据回收",
          ].map((t, i) => (
            <g key={t}>
              <Dot
                x={90}
                y={125 + i * 85}
                fill={[C.green, C.red, C.yellow, C.gray][i]}
              />
              <T x={120} y={130 + i * 85} bold>
                {t}
              </T>
            </g>
          ))}
        </>
      )}
      <Note>平台接入的验收单位是一项完整任务，而不是一次环境创建</Note>
    </>
  );
}

const sections: Section[] = [
  {
    id: "ch07-1",
    title: "7.1 工具走进可编程工作区",
    steps: [
      {
        title: "工作区给工具共同现场",
        lead: "代码、数据处理和浏览器操作需要能互相看到产物。",
        points: [
          {
            label: "观察",
            text: "沙箱可以与 Agent 同处，也可以通过远程接口访问",
          },
          {
            label: "设计",
            text: "文件、进程和网络形成明确的环境契约",
          },
        ],
        takeaway: "先用一条跨工具任务验证工作区共享路径。",
        anchor: "绑定任务空间",
      },
      {
        title: "会话亲和保持连续现场",
        lead: "后续动作应回到对应任务的工作空间。",
        points: [
          {
            label: "观察",
            text: "用稳定任务标识挂载私有可写层",
          },
          {
            label: "设计",
            text: "不同任务共享只读基础镜像，禁止共享可写目录",
          },
        ],
        takeaway: "调度时同时核对任务、租户和工作区归属。",
        anchor: "休眠保留进度",
      },
      {
        title: "等待时不必占着算力",
        lead: "把进程、文件与任务状态分层，才能休眠后继续。",
        points: [
          {
            label: "观察",
            text: "等待审批保存继续点并释放实例",
          },
          {
            label: "设计",
            text: "恢复时重新注入凭据，检查环境和未决动作",
          },
        ],
        takeaway: "休眠前验证快照与任务状态指向同一继续点。",
        anchor: "分叉评测环境",
      },
    ],
    draw: F0,
  },
  {
    id: "ch07-2",
    title: "7.2 快照、分叉与并发容量",
    steps: [
      {
        title: "同一基线复制试验",
        lead: "Template 提供干净起点，Snapshot 保存阶段现场。",
        points: [
          {
            label: "观察",
            text: "Fork 为候选建立私有变化，Reset 清掉上轮残留",
          },
          {
            label: "设计",
            text: "并行评测要固定数据、依赖和初始状态",
          },
        ],
        takeaway: "每轮试验重置环境，防止候选偷用前一次产物。",
        anchor: "观察槽位争用",
      },
      {
        title: "模型再快也会等环境",
        lead: "任务吞吐受沙箱启动和工具交互共同限制。",
        points: [
          {
            label: "观察",
            text: "并发槽位满时，新任务排队而不是无界创建",
          },
          {
            label: "设计",
            text: "温池减少等待，也会增加空闲成本",
          },
        ],
        takeaway: "先量启动耗时和槽位占用，再决定温池规模。",
        anchor: "弹性与回收",
      },
      {
        title: "弹性要配合资源回收",
        lead: "增加实例之前先确认配额、排队和超时策略。",
        points: [
          {
            label: "观察",
            text: "突发流量用有限队列吸收，超过上限明确拒绝",
          },
          {
            label: "设计",
            text: "失败或取消后收回实例、挂载和短期身份",
          },
        ],
        takeaway: "取消任务后验证进程、网络与临时磁盘一并回收。",
        anchor: "接入生产运行",
      },
    ],
    draw: F1,
  },
  {
    id: "ch07-3",
    title: "7.3 运行平台接入与验证",
    steps: [
      {
        title: "分工要落在接口上",
        lead: "编排管下一步，运行时管调度，沙箱管执行环境。",
        points: [
          {
            label: "观察",
            text: "创建、执行、暂停、恢复和销毁形成生命周期接口",
          },
          {
            label: "设计",
            text: "容器与虚拟机后端都要兑现同一隔离契约",
          },
        ],
        takeaway: "用故障恢复和越权测试比较后端。",
        anchor: "接上持久存储",
      },
      {
        title: "实例丢失后仍能继续",
        lead: "持久工作区和检查点要独立于临时机器保存。",
        points: [
          {
            label: "观察",
            text: "恢复实例先取得租约，再挂载对应版本快照",
          },
          {
            label: "设计",
            text: "旧实例的迟到写入需要围栏令牌拦截",
          },
        ],
        takeaway: "工作区恢复同时核对租约与版本，避免双写。",
        anchor: "按完整任务验收",
      },
      {
        title: "收益看完整任务链",
        lead: "启动快只是一个环节，最终还要看产物与恢复效果。",
        points: [
          {
            label: "观察",
            text: "比较完成耗时、每任务成本和人工干预量",
          },
          {
            label: "设计",
            text: "试点覆盖成功、失败、等待与取消四类路径",
          },
        ],
        takeaway: "以完整任务成功率决定扩容，别只看创建实例速度。",
        anchor: "分层保存状态",
      },
    ],
    draw: F2,
  },
];
export const { lessons, pages } = bind(sections);
