import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import BackgroundShapes from "../Layouts/BackgoundShapes.tsx"

interface Test {
    id: number;
    name: string;
    duration: number;
    numberOfAttempts: number;
    numberOfQuestions: number;
}

const TestStart = () => {
    const { testId } = useParams<{ testId: string }>();
    const [test, setTest] = useState<Test | null>(null);
    const [loading, setLoading] = useState(true);
    const [canStartTest, setCanStartTest] = useState<boolean>(true);
    const [countAttempts, setCountAttempts] = useState<number>(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTestData = async () => {
            const userId = localStorage.getItem("userId"); 
            try {
                const response = await axios.get(`http://localhost:5280/api/data/get-test/${testId}?userId=${userId}`);
                setCanStartTest(response.data.canStartTest);
                setCountAttempts(response.data.attemptNumber);
                setTest(response.data.test);
            } catch (error: any) {
                console.error("Помилка отримання даних:", error);
            } finally {
                setLoading(false);
            }
            
        };
        fetchTestData();
    }, [testId]);

    const handleStartTest = () => {
        navigate(`/test/${testId}/pass`)
    };

    if (loading) return <p className="loading">Завантаження...</p>
    if (!test) return <p className="no-content">Тест не знайдено.</p>

    return (
        <>
            <div className="test-container">
                <div className="test-form">
                    <div className="test-header">
                        <h2>{test.name}</h2>
                    </div>
                    <p>📋 Кількість питань: {test.numberOfQuestions}</p>
                    <p>🔄 Кількість спроб: {test.numberOfAttempts}</p>
                    <p>✅ Зроблені спроби: {countAttempts}</p>
                    <p>⏱️ Тривалість: {test.duration} хв</p>
                    <button className="test-start-button" onClick={handleStartTest} disabled={!canStartTest}>
                        {canStartTest ? "Почати" : "Немає спроб"}
                    </button>
                </div>
            </div>
        </>    
    );
};

const TestStartPage = () => {
    return (
        <>
            <BackgroundShapes />
            <TestStart />
        </>
    );
};

export default TestStartPage;