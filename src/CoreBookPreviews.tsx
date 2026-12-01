import {
  ArtifactWindow,
  DiagramArrow,
  SlotTape,
} from "./workbench/IllustrationPrimitives";
import { SketchDefs } from "./workbench/IsoPrimitives";

/** Shared SDK definitions, once per shelf; no course content is imported here. */
export function CoreBookPreviewDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <SketchDefs />
      <defs>
        <marker
          id="illu-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path
            d="M1 1.5L8.5 5L1 8.5"
            fill="none"
            stroke="#231f1d"
            strokeWidth="1.8"
          />
        </marker>
      </defs>
    </svg>
  );
}

export function FinanceMiniDiagram() {
  return (
    <svg
      viewBox="0 0 460 162"
      className="shelf-preview__svg"
      aria-hidden="true"
    >
      <ArtifactWindow x={14} y={20} w={160} h={116} title="今天" hue="yellow">
        <text x={94} y={81} textAnchor="middle" fontSize="18" fontWeight="750">
          1,000 元
        </text>
        <text x={94} y={113} textAnchor="middle" fontSize="11.5">
          可以使用的现金
        </text>
      </ArtifactWindow>
      <DiagramArrow
        points={[
          [180, 82],
          [271, 82],
        ]}
      />
      <text x={226} y={54} textAnchor="middle" fontSize="11.5">
        一年
      </text>
      <text x={226} y={115} textAnchor="middle" fontSize="11.5">
        假设 5%
      </text>
      <ArtifactWindow x={279} y={20} w={166} h={116} title="未来" hue="sage">
        <text x={362} y={81} textAnchor="middle" fontSize="18" fontWeight="750">
          1,050 元
        </text>
        <text x={362} y={113} textAnchor="middle" fontSize="11.5">
          期限与兑现条件
        </text>
      </ArtifactWindow>
      <text x={230} y={155} textAnchor="middle" fontSize="11.5" fill="#655323">
        钱的数量 × 日期 × 风险：放在同一把尺上比较
      </text>
    </svg>
  );
}

export function MusicMiniDiagram() {
  return (
    <svg
      viewBox="0 0 460 162"
      className="shelf-preview__svg"
      aria-hidden="true"
    >
      <ArtifactWindow
        x={14}
        y={16}
        w={430}
        h={130}
        title="同样四拍，落点改变了律动"
        hue="lavender"
      >
        <SlotTape
          x={29}
          y={62}
          cellH={28}
          cells={[
            { text: "1", w: 50, hue: "yellow" },
            { text: "&", w: 50 },
            { text: "2", w: 50, hue: "yellow" },
            { text: "&", w: 50 },
            { text: "3", w: 50, hue: "yellow" },
            { text: "&", w: 50 },
            { text: "4", w: 50, hue: "yellow" },
            { text: "&", w: 50 },
          ]}
        />
        <g fill="#59446a" stroke="#231f1d" strokeWidth="1.3">
          <circle cx="54" cy="112" r="6" />
          <circle cx="204" cy="112" r="6" />
          <circle cx="254" cy="112" r="6" />
          <circle cx="404" cy="112" r="6" />
        </g>
        <text x={230} y={136} textAnchor="middle" fontSize="11.5">
          节拍保持稳定，声音可以落在拍上或拍间
        </text>
      </ArtifactWindow>
    </svg>
  );
}

export function FoodMiniDiagram() {
  return (
    <svg
      viewBox="0 0 460 162"
      className="shelf-preview__svg"
      aria-hidden="true"
    >
      <ArtifactWindow x={14} y={17} w={202} h={126} title="湿润表面" hue="blue">
        <SlotTape
          x={28}
          y={65}
          cellH={28}
          cells={[
            { text: "水膜", w: 86, hue: "blue" },
            { text: "食物", w: 86, hue: "yellow" },
          ]}
        />
        <text x={115} y={122} textAnchor="middle" fontSize="11.5">
          能量先用于蒸发水分
        </text>
      </ArtifactWindow>
      <ArtifactWindow
        x={244}
        y={17}
        w={202}
        h={126}
        title="较干表面"
        hue="peach"
      >
        <SlotTape
          x={258}
          y={65}
          cellH={28}
          cells={[
            { text: "升温", w: 86, hue: "peach" },
            { text: "褐变", w: 86, hue: "yellow" },
          ]}
        />
        <text x={345} y={122} textAnchor="middle" fontSize="11.5">
          条件合适后形成香气色泽
        </text>
      </ArtifactWindow>
      <DiagramArrow
        points={[
          [220, 79],
          [239, 79],
        ]}
      />
    </svg>
  );
}

export function FitnessMiniDiagram() {
  return (
    <svg
      viewBox="0 0 460 162"
      className="shelf-preview__svg"
      aria-hidden="true"
    >
      <ArtifactWindow
        x={14}
        y={17}
        w={430}
        h={127}
        title="训练后先疲劳，再观察恢复与适应"
        hue="sage"
      >
        <SlotTape
          x={29}
          y={62}
          cellH={28}
          cells={[
            { text: "训练刺激", w: 132, hue: "yellow" },
            { text: "疲劳与恢复", w: 132, hue: "blue" },
            { text: "下次表现", w: 136, hue: "sage" },
          ]}
        />
        <path
        d="M47 105L137 105L179 118L253 112L323 103L408 103"
          fill="none"
          stroke="#486544"
          strokeWidth="2"
        />
        <text x={230} y={137} textAnchor="middle" fontSize="11.5">
          是否增加要求，取决于表现与恢复，而非只看出汗
        </text>
      </ArtifactWindow>
    </svg>
  );
}
