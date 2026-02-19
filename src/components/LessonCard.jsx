
import React from 'react';

const LessonCard = ({ lesson, onClick }) => {
    return (
        <div className="lesson-card" onClick={() => onClick(lesson)}>
            <div className="card-header">
                <span className="lesson-id">Lesson {lesson.id}</span>
                <span className="lesson-duration">{lesson.duration}</span>
            </div>
            <h3>{lesson.title}</h3>
            <p>{lesson.summary}</p>
            <button className="btn-text">Start Lesson &rarr;</button>
        </div>
    );
};

export default LessonCard;
