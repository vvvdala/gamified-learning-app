import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import BackgroundShapes from "../Layouts/BackgoundShapes.tsx"

interface Question {
    id: number;
    text: string;
    difficultyRating: number;
    options: string[];
    isMultipleChoice: boolean;
    picture: string;
}
interface Test {
    id: number;
    name: string;
    duration: number;
    numberOfAttempts: number;
    numberOfQuestions: number;
}


const Testing = () => {
    const { testId } = useParams<{ testId: string }>();
    const [test, setTest] = useState<Test | null>(null);
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
    const [answer, setAnswer] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState<string>("");
    const [timeLeft, setTimeLeft] = useState<number | null>(null);
    const [questionCount, setQuestionCount] = useState(0);
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [points, setPoints] = useState(0);
    const [testFinished, setTestFinished] = useState(false);
    const [isCorrectAnswer, setIsCorrectAnswer] = useState<boolean | null>(null);
    const [animate, setAnimate] = useState(false);
    const navigate = useNavigate()

   
    useEffect(() => {
        if (testFinished) {
            finishTest();
        }
    }, [testFinished]); 

    useEffect(() => {
        fetchTestData();
        
    }, []);

    useEffect(() => {
        if (timeLeft === null || timeLeft <= 0) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => (prev !== null ? prev - 1 : null));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const fetchTestData = async () => {
        const userId = localStorage.getItem("userId"); 
        try {
            const response = await axios.get(`http://localhost:5280/api/data/get-test/${testId}?userId=${userId}`);
            setTest(response.data.test);
            setTimeLeft(response.data.test.duration * 60);
            console.log(response.data.test.duration)
            //console.log("Отримані дані тесту:", response.data);
            fetchNextQuestion();
        } catch (error: any) {
            console.error("Помилка отримання даних:", error);
        } finally {
            setLoading(false);
        }

    };

    const handleSubmitAnswer = async () => {
        if (!currentQuestion) return;
        try {
            const userId = localStorage.getItem("userId");
            if (!userId) {
                setMessage("Користувач не знайдений.");
                return;
            }
            const currentPoints = currentQuestion.difficultyRating; 
            const response = await axios.post("http://localhost:5280/api/passing/submit-answer", {
                userId,
                testId,
                questionId: currentQuestion.id,
                selectedOptions: answer
            });

            if (response.data.isCorrect) {
                setCorrectAnswers(prev => prev + 1);
                setIsCorrectAnswer(true);
                if (currentPoints >= 800 && currentPoints < 1000) {
                    setPoints(prev => prev + 10);
                } else if (currentPoints >= 1000 && currentPoints < 1050) {
                    setPoints(prev => prev + 20);
                } else if (currentPoints >= 1050 && currentPoints < 1200) {
                    setPoints(prev => prev + 30);
                }
            } else {
                setIsCorrectAnswer(false);
            }
            setAnimate(true); 

            setTimeout(() => {
                setCurrentQuestion(null); 
            }, 400); 

            setTimeout(() => {
                if (questionCount + 1 >= (test?.numberOfQuestions ?? 0)) {
                    setTestFinished(true);
                    setIsCorrectAnswer(null);
                } else {
                    setQuestionCount(prev => prev + 1);
                    fetchNextQuestion();
                }
                setAnimate(false);
            }, 900);

            console.log(questionCount, test?.numberOfQuestions)
            
        } catch (error: any) {
            console.error("Помилкa ", error);
            setMessage("");
        } finally {
            setLoading(false);
        }
    };

    const fetchNextQuestion = async () => {
        try {
            const userId = localStorage.getItem("userId");
            if (!userId) {
                setMessage("Користувач не знайдений.");
                return;
            }
            setIsCorrectAnswer(null);
            const response = await axios.get(`http://localhost:5280/api/passing/next-question/${userId}/${testId}`)
            setCurrentQuestion(response.data);
            setAnswer([]);
            setMessage("");
            //setQuestionCount(prev => prev + 1);
        } catch (error: any) {
            console.error("Помилка ", error);
            setMessage("");
        }
        finally {
            setLoading(false);
        }
    };

    const handleOptionSelect = (optionIndex: number) => {
        if (currentQuestion?.isMultipleChoice) {
            setAnswer(prev => prev.includes(optionIndex)
                ? prev.filter(index => index !== optionIndex)
                : [...prev, optionIndex]
            );
        } else {
            setAnswer([optionIndex]);
        }
    };

    const finishTest = useCallback( async () => {
        try {
            const userId = localStorage.getItem("userId");
            const totalTime = (test?.duration ?? 0) * 60;
            const timeSpentInSeconds = totalTime - (timeLeft ?? 0);

            const response = await axios.post(`http://localhost:5280/api/passing/finish-test`, {
                userId,
                testId,
                correctAnswers,
                timeSpentInSeconds,
                points
            });
            setCurrentQuestion(null);
            navigate(`/test/${testId}/result`, {
                state: {
                    finalScore: response.data.finalScore,
                    correctAnswers,
                    timePassed: response.data.timePassed,
                    courseName: response.data.courseName
                }
            });

        } catch (error:any) {
            console.error("Помилкa ", error);
            setMessage("");
        }
    }, [testId, correctAnswers, timeLeft, navigate]);

    useEffect(() => {
        if (timeLeft === 0) {
            finishTest();
        }
    }, [timeLeft, finishTest]);

    return (
        <div className="test-question-container">
            <div
                className={`test-question-form ${isCorrectAnswer === true ? "correct animate-highlight" : isCorrectAnswer === false ? "incorrect animate-highlight" : ""}
                    ${animate ? "fade-out" : "fade-in"}
                `}

            >
                {timeLeft !== null && (
                    <div className="test-timer">
                        ⏳ {Math.floor(timeLeft / 60)} хв {timeLeft % 60} сек
                    </div>
                )}
                {currentQuestion && (
                    <>
                        {currentQuestion.picture && (
                            <img
                                src={`http://localhost:5280${currentQuestion.picture}`}
                                alt="Зображення питання"
                            />
                        )}
                        <p> {currentQuestion.text}</p>
                        <div>
                            {currentQuestion.options && currentQuestion.options.length > 0 ? (
                                currentQuestion.options.map((option, index) => (
                                    <label key={index}>
                                        <input
                                            type={currentQuestion.isMultipleChoice ? "checkbox" : "radio"}
                                            name="options"
                                            value={index}
                                            checked={answer.includes(index)}
                                            onChange={() => handleOptionSelect(index)}
                                        />
                                        {option}
                                    </label>
                                ))
                            ) : (
                                <p>Завантаження питання...</p>
                            )}
                        </div>
                        {message && <p>{message}</p>}
                        <button
                            onClick={handleSubmitAnswer}
                            disabled={loading || answer.length === 0}
                        >
                            Відправити відповідь
                        </button>
                    </>
                )}
            </div>
        </div>
    );

};

const TestingPage = () => {
    return (
        <>
            <BackgroundShapes />
            <Testing/>
        </>
    );
};

export default TestingPage;