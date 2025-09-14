import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

interface Leaderboard {
    userId: string;
    fullName: string;
    totalPoints: number;
    eloRating: number;
    rank: string;
    avatarUrl: string;
}

const LeaderboardPage = () => {
    const { courseName } = useParams<{ courseName: string }>();
    const [leaderboard, setLeaderboard] = useState<Leaderboard[]>([]);
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleRowClick = (userId: string) => {
        navigate(`/profile/${userId}`);
    };

    useEffect(() => {
        const storedUserId = localStorage.getItem("userId");
        setCurrentUserId(storedUserId);

        const getLeaderboard = async () => {
            try {
                const response = await axios.get(`http://localhost:5280/api/leaders/get-leaderboard/${courseName}`);
                setLeaderboard(response.data);
            } catch (error: any) {
                console.error("Помилка отримання даних:", error);
            }
        };
        getLeaderboard();
    }, [courseName]);

    const currentUser = leaderboard.find(l => l.userId === currentUserId);
    const otherLeaders = leaderboard.filter(l => l.userId !== currentUserId);

    return (
        <div className="leaderboard-container">
            <h2 className="leaderboard-title">{courseName}</h2>
            <div className="table-wrapper">
                <table className="leaderboard-table">
                    <thead>
                        <tr>
                            <th>Місце</th>
                            <th>Аватарка</th>
                            <th>Ім'я</th>
                            <th>Бали</th>
                            <th>Ранг</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentUser && (
                            <tr
                                key="current"
                                onClick={() => handleRowClick(currentUser.userId)}
                                className="highlighted-row"
                            >
                                <td>
                                    {leaderboard.findIndex(l => l.userId === currentUser.userId) + 1}
                                </td>
                                <td>
                                    <img
                                        src={`http://localhost:5280${currentUser.avatarUrl}`}
                                        alt="Avatar"
                                        className="avatar"
                                    />
                                </td>
                                <td>{currentUser.fullName} (ви)</td>
                                <td>{currentUser.totalPoints}</td>
                                <td>
                                    <span className={`status-badge ${currentUser.rank.toLowerCase()}`}>
                                        {currentUser.rank}
                                    </span>
                                </td>
                            </tr>
                        )}
                        {otherLeaders.map((leader) => (
                            <tr key={leader.userId} onClick={() => handleRowClick(leader.userId)}>
                                <td>{leaderboard.findIndex(l => l.userId === leader.userId) + 1}</td>
                                <td>
                                    <img
                                        src={`http://localhost:5280${leader.avatarUrl}`}
                                        alt="Avatar"
                                        className="avatar"
                                    />
                                </td>
                                <td>{leader.fullName}</td>
                                <td>{leader.totalPoints}</td>
                                <td>
                                    <span className={`status-badge ${leader.rank.toLowerCase()}`}>
                                        {leader.rank}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="back-button-ld-container">
                <Link to="/home" className="back-button-ld">Назад</Link>
            </div>
        </div>
    );
};

export default LeaderboardPage;