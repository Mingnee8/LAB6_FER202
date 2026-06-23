import React from 'react';
import { useSelector } from 'react-redux';
import { quizData } from '../quizData';

export default function QuizResult() {
  const selectedAnswers = useSelector((state) => state.quiz.selectedAnswers);

  return (
    <div className="container mt-4 mb-5">
      <div className="bg-dark text-white p-5 text-center mb-4 rounded">
        <h2>Quiz Review</h2>
      </div>

      <div>
        {quizData.map((q, idx) => {
          const userAnswer = selectedAnswers[idx];
          const isCorrect = userAnswer === q.correctAnswer;
          
          let bgColor = 'bg-light';
          let borderColor = 'border-secondary';
          
          if (userAnswer) {
            if (isCorrect) {
              bgColor = '#d1e7dd'; // light success
              borderColor = '#badbcc';
            } else {
              bgColor = '#f8d7da'; // light danger
              borderColor = '#f5c2c7';
            }
          }

          return (
            <div key={idx} className="mb-4 p-3 rounded" style={{ backgroundColor: bgColor, border: `1px solid ${borderColor}` }}>
              <h5>Q{idx + 1}. {q.question}</h5>
              <div className="mt-3 mb-3">
                {q.answers.map((ans, aIdx) => (
                  <div className="form-check" key={aIdx}>
                    <input
                      className="form-check-input"
                      type="radio"
                      disabled
                      checked={userAnswer === ans}
                      readOnly
                    />
                    <label className={`form-check-label ${userAnswer === ans ? (isCorrect ? 'text-success' : 'text-danger') : 'text-muted'}`}>
                      {ans}
                    </label>
                  </div>
                ))}
              </div>
              <div className="p-2 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}>
                <strong>Right answer is: {q.correctAnswer}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
