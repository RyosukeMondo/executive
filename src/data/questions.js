// ============================================================
// SCORING DIMENSIONS
//   x          : リスク許容度  (-2=回避 … +2=追求)
//   y          : 判断の根拠    (-2=データ/論理 … +2=直感/哲学)
//   capital    : 資本効率志向  (0=低 … 3=高)  → bubble size
//   businessType: profit_first(+) vs mission_first(-)  (-3 … +3)
//   motivation : earn_money | keep_running | vision | org_builder
// ============================================================

export const BUSINESS_TYPES = {
  profit_first: {
    label: '事業手段型',
    sublabel: '利益のために事業を使う',
    description: '事業はあくまで利益創出の手段。最適なタイミングで手放すことを厭わない。資本効率と出口戦略を常に意識する。',
    icon: '⚡',
    color: '#f59e0b',
    light: '#fef3c7',
    traits: ['高ROE志向', '出口戦略意識', 'ポートフォリオ経営', 'PE的思考'],
    strength: '資本効率と投資回収の最大化。明確な意思決定と撤退判断。',
    risk: '短期的成果への圧力が高まると、組織・顧客・技術への長期投資が犠牲になる。',
    example: 'PE出身CEO・アクティビスト株主・MBOによる経営者',
  },
  mission_first: {
    label: '事業目的型',
    sublabel: '事業のために利益を使う',
    description: '利益は事業を永続させるための燃料。事業そのものが社会への貢献であり、長期的な存続・成長に価値を置く。',
    icon: '🌱',
    color: '#10b981',
    light: '#d1fae5',
    traits: ['事業永続志向', '社会貢献意識', '長期思考', 'ステークホルダー経営'],
    strength: '組織・顧客・社会との深い信頼関係。長期的な競争優位の構築。',
    risk: '財務規律が緩み、資本効率が低下するリスク。変化への対応が遅れやすい。',
    example: '創業オーナー・ファミリービジネス・ソーシャルエンタープライズ',
  },
};

export const MOTIVATION_TYPES = {
  earn_money: {
    label: '収益最大化型',
    color: '#f59e0b',
    description: '財務リターンと株主価値の最大化を経営の中心に置く',
  },
  keep_running: {
    label: '事業継続型',
    color: '#3b82f6',
    description: '企業の永続性と安定した運営を最優先とする',
  },
  vision: {
    label: 'ビジョン実現型',
    color: '#8b5cf6',
    description: '社会インパクトと革新的ビジョンの実現を追求する',
  },
  org_builder: {
    label: '組織成長型',
    color: '#ec4899',
    description: '人材と組織文化を最大の競争優位として構築する',
  },
};

export const QUADRANTS = {
  // x>0, y>0
  'right-top': {
    label: '直感的挑戦者',
    description: '大きな賭けを直感と哲学的確信で行う',
  },
  // x<0, y>0
  'left-top': {
    label: '哲学的守護者',
    description: 'ビジョンと価値観を守りながらリスクを制御する',
  },
  // x>0, y<0
  'right-bottom': {
    label: '戦略的アグレッサー',
    description: 'データを武器に積極的なリスクテイクを行う',
  },
  // x<0, y<0
  'left-bottom': {
    label: '規律型オペレーター',
    description: 'データと論理でリスクをコントロールしながら確実に価値を積み上げる',
  },
};

