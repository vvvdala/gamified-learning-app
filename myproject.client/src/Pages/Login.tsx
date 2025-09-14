import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BackgroundShapes from "./Layouts/BackgoundShapes.tsx";

interface LoginProps {
    setToken: (token: string) => void;
}

const Login = ({ setToken }: LoginProps) => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5280/api/auth/login", { email, password });
            const role = response.data.role;
            const courses = response.data.courses;

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("userId", response.data.userId);
            localStorage.setItem("firstName", response.data.firstName);
            localStorage.setItem("lastName", response.data.lastName);
            localStorage.setItem("courses", JSON.stringify(courses));
            localStorage.setItem("avatarUrl", response.data.avatarUrl);
            localStorage.setItem("rank", response.data.rank);

            setToken(response.data.token);

            if (role === "Admin") {
                navigate("/admin");
            } else if (role === "User") {
                navigate("/home");
            } else {
                navigate("/");
            }
            
        } catch (error) {
            console.error("Ошибка входа:", error);
            alert("Ошибка входа");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="auth-header">
                    <h2>Вхід</h2>
                </div>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Увійти</button>
            </form>
        </div >
        
    );
};

const LoginForm = ({ setToken }: LoginProps) => {
    return (
        <>
            <BackgroundShapes />
            <Login setToken={setToken} />
        </>
    );
};


export default LoginForm;
