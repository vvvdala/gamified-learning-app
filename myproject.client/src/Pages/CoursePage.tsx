import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { PieChart, Pie, Cell } from "recharts";

interface Test {
    id: number;
    name: string;
}

interface Subtopic {
    id: number;
    name: string;
    test: Test;
}

interface Topic {
    id: number;
    name: string;
    subtopics: Subtopic[];
}
interface Course {
    id: number;
    name: string;
    topics: Topic[];
}

const COLORS = ["#4CAF50", "#D3D3D3"];

const CoursePage = () => {
    const { courseName } = useParams<{ courseName: string }>();
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);
    const [testProgress, setTestProgress] = useState<Record<number, number>>();
    console.log("Course ID:", courseName);


    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                const response = await axios.get(`http://localhost:5280/api/data/get-course/${courseName}`);
                setCourse(response.data);
            } catch (error: any) {
                console.error("Помилка отримання даних:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourseData();
    }, [courseName]);

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        course?.topics.forEach(topic => {
            topic.subtopics.forEach(subtopic => {
                if (subtopic.test) {
                    fetchTestProgress(userId, subtopic.test.id);
                }
            });
        });

    }, [course]);

    const fetchTestProgress = async (userId: string | null, testId: number) => {
        try {
            const response = await axios.get(`http://localhost:5280/api/data/get-test-progress/${userId}/${testId}`);
            setTestProgress(prev => ({ ...prev, [testId]: response.data.testProgress }));
        } catch (error: any) {
            console.error("Помилка отримання даних:", error);
        }
    };

    if (loading) return <p className="loading">Завантаження...</p>
    if (!course) return <p>Курс не знайдено.</p>

    return (
        <div className="coursepage-container">
            <h1>{course.name}</h1>
            {course.topics.length === 0 ? (
                <p>Цей курс поки що не має тем.</p>
            ) : (
                <ul className="topic-list">
                    {course.topics.map(topic => (
                        <li key={topic.id} className="topic-item">
                            <div className="topic-header">{topic.name}</div>
                            {topic.subtopics.length === 0 ? (
                                <p>Ця тема поки що не має підтем.</p>
                            ) : (
                                <ul className="subtopic-list">
                                    {topic.subtopics.map(subtopic => (
                                        <li key={subtopic.id} className="subtopic-item">
                                            <Link to={`/conspect/${subtopic.id}`} className="subtopic-link">
                                                📖 {subtopic.name}
                                            </Link>
                                            {subtopic.test && (
                                                <div className="test-course-container">
                                                    <Link to={`/test/${subtopic.test.id}/start`} className='test-link'>
                                                        📝 {subtopic.test.name}
                                                    </Link>
                                                    <PieChart width={50} height={50}>
                                                        <Pie
                                                            data={[
                                                                { value: testProgress?.[subtopic.test.id] ?? 0 },
                                                                { value: 100 - (testProgress?.[subtopic.test.id] ?? 0) }
                                                            ]}
                                                            dataKey="value"
                                                            cx="50%"
                                                            cy="50%"
                                                            outerRadius={20}
                                                            innerRadius={10}
                                                            startAngle={90}
                                                            endAngle={-270}
                                                        >
                                                            {COLORS.map((color, index) => (
                                                                <Cell key={`cell-${index}`} fill={color} />
                                                            ))}
                                                        </Pie>
                                                    </PieChart>
                                                </div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            )}
            <Link to="/home">Повенутися до головного меню</Link>
        </div>

    );

};

export default CoursePage;