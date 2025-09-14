import Register from "./Register.tsx"
import AddCourse from "../Components/AddCourse.tsx"
import AddTopicForm from "../Components/AddTopic.tsx"
import AddSubtopicForm from "../Components/AddSubtopic.tsx"
import AddTestForm from "../Components/AddTest.tsx"
import AddQuestionForm from "../Components/AddQusetion.tsx"
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const AdminPanel = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("firstName");
        localStorage.removeItem("lastName");
        localStorage.removeItem("courses");
        localStorage.removeItem("avatarUrl");
        localStorage.removeItem("rank");

        navigate("/login");
    };

    return (
        <>
            <Register />
            <AddCourse />
            <AddTopicForm />
            <AddSubtopicForm />
            <AddTestForm />
            <AddQuestionForm />
            <div className="centered-link">
                <Link to="/" onClick={handleLogout} className="admin-backlink">
                    Повернутися на головну
                </Link>
            </div>
        </>
    
    
    );

};

export default AdminPanel;