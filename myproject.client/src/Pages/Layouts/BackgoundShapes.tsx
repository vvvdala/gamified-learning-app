const BackgroundShapes = () => {
    return (
        <div className="background-shapes">
            <svg className="first-shape" width="300" height="300" viewBox="0 0 300 300">
                <path d="M 50,150 A 100,100 0 0,0 250,150" fill="#efbeb0" />
            </svg>
            <svg className="line-shape" width="100%" height="200">
                <line x1="0" y1="100" x2="110" y2="100" stroke="black" strokeWidth="5" />
            </svg>
            <svg className="second-shape" width="700" height="700">
                <polygon points="700,400 100,100 100,700" fill="#bde701"></polygon>
            </svg>
            <svg className="third-shape" width="330" height="300" viewBox="0 0 300 300">
                <path d="M 150, 300 A 100,100 0 0,1 300,200" stroke="#272727" strokeWidth="50" fill="transparent" />
            </svg>
        </div>
    );
};

export default BackgroundShapes;