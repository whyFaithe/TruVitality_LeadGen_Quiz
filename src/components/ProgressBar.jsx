import React from 'react';

const ProgressBar = ({ finishedQuestions, totalQuestions }) => {
  const progressPercentage = (finishedQuestions / totalQuestions) * 100;
  return (
    <div className="quiz-progress" role="progressbar" aria-label="Questions completed" aria-valuemin={0} aria-valuemax={totalQuestions} aria-valuenow={finishedQuestions}>
      <div className="quiz-progress-bar" style={{ width: `${progressPercentage}%` }}></div>
    </div>
  );
};

export default ProgressBar;
