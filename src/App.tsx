import type { CSSProperties } from 'react';
import { tracks, type Track, type TrackId } from './content';
import {CoreBookPreviewDefs,FinanceMiniDiagram,MusicMiniDiagram,FoodMiniDiagram,FitnessMiniDiagram} from './CoreBookPreviews';

const base = import.meta.env?.BASE_URL || process.env.BASE_PATH || '/';

function LlmMiniDiagram() {
  return (
    <svg viewBox="0 0 460 162" className="shelf-preview__svg" aria-hidden="true">
      <defs>
        <pattern id="dots-llm" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="0.95" fill="#d9d1c3" />
        </pattern>
        <marker
          id="arr-ink-llm"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.8"
          markerHeight="5.8"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      <rect x="0" y="0" width="460" height="162" fill="url(#dots-llm)" opacity="0.7" />

      {/* Outer Agentic Application Boundary */}
      <rect
        x="14"
        y="18"
        width="432"
        height="134"
        rx="14"
        fill="#faf7fc"
        fillOpacity="0.62"
        stroke="#231f1d"
        strokeWidth="1.6"
        strokeDasharray="6 5"
      />
      <g transform="translate(26, 8)">
        <rect x="0" y="0" width="128" height="19" rx="9.5" fill="#ede4f7" stroke="#231f1d" strokeWidth="1.4" />
        <text x="64" y="13.2" textAnchor="middle" fontSize="10" fontWeight="750" fill="#231f1d">
          Agentic Application
        </text>
      </g>

      {/* Left: Model Card */}
      <g className="shelf-preview__node shelf-preview__node--a">
        <rect x="30.2" y="46.5" width="92" height="62" rx="11" fill="#231f1d" />
        <rect x="28" y="44" width="92" height="62" rx="11" fill="#ede4f7" stroke="#231f1d" strokeWidth="1.6" />
        <circle cx="38" cy="44" r="9.5" fill="#f3d478" stroke="#231f1d" strokeWidth="1.45" />
        <text x="38" y="47.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#231f1d">1</text>
        <text x="74" y="72" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#231f1d">Model</text>
        <text x="74" y="89" textAnchor="middle" fontSize="10" fontWeight="550" fill="#575049">推理 · 决策</text>
      </g>

      <path d="M 120 75 L 150 75" fill="none" stroke="#231f1d" strokeWidth="1.85" markerEnd="url(#arr-ink-llm)" />

      {/* Center: Harness Engineering Zone */}
      <g className="shelf-preview__node shelf-preview__node--b">
        <rect x="154" y="32" width="186" height="88" rx="12" fill="#fffdf9" stroke="#231f1d" strokeWidth="1.65" />
        <g transform="translate(166, 22)">
          <rect x="0" y="0" width="112" height="18" rx="9" fill="#fdf6df" stroke="#231f1d" strokeWidth="1.35" />
          <text x="56" y="12.6" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="#231f1d">
            Harness 工程体系
          </text>
        </g>

        <rect x="165" y="48" width="78" height="26" rx="7" fill="#e3eff8" stroke="#231f1d" strokeWidth="1.3" />
        <text x="204" y="64.5" textAnchor="middle" fontSize="9.8" fontWeight="680" fill="#231f1d">上下文 · 状态</text>

        <rect x="251" y="48" width="78" height="26" rx="7" fill="#dfeee0" stroke="#231f1d" strokeWidth="1.3" />
        <text x="290" y="64.5" textAnchor="middle" fontSize="9.8" fontWeight="680" fill="#231f1d">工具 · 沙箱</text>

        <rect x="165" y="82" width="78" height="26" rx="7" fill="#fde4db" stroke="#231f1d" strokeWidth="1.3" />
        <text x="204" y="98.5" textAnchor="middle" fontSize="9.8" fontWeight="680" fill="#231f1d">权限 · 审批</text>

        <rect x="251" y="82" width="78" height="26" rx="7" fill="#f5f0e5" stroke="#231f1d" strokeWidth="1.3" />
        <text x="290" y="98.5" textAnchor="middle" fontSize="9.8" fontWeight="680" fill="#231f1d">恢复 · 评估</text>
      </g>

      <path d="M 340 75 L 364 75" fill="none" stroke="#231f1d" strokeWidth="1.85" markerEnd="url(#arr-ink-llm)" />

      {/* Right: Verifiable Result */}
      <g className="shelf-preview__node shelf-preview__node--c">
        <rect x="370.2" y="46.5" width="64" height="62" rx="11" fill="#231f1d" />
        <rect x="368" y="44" width="64" height="62" rx="11" fill="#dfeee0" stroke="#231f1d" strokeWidth="1.6" />
        <circle cx="378" cy="44" r="9.5" fill="#c5dfc3" stroke="#231f1d" strokeWidth="1.45" />
        <text x="378" y="47.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#231f1d">2</text>
        <text x="400" y="72" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#231f1d">✓ 交付</text>
        <text x="400" y="89" textAnchor="middle" fontSize="9.5" fontWeight="550" fill="#465748">变更证据</text>
      </g>

      {/* Feedback Loop */}
      <path
        d="M 400 108 L 400 136 L 74 136 L 74 110"
        fill="none"
        stroke="#231f1d"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        markerEnd="url(#arr-ink-llm)"
      />
      <g transform="translate(209, 127.5)">
        <rect x="0" y="0" width="58" height="17" rx="8.5" fill="#fffdf9" stroke="#231f1d" strokeWidth="1.25" />
        <text x="29" y="11.8" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#231f1d">执行反馈</text>
      </g>
    </svg>
  );
}

