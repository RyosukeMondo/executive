import { useState } from 'react';
import { QUESTIONS } from '../data/questions';

export default function Questionnaire({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(new Array(QUESTIONS.length).fill(-1));
  const [selected, setSelected] = useState(-1);
  const [animating, setAnimating] = useState(false);

  const question = QUESTIONS[currentIndex];
  const progress = ((currentIndex) / QUESTIONS.length) * 100;
  const isLast = currentIndex === QUESTIONS.length - 1;

  const handleSelect = (optionIndex) => {
    setSelected(optionIndex);
  };

  const handleNext = () => {
    if (selected === -1 || animating) return;
    const newAnswers = [...answers];
    newAnswers[currentIndex] = selected;
    setAnswers(newAnswers);

    if (isLast) {
      onComplete(newAnswers);
      return;
    }

    const nextIndex = currentIndex + 1;
    setAnimating(true);
    setTimeout(() => {
      setCurrentIndex(nextIndex);
      setSelected(newAnswers[nextIndex] ?? -1);
      setAnimating(false);
    }, 200);
  };

  const handleBack = () => {
    if (currentIndex === 0 || animating) return;
    const prevIndex = currentIndex - 1;
    setAnimating(true);
    setTimeout(() => {
      setCurrentIndex(prevIndex);
      setSelected(answers[prevIndex] ?? -1);
      setAnimating(false);
    }, 200);
  };

  return (
    <div className="questionnaire">
      {/* Progress bar */}
      <div className="progress-bar-wrap" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={QUESTIONS.length} aria-label={`質問 ${currentIndex + 1} / ${QUESTIONS.length}`}>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="progress-label">
          {currentIndex + 1} / {QUESTIONS.length}
        </span>
      </div>

      {/* Card */}
      <div className={`question-card ${animating ? 'fade-out' : 'fade-in'}`}>
        <div className="question-category">{question.category}</div>
        <h2 className="question-text">{question.text}</h2>

        <div className="options-grid" role="radiogroup" aria-label={question.text}>
          {question.options.map((option, i) => (
            <button
              key={i}
              role="radio"
              aria-checked={selected === i}
              className={`option-btn ${selected === i ? 'selected' : ''}`}
              onClick={() => handleSelect(i)}
            >
              <div className="option-main">{option.text}</div>
              <div className="option-detail">{option.detail}</div>
            </button>
          ))}
        </div>

        <div className="nav-row">
          <button
            className="btn-secondary"
            onClick={handleBack}
            disabled={currentIndex === 0 || animating}
          >
            ← 前へ
          </button>
          <button
            className="btn-primary"
            onClick={handleNext}
            disabled={selected === -1 || animating}
          >
            {isLast ? '診断結果を見る →' : '次へ →'}
          </button>
        </div>
      </div>
    </div>
  );
}
