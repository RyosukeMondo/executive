import {
  BUSINESS_TYPES,
  MOTIVATION_TYPES,
  QUADRANTS,
} from '../data/questions';

// Visual intensity meter
function ScoreMeter({ label, leftLabel, rightLabel, value }) {
  // value in [-2, 2], normalize to [0, 100]
  const pct = ((value + 2) / 4) * 100;
  return (
    <div className="score-meter">
      <div className="meter-labels">
        <span>{leftLabel}</span>
        <span className="meter-title">{label}</span>
        <span>{rightLabel}</span>
      </div>
      <div className="meter-track">
        <div className="meter-center" />
        <div
          className="meter-fill"
          style={{
            left: pct < 50 ? `${pct}%` : '50%',
            width: `${Math.abs(pct - 50)}%`,
            background: pct > 50 ? '#f59e0b' : '#60a5fa',
          }}
        />
        <div className="meter-thumb" style={{ left: `${pct}%` }} />
      </div>
    </div>
  );
}

// Business type split bar
function BusinessTypeMeter({ score }) {
  // score in [-2, 2]: positive=profit_first, negative=mission_first
  const pct = ((score + 2) / 4) * 100;
  const profitPct = pct;
  const missionPct = 100 - pct;
  return (
    <div className="bt-meter">
      <div className="bt-bar">
        <div
          className="bt-segment bt-mission"
          style={{ width: `${missionPct}%` }}
        >
          {missionPct > 25 && <span>事業目的型</span>}
        </div>
        <div
          className="bt-segment bt-profit"
          style={{ width: `${profitPct}%` }}
        >
          {profitPct > 25 && <span>事業手段型</span>}
        </div>
      </div>
      <div className="bt-sublabels">
        <span>利益を事業の燃料にする</span>
        <span>事業を利益の手段にする</span>
      </div>
    </div>
  );
}

export default function ResultCard({ result, onRetry }) {
  const bt = BUSINESS_TYPES[result.primaryBusinessType];
  const mt = MOTIVATION_TYPES[result.primaryMotivation];
  const quad = QUADRANTS[result.quadrantKey];

  // Sort motivation counts for bar chart
  const motivationEntries = Object.entries(result.motivationCounts)
    .sort((a, b) => b[1] - a[1]);
  const maxMotivation = motivationEntries[0]?.[1] ?? 1;

  return (
    <div className="result-card">
      {/* ── Primary business type ── */}
      <div
        className="bt-banner"
        style={{ borderColor: bt.color, background: bt.light + '18' }}
      >
        <div className="bt-icon">{bt.icon}</div>
        <div className="bt-info">
          <div className="bt-label" style={{ color: bt.color }}>{bt.label}</div>
          <div className="bt-sublabel">{bt.sublabel}</div>
          <div className="bt-desc">{bt.description}</div>
        </div>
      </div>

      {/* ── Business type spectrum ── */}
      <div className="section">
        <div className="section-title">事業観スペクトラム</div>
        <BusinessTypeMeter score={result.businessTypeScore} />
      </div>

      {/* ── Quadrant position ── */}
      <div className="section">
        <div className="section-title">意思決定スタイル</div>
        <div className="quad-badge" style={{ borderColor: bt.color }}>
          <span className="quad-name">{quad.label}</span>
          <span className="quad-desc">{quad.description}</span>
        </div>
        <div className="meters">
          <ScoreMeter
            label="リスク許容度"
            leftLabel="回避"
            rightLabel="追求"
            value={result.x}
          />
          <ScoreMeter
            label="判断の根拠"
            leftLabel="論理"
            rightLabel="直感"
            value={result.y}
          />
          <ScoreMeter
            label="資本効率志向"
            leftLabel="低"
            rightLabel="高"
            value={((result.z - 10) / 90) * 4 - 2}
          />
        </div>
      </div>

      {/* ── Motivation breakdown ── */}
      <div className="section">
        <div className="section-title">経営動機の内訳</div>
        <div className="motivation-bars">
          {motivationEntries.map(([key, val]) => {
            const mt2 = MOTIVATION_TYPES[key];
            const pct = maxMotivation > 0 ? (val / maxMotivation) * 100 : 0;
            return (
              <div key={key} className="mot-row">
                <span className="mot-label">{mt2.label}</span>
                <div className="mot-track">
                  <div
                    className="mot-fill"
                    style={{ width: `${pct}%`, background: mt2.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Strengths & Risks ── */}
      <div className="section two-col">
        <div className="insight-box strength">
          <div className="insight-title">▲ 強み</div>
          <div className="insight-body">{bt.strength}</div>
        </div>
        <div className="insight-box risk">
          <div className="insight-title">▽ 注意点</div>
          <div className="insight-body">{bt.risk}</div>
        </div>
      </div>

      {/* ── Traits ── */}
      <div className="section">
        <div className="section-title">特性タグ</div>
        <div className="traits-wrap">
          {bt.traits.map((t) => (
            <span key={t} className="trait-tag" style={{ borderColor: bt.color, color: bt.color }}>
              {t}
            </span>
          ))}
          {mt.label && (
            <span
              className="trait-tag"
              style={{ borderColor: mt.color, color: mt.color }}
            >
              {mt.label}
            </span>
          )}
        </div>
      </div>

      <button className="btn-retry" onClick={onRetry}>
        もう一度診断する
      </button>
    </div>
  );
}
