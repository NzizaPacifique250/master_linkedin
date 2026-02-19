
import React from 'react';
import LessonCard from '../components/LessonCard';
import { lessons } from '../data/lessons';

const Home = ({ onLessonSelect }) => {
    return (
        <div className="home-page animate-fade-in">
            <div className="hero-section">
                <h2>Master LinkedIn for Your Career</h2>
                <p>A step-by-step guide to building a powerful professional presence.</p>
            </div>

            <div className="lessons-grid">
                {lessons.map(lesson => (
                    <LessonCard
                        key={lesson.id}
                        lesson={lesson}
                        onClick={onLessonSelect}
                    />
                ))}
            </div>
        </div>
    );
};

export default Home;
