import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Course {
    id: number;
    name: string;
}

const AddTopicForm: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [name, setName] = useState('');
    const [courseId, setCourseId] = useState<number>(0);

    useEffect(() => {
        axios.get('http://localhost:5280/api/data/get-courses')
            .then(response => setCourses(response.data))
            .catch(error => console.error(error));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { Name: name, CourseId: courseId };

        try {
            await axios.post('http://localhost:5280/api/data/add-topic', payload);
            alert('Тему успішно додано!');
            window.location.reload();
        } catch (error) {
            alert('Помилка додавання теми.');
        }
    };

    return (
        <>
            <div className="admin-panel">
                <h2>Додати тему</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Назва теми"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                    <select onChange={e => setCourseId(Number(e.target.value))}>
                        <option value={0}>Виберіть курс</option>
                        {courses.map(course => (
                            <option key={course.id} value={course.id}>{course.name}</option>
                        ))}
                    </select>
                    <button type="submit">Додати тему</button>
                </form>
            </div>
        </>
    );
};

export default AddTopicForm;
