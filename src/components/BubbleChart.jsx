import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { REFERENCE_PROFILES } from '../data/profiles';
import { BUSINESS_TYPES, MOTIVATION_TYPES, QUADRANTS } from '../data/questions';

// ── Custom bubble shape ──────────────────────────────────────
const BubbleDot = (props) => {
  const { cx, cy, payload, fill } = props;
  const isUser = payload.isUser;
  const r = isUser ? payload.r : payload.r * 0.85;

  if (cx == null || cy == null) return null;
  return (
    <g>
      {isUser && (
        <circle
          cx={cx}
          cy={cy}
          r={r + 6}
          fill="none"
          stroke={fill}
          strokeWidth={2}
          strokeDasharray="4 3"
          opacity={0.7}
        />
      )}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={fill}
        opacity={isUser ? 0.92 : 0.55}
        stroke={isUser ? '#ffffff' : fill}
        strokeWidth={isUser ? 2.5 : 1}
      />
      <text
        x={cx}
        y={cy - r - 7}
        textAnchor="middle"
        fill={isUser ? '#ffffff' : '#cbd5e1'}
        fontSize={isUser ? 12 : 10}
        fontWeight={isUser ? 700 : 400}
        fontFamily="'Noto Sans JP', sans-serif"
      >
        {isUser ? '▶ あなた' : payload.nameShort}
      </text>
    </g>
  );
};

// ── Custom tooltip ───────────────────────────────────────────
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;

  return (
    <div className="chart-tooltip">
      <div className="tooltip-name">{d.isUser ? 'あなたのプロフィール' : d.name}</div>
      {d.description && (
        <div className="tooltip-desc">{d.description}</div>
      )}
      <div className="tooltip-meta">
        <span>リスク: {d.x > 0.5 ? '追求型' : d.x < -0.5 ? '回避型' : '中立'}</span>
        <span>判断: {d.y > 0.5 ? '直感・哲学' : d.y < -0.5 ? 'データ・論理' : '中立'}</span>
      </div>
    </div>
  );
};

// ── Quadrant label overlay ───────────────────────────────────
const QuadrantLabel = ({ style, quadrantKey }) => {
  const q = QUADRANTS[quadrantKey];
  return (
    <div className="quadrant-label" style={style}>
      <div className="ql-title">{q.label}</div>
    </div>
  );
};

export default function BubbleChart({ result }) {
  const userColor = BUSINESS_TYPES[result.primaryBusinessType].color;

  // Build user data point
  const userPoint = {
    id: 'user',
    name: 'あなた',
    nameShort: 'あなた',
    description:
      `${BUSINESS_TYPES[result.primaryBusinessType].label} / ` +
      `${MOTIVATION_TYPES[result.primaryMotivation].label}`,
    x: result.x,
    y: result.y,
    z: result.z,
    r: 22,
    isUser: true,
    color: userColor,
  };

  // Build reference data with computed r
  const refPoints = REFERENCE_PROFILES.map((p) => ({
    ...p,
    r: 10 + (p.z / 100) * 18,
    isUser: false,
  }));

  return (
    <div className="bubble-chart-wrap">
      {/* Axis labels */}
      <div className="axis-label axis-y-top">直感・哲学</div>
      <div className="axis-label axis-y-bottom">データ・論理</div>
      <div className="axis-label axis-x-left">リスク回避型</div>
      <div className="axis-label axis-x-right">リスク追求型</div>

      {/* Quadrant labels */}
      <QuadrantLabel
        quadrantKey="left-top"
        style={{ top: '14%', left: '8%' }}
      />
      <QuadrantLabel
        quadrantKey="right-top"
        style={{ top: '14%', right: '6%' }}
      />
      <QuadrantLabel
        quadrantKey="left-bottom"
        style={{ bottom: '10%', left: '8%' }}
      />
      <QuadrantLabel
        quadrantKey="right-bottom"
        style={{ bottom: '10%', right: '6%' }}
      />

      <ResponsiveContainer width="100%" height={480}>
        <ScatterChart margin={{ top: 30, right: 30, bottom: 30, left: 30 }}>
          {/* Quadrant fills */}
          <ReferenceArea x1={-2.5} x2={0} y1={0} y2={2.5} fill="#8b5cf6" fillOpacity={0.04} />
          <ReferenceArea x1={0} x2={2.5} y1={0} y2={2.5} fill="#ec4899" fillOpacity={0.04} />
          <ReferenceArea x1={-2.5} x2={0} y1={-2.5} y2={0} fill="#3b82f6" fillOpacity={0.04} />
          <ReferenceArea x1={0} x2={2.5} y1={-2.5} y2={0} fill="#f59e0b" fillOpacity={0.04} />

          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

          <XAxis
            type="number"
            dataKey="x"
            domain={[-2.5, 2.5]}
            tick={false}
            axisLine={{ stroke: '#334155', strokeWidth: 1 }}
          />
          <YAxis
            type="number"
            dataKey="y"
            domain={[-2.5, 2.5]}
            tick={false}
            axisLine={{ stroke: '#334155', strokeWidth: 1 }}
          />
          <ZAxis type="number" dataKey="z" range={[0, 100]} />

          <ReferenceLine x={0} stroke="#334155" strokeWidth={1.5} />
          <ReferenceLine y={0} stroke="#334155" strokeWidth={1.5} />

          <Tooltip content={<CustomTooltip />} />

          {/* Reference profiles */}
          <Scatter data={refPoints} shape={<BubbleDot />}>
            {refPoints.map((p) => (
              <Cell key={p.id} fill={p.color} />
            ))}
          </Scatter>

          {/* User bubble */}
          <Scatter data={[userPoint]} shape={<BubbleDot />}>
            <Cell fill={userColor} />
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>

      <div className="chart-legend">
        <span className="legend-item">
          <span className="legend-dot" style={{ background: userColor }} />
          あなた（バブルサイズ＝資本効率志向）
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: '#94a3b8', opacity: 0.6 }} />
          参考プロフィール
        </span>
      </div>
    </div>
  );
}