function ComputerMiniDiagram() {
  return (
    <svg viewBox="0 0 460 162" className="shelf-preview__svg" aria-hidden="true">
      <defs>
        <pattern id="dots-cs" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="0.95" fill="#d9d1c3" />
        </pattern>
        <marker
          id="arr-ink-cs"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.8"
          markerHeight="5.8"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker
          id="arr-muted-cs"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.4"
          markerHeight="5.4"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#8c847a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      <rect x="0" y="0" width="460" height="162" fill="url(#dots-cs)" opacity="0.7" />

      {/* Left Panel: Complexity Staircase */}
      <g className="shelf-preview__node shelf-preview__node--a">
        <rect x="14" y="20" width="202" height="132" rx="14" fill="#fffdf9" stroke="#231f1d" strokeWidth="1.6" />
        <g transform="translate(26, 10)">
          <rect x="0" y="0" width="92" height="18" rx="9" fill="#e3eff8" stroke="#231f1d" strokeWidth="1.35" />
          <text x="46" y="12.6" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="#231f1d">
            规模增长直觉
          </text>
        </g>

        <line x1="28" y1="126" x2="202" y2="126" stroke="#cbc2b3" strokeWidth="1.4" />

        {/* O(1) */}
        <rect x="35.8" y="109.8" width="30" height="16" rx="4" fill="#231f1d" />
        <rect x="34" y="108" width="30" height="16" rx="4" fill="#dfeee0" stroke="#231f1d" strokeWidth="1.4" />
        <text x="49" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#534c45">O(1)</text>

        {/* O(log n) */}
        <rect x="77.8" y="93.8" width="30" height="32" rx="4" fill="#231f1d" />
        <rect x="76" y="92" width="30" height="32" rx="4" fill="#e3eff8" stroke="#231f1d" strokeWidth="1.4" />
        <text x="91" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#534c45">log n</text>

        {/* O(n) */}
        <rect x="119.8" y="71.8" width="30" height="54" rx="4" fill="#231f1d" />
        <rect x="118" y="70" width="30" height="54" rx="4" fill="#fdf6df" stroke="#231f1d" strokeWidth="1.4" />
        <text x="133" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#534c45">O(n)</text>

        {/* O(n²) */}
        <rect x="161.8" y="41.8" width="30" height="84" rx="4" fill="#231f1d" />
        <rect x="160" y="40" width="30" height="84" rx="4" fill="#fde4db" stroke="#231f1d" strokeWidth="1.45" />
        <text x="175" y="140" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#231f1d">O(n²)</text>
      </g>

      {/* Right Panel: Cache Fast-Path vs Disk */}
      <g className="shelf-preview__node shelf-preview__node--b">
        <rect x="232" y="20" width="214" height="132" rx="14" fill="#fffdf9" stroke="#231f1d" strokeWidth="1.6" />
        <g transform="translate(244, 10)">
          <rect x="0" y="0" width="102" height="18" rx="9" fill="#dfeee0" stroke="#231f1d" strokeWidth="1.35" />
          <text x="51" y="12.6" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="#231f1d">
            边界与存储层次
          </text>
        </g>

        {/* Request Node */}
        <rect x="249.8" y="67.8" width="54" height="44" rx="9" fill="#231f1d" />
        <rect x="248" y="66" width="54" height="44" rx="9" fill="#e3eff8" stroke="#231f1d" strokeWidth="1.45" />
        <text x="275" y="86" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="#231f1d">请求</text>
        <text x="275" y="100" textAnchor="middle" fontSize="9" fill="#575049">Client</text>

        {/* Fast Cache Hit */}
        <path d="M 302 79 L 320 79 L 320 57 L 338 57" fill="none" stroke="#231f1d" strokeWidth="1.75" markerEnd="url(#arr-ink-cs)" />
        <rect x="343.8" y="39.8" width="88" height="38" rx="9" fill="#231f1d" />
        <rect x="342" y="38" width="88" height="38" rx="9" fill="#dfeee0" stroke="#231f1d" strokeWidth="1.5" />
        <text x="386" y="55" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="#231f1d">✓ 内存缓存</text>
        <text x="386" y="68.5" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="#3c5a3f">~ 0.5 ms</text>

        {/* Slow Disk Fallback */}
        <path
          d="M 302 97 L 320 97 L 320 116 L 338 116"
          fill="none"
          stroke="#8c847a"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#arr-muted-cs)"
        />
        <rect x="342" y="97" width="88" height="38" rx="9" fill="#f6f2ea" stroke="#8c847a" strokeWidth="1.4" strokeDasharray="5 3" />
        <text x="386" y="114" textAnchor="middle" fontSize="10" fontWeight="650" fill="#635c54">磁盘 / DB</text>
        <text x="386" y="127.5" textAnchor="middle" fontSize="9" fill="#82796f">~ 50 ms</text>
      </g>
    </svg>
  );
}

