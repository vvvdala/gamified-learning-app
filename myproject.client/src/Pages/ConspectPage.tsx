import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const ConspectPage = () => {
    const { subtopicId } = useParams<{ subtopicId: string }>();
    const [content, setContent] = useState<string | null>(null);
    const [testId, setTestId] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [contentResponse, testResponse] = await Promise.all([
                    axios.get(`http://localhost:5280/api/data/get-subtopic-content/${subtopicId}`, {
                        headers: { "Content-Type": "text/html" }
                    }),
                    axios.get(`http://localhost:5280/api/data/get-test-conspect/${subtopicId}`)
                ]);

                setContent(contentResponse.data);
                setTestId(testResponse.data);
            } catch (error: any) {
                console.error("Помилка завантаження даних:", error);
                setError("Помилка завантаження даних.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [subtopicId]);

    const handleButtonClick = () => {
        if (testId !== null) {
            navigate(`/test/${testId}/start`);
        }
    };

    if (loading) return <p className="loading">Завантаження...</p>;
    if (error) return <p className="error">{error}</p>;
    if (!content) return <p>Конспект не знайдено.</p>;

    return (
        <div className="subtopic-container">
            <div className="subtopic-content" dangerouslySetInnerHTML={{ __html: content }} />
            {testId !== null && (
                <div className="button-container-conspect">
                    <button onClick={handleButtonClick}>Перейти до тесту</button>
                </div>
            )}
        </div>
    );
};

export default ConspectPage;