export const QUESTIONS = [
  // ─── Group 1: 事業哲学 (Business Philosophy) ───
  {
    id: 1,
    category: '事業哲学',
    text: 'あなたにとって「事業」と「利益」の関係性はどちらですか？',
    options: [
      {
        text: '利益を最大化するために、事業は最適なツールの一つ',
        detail: '収益性の高い事業を選別し、パフォーマンスが落ちれば撤退・売却も辞さない',
        scores: { x: 1, y: -1, capital: 2, businessType: 3, motivation: { earn_money: 3 } },
      },
      {
        text: '利益は事業を存続・成長させるための手段であり、燃料だ',
        detail: '事業そのものに意義がある。利益はその継続のために必要なもの',
        scores: { x: -1, y: 0, capital: 1, businessType: -3, motivation: { keep_running: 3 } },
      },
      {
        text: '利益も事業も、より大きな社会インパクトへの手段だ',
        detail: '財務的成果はミッション実現の証明。両者は手段であってゴールではない',
        scores: { x: 1, y: 2, capital: 0, businessType: -2, motivation: { vision: 3 } },
      },
      {
        text: '事業は人が成長する場であり、利益はその健全性の証だ',
        detail: '人と組織の成長が事業の本質。財務成果はその結果として生まれるもの',
        scores: { x: -1, y: 1, capital: 0, businessType: -2, motivation: { org_builder: 3 } },
      },
    ],
  },
  {
    id: 2,
    category: '事業哲学',
    text: '事業売却・撤退の判断について、最もあなたの考えに近いのは？',
    options: [
      {
        text: 'ピークバリューで売却・撤退することが優れた経営判断。感情を排して決断する',
        detail: '最大の投資回収タイミングを逃さないことが経営者の責務',
        scores: { x: 1, y: -1, capital: 3, businessType: 3, motivation: { earn_money: 2 } },
      },
      {
        text: '収益性が戻る見込みがあれば粘り強く立て直す。安易な撤退は最終手段',
        detail: '事業には潜在価値がある。継続的な改善で価値を取り戻せる',
        scores: { x: -1, y: 0, capital: 1, businessType: -2, motivation: { keep_running: 2 } },
      },
      {
        text: 'ミッションと戦略的整合性がある限り、短期的な収益悪化でも手放さない',
        detail: '事業の社会的意義と戦略的価値が存続の判断基準',
        scores: { x: 0, y: 1, capital: 0, businessType: -3, motivation: { vision: 2 } },
      },
      {
        text: '雇用・文化・チームを守ることを最優先にした上で、最善の判断をする',
        detail: '事業に関わる人々への責任が意思決定の核心にある',
        scores: { x: -1, y: 1, capital: 0, businessType: -2, motivation: { org_builder: 2 } },
      },
    ],
  },

  // ─── Group 2: 経営の目的 ───
  {
    id: 3,
    category: '経営の目的',
    text: '経営における最終的な「成功」とは何ですか？',
    options: [
      {
        text: '株主・投資家への最大リターンの実現',
        detail: 'IRR・ROEの最大化こそが経営者の本質的な受託者責任',
        scores: { x: 1, y: -1, capital: 2, businessType: 3, motivation: { earn_money: 3 } },
      },
      {
        text: '百年企業としての永続と安定成長',
        detail: '次世代に繋ぐ強固な事業基盤を構築することが使命',
        scores: { x: -1, y: 0, capital: 1, businessType: -2, motivation: { keep_running: 3 } },
      },
      {
        text: '社会課題の解決と市場へのインパクト創出',
        detail: '事業を通じた社会変革・新たな価値創造',
        scores: { x: 1, y: 2, capital: -1, businessType: -2, motivation: { vision: 3 } },
      },
      {
        text: '優秀な人材と強い組織文化の構築',
        detail: '人と組織の力を最大化する場の実現',
        scores: { x: 0, y: 1, capital: 0, businessType: -1, motivation: { org_builder: 3 } },
      },
    ],
  },
  {
    id: 4,
    category: '経営の目的',
    text: '最も重要なステークホルダーは誰ですか？',
    options: [
      {
        text: '株主・投資家',
        detail: '資本の提供者への受託者責任を最優先',
        scores: { x: 1, y: -1, capital: 2, businessType: 3, motivation: { earn_money: 2 } },
      },
      {
        text: '顧客・市場',
        detail: '顧客価値の創造が企業存続の根拠',
        scores: { x: 0, y: -1, capital: 1, businessType: -1, motivation: { keep_running: 2 } },
      },
      {
        text: '社会・地域コミュニティ',
        detail: '企業は社会の公器。社会への貢献が使命',
        scores: { x: 0, y: 2, capital: -1, businessType: -2, motivation: { vision: 2 } },
      },
      {
        text: '従業員・そのファミリー',
        detail: '共に働く人々の幸福が本質的な責任',
        scores: { x: -1, y: 1, capital: 0, businessType: -2, motivation: { org_builder: 2 } },
      },
    ],
  },

  // ─── Group 3: リスク許容度 ───
  {
    id: 5,
    category: 'リスク許容度',
    text: '新規事業・新市場への資本配分スタンスは？',
    options: [
      {
        text: 'コア事業への集中投資を優先。新規参入は厳格なROI基準で精査',
        detail: '確実な収益基盤の強化を最優先',
        scores: { x: -2, y: -1, capital: 2, businessType: 2, motivation: {} },
      },
      {
        text: '既存の延長線上にある隣接領域への展開に限定',
        detail: 'シナジーの高い近接分野のみに絞って投資',
        scores: { x: -1, y: -1, capital: 1, businessType: 0, motivation: {} },
      },
      {
        text: '有望なら既存事業の成長を犠牲にしてでも新規に大胆投資',
        detail: '未来への賭けを積極的に行う',
        scores: { x: 1, y: 1, capital: 0, businessType: 0, motivation: {} },
      },
      {
        text: '既存事業を売却・縮小してでも将来性のある新規分野に集中',
        detail: '抜本的なポートフォリオ転換を厭わない',
        scores: { x: 2, y: 1, capital: 1, businessType: 2, motivation: {} },
      },
    ],
  },
  {
    id: 6,
    category: 'リスク許容度',
    text: '失敗（損失を生んだ投資・撤退した事業）をどう捉えますか？',
    options: [
      {
        text: '徹底したリスク管理で未然に防ぐことが経営者の責任',
        detail: '失敗は経営能力の欠如を示す',
        scores: { x: -2, y: -2, capital: 1, businessType: 0, motivation: {} },
      },
      {
        text: '小さな失敗は許容するが、事業規模を揺るがす失敗は絶対に避ける',
        detail: '失敗の規模と頻度をコントロールする',
        scores: { x: -1, y: -1, capital: 0, businessType: 0, motivation: {} },
      },
      {
        text: '失敗からの学習こそが次の成功の源泉',
        detail: '失敗を組織の学習コストとして戦略的に活用',
        scores: { x: 1, y: 1, capital: 0, businessType: 0, motivation: {} },
      },
      {
        text: '十分な失敗をしていないなら挑戦が不足している証拠',
        detail: '失敗の量が挑戦の質の証明',
        scores: { x: 2, y: 2, capital: -1, businessType: 0, motivation: {} },
      },
    ],
  },
  {
    id: 7,
    category: 'リスク許容度',
    text: '競合との競争戦略として最も近いアプローチは？',
    options: [
      {
        text: '模倣困難な差別化ポジションを構築し、直接競争を回避する',
        detail: '競争しない戦略が最善の競争戦略',
        scores: { x: -2, y: 0, capital: 1, businessType: -1, motivation: {} },
      },
      {
        text: 'ニッチに特化し、大手との正面衝突を避けてシェアを守る',
        detail: '選択と集中による持続可能な優位性',
        scores: { x: -1, y: -1, capital: 1, businessType: -1, motivation: {} },
      },
      {
        text: '積極的な投資と営業力で市場シェアを能動的に奪いにいく',
        detail: '攻勢的な戦略で市場の主導権を握る',
        scores: { x: 1, y: -1, capital: 0, businessType: 1, motivation: {} },
      },
      {
        text: '業界のゲームルール自体を変えるビジネスモデルで競争を無力化する',
        detail: '既存の競争軸を破壊して新たな勝ち筋を創る',
        scores: { x: 2, y: 2, capital: 0, businessType: 0, motivation: {} },
      },
    ],
  },

  // ─── Group 4: 意思決定スタイル ───
  {
    id: 8,
    category: '意思決定スタイル',
    text: '重要な経営判断の際、最も信頼する情報・判断軸は？',
    options: [
      {
        text: '財務モデル・定量データ・ROI計算',
        detail: '数字が嘘をつかない。計測できないものは管理できない',
        scores: { x: -1, y: -2, capital: 2, businessType: 2, motivation: {} },
      },
      {
        text: '市場調査・顧客インタビュー・競合分析',
        detail: '市場の声を最も重要なインプットとする',
        scores: { x: 0, y: -1, capital: 1, businessType: 0, motivation: {} },
      },
      {
        text: '業界経験・専門家の知見・人的ネットワーク',
        detail: '経験知とネットワークが最も信頼できる羅針盤',
        scores: { x: 0, y: 1, capital: 0, businessType: -1, motivation: {} },
      },
      {
        text: '強い直感・信念・自社のミッション・哲学',
        detail: 'データが捉えられない本質を直感が教えてくれる',
        scores: { x: 1, y: 2, capital: -1, businessType: -2, motivation: {} },
      },
    ],
  },
  {
    id: 9,
    category: '意思決定スタイル',
    text: '不確実性が高く情報が不完全な状況での判断は？',
    options: [
      {
        text: '意思決定に必要な追加データが揃うまで判断を延期する',
        detail: '不確実性を許容範囲内まで下げてから行動',
        scores: { x: -1, y: -2, capital: 0, businessType: 1, motivation: {} },
      },
      {
        text: '複数シナリオを定量的に分析し、期待値の最も高い選択肢を選ぶ',
        detail: '確率論的思考でベストエスティメートを算出',
        scores: { x: -1, y: -1, capital: 1, businessType: 1, motivation: {} },
      },
      {
        text: '経験則と類似事例から素早く判断し、動きながら修正する',
        detail: 'スピードと適応力で不確実性を乗り越える',
        scores: { x: 1, y: 1, capital: 0, businessType: 0, motivation: {} },
      },
      {
        text: 'ビジョン・価値観に照らし、長期的に正しいと信じる方向に直感で決断',
        detail: '哲学的確信が不確実性を突き破る',
        scores: { x: 1, y: 2, capital: -1, businessType: -2, motivation: {} },
      },
    ],
  },

  // ─── Group 5: 資本効率 ───
  {
    id: 10,
    category: '資本効率',
    text: 'ROE・ROICについてどう考えますか？',
    options: [
      {
        text: '経営の最重要指標。常に資本効率の最大化を意識して意思決定する',
        detail: '資本コストを上回るリターンの継続的創出が使命',
        scores: { x: 0, y: -2, capital: 3, businessType: 3, motivation: { earn_money: 1 } },
      },
      {
        text: '重要だが、成長投資とのバランスで柔軟に運用する',
        detail: '短期の資本効率と長期成長の最適バランスを追求',
        scores: { x: 0, y: -1, capital: 2, businessType: 1, motivation: {} },
      },
      {
        text: '参考指標の一つとして把握するが、過度に囚われない',
        detail: 'KPIの一つとして追跡するが絶対的な判断軸にはしない',
        scores: { x: 0, y: 0, capital: 1, businessType: 0, motivation: {} },
      },
      {
        text: '財務指標よりプロダクトの質・顧客満足・技術力を重視する',
        detail: '本質的な事業価値が最終的に財務指標に反映される',
        scores: { x: 0, y: 1, capital: 0, businessType: -2, motivation: {} },
      },
    ],
  },
  {
    id: 11,
    category: '資本効率',
    text: '利益と成長投資のバランスについて最もあなたに近いのは？',
    options: [
      {
        text: '利益率の最大化を最優先。成長投資は厳格に収益性で判断',
        detail: '高い利益率こそが持続的な競争力の源泉',
        scores: { x: -1, y: -1, capital: 3, businessType: 3, motivation: { earn_money: 1 } },
      },
      {
        text: '一定の利益水準を確保しながら、規律ある成長投資を行う',
        detail: '財務健全性を維持しながら持続可能な成長を追求',
        scores: { x: 0, y: -1, capital: 2, businessType: 1, motivation: {} },
      },
      {
        text: '成長フェーズでは利益を犠牲にしてでも市場シェア獲得を優先',
        detail: '将来の市場支配のために現在の利益を投資する',
        scores: { x: 1, y: 0, capital: 1, businessType: -1, motivation: {} },
      },
      {
        text: '利益よりもインパクト・シェア・技術的優位性を優先する',
        detail: '財務的成果より戦略的ポジションの確立が先決',
        scores: { x: 1, y: 1, capital: 0, businessType: -2, motivation: {} },
      },
    ],
  },
  {
    id: 12,
    category: '資本効率',
    text: '事業ポートフォリオ管理において最も重視するのは？',
    options: [
      {
        text: 'CF創出力が高いコア事業への経営資源集中。低収益事業は売却・撤退',
        detail: '収益性の高い事業へのフォーカスで全体の資本効率を最大化',
        scores: { x: -1, y: -2, capital: 3, businessType: 3, motivation: { earn_money: 1 } },
      },
      {
        text: '収益性と成長性のバランスでポートフォリオを動的に最適化',
        detail: '現在の収益と将来の成長のバランスを管理',
        scores: { x: 0, y: -1, capital: 2, businessType: 1, motivation: {} },
      },
      {
        text: '戦略的意義・シナジーがあれば収益性が低い事業も維持する',
        detail: '全体最適の視点で個別事業の収益性を判断',
        scores: { x: 0, y: 1, capital: 1, businessType: -2, motivation: {} },
      },
      {
        text: 'ビジョン・社会的使命の実現に必要な事業群を維持・投資する',
        detail: '財務的合理性より戦略的・社会的必要性を優先',
        scores: { x: 0, y: 2, capital: 0, businessType: -3, motivation: {} },
      },
    ],
  },
];

