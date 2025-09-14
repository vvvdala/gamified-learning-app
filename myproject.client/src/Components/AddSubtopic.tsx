import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Topic {
    id: number;
    name: string;
    content: string;
}

const AddSubtopicForm: React.FC = () => {
    const [topics, setTopics] = useState<Topic[]>([]);
    const [name, setName] = useState('');
    const [content, setContent] = useState('');
    const [topicId, setTopicId] = useState<number>(0);

    useEffect(() => {
        axios.get('http://localhost:5280/api/data/get-topics')  
            .then(response => setTopics(response.data))
            .catch(error => console.error(error));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { Name: name, TopicId: topicId, Content: content };

        try {
            await axios.post('http://localhost:5280/api/data/add-subtopic', payload);
            alert('Підтему успішно додано!');
            window.location.reload();
        } catch (error) {
            alert('Помилка додавання підтеми.');
        }
    };

    return (
        <>
            <div className="admin-panel">
                <h2>Додати підтему</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Назва підтеми"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Шлях"
                        value={content}
                        onChange={e => setContent(e.target.value)}
                    />
                    <select onChange={e => setTopicId(Number(e.target.value))}>
                        <option value={0}>Виберіть тему</option>
                        {topics.map(topic => (
                            <option key={topic.id} value={topic.id}>{topic.name}</option>
                        ))}
                    </select>
                    <button type="submit">Додати підтему</button>
                </form>
            </div>
           
        </> 
    );
};

export default AddSubtopicForm;
