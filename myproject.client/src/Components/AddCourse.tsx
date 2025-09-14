import React, { useState, FormEvent } from "react";
import axios from "axios";

const AddCourse: React.FC = () => {
    const [name, setName] = useState<string>("");
    const [picture, setPicture] = useState<string>("");
    
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5280/api/data/add-courses", {
                name,
                picture
            });
            alert("Успішно додано курс!");
        } catch (error: any) {
            console.error("Помилка додавання даних:", error);
            alert("Не вдалося додати курс!");
        }
    };

    return(
        <>
            <div className="admin-panel">
                <h2>Додати курс</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Назва курсу"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <label>Зображення (необов'язково):</label>
                    <input
                        type="text"
                        value={picture || ''}
                        onChange={e => setPicture(e.target.value)}
                    />
                    <button type="submit">Додати</button>
                </form>
            </div>
            
        </>
    );
};

export default AddCourse;