function VibeMiniDiagram() {
 return <svg viewBox="0 0 460 162" className="shelf-preview__svg" aria-hidden="true">
  <defs><marker id="vibe-mini-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke="#32291d" strokeWidth="1.6"/></marker></defs>
  <rect x="12" y="13" width="436" height="137" rx="14" fill="#faf4e4" stroke="#32291d" strokeWidth="1.6"/>
  <text x="27" y="33" fontSize="12" fontWeight="750">一次点击，三层不同的进度</text>
  <g className="shelf-preview__node shelf-preview__node--a"><rect x="27" y="45" width="114" height="80" rx="8" fill="#fffdf7" stroke="#32291d" strokeWidth="1.5"/><text x="37" y="62" fontSize="11.5">昵称：安静</text><rect x="38" y="72" width="91" height="23" rx="6" fill="#d4d0c4"/><text x="83" y="88" fontSize="11.5" textAnchor="middle">保存中…</text><text x="39" y="113" fontSize="11.5" fill="#7b6140">草稿尚未确认</text></g>
  <path d="M143 85H173" stroke="#32291d" strokeWidth="1.7" markerEnd="url(#vibe-mini-arrow)"/>
  <g className="shelf-preview__node shelf-preview__node--b"><text x="188" y="59" fontSize="11.5" fontWeight="750">网络 / op-7</text><path d="M184 72H278 M278 98H184" stroke="#32291d" strokeWidth="1.5" markerEnd="url(#vibe-mini-arrow)"/><circle cx="224" cy="72" r="4" fill="#e8cd82" stroke="#32291d"/><text x="229" y="88" textAnchor="middle" fontSize="11.5">请求 → 回执</text><text x="188" y="117" fontSize="11.5" fill="#526c43">核对 id 与版本</text></g>
  <g className="shelf-preview__node shelf-preview__node--c"><path d="M310 61v42c0 11 106 11 106 0V61" fill="#d6e3ca" stroke="#32291d" strokeWidth="1.6"/><ellipse cx="363" cy="61" rx="53" ry="12" fill="#eef3e5" stroke="#32291d" strokeWidth="1.6"/><text x="363" y="91" textAnchor="middle" fontSize="11.5" fontWeight="700">id 7 · v8</text><text x="363" y="130" textAnchor="middle" fontSize="11.5">刷新后读回新值</text></g>
  <path d="M288 85H306" stroke="#32291d" strokeWidth="1.7" markerEnd="url(#vibe-mini-arrow)"/>
  <text x="28" y="143" fontSize="11.5" fill="#796343">界面等待</text><text x="177" y="143" fontSize="11.5" fill="#796343">关联这次操作</text>
 </svg>;
}
function HistoryMiniDiagram() {
 return <svg viewBox="0 0 460 162" className="shelf-preview__svg" aria-hidden="true">
  <rect x="12" y="12" width="436" height="138" rx="14" fill="#f1f2e6" stroke="#37432d" strokeWidth="1.6"/>
  <text x="27" y="30" fontSize="12" fontWeight="750">公元 1000 年前后，同一张世界截面</text>
  <line x1="131" y1="51" x2="428" y2="51" stroke="#7c846c"/><text x="136" y="45" fontSize="11">900</text><text x="267" y="45" fontSize="11">1000</text><text x="394" y="45" fontSize="11">1100</text>
  <line x1="289" y1="53" x2="289" y2="134" stroke="#a08951" strokeDasharray="3 3"/>
  <text x="27" y="74" fontSize="11.5">东亚</text><rect x="212" y="59" width="215" height="19" rx="5" fill="#e5d39d" stroke="#586448"/><text x="225" y="72.5" fontSize="11">宋、辽并立 · 城市与边界</text>
  <text x="27" y="98" fontSize="11.5">印度洋</text><rect x="134" y="83" width="293" height="19" rx="5" fill="#c7d8c3" stroke="#586448"/><text x="148" y="96.5" fontSize="11">港口借季风往返，货物跨海接力</text>
  <text x="27" y="122" fontSize="11.5">地中海</text><rect x="134" y="107" width="293" height="19" rx="5" fill="#d7cde3" stroke="#586448"/><text x="148" y="120.5" fontSize="11">拜占庭与伊斯兰诸政权交往</text>
  <circle cx="155" cy="140" r="3" fill="#b19e62"/><text x="165" y="144" fontSize="11">陆路驿站</text><path d="M250 140H279" stroke="#668b92" strokeWidth="2"/><text x="287" y="144" fontSize="11">季风海路</text>
 </svg>;
}

