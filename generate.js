const fs = require('fs');
const html = <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sanjay S - Portfolio</title>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>

    <style>
        :root {
            --bg-color: #f8f9fa;
            --text-color: #212529;
            --glass-bg: rgba(255, 255, 255, 0.5);
            --glass-border: rgba(255, 255, 255, 0.4);
            --glass-shadow: rgba(31, 38, 135, 0.1);
            --hero-grad-1: #0d6efd;
            --hero-grad-2: #0dcaf0;
            --card-text: #212529;
            --glow-color: rgba(13, 110, 253, 0.4);
        }
        
        [data-theme='dark'] {
            --bg-color: #121212;
            --text-color: #e0e0e0;
            --glass-bg: rgba(18, 18, 18, 0.6);
            --glass-border: rgba(255, 255, 255, 0.1);
            --glass-shadow: rgba(0, 0, 0, 0.5);
            --hero-grad-1: #0b5ed7;
            --hero-grad-2: #087990;
            --card-text: #e0e0e0;
            --glow-color: rgba(13, 202, 240, 0.5);
        }

        body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            transition: background-color 0.5s ease, color 0.5s ease;
            background-image: 
                radial-gradient(at 0% 0%, rgba(13,110,253,0.15) 0px, transparent 50%),
                radial-gradient(at 100% 100%, rgba(13,202,240,0.15) 0px, transparent 50%);
            background-attachment: fixed;
        }

        /* Glassmorphism Classes */
        .glass-panel {
            background: var(--glass-bg) !important;
            backdrop-filter: blur(16px) !important;
            -webkit-backdrop-filter: blur(16px) !important;
            border: 1px solid var(--glass-border) !important;
            box-shadow: 0 8px 32px 0 var(--glass-shadow) !important;
            color: var(--card-text) !important;
            border-radius: 16px;
        }
        
        .glass-panel * { color: var(--card-text); }
        .glass-panel .text-muted { color: var(--text-color) !important; opacity: 0.8; }
        
        nav.glass-panel {
            border-radius: 0; border-top: none; border-left: none; border-right: none;
        }
        [data-theme='dark'] nav .navbar-brand, [data-theme='dark'] nav .nav-link { color: #fff !important; }

        .hero-section {
            background: linear-gradient(135deg, var(--hero-grad-1) 0%, var(--hero-grad-2) 100%);
            color: white; padding: 120px 0; text-align: center; position: relative;
            overflow: hidden; border-radius: 20px; margin: 20px auto; max-width: 95%;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .hero-section::before {
            content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%);
            animation: rotateBg 25s linear infinite; pointer-events: none;
        }
        @keyframes rotateBg { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

        /* Modern CSS Grid Layout */
        .css-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 1.5rem;
            align-items: stretch;
        }

        .card-custom {
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
            height: 100%;
        }
        
        /* Glow Effect on Hover */
        .card-custom:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 15px 45px 0 var(--glass-shadow), 0 0 25px var(--glow-color) !important;
        }
        
        /* Click Animation */
        .interactive:active, .btn:active, .card-custom:active, .nav-link:active {
            transform: scale(0.96) !important;
            transition: transform 0.1s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Fade in animation */
        .fade-in { animation: fadeIn 0.8s ease forwards; opacity: 0; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    </style>
</head>
<body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>

    <script type="text/babel">
        const { useState, useEffect } = React;

        function App() {
            const [projects, setProjects] = useState([]);
            const [skills, setSkills] = useState([]);
            const [experience, setExperience] = useState([]);
            const [education, setEducation] = useState([]);
            
            // Auto Detect Light/Dark Mode (System Based)
            const [isDark, setIsDark] = useState(window.matchMedia('(prefers-color-scheme: dark)').matches);

            useEffect(() => {
                const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
                const themeChangeHandler = (e) => setIsDark(e.matches);
                mediaQuery.addEventListener('change', themeChangeHandler);
                return () => mediaQuery.removeEventListener('change', themeChangeHandler);
            }, []);

            useEffect(() => {
                if (isDark) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                } else {
                    document.documentElement.removeAttribute('data-theme');
                }
            }, [isDark]);

            const fallbackEducation = [
                { id: 1, degree: 'Bachelor Of Computer Application', institution: 'AVS Arts And Science College', duration: '2021 - 2024' },
                { id: 2, degree: 'HSLC And SSLC', institution: 'Green Home Her Sec School', duration: '2019 - 2021' }
            ];
            const fallbackExperience = [
                { id: 1, role: 'Python Intern & Web Development Intern', company: 'Optimus', duration: 'Jun 2023 - Jul 2023', description: 'Assisted in Python development and web projects.' },
                { id: 2, role: 'Python Intern', company: 'Optimus', duration: 'Certification', description: 'Optimus - Python Intern Certificate' },
                { id: 3, role: 'Full Stack Developer', company: 'Login 360', duration: 'Certification', description: 'Login 360 - Python Full Stack Certificate' }
            ];
            const fallbackSkills = [
                { id: 1, name: 'Python' }, { id: 2, name: 'SQL' }, { id: 3, name: 'Django' },
                { id: 4, name: 'React JS' }, { id: 5, name: 'Node JS' }, { id: 6, name: 'Bootstrap' },
                { id: 7, name: 'HTML/CSS' }, { id: 8, name: 'Leadership' }, { id: 9, name: 'Teamwork' },
                { id: 10, name: 'Problem Solving' }, { id: 11, name: 'Communication' }, { id: 12, name: 'Innovation' }
            ];
            const fallbackProjects = [
                { id: 1, title: 'CAR ZONE', description: 'Developed a car dealership website using Django, HTML, CSS, and Python. Integrated a dynamic database to manage car details efficiently.', technologies: 'Django, Python, HTML, CSS' },
                { id: 2, title: 'WEATHER APPLICATION', description: 'Mini Project: Designed a responsive weather application UI using HTML and CSS. Ensured cross-browser compatibility.', technologies: 'HTML, CSS' }
            ];

            useEffect(() => {
                const fetchData = async () => {
                    try { const projRes = await axios.get('http://localhost:8000/api/projects/'); setProjects(projRes.data.length > 0 ? projRes.data : fallbackProjects); } catch (e) { setProjects(fallbackProjects); }
                    try { const skillRes = await axios.get('http://localhost:8000/api/skills/'); setSkills(skillRes.data.length > 0 ? skillRes.data : fallbackSkills); } catch (e) { setSkills(fallbackSkills); }
                    try { const expRes = await axios.get('http://localhost:8000/api/experience/'); setExperience(expRes.data.length > 0 ? expRes.data : fallbackExperience); } catch (e) { setExperience(fallbackExperience); }
                    try { const eduRes = await axios.get('http://localhost:8000/api/education/'); setEducation(eduRes.data.length > 0 ? eduRes.data : fallbackEducation); } catch (e) { setEducation(fallbackEducation); }
                };
                fetchData();
            }, []);

            return (
                <div className="App">
                    <nav className="navbar navbar-expand-lg glass-panel sticky-top mb-4">
                        <div className="container">
                            <a className="navbar-brand fw-bold interactive" href="#home">Sanjay S</a>
                            <button className="navbar-toggler interactive" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarNav">
                                <ul className="navbar-nav ms-auto align-items-center">
                                    <li className="nav-item"><a className="nav-link interactive" href="#about">Education</a></li>
                                    <li className="nav-item"><a className="nav-link interactive" href="#experience">Experience</a></li>
                                    <li className="nav-item"><a className="nav-link interactive" href="#skills">Skills</a></li>
                                    <li className="nav-item"><a className="nav-link interactive" href="#projects">Projects</a></li>
                                    <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                                        <button className="btn btn-sm btn-outline-secondary rounded-pill px-3" onClick={() => setIsDark(!isDark)}>
                                            {isDark ? 'Light' : 'Dark'} Mode
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>

                    <div className="hero-section glass-panel fade-in" id="home">
                        <div className="container" style={{position: 'relative', zIndex: 2}}>
                            <h1 className="display-3 fw-bold">Sanjay S</h1>
                            <h3 className="mb-4">Python Full Stack Developer</h3>
                            <p className="lead w-75 mx-auto">
                                Motivated fresher aiming to contribute effectively to innovative web development projects, 
                                while gaining valuable industry experience and growing within a dynamic organization.
                            </p>
                            <div className="mt-4">
                                <a href="mailto:sanjayselvam723@gmail.com" className="btn btn-light me-3 rounded-pill px-4 interactive">Email Me</a>
                                <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-outline-light rounded-pill px-4 interactive">GitHub</a>
                                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-outline-light ms-3 rounded-pill px-4 interactive">LinkedIn</a>
                            </div>
                        </div>
                    </div>

                    <div className="container py-5" id="about">
                        <div className="row justify-content-center">
                            <div className="col-md-10 fade-in" style={{animationDelay: '0.1s'}}>
                                <h2 className="mb-4 border-bottom pb-2">Education</h2>
                                {education.map((edu, idx) => (
                                    <div className="card mb-3 card-custom glass-panel" key={edu.id}>
                                        <div className="card-body">
                                            <h5 className="card-title fw-bold">{edu.degree}</h5>
                                            <h6 className="card-subtitle mb-0 text-muted">{edu.institution} | {edu.duration}</h6>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="container-fluid py-5" id="experience" style={{background: 'transparent'}}>
                        <div className="container">
                            <h2 className="mb-4 border-bottom pb-2 fade-in" style={{animationDelay: '0.2s'}}>Experience & Certifications</h2>
                            <div className="css-grid">
                                {experience.map((exp, idx) => (
                                    <div className="fade-in" style={{animationDelay: \\s\}} key={exp.id}>
                                        <div className="card card-custom glass-panel h-100">
                                            <div className="card-body d-flex flex-column">
                                                <h5 className="card-title fw-bold">{exp.role}</h5>
                                                <h6 className="card-subtitle mb-3 text-muted">{exp.company} | {exp.duration}</h6>
                                                <p className="card-text mb-0 flex-grow-1">{exp.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="container py-5" id="skills">
                        <h2 className="mb-4 border-bottom pb-2 fade-in" style={{animationDelay: '0.4s'}}>Technical & Soft Skills</h2>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {skills.map((skill, idx) => (
                                <div className="fade-in interactive" style={{animationDelay: \\s\}} key={skill.id}>
                                    <span className="badge p-3 fs-6 shadow-sm glass-panel text-dark" style={{border: '1px solid rgba(255,255,255,0.2)'}}>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container-fluid py-5" id="projects" style={{background: 'transparent'}}>
                        <div className="container">
                            <h2 className="mb-4 border-bottom pb-2 fade-in" style={{animationDelay: '0.6s'}}>Projects</h2>
                            <div className="css-grid">
                                {projects.map((proj, idx) => (
                                    <div className="fade-in" style={{animationDelay: \\s\}} key={proj.id}>
                                        <div className="card card-custom glass-panel border-primary h-100">
                                            <div className="card-body d-flex flex-column">
                                                <h5 className="card-title fw-bold">{proj.title}</h5>
                                                <p className="card-text mb-4 flex-grow-1">{proj.description}</p>
                                                <div className="mt-auto">
                                                    {proj.technologies.split(',').map((tech, idx) => (
                                                        <span className="badge bg-primary bg-opacity-75 me-2 rounded-pill px-3 mb-2 interactive" key={idx}>{tech.trim()}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <footer className="text-center py-4 mt-4 glass-panel" style={{borderRadius: 0, borderBottom: 'none', borderLeft: 'none', borderRight: 'none'}}>
                        <div className="container">
                            <p className="mb-0">&copy; 2026 Sanjay S. All rights reserved.</p>
                        </div>
                    </footer>
                </div>
            );
        }

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);
    </script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>;

fs.writeFileSync("D:\\san-- project\\backend\\core\\templates\\index.html", html);
console.log("HTML file generated successfully via Node.js");