// ── Score normalization ──────────────────────────────────────
// Calculate theoretical min/max for each axis to normalize to [-2, 2]
function calcAxisRange(axis) {
  let min = 0, max = 0;
  QUESTIONS.forEach((q) => {
    const values = q.options.map((o) => o.scores[axis] ?? 0);
    min += Math.min(...values);
    max += Math.max(...values);
  });
  return { min, max };
}

export const AXIS_RANGES = {
  x: calcAxisRange('x'),
  y: calcAxisRange('y'),
  capital: calcAxisRange('capital'),
  businessType: calcAxisRange('businessType'),
};

export function calculateResult(answers) {
  let xTotal = 0;
  let yTotal = 0;
  let capitalTotal = 0;
  let businessTypeTotal = 0;
  const motivationCounts = { earn_money: 0, keep_running: 0, vision: 0, org_builder: 0 };

  answers.forEach((optionIndex, questionIndex) => {
    const question = QUESTIONS[questionIndex];
    if (!question || optionIndex < 0 || optionIndex >= question.options.length) return;
    const option = question.options[optionIndex];
    xTotal += option.scores.x ?? 0;
    yTotal += option.scores.y ?? 0;
    capitalTotal += option.scores.capital ?? 0;
    businessTypeTotal += option.scores.businessType ?? 0;
    Object.entries(option.scores.motivation ?? {}).forEach(([type, score]) => {
      motivationCounts[type] = (motivationCounts[type] ?? 0) + score;
    });
  });

  // Normalize to [-2, 2]
  const normalize = (val, range) => {
    const span = range.max - range.min;
    if (span === 0) return 0;
    return ((val - range.min) / span) * 4 - 2;
  };

  const xNorm = normalize(xTotal, AXIS_RANGES.x);
  const yNorm = normalize(yTotal, AXIS_RANGES.y);
  const btNorm = normalize(businessTypeTotal, AXIS_RANGES.businessType);

  // Capital → z value (10–100) for bubble size
  const capRange = AXIS_RANGES.capital;
  const capSpan = capRange.max - capRange.min;
  const capitalNorm = capSpan === 0
    ? 55
    : ((capitalTotal - capRange.min) / capSpan) * 90 + 10;

  // Primary motivation (default to 'keep_running' if all counts are zero)
  const sortedMotivation = Object.entries(motivationCounts).sort((a, b) => b[1] - a[1]);
  const primaryMotivation = sortedMotivation.length > 0 ? sortedMotivation[0][0] : 'keep_running';

  // Business type (positive = profit_first, negative = mission_first)
  const primaryBusinessType = btNorm >= 0 ? 'profit_first' : 'mission_first';

  // Quadrant
  const quadrantKey = `${xNorm >= 0 ? 'right' : 'left'}-${yNorm >= 0 ? 'top' : 'bottom'}`;

  return {
    x: Math.max(-2, Math.min(2, xNorm)),
    y: Math.max(-2, Math.min(2, yNorm)),
    z: Math.max(10, Math.min(100, capitalNorm)),
    businessTypeScore: btNorm,
    primaryBusinessType,
    primaryMotivation,
    motivationCounts,
    quadrantKey,
  };
}
