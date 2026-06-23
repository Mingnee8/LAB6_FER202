import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setAnswer } from '../store/quizSlice';
import { quizData } from '../quizData';

export default function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const selectedAnswers = useSelector((state) => state.quiz.selectedAnswers);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const question = quizData[currentQuestionIndex];
  const currentAnswer = selectedAnswers[currentQuestionIndex] || '';

  const handleSelect = (e) => {
    dispatch(setAnswer({ questionIndex: currentQuestionIndex, answer: e.target.value }));
  };

  return (
    <div className="container mt-4">
      <div className="bg-dark text-white p-5 text-center mb-4 rounded">
        <h2>JavaScript Quiz</h2>
      </div>

      <div className="mb-4">
        <h5>Q.{currentQuestionIndex + 1} {question.question}</h5>
        <div className="row mt-3">
          {question.answers.map((ans, idx) => (
            <div className="col-md-6 mb-3" key={idx}>
              <div className="p-3 rounded" style={{ backgroundColor: '#e2edfb', border: '1px solid #b6d4fe' }}>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`question-${currentQuestionIndex}`}
                    id={`ans-${idx}`}
                    value={ans}
                    checked={currentAnswer === ans}
                    onChange={handleSelect}
                  />
                  <label className="form-check-label w-100" htmlFor={`ans-${idx}`}>
                    {ans}
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center border-top border-bottom py-3 mb-4">
        <button 
          className="btn btn-primary mx-1" 
          onClick={() => setCurrentQuestionIndex(0)}
          disabled={currentQuestionIndex === 0}
        >First</button>
        <button 
          className="btn btn-primary mx-1" 
          onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
          disabled={currentQuestionIndex === 0}
        >Prev</button>
        <button 
          className="btn btn-primary mx-1" 
          onClick={() => setCurrentQuestionIndex(prev => Math.min(quizData.length - 1, prev + 1))}
          disabled={currentQuestionIndex === quizData.length - 1}
        >Next</button>
        <button 
          className="btn btn-primary mx-1" 
          onClick={() => setCurrentQuestionIndex(quizData.length - 1)}
          disabled={currentQuestionIndex === quizData.length - 1}
        >Last</button>
      </div>

      <div>
        <button className="btn btn-info mx-1 text-white" onClick={() => navigate('/quizzes')}>Quiz</button>
        <button className="btn btn-info mx-1 text-white" onClick={() => navigate('/quiz/review')}>Quiz Review</button>
        <button className="btn btn-info mx-1 text-white" onClick={() => navigate('/quiz/result')}>Submit</button>
      </div>
    </div>
  );
}
