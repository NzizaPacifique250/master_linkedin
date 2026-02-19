
import React from 'react';

const LessonDetail = ({ lesson, onBack, onNext, isLast }) => {
    return (
        <div className="lesson-detail animate-fade-in">
            <button className="btn-back" onClick={onBack}>&larr; Back to Lessons</button>

            <div className="lesson-content-wrapper">
                <div className="lesson-header">
                    <span className="lesson-meta">Lesson {lesson.id} &bull; {lesson.duration}</span>
                    <h1>{lesson.title}</h1>
                </div>

                <div className="lesson-body" dangerouslySetInnerHTML={{ __html: lesson.content }} />

                {lesson.prompt && (
                    <div className="prompt-box">
                        <h4>AI Headshot Prompt</h4>
                        <div className="prompt-content">
                            <code>{lesson.prompt}</code>
                        </div>
                        <button
                            className="btn-copy"
                            onClick={() => {
                                navigator.clipboard.writeText(lesson.prompt);
                                alert('Prompt copied to clipboard!');
                            }}
                        >
                            Copy Prompt
                        </button>
                        {lesson.promptImage && (
                            <div className="ai-result">
                                <p><strong>Result Example:</strong></p>
                                <img src={lesson.promptImage} alt="AI Generated Headshot" className="img-responsive" />
                            </div>
                        )}
                    </div>
                )}

                <div className="lesson-actions">
                    <button className="btn-secondary" onClick={onBack}>Back</button>
                    {!isLast && (
                        <button className="btn-primary" onClick={onNext}>Next Lesson &rarr;</button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LessonDetail;
