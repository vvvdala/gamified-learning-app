import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Introduce from './Pages/Introduce.tsx'
import LoginForm from './Pages/Login.tsx'
import Register from './Pages/Register.tsx'
import Home from './Pages/Home.tsx'
import AdminPanel from './Pages/AdminPanel.tsx'
import CoursePage from './Pages/CoursePage.tsx'
import TestStartPage from './Pages/Testing/TestStartPage.tsx'
import TestingPage from './Pages/Testing/TestingPage.tsx'
import ResultTestPage from './Pages/Testing/ResultTestPage.tsx'
import CoursesLeaderBoardsPage from './Pages/LeaderBoard/CoursesLeaderboardsPage.tsx'
import LeaderboardPage from './Pages/LeaderBoard/LeaderboardPage.tsx'
import ProfilePage from './Pages/ProfilePage.tsx'
import ConspectPage from './Pages/ConspectPage.tsx'

function App() {
    const setToken = (token: string) => {
        console.log("Token set:", token);
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Introduce />} />
                <Route path="/login" element={<LoginForm setToken={setToken} />} />
                <Route path="/register" element={<Register />} />
                <Route path="/home" element={<Home />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/course/:courseName" element={<CoursePage />} />
                <Route path="/test/:testId/start" element={<TestStartPage />} />
                <Route path="/test/:testId/pass" element={<TestingPage />} />
                <Route path="/test/:testId/result" element={<ResultTestPage />} />
                <Route path="/leaderBoards" element={<CoursesLeaderBoardsPage />} />
                <Route path="/leaderBoards/:courseName" element={<LeaderboardPage />} />
                <Route path="/profile/:userId" element={<ProfilePage />} />
                <Route path="/conspect/:subtopicId" element={<ConspectPage />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
