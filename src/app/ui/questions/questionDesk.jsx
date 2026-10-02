'use client';

import styles from './qDesk.module.css' 
import { useState, useRef } from 'react';


export function QDesk ({ questions }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const correctCount = useRef(0)

    if (!questions || questions.length === 0) {
        return <div>Вопросы не найдены...</div>;
    }

    if (currentIndex >= questions.length) {
        const handler = () => {
                correctCount.current = 0
                setCurrentIndex(0)
            }
        return (
            <Results onclickHandler={handler} count={correctCount}/>
        )
    }

    const currentCuestion = questions[currentIndex]

    const handleNext = () => {
        setCurrentIndex((prevIndex) => prevIndex + 1)
    }

    return (
        <div className={styles["q-outer"]}>
            <div className={styles['q-number']}>
                <h2>question №{currentIndex + 1}</h2>
            </div>
            <div className={styles.question} key={currentCuestion.id || ''}>
                <div>
                    <h3>
                        {currentCuestion.text}
                    </h3>
                </div>
                <div className={styles.answers}>
                    {
                        currentCuestion.answers.map((answer) => {
                            return <Answer answer={answer} key={answer.id} 
                                count={correctCount} correct={answer.isCorrect} />
                        })
                    }
                </div>
                <button onClick={handleNext} className={styles["next-btn"]}>Next</button>
            </div>
        </div>
    )

}

function Answer ({ answer, correct, count }) {
    const [isCorrect, setIsCorrect] = useState(false);

    const handleCorrect = () => {
        if (correct) {
            count.current += 1
            console.log(count.current)
        }
        setIsCorrect(correct)
    }

    return (
        <div className={
            `${styles.answer} 
            ${isCorrect ? styles.correct: ''}
            ${isCorrect ? styles.disabled: ''} `
        }
        key={answer.id} 
        onClick={handleCorrect}>
            <span>
                {answer.text}
            </span>
        </div>
    )
}

function Results ({ onclickHandler, count }) {
    return (
        <div className={styles["q-outer"]}>
            <div className={styles.results}>
                <div>
                    <h2>Quiz is done! 🎉</h2>
                    <p>Right answered: {count.current}.</p>
                    <button onClick={onclickHandler} className={styles["next-btn"]}>try again</button>
                </div>
                <h1 className={styles.smile}>😊</h1>
            </div>
        </div>
    )
}
