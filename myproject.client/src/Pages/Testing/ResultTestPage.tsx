import { useLocation, Link } from "react-router-dom";
import BackgroundShapes from "../Layouts/BackgoundShapes.tsx"

const ResultTest = () => {
    const location = useLocation();
    const { finalScore, correctAnswers, timePassed, courseName } = location.state || {};

    const minutes = Math.floor((timePassed || 0) / 60);
    const seconds = (timePassed || 0) % 60;

    return (
        <>
            <div className="test-container">
                <div className="test-form">
                    <div className="test-header">
                        <h2>Результати тесту</h2>
                    </div>
                    <p>🏅 Набрані бали: {finalScore}</p>
                    <p>✅ Правильні відповіді: {correctAnswers}</p>
                    <p>⏱️ Час проходження: {minutes} хв {seconds} сек</p>
                    <Link to={`/course/${courseName}`} className="test-back-link">Назад</Link>
                </div>
            </div>
            
        </>
    );
}

const ResultTestPage = () => {
    return (
        <>
            <BackgroundShapes />
            <ResultTest />
        </>
    );
};

export default ResultTestPage;