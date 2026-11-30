import { memo, type ReactNode } from 'react';
import { CRAYON_PALETTE, IsoFlow, IsoGrid, IsoNode, IsoPrism, SketchDefs, iso, type Tone } from './IsoPrimitives';
import type { SceneRendererProps, StageSceneKind } from './types';

function BigOStage({
  stepIndex,
  scaleOverride,
}: {
  stepIndex: number;
  scaleOverride: number | null;
}) {
  const defaultN = stepIndex === 0 ? 2 : stepIndex === 1 ? 4 : 8;
  const n = scaleOverride ?? defaultN;

  const focusIdx = 3;

  const logSteps = Math.max(1, Math.round(Math.log2(n)));
  const n2Steps = n * n;

  const towers: {
    id: string;
    formula: string;
    count: number;
    gx: number;
    gy: number;
    crayonTone: Tone;
    pillBg: string;
  }[] = [
    { id: 'o1', formula: 'O(1)', count: 1, gx: -4.8, gy: 3.1, crayonTone: 'sage', pillBg: CRAYON_PALETTE.sage.left },
    { id: 'olog', formula: 'O(log n)', count: logSteps, gx: -1.9, gy: 1.0, crayonTone: 'accent', pillBg: CRAYON_PALETTE.blue.left },
    { id: 'on', formula: 'O(n)', count: n, gx: 1.0, gy: -1.0, crayonTone: 'yellow', pillBg: CRAYON_PALETTE.yellow.left },
    { id: 'on2', formula: 'O(n²)', count: n2Steps, gx: 4.1, gy: -3.2, crayonTone: 'peach', pillBg: CRAYON_PALETTE.peach.left },
  ];

  const originX = 392;
  const originY = 296;
  const unit = 30;

  const getTone = (idx: number, ownTone: Tone): Tone => {
    if (stepIndex >= 3) {
      return idx === focusIdx ? ownTone : 'ghost';
    }
    return idx === focusIdx ? ownTone : 'neutral';
  };

  return (
    <svg viewBox="0 0 800 500" className="stage-svg" role="img" aria-label="大 O 规模增长图解">
      <SketchDefs />
      <IsoGrid originX={originX} originY={originY} unit={unit} extent={11} maskId="bigo-grid" />

      {towers.map((t, idx) => {
        const tone = getTone(idx, t.crayonTone);
        const isFocus = idx === focusIdx;

        const cubes: { x: number; y: number; z: number; dx: number; dy: number; dz: number; key: string }[] = [];

        if (idx === 0) {
          cubes.push({ x: t.gx + 0.45, y: t.gy + 0.45, z: 0.32, dx: 0.9, dy: 0.9, dz: 0.72, key: 'c0' });
        } else if (idx === 1) {
          for (let s = 0; s < logSteps; s++) {
            cubes.push({
              x: t.gx + 0.4,
              y: t.gy + 0.4,
              z: 0.32 + s * 0.62,
              dx: 1.0,
              dy: 1.0,
              dz: 0.54,
              key: `log-${s}`,
            });
          }
        } else if (idx === 2) {
          const cols = 2;
          for (let s = 0; s < n; s++) {
            const cx = s % cols;
            const cz = Math.floor(s / cols);
            cubes.push({
              x: t.gx + 0.18 + cx * 0.76,
              y: t.gy + 0.45,
              z: 0.32 + cz * 0.56,
              dx: 0.68,
              dy: 0.9,
              dz: 0.48,
              key: `lin-${s}`,
            });
          }
        } else if (n === 2) {
          for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 2; c++) {
              cubes.push({
                x: t.gx + 0.15 + r * 0.85,
                y: t.gy + 0.15 + c * 0.85,
                z: 0.32,
                dx: 0.75,
                dy: 0.75,
                dz: 0.62,
                key: `q2-${r}-${c}`,
              });
            }
          }
        } else if (n === 4) {
          for (let layer = 0; layer < 2; layer++) {
            for (let r = 0; r < 4; r++) {
              for (let c = 0; c < 2; c++) {
                cubes.push({
                  x: t.gx - 0.25 + r * 0.62,
                  y: t.gy + 0.15 + c * 0.82,
                  z: 0.32 + layer * 0.62,
                  dx: 0.54,
                  dy: 0.72,
                  dz: 0.54,
                  key: `q4-${layer}-${r}-${c}`,
                });
              }
            }
          }
        } else {
          for (let layer = 0; layer < 4; layer++) {
            for (let r = 0; r < 4; r++) {
              for (let c = 0; c < 4; c++) {
                cubes.push({
                  x: t.gx - 0.35 + r * 0.64,
                  y: t.gy - 0.35 + c * 0.64,
                  z: 0.32 + layer * 0.58,
                  dx: 0.55,
                  dy: 0.55,
                  dz: 0.5,
                  key: `q8-${layer}-${r}-${c}`,
                });
              }
            }
          }
        }

        const baseWidth = idx === 3 && n >= 4 ? 2.45 : 1.8;
        const baseOffset = idx === 3 && n >= 4 ? -0.45 : 0;
        const topZ =
          idx === 0
            ? 1.35
            : idx === 1
              ? 0.55 + logSteps * 0.62
              : idx === 2
                ? 0.55 + Math.ceil(n / 2) * 0.56
                : n === 2
                  ? 1.35
                  : n === 4
                    ? 2.0
                    : 3.5;

        const badgePos = iso(t.gx + 0.9, t.gy + 0.9, topZ + 0.48, originX, originY, unit);
        const footPos = iso(t.gx + 1.55, t.gy + 1.98, 0, originX, originY, unit);

        return (
          <g key={t.id}>
            <IsoPrism
              x={t.gx + baseOffset}
              y={t.gy + baseOffset}
              z={0}
              dx={baseWidth}
              dy={baseWidth}
              dz={0.3}
              tone={tone === 'ghost' ? 'ghost' : 'neutral'}
              originX={originX}
              originY={originY}
              unit={unit}
            />

            {cubes.map((c) => (
              <IsoPrism
                key={c.key}
                x={c.x}
                y={c.y}
                z={c.z}
                dx={c.dx}
                dy={c.dy}
                dz={c.dz}
                tone={tone}
                originX={originX}
                originY={originY}
                unit={unit}
                strokeWidth={1.35}
              />
            ))}

            {/* Cutout Step Count Badge */}
            <g
              transform={`translate(${badgePos.x}, ${badgePos.y})`}
              style={{ opacity: tone === 'ghost' ? 0.36 : 1, transition: 'all 260ms ease' }}
            >
              <rect x={-29} y={-10} width={60} height={23} rx={11.5} fill="#231f1d" />
              <rect
                x={-31}
                y={-12}
                width={60}
                height={23}
                rx={11.5}
                fill={isFocus ? t.pillBg : '#fffdf9'}
                stroke="#231f1d"
                strokeWidth="1.6"
              />
              <text x={-1} y={4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#231f1d">
                {t.count} 步
              </text>
            </g>

            {/* Cutout Formula Pill at Foot */}
            <g
              transform={`translate(${footPos.x}, ${footPos.y + 13})`}
              style={{ opacity: tone === 'ghost' ? 0.38 : 1, transition: 'opacity 260ms ease' }}
            >
              <rect x={-35} y={-9.5} width={74} height={22} rx={11} fill="#231f1d" opacity="0.85" />
              <rect
                x={-37}
                y={-11.5}
                width={74}
                height={22}
                rx={11}
                fill={isFocus ? t.pillBg : '#fffdf9'}
                stroke="#231f1d"
                strokeWidth="1.5"
              />
              <text x={0} y={3.8} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#231f1d">
                {t.formula}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function LaptopGlyph() {
  return (
    <g fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-11" y="-12" width="22" height="14" rx="2.5" fill="#fffdf9" />
      <path d="M-15 5h30l-3-3h-24z" fill="#fffdf9" />
    </g>
  );
}

function CompassGlyph() {
  return (
    <g fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="0" cy="-3" r="11" fill="#fffdf9" />
      <polygon points="-3,-1 5,-7 2,2 -5,5" fill="#231f1d" stroke="none" />
    </g>
  );
}

function GatewayGlyph() {
  return (
    <g fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-12" y="-11" width="24" height="16" rx="3.5" fill="#fffdf9" />
      <circle cx="-6" cy="-3" r="1.6" fill="#231f1d" />
      <circle cx="0" cy="-3" r="1.6" fill="#231f1d" />
      <circle cx="6" cy="-3" r="1.6" fill="#231f1d" />
    </g>
  );
}

function ServerGlyph() {
  return (
    <g fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-11" y="-13" width="22" height="8" rx="2.5" fill="#fffdf9" />
      <rect x="-11" y="-3" width="22" height="8" rx="2.5" fill="#fffdf9" />
      <line x1="-6" y1="-9" x2="-2" y2="-9" />
      <line x1="-6" y1="1" x2="-2" y2="1" />
    </g>
  );
}

function DatabaseGlyph() {
  return (
    <g fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-11 -9v12c0 3 5 5 11 5s11-2 11-5V-9" fill="#fffdf9" />
      <ellipse cx="0" cy="-9" rx="11" ry="4.5" fill="#fffdf9" />
      <path d="M-11 -3c0 3 5 5 11 5s11-2 11-5" />
    </g>
  );
}

function CacheGlyph() {
  return (
    <g fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="0,-15 12,-3 0,9 -12,-3" fill="#fffdf9" />
      <polyline points="-2,-7 -4,-2 2,-2 0,4" />
    </g>
  );
}

function RequestJourneyStage({ stepIndex, paused }: { stepIndex: number; paused: boolean }) {
  const originX = 400;
  const originY = 232;
  const unit = 27;

  const clientTone: Tone = stepIndex === 0 ? 'yellow' : stepIndex === 5 ? 'sage' : 'neutral';
  const dnsTone: Tone = stepIndex === 1 ? 'lavender' : stepIndex > 1 ? 'muted' : 'ghost';
  const gwTone: Tone = stepIndex === 2 ? 'sage' : stepIndex > 2 ? 'neutral' : 'ghost';
  const appTone: Tone = stepIndex === 3 ? 'accent' : stepIndex > 3 ? 'neutral' : 'ghost';
  const dbTone: Tone = stepIndex === 4 || stepIndex === 5 ? 'peach' : 'ghost';

  return (
    <svg viewBox="0 0 800 500" className="stage-svg" role="img" aria-label="一次请求的旅程流转图">
      <SketchDefs />
      <IsoGrid originX={originX} originY={originY} unit={unit} extent={10} maskId="req-grid" />

      <IsoFlow
        points={[
          [-4.2, 2.2],
          [-4.2, -3.1],
        ]}
        active={stepIndex === 1}
        muted={stepIndex > 1 || stepIndex === 0}
        dashed={stepIndex !== 1}
        bidirectional
        paused={paused}
        marbleFill="#f3d478"
        returnFill="#d5c7ea"
        durationSec={1.3}
        originX={originX}
        originY={originY}
        unit={unit}
      />
      <IsoFlow
        points={[
          [-3.6, 2.2],
          [-0.4, 0.2],
        ]}
        active={stepIndex === 2 || stepIndex === 5}
        muted={stepIndex < 2}
        bidirectional={stepIndex === 2}
        paused={paused}
        marbleFill={stepIndex === 5 ? '#a6c8a3' : '#f3d478'}
        returnFill="#a6c8a3"
        durationSec={1.4}
        originX={originX}
        originY={originY}
        unit={unit}
      />
      <IsoFlow
        points={[
          [0.4, -0.2],
          [3.1, -2.0],
        ]}
        active={stepIndex === 3 || stepIndex === 5}
        muted={stepIndex < 3}
        paused={paused}
        marbleFill={stepIndex === 5 ? '#a6c8a3' : '#9bbedb'}
        durationSec={1.2}
        originX={originX}
        originY={originY}
        unit={unit}
      />
      <IsoFlow
        points={[
          [3.6, -1.6],
          [4.6, 2.5],
        ]}
        active={stepIndex === 4}
        muted={stepIndex < 4}
        bidirectional
        paused={paused}
        marbleFill="#f2b5a4"
        returnFill="#f3d478"
        durationSec={1.9}
        originX={originX}
        originY={originY}
        unit={unit}
      />

      <IsoNode
        x={-5.1}
        y={-4.4}
        label="DNS 解析"
        badge={stepIndex === 1 ? '14 ms' : undefined}
        tone={dnsTone}
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <CompassGlyph />
      </IsoNode>

      <IsoNode
        x={-0.9}
        y={-0.9}
        label="边缘网关"
        badge={stepIndex === 2 ? 'TLS 24 ms' : undefined}
        tone={gwTone}
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <GatewayGlyph />
      </IsoNode>

      <IsoNode
        x={2.6}
        y={-3.1}
        label="应用服务"
        badge={stepIndex === 3 ? '18 ms' : undefined}
        tone={appTone}
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <ServerGlyph />
      </IsoNode>

      <IsoNode
        x={-5.1}
        y={1.6}
        label="浏览器"
        badge={stepIndex === 0 ? 'anjing.cc' : stepIndex === 5 ? '198 ms' : undefined}
        tone={clientTone}
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <LaptopGlyph />
      </IsoNode>

      <IsoNode
        x={3.8}
        y={2.1}
        label="数据库"
        badge={stepIndex >= 4 ? '130 ms' : undefined}
        tone={dbTone}
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <DatabaseGlyph />
      </IsoNode>
    </svg>
  );
}

function CacheLeapStage({ stepIndex, paused }: { stepIndex: number; paused: boolean }) {
  const originX = 400;
  const originY = 232;
  const unit = 26;

  const showCache = stepIndex >= 1;
  const cacheActive = stepIndex === 1 || stepIndex === 2 || stepIndex === 4;
  const dbActive = stepIndex === 0 || stepIndex === 3;

  return (
    <svg viewBox="0 0 800 500" className="stage-svg" role="img" aria-label="缓存加速对比图">
      <SketchDefs />
      <IsoGrid originX={originX} originY={originY} unit={unit} extent={10} maskId="cache-grid" />

      <IsoFlow
        points={[
          [-4.5, 2.7],
          [-1.8, -1.5],
        ]}
        active
        bidirectional={stepIndex === 2}
        paused={paused}
        marbleFill="#f3d478"
        returnFill="#a6c8a3"
        durationSec={stepIndex === 2 ? 0.9 : 1.4}
        originX={originX}
        originY={originY}
        unit={unit}
      />

      <IsoFlow
        points={[
          [-0.8, -2.0],
          [4.6, -3.2],
        ]}
        active={stepIndex === 0}
        muted={stepIndex > 0}
        dashed={stepIndex > 0}
        bidirectional={stepIndex === 0}
        paused={paused}
        marbleFill="#f2b5a4"
        returnFill="#f3d478"
        durationSec={1.8}
        originX={originX}
        originY={originY}
        unit={unit}
      />

      {showCache && (
        <IsoFlow
          points={[
            [-1.3, -0.8],
            [1.6, 4.2],
          ]}
          active={cacheActive || stepIndex === 3}
          bidirectional={stepIndex === 2}
          paused={paused}
          marbleFill="#a6c8a3"
          returnFill="#f3d478"
          durationSec={0.85}
          originX={originX}
          originY={originY}
          unit={unit}
        />
      )}

      {showCache && (
        <IsoFlow
          points={[
            [2.6, 4.4],
            [5.0, -2.4],
          ]}
          active={stepIndex === 3 || stepIndex === 4}
          muted={stepIndex === 1 || stepIndex === 2}
          dashed={stepIndex !== 3}
          bidirectional={stepIndex === 3}
          paused={paused}
          marbleFill="#d5c7ea"
          returnFill="#a6c8a3"
          durationSec={1.6}
          originX={originX}
          originY={originY}
          unit={unit}
        />
      )}

      <IsoNode
        x={-5.5}
        y={2.2}
        label="并发请求"
        badge={stepIndex === 2 ? '8 ms' : stepIndex === 0 ? '排队中' : undefined}
        tone={stepIndex === 2 ? 'sage' : 'yellow'}
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <LaptopGlyph />
      </IsoNode>

      <IsoNode
        x={-2.2}
        y={-2.6}
        label="应用服务"
        tone="accent"
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <ServerGlyph />
      </IsoNode>

      <IsoNode
        x={4.6}
        y={-3.8}
        label="磁盘数据库"
        badge={stepIndex === 0 ? '145 ms · 96%' : stepIndex === 2 ? '7% 空闲' : stepIndex === 3 ? '回源读取' : undefined}
        tone={dbActive ? 'peach' : stepIndex === 2 ? 'muted' : 'neutral'}
        originX={originX}
        originY={originY}
        unit={unit}
      >
        <DatabaseGlyph />
      </IsoNode>

      {showCache && (
        <IsoNode
          x={1.2}
          y={4.0}
          label="内存缓存"
          badge={
            stepIndex === 1
              ? '1.8 ms'
              : stepIndex === 2
                ? '95% 命中'
                : stepIndex === 3
                  ? '写入缓存'
                  : 'TTL 60s'
          }
          tone={cacheActive ? 'sage' : 'lavender'}
          originX={originX}
          originY={originY}
          unit={unit}
        >
          <CacheGlyph />
        </IsoNode>
      )}
    </svg>
  );
}

export const StageCanvas = memo(function StageCanvas({
  scene,
  stepIndex,
  paused,
  replaySeed,
  scaleOverride,
  onSelectLesson,
  renderScene,
}: {
  scene: StageSceneKind;
  stepIndex: number;
  paused: boolean;
  replaySeed: number;
  scaleOverride: number | null;
  onSelectLesson?: (lessonId: string, stepIdx?: number) => void;
  renderScene?: (props: SceneRendererProps) => ReactNode;
}) {
  return (
    <div key={replaySeed} className="stage-canvas-wrap">
      {renderScene ? renderScene({ scene, stepIndex, paused, onSelectLesson }) : null}
      {scene === 'big-o' && <BigOStage stepIndex={stepIndex} scaleOverride={scaleOverride} />}
      {scene === 'request-journey' && <RequestJourneyStage stepIndex={stepIndex === 0 ? 0 : stepIndex === 1 ? 2 : 4} paused={paused} />}
      {scene === 'cache-leap' && <CacheLeapStage stepIndex={stepIndex === 0 ? 0 : stepIndex === 1 ? 2 : 4} paused={paused} />}
    </div>
  );
});
