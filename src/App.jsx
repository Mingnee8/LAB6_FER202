import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import News from './components/News';
import QuizPage from './components/Quiz';
import QuizReview from './components/QuizReview';
import QuizResult from './components/QuizResult';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="container mt-4">
      <nav className="nav-menu mb-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/news">News</Link>
        <Link to="/quizzes">Quiz</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/quizzes" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/quizzes" element={<QuizPage />} />
        <Route path="/quiz/review" element={<QuizReview />} />
        <Route path="/quiz/result" element={<QuizResult />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
