import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { quizData } from '../quizData';

export default function QuizReview() {
  const selectedAnswers = useSelector((state) => state.quiz.selectedAnswers);
  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      <div className="bg-dark text-white p-5 text-center mb-4 rounded">
        <h2>Quiz Review</h2>
      </div>

      <div className="row mb-5">
        {quizData.map((_, idx) => {
          const isAnswered = !!selectedAnswers[idx];
          return (
            <div className="col" key={idx} style={{ minWidth: '120px', marginBottom: '10px' }}>
              <div 
                className={`p-3 border rounded text-center h-100 ${isAnswered ? 'bg-success bg-opacity-25' : 'bg-light'}`}
              >
                <div className="text-secondary mb-2" style={{ textDecoration: 'underline' }}>
                  Question No {idx + 1}
                </div>
                <div className={isAnswered ? 'fw-bold text-dark' : 'text-muted'}>
                  {isAnswered ? 'Answered' : 'Not Answered'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <button className="btn btn-info mx-1 text-white" onClick={() => navigate('/quizzes')}>Quiz</button>
        <button className="btn btn-info mx-1 text-white" onClick={() => navigate('/quiz/review')}>Quiz Review</button>
        <button className="btn btn-info mx-1 text-white" onClick={() => navigate('/quiz/result')}>Submit</button>
      </div>
    </div>
  );
}
