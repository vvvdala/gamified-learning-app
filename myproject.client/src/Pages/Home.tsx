import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { BsFillPersonFill, BsBoxArrowRight, BsFillBarChartLineFill } from "react-icons/bs"
import axios from "axios";

const HeaderHome = () => {
    const [name, setName] = useState<string>("");
    const [avatarUrl, setAvatarUrl] = useState<string>("");
    const [isOpen, setOpen] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();


    useEffect(() => {
        const fetchUserData = async () => {
            const storedUserId = localStorage.getItem("userId");
            if (!storedUserId) return; 
            setUserId(storedUserId);
            const response = await axios.get(`http://localhost:5280/api/data/get-userData/${storedUserId}`)

            const firstName = localStorage.getItem("firstName") || "";
            const lastName = localStorage.getItem("lastName") || "";
            setName(`${lastName} ${firstName}`);
            setAvatarUrl(response.data.avatarUrl);
        };

        fetchUserData();
       
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpen(false);
            }

        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, [])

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
        <header>
            <div id="home-header" ref={menuRef}>
                <img src={`http://localhost:5280${avatarUrl}`} alt="Profile" id="login-img" />
                <p id="home-header-text" onClick={() => setOpen(!isOpen)}>{name}</p>

                <nav className={`menu ${isOpen ? "active" : ""}`} >
                    <ul className="menu-list">
                        <li className="menu-item" onClick={() => navigate(`/profile/${userId}`)}>
                            <BsFillPersonFill className="icon" />
                            <span>Профіль</span>
                        </li>
                        <li className="menu-item" onClick={() => navigate("/leaderBoards")}>
                            <BsFillBarChartLineFill className="icon" />
                            <span>Таблиці лідерів</span>
                            
                        </li>
                        <li className="menu-item" onClick={handleLogout}>
                            <BsBoxArrowRight className="icon" />
                            <span>Вийти</span>
                        </li>
                    </ul>
                </nav>
                

            </div>
        </header>
    );
};

const Main = () => {
    const [courses, setCourses] = useState<string[]>([]);
    const [courseImages, setCoursesImages] = useState<{ [key: string]: string }>({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedCourses = localStorage.getItem("courses");

        if (storedCourses) {
            setCourses(JSON.parse(storedCourses));
        }

    }, []);

    useEffect(() => {
        courses.forEach((course) => {
            const fetchImage = async () => {
                try {
                    const response = await axios.get(`http://localhost:5280/api/data/get-course/${course}`);
                    setCoursesImages((prev: { [key: string]: string }) => ({
                        ...prev,
                        [course]: response.data.picture,
                    }));
                } catch (error: any) {
                    console.error("Error fetching image for course:", course, error);
                }
            };
            fetchImage();
        });
        

    }, [courses]);

    const handleCourseClick = (course: string) => {
        navigate(`/course/${course}`)
    };

    return (
        <>
            <div className="courses-container">
                <h2 className="courses-title">Мої курси</h2>
                <div className="courses-grid">
                    {courses.map((course) => (
                        <div
                            key={course}
                            className="course-card"
                            onClick={() => handleCourseClick(course)}
                        >
                            <img
                                src={`http://localhost:5280${courseImages[course] || "/defaultImage.jpg"}`}
                                alt={course}
                                className="image-placeholder"
                            />
                            <div className="course-name">{course}</div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    );
};

function Home() {
    return (
        <>
            <HeaderHome />
            <Main />
        </>
    );
}

export default Home;