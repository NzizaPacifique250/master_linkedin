
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import LessonDetail from './components/LessonDetail';
import { lessons } from './data/lessons';
import './index.css';

function App() {
  const [currentLessonId, setCurrentLessonId] = useState(null);

  const handleLessonSelect = (lesson) => {
    setCurrentLessonId(lesson.id);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentLessonId(null);
    window.scrollTo(0, 0);
  };

  const handleNext = () => {
    const nextId = currentLessonId + 1;
    if (lessons.find(l => l.id === nextId)) {
      setCurrentLessonId(nextId);
      window.scrollTo(0, 0);
    }
  };

  const currentLesson = lessons.find(l => l.id === currentLessonId);
  const isLastLesson = currentLessonId === lessons.length;

  return (
    <div className="app-container">
      <Header />
      <main className="main-content container">
        {currentLessonId ? (
          <LessonDetail
            lesson={currentLesson}
            onBack={handleBack}
            onNext={handleNext}
            isLast={isLastLesson}
          />
        ) : (
          <Home onLessonSelect={handleLessonSelect} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
