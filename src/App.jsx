import { useState, useCallback } from 'react';
import Questionnaire from './components/Questionnaire';
import BubbleChart from './components/BubbleChart';
import ResultCard from './components/ResultCard';
import { calculateResult, BUSINESS_TYPES } from './data/questions';

function IntroScreen({ onStart }) {
  return (
    <div className="intro">
      <div className="intro-card">
        <div className="intro-badge">経営者特性診断</div>
        <h1 className="intro-title">
          あなたの経営哲学を<br />可視化する
        </h1>
        <p className="intro-desc">
          12の設問に答えることで、あなたの意思決定スタイル・リスク感覚・
          経営の目的を分析します。結果はバブルチャートで可視化され、
          代表的な経営者タイプと比較できます。
        </p>
        <div className="intro-axes">
          <div className="axis-item">
            <span className="axis-icon">⟷</span>
            <span>X軸：リスク許容度（回避 ↔ 追求）</span>
          </div>
          <div className="axis-item">
            <span className="axis-icon">↕</span>
            <span>Y軸：判断の根拠（データ・論理 ↔ 直感・哲学）</span>
          </div>
          <div className="axis-item">
            <span className="axis-icon">⬤</span>
            <span>バブルサイズ：資本効率志向</span>
          </div>
        </div>

        <div className="intro-types">
          {Object.entries(BUSINESS_TYPES).map(([key, bt]) => (
            <div
              key={key}
              className="type-preview"
              style={{ borderColor: bt.color }}
            >
              <span className="type-icon">{bt.icon}</span>
              <div>
                <div className="type-name" style={{ color: bt.color }}>{bt.label}</div>
                <div className="type-sub">{bt.sublabel}</div>
              </div>
            </div>
          ))}
        </div>

        <button className="btn-start" onClick={onStart}>
          診断を開始する →
        </button>
        <div className="intro-note">所要時間：約3〜5分 ／ 全12問</div>
      </div>
    </div>
  );
}

function ResultScreen({ result, onRetry }) {
  const bt = BUSINESS_TYPES[result.primaryBusinessType];
  return (
    <div className="result-screen">
      <div className="result-header">
        <h2 className="result-title">診断結果</h2>
        <div className="result-type-badge" style={{ background: bt.color + '22', color: bt.color, border: `1px solid ${bt.color}40` }}>
          {bt.icon} {bt.label}
        </div>
      </div>
      <div className="result-layout">
        <div className="chart-panel">
          <div className="panel-title">リスク選好 × 意思決定の拠り所</div>
          <div className="panel-subtitle">
            バブルの位置があなたの経営スタイルを示します。サイズは資本効率志向の高さです。
          </div>
          <BubbleChart result={result} />
        </div>
        <div className="card-panel">
          <ResultCard result={result} onRetry={onRetry} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'questionnaire' | 'result'
  const [result, setResult] = useState(null);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStart = () => {
    setPhase('questionnaire');
    scrollToTop();
  };

  const handleComplete = (answers) => {
    const r = calculateResult(answers);
    setResult(r);
    setPhase('result');
    scrollToTop();
  };

  const handleRetry = () => {
    setResult(null);
    setPhase('intro');
    scrollToTop();
  };

  return (
    <div className="app">
      <header className="app-header">
        <span className="header-logo">📊</span>
        <span className="header-title">経営者特性診断</span>
      </header>

      <main className="app-main">
        {phase === 'intro' && <IntroScreen onStart={handleStart} />}
        {phase === 'questionnaire' && (
          <Questionnaire onComplete={handleComplete} />
        )}
        {phase === 'result' && result && (
          <ResultScreen result={result} onRetry={handleRetry} />
        )}
      </main>
    </div>
  );
}
