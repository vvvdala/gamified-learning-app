import { useState, FormEvent, useEffect } from "react";
import axios from "axios";

const Register: React.FC = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [courses, setCourses] = useState<{ id: number, name: string }[]>([]);
    const [selectedCourses, setSelectedCourses] = useState<number[]>([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await axios.get("http://localhost:5280/api/data/get-courses");
                setCourses(response.data);
            } catch (error: any) {
                console.error("Помилка отримання даних:", error); 
                setMessage("");
            }
        }; 

        fetchCourses();
    }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5280/api/auth/register", {
                email,
                password,
                firstName,
                lastName,
                courses: selectedCourses
            });
            alert("Реєстрація успішна!");
        } catch (error: any) {
            alert("Помилка реєстрації: " + (error.response?.data?.message || "Невідома помилка"));
        }
    };

    return (
        <>
            <div className="admin-panel">
                <h2>Реєстрація</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Ім'я"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Прізвище"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <select
                        multiple
                        value={selectedCourses.map(String)}
                        onChange={(e) => {
                            const options = Array.from(e.target.selectedOptions, (option) => option.value);
                            setSelectedCourses(options.map((id) => parseInt(id, 10)))
                        }}
                    >
                        {courses.map((course) => (
                            <option key={course.id} value={course.id}>
                                {course.name}
                            </option>
                        ))}


                    </select>
                    <button type="submit">Зареєструватися</button>
                </form>
                {message && <p>{message}</p>}

            </div>

        </>
    );
};

export default Register;
