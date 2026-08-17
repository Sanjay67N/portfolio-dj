
        const { useState, useEffect } = React;

        function App() {
            const [projects, setProjects] = useState([]);
            const [skills, setSkills] = useState([]);
            const [experience, setExperience] = useState([]);
            const [education, setEducation] = useState([]);
            const [isDark, setIsDark] = useState(false);

            // Auto Detect Light/Dark Mode
            useEffect(() => {
                const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
                setIsDark(mediaQuery.matches);
                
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
                    try {
                        const projRes = await axios.get('http://localhost:8000/api/projects/');
                        setProjects(projRes.data.length > 0 ? projRes.data : fallbackProjects);
                    } catch (e) { setProjects(fallbackProjects); }

                    try {
                        const skillRes = await axios.get('http://localhost:8000/api/skills/');
                        setSkills(skillRes.data.length > 0 ? skillRes.data : fallbackSkills);
                    } catch (e) { setSkills(fallbackSkills); }

                    try {
                        const expRes = await axios.get('http://localhost:8000/api/experience/');
                        setExperience(expRes.data.length > 0 ? expRes.data : fallbackExperience);
                    } catch (e) { setExperience(fallbackExperience); }

                    try {
                        const eduRes = await axios.get('http://localhost:8000/api/education/');
                        setEducation(eduRes.data.length > 0 ? eduRes.data : fallbackEducation);
                    } catch (e) { setEducation(fallbackEducation); }
                };
                fetchData();
            }, []);

            return (
                <div className="App">
                    <nav className="navbar navbar-expand-lg glass-panel sticky-top mb-4">
                        <div className="container">
                            <a className="navbar-brand fw-bold" href="#home">Sanjay S</a>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarNav">
                                <ul className="navbar-nav ms-auto align-items-center">
                                    <li className="nav-item"><a className="nav-link" href="#about">Education</a></li>
                                    <li className="nav-item"><a className="nav-link" href="#experience">Experience</a></li>
                                    <li className="nav-item"><a className="nav-link" href="#skills">Skills</a></li>
                                    <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
                                    <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                                        <button className="btn btn-sm btn-outline-secondary rounded-pill px-3" onClick={() => setIsDark(!isDark)}>
                                            {isDark ? '☀️ Light' : '🌙 Dark'} Mode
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
                                <a href="mailto:sanjayselvam723@gmail.com" className="btn btn-light me-3 rounded-pill px-4">Email Me</a>
                                <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-outline-light rounded-pill px-4">GitHub</a>
                                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-outline-light ms-3 rounded-pill px-4">LinkedIn</a>
                            </div>
                        </div>
                    </div>

                    <div className="container py-5" id="about">
                        <div className="row">
                            <div className="col-md-12 fade-in" style={{animationDelay: '0.1s'}}>
                                <h2 className="mb-4 border-bottom pb-2">Education</h2>
                                {education.map(edu => (
                                    <div className="card mb-3 card-custom glass-panel" key={edu.id}>
                                        <div className="card-body">
                                            <h5 className="card-title fw-bold">{edu.degree}</h5>
                                            <h6 className="card-subtitle mb-2 text-muted">{edu.institution} | {edu.duration}</h6>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="container-fluid py-5" id="experience" style={{background: 'transparent'}}>
                        <div className="container">
                            <h2 className="mb-4 border-bottom pb-2 fade-in" style={{animationDelay: '0.2s'}}>Experience & Certifications</h2>
                            <div className="row">
                                {experience.map((exp, idx) => (
                                    <div className="col-md-6 mb-4 fade-in" style={{animationDelay: `${0.2 + idx*0.1}s`}} key={exp.id}>
                                        <div className="card card-custom glass-panel">
                                            <div className="card-body">
                                                <h5 className="card-title fw-bold">{exp.role}</h5>
                                                <h6 className="card-subtitle mb-2 text-muted">{exp.company} | {exp.duration}</h6>
                                                <p className="card-text">{exp.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="container py-5" id="skills">
                        <h2 className="mb-4 border-bottom pb-2 fade-in" style={{animationDelay: '0.4s'}}>Technical & Soft Skills</h2>
                        <div className="row">
                            {skills.map((skill, idx) => (
                                <div className="col-md-3 col-sm-4 col-6 mb-3 text-center fade-in" style={{animationDelay: `${0.4 + idx*0.05}s`}} key={skill.id}>
                                    <span className="badge p-3 fs-6 w-100 shadow-sm glass-panel" style={{border: '1px solid rgba(255,255,255,0.2)'}}>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="container-fluid py-5" id="projects" style={{background: 'transparent'}}>
                        <div className="container">
                            <h2 className="mb-4 border-bottom pb-2 fade-in" style={{animationDelay: '0.6s'}}>Projects</h2>
                            <div className="row">
                                {projects.map((proj, idx) => (
                                    <div className="col-md-6 mb-4 fade-in" style={{animationDelay: `${0.6 + idx*0.1}s`}} key={proj.id}>
                                        <div className="card card-custom glass-panel border-primary">
                                            <div className="card-body">
                                                <h5 className="card-title fw-bold">{proj.title}</h5>
                                                <p className="card-text">{proj.description}</p>
                                                <div className="mt-3">
                                                    {proj.technologies.split(',').map((tech, idx) => (
                                                        <span className="badge bg-primary bg-opacity-75 me-2 rounded-pill px-3" key={idx}>{tech.trim()}</span>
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
    
