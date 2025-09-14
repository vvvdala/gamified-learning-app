import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { goBack } from "../hooks/navigationUtils"


const ProfilePage = () => {
    const { userId } = useParams<{ userId: string }>();
    const [name, setName] = useState<string>("");
    const [avatarUrl, setAvatarUrl] = useState<string>("");
    const [rank, setRank] = useState<string>("");

    useEffect(() => {
        const fetchUserData = async () => {
            const response = await axios.get(`http://localhost:5280/api/data/get-userData/${userId}`)

            const firstName = response.data.firstName;
            const lastName = response.data.lastName;
            setName(`${lastName} ${firstName}`);
            setAvatarUrl(response.data.avatarUrl);
            setRank(response.data.rank);
        };

        fetchUserData();
        
    }, []);

    return (
        <div className="profile-container">
            <div className="profile-card">
                {avatarUrl ? (
                    <img
                        src={`http://localhost:5280${avatarUrl}`}
                        alt="Profile Avatar"
                        className="avatar"
                    />
                ) : (
                    <div className="avatar-placeholder">
                        {name ? name[0] : "?"}
                    </div>
                )}
                <h2 className="profile-name">{name || "Невідомий користувач"}</h2>
                <p className="profile-rank">{rank || "Ранг не вказан"}</p>
                <button className="back-button" onClick={goBack}>Назад</button>
            </div>
        </div>
    );
};

export default ProfilePage;