function QuietTrackGlyph({ id, bg }: { id: TrackId; bg?: string }) {
  return (
    <span className="quiet-card__glyph" style={{ backgroundColor: bg || '#f3efe6' }} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {id === 'finance' && (
          <>
            <path d="M4 18h16" strokeDasharray="2 2" stroke="#7c7368" />
            <rect x="5" y="12" width="3.2" height="6" rx="1" fill="#f3d478" />
            <rect x="10.4" y="9" width="3.2" height="9" rx="1" fill="#f3d478" />
            <rect x="15.8" y="5.5" width="3.2" height="12.5" rx="1" fill="#a6c8a3" />
          </>
        )}
        {id === 'music' && (
          <>
            <path d="M9 17V6.5l9-2V15" />
            <circle cx="6.8" cy="17" r="2.3" fill="#d5c7e1" />
            <circle cx="15.8" cy="15" r="2.3" fill="#d5c7e1" />
          </>
        )}
        {id === 'food' && (
          <>
            <path d="M4.5 12.5h15a6.5 6.5 0 0 1-13 0h-2Z" />
            <path d="M5.5 12.5a6.5 6.5 0 0 0 13 0" fill="#f5cab8" />
            <path d="M9.5 6.2c0 1.4 1.2 1.6 1.2 3M14 5.5c0 1.4 1.2 1.6 1.2 3" />
          </>
        )}
        {id === 'fitness' && (
          <>
            <path d="M3.5 12h17" />
            <rect x="5" y="7.5" width="3" height="9" rx="1.2" fill="#c5dfc3" />
            <rect x="16" y="7.5" width="3" height="9" rx="1.2" fill="#c5dfc3" />
          </>
        )}
      </svg>
    </span>
  );
}

