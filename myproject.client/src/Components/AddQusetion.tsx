import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Test {
    id: number;
    name: string;
}

const AddQuestionForm: React.FC = () => {
    const [text, setText] = useState('');
    const [picture, setPicture] = useState<string | null>('');
    const [options, setOptions] = useState<string[]>(['']);
    const [correctOption, setCorrectOption] = useState<string>(''); 
    const [difficultyRating, setDifficultyRating] = useState(1);
    const [testId, setTestId] = useState(0);
    const [tests, setTests] = useState<Test[]>([]);

    useEffect(() => {
        axios.get('http://localhost:5280/api/data/get-tests')
            .then(response => setTests(response.data))
            .catch(error => console.error(error));
    }, []);

    const handleOptionChange = (index: number, value: string) => {
        const updatedOptions = [...options];
        updatedOptions[index] = value;
        setOptions(updatedOptions);
    };

    const handleAddOption = () => {
        setOptions([...options, '']);
    };

    const handleRemoveOption = (index: number) => {
        if (options.length > 1) {
            const updatedOptions = options.filter((_, i) => i !== index);
            setOptions(updatedOptions);
        }
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (options.every(option => option.trim() === '')) {
            alert("Додайте хоча б одну відповідь!");
            return;
        }

        const correctOptionIndexes = correctOption
            .split(',')
            .map(num => num.trim())
            .filter(num => num !== '')
            .map(num => Number(num))
            .filter(num => !isNaN(num));

        const questionData = {
            text,
            picture,
            options,
            correctOption: correctOptionIndexes,
            difficultyRating,
            testId
        };

        try {
            const response = await axios.post('http://localhost:5280/api/data/add-question', questionData);
            alert(response.data.message);
            window.location.reload();
        } catch (error: any) {
            if (error.response && error.response.status === 400) {
                alert(error.response.data);
            } else {
                alert("Помилка при додаванні питання: " + error.message);
            }
        }
    };

    return (
        <>
            <div className="admin-panel">
                <h2>Додати питання</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Текст питання:</label>
                        <input
                            type="text"
                            value={text}
                            onChange={e => setText(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label>Зображення (необов'язково):</label>
                        <input
                            type="text"
                            value={picture || ''}
                            onChange={e => setPicture(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Опції:</label>
                        {options.map((option, index) => (
                            <div key={index}>
                                <input
                                    type="text"
                                    value={option}
                                    onChange={e => handleOptionChange(index, e.target.value)}
                                    required={index === 0}
                                />
                                {options.length > 1 && (
                                    <button type="button" onClick={() => handleRemoveOption(index)}>
                                        Видалити
                                    </button>
                                )}
                            </div>
                        ))}
                        <button type="button" onClick={handleAddOption}>
                            Додати опцію
                        </button>
                    </div>
                    <div>
                        <label>Правильні опції (виберіть індекси опцій):</label>
                        <input
                            type="text"
                            value={correctOption}
                            onChange={e => {
                                let inputValue = e.target.value;

                                const values = inputValue
                                    .split(',')
                                    .map(num => num.trim())
                                    .filter(num => num !== '')
                                    .map(num => Number(num))
                                    .filter(num => !isNaN(num));

                                const maxIndex = options.length - 1;
                                const invalidOptions = values.filter(num => num < 0 || num > maxIndex);

                                if (invalidOptions.length > 0) {
                                    alert(`Помилка: індекси ${invalidOptions.join(', ')} виходять за межі існуючих опцій (0-${maxIndex})`);
                                    return;
                                }

                                setCorrectOption(inputValue);
                            }}

                            placeholder="Введіть індекси через кому (наприклад, 0,1)"
                        />
                    </div>
                    <div>
                        <label>Рейтинг складності:</label>
                        <input
                            type="number"
                            value={difficultyRating || ''}
                            onChange={e => setDifficultyRating(parseInt(e.target.value) || 0)}
                            required
                        />
                    </div>
                    <div>
                        <label>Тест:</label>
                        <select
                            value={testId}
                            onChange={e => setTestId(Number(e.target.value))}
                            required
                        >
                            <option value="">Виберіть тест</option>
                            {tests.map(test => (
                                <option key={test.id} value={test.id}>
                                    {test.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button type="submit">Додати питання</button>
                </form>

            </div>
        </>
    );
};

export default AddQuestionForm;
