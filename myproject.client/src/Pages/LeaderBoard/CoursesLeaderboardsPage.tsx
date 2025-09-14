import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const CoursesLeaderBoardsPage = () => {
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
        navigate(`/leaderBoards/${course}`)
    };

    return (
        <>
            <div className="courses-container-lead">
                <div className={`courses-grid ${courses.length === 1 ? "single-course" : ""}`}>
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

export default CoursesLeaderBoardsPage;