function FeaturedTrackCard({ track }: { track: Track }) {
  const title = track.seriesTitle || track.name;
  return (
    <a
      className="featured-card"
      href={`${base}${track.href}`}
      aria-label={`${title}：${track.description}`}
    >
      <div className="featured-card__preview">
        {track.id === 'llm' ? <LlmMiniDiagram /> : track.id === 'computer' ? <ComputerMiniDiagram /> : track.id==='vibe-coding'?<VibeMiniDiagram/>:track.id==='history'?<HistoryMiniDiagram/>:track.id==='finance'?<FinanceMiniDiagram/>:track.id==='music'?<MusicMiniDiagram/>:track.id==='food'?<FoodMiniDiagram/>:<FitnessMiniDiagram/>}
      </div>

      <div className="featured-card__body">
        <div className="featured-card__head">
          <h2 className="featured-card__title">{title}</h2>
          {track.scope && <span className="featured-card__scope">{track.scope}</span>}
        </div>
        <p className="featured-card__desc">{track.description}</p>
      </div>
    </a>
  );
}

function UpcomingTrackCard({ track }: { track: Track }) {
  return (
    <div className="quiet-card" aria-label={`${track.name}（筹备中）：${track.description}`}>
      <div className="quiet-card__top">
        <QuietTrackGlyph id={track.id} bg={track.badgeBg} />
        <span className="quiet-card__status">筹备中</span>
      </div>
      <h3 className="quiet-card__name">{track.name}</h3>
      <p className="quiet-card__desc">{track.description}</p>
    </div>
  );
}

export default function App() {
  const activeTracks = tracks.filter((t) => Boolean(t.href));
  const upcomingTracks = tracks.filter((t) => !t.href);
  const pageStyle = {
    '--cursor-default': `url('${base}cursors/cursor.png'), auto`,
    '--cursor-pointer': `url('${base}cursors/pointer.png') 10 4, pointer`,
  } as CSSProperties;

  return (
    <main className="shelf-page" style={pageStyle}>
      <CoreBookPreviewDefs/>
      <div className="shelf-container">
        <header className="shelf-header">
          <h1 className="shelf-title">
            <span>Happy</span>{' '}
            <span className="shelf-title__mark">Journey</span>
          </h1>
          <p className="shelf-subtitle">把复杂知识画成一眼看懂的图解</p>
        </header>

        <section className="shelf-section" aria-label="已开放图解专题">
          <div className="featured-grid">
            {activeTracks.map((track) => (
              <FeaturedTrackCard key={track.id} track={track} />
            ))}
          </div>
        </section>

        {upcomingTracks.length>0&&<section className="shelf-section" aria-label="筹备中赛道">
          <div className="shelf-divider">
            <span className="shelf-divider__label">更多长期赛道 · 筹备中</span>
            <span className="shelf-divider__line" aria-hidden="true" />
          </div>

          <div className="quiet-grid">
            {upcomingTracks.map((track) => (
              <UpcomingTrackCard key={track.id} track={track} />
            ))}
          </div>
        </section>}
      </div>
    </main>
  );
}
