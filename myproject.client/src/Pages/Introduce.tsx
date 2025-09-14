import { Link } from 'react-router-dom';
import BackgroundShapes from './Layouts/BackgoundShapes.tsx'

const Header = () => {
    return (
        <header>
            <div id="login">
                <img src="assets/profile-photo/default.png" alt="Profile" id="login-img" />
                <Link to='/login' id="login-href">Log in</Link>
            </div>
        </header>
    );
};



const MainContent = () => {
    return (
        <main>
            <div className="title">
                <h1 style={{ fontSize: "50px" }}>LearnQuest</h1>
                <p className="title-description">
                    Це інноваційна платформа для підготовки до іспитів, яка перетворює навчання на захопливий та мотивуючий процес. Завдяки використанню гейміфікаційних елементів — таких як бали, ранги, рейтинги та таблиці лідерів — користувачі зможуть поступово вдосконалювати свої знання, проходити адаптивні тести Elo-рейтингів та отримувати нагороди за успішні результати.
                </p>
            </div>
        </main>
    );
};

const Footer = () => {
    return (
        <footer className="footer">
            <p>© 2025 LearnQuest. All rights reserved.</p>
            <svg id="wave" viewBox="0 0 1800 300" width="1800" height="300">
                <path d="M0 93L50 107.2C100 121.3 200 149.7 300 149C400 148.3 500 118.7 600 109.7C700 100.7 800 112.3 900 141.7C1000 171 1100 218 1200 219.2C1300 220.3 1400 175.7 1500 156.3C1600 137 1700 143 1750 146L1800 149L1800 301L1750 301C1700 301 1600 301 1500 301C1400 301 1300 301 1200 301C1100 301 1000 301 900 301C800 301 700 301 600 301C500 301 400 301 300 301C200 301 100 301 50 301L0 301Z" fill="#FF7F50"></path>
            </svg>
        </footer>
    );
};

const Introduce = () => {
    return (
        <>
            <Header />
            <BackgroundShapes />
            <MainContent />
            <Footer />
        </>
    );
};

export default Introduce;
