import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Subtopic {
    id: number;
    name: string;
}

const AddTestForm: React.FC = () => {
    const [name, setName] = useState('');
    const [numberOfQuestions, setNumberOfQuestions] = useState(0);
    const [subtopicId, setSubtopicId] = useState(0);
    const [numberOfAttempts, setNumberOfAttempts] = useState(1);
    const [duration, setDuration] = useState(0);
    const [subtopics, setSubtopics] = useState<Subtopic[]>([]);

    useEffect(() => {
        axios.get('http://localhost:5280/api/data/get-subtopics')
            .then(response => setSubtopics(response.data))
            .catch(error => console.error(error));
    }, []);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        const testData = {
            name,
            numberOfQuestions,
            subtopicId,
            numberOfAttempts,
            duration
        };

        try {
            const response = await axios.post('http://localhost:5280/api/data/add-test', testData);
            alert(response.data.message);
            window.location.reload();
        } catch (error: any) {
            if (error.response && error.response.status === 400) {
                alert(error.response.data); 
            } else {
                alert("Помилка при додаванні тесту: " + error.message);
            }
        }
    };

    return (
        <>
            <div className="admin-panel">
                <h2>Додати тест</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Назва тесту:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label>Кількість питань:</label>
                        <input
                            type="number"
                            value={numberOfQuestions || ''}
                            onChange={e => setNumberOfQuestions(parseInt(e.target.value) || 0)}
                            required
                        />
                    </div>
                    <div>
                        <label>Підтема:</label>
                        <select
                            value={subtopicId}
                            onChange={e => setSubtopicId(Number(e.target.value))}
                            required
                        >
                            <option value="">Виберіть підтему</option>
                            {subtopics.map(subtopic => (
                                <option key={subtopic.id} value={subtopic.id}>
                                    {subtopic.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label>Кількість спроб:</label>
                        <input
                            type="number"
                            value={numberOfAttempts || ''}
                            onChange={e => setNumberOfAttempts(parseInt(e.target.value) || 0)}
                            required
                        />
                    </div>
                    <div>
                        <label>Тривалість (хв):</label>
                        <input
                            type="number"
                            value={duration || ''}
                            onChange={e => setDuration(parseInt(e.target.value) || 0)}
                            required
                        />
                    </div>
                    <button type="submit">Додати тест</button>
                </form>

            </div>
        </>
    );
};

export default AddTestForm;
