import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Navbar, Nav, Button, Form, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';

function App() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [searchSkills, setSearchSkills] = useState('');
  const [searchProjects, setSearchProjects] = useState('');

  // Light/Dark mode state
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Auto-detect system theme
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mediaQuery.matches);
    
    const themeChangeHandler = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener('change', themeChangeHandler);
    
    return () => mediaQuery.removeEventListener('change', themeChangeHandler);
  }, []);

  useEffect(() => {
    // Apply theme to document
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDark]);

  // Fetch data from Django Backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, skillRes, expRes, eduRes] = await Promise.all([
          axios.get('http://localhost:8000/api/projects/').catch(() => ({ data: [] })),
          axios.get('http://localhost:8000/api/skills/').catch(() => ({ data: [] })),
          axios.get('http://localhost:8000/api/experience/').catch(() => ({ data: [] })),
          axios.get('http://localhost:8000/api/education/').catch(() => ({ data: [] }))
        ]);
        
        setProjects(projRes.data);
        setSkills(skillRes.data);
        setExperience(expRes.data);
        setEducation(eduRes.data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredSkills = skills.filter(skill => skill.name.toLowerCase().includes(searchSkills.toLowerCase()));
  const filteredProjects = projects.filter(proj => proj.title.toLowerCase().includes(searchProjects.toLowerCase()) || proj.description.toLowerCase().includes(searchProjects.toLowerCase()));

  return (
    <div className="App">
      <Navbar expand="lg" sticky="top" className="glass-panel" style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderRadius: 0 }}>
        <Container>
          <Navbar.Brand href="#home" className="fw-bold">Sanjay S</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#about">Education</Nav.Link>
              <Nav.Link href="#experience">Experience</Nav.Link>
              <Nav.Link href="#skills">Skills</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
            </Nav>
            <Button 
              variant={isDark ? "outline-light" : "outline-dark"} 
              className="ms-3"
              onClick={() => setIsDark(!isDark)}
            >
              {isDark ? " Light Mode" : " Dark Mode"}
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <div className="hero-section" id="home">
        <Container className="glass-panel py-5" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <h1 className="display-3 fw-bold">Sanjay S</h1>
          <h3 className="mb-4">Python Full Stack Developer</h3>
          <p className="lead w-75 mx-auto">
            Motivated fresher aiming to contribute effectively to innovative web development projects, 
            while gaining valuable industry experience and growing within a dynamic organization.
          </p>
          <div className="mt-4">
            <a href="mailto:sanjayselvam723@gmail.com" className="btn btn-light me-3">Email Me</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-outline-light">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-outline-light ms-3">LinkedIn</a>
          </div>
        </Container>
      </div>

      <Container className="py-5" id="about">
        <Row>
          <Col md={12}>
            <h2 className="mb-4 border-bottom pb-2"> Education</h2>
            {loading ? (
              <Spinner animation="border" />
            ) : education.length > 0 ? (
              education.map(edu => (
                <Card className="mb-3 card-custom glass-panel" key={edu.id}>
                  <Card.Body>
                    <Card.Title className="fw-bold">{edu.degree}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{edu.institution} | {edu.duration}</Card.Subtitle>
                  </Card.Body>
                </Card>
              ))
            ) : (
              <div>
                <Card className="mb-3 card-custom glass-panel"><Card.Body><Card.Title className="fw-bold">Bachelor Of Computer Application</Card.Title><Card.Subtitle className="text-muted">AVS Arts And Science College | 2021 - 2024</Card.Subtitle></Card.Body></Card>
                <Card className="mb-3 card-custom glass-panel"><Card.Body><Card.Title className="fw-bold">HSLC And SSLC</Card.Title><Card.Subtitle className="text-muted">Green Home Her Sec School | 2019 - 2021</Card.Subtitle></Card.Body></Card>
              </div>
            )}
          </Col>
        </Row>
      </Container>

      <Container className="py-5" id="experience">
        <h2 className="mb-4 border-bottom pb-2"> Experience & Certifications</h2>
        <Row>
          {loading ? (
            <Spinner animation="border" />
          ) : experience.length > 0 ? (
            experience.map(exp => (
              <Col md={6} key={exp.id} className="mb-4">
                <Card className="card-custom glass-panel">
                  <Card.Body>
                    <Card.Title className="fw-bold">{exp.role}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{exp.company} | {exp.duration}</Card.Subtitle>
                    <Card.Text>{exp.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <>
              <Col md={6} className="mb-4">
                <Card className="card-custom glass-panel">
                  <Card.Body>
                    <Card.Title className="fw-bold">Python Intern & Web Development Intern</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">Optimus | Jun 2023 - Jul 2023</Card.Subtitle>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6} className="mb-4">
                <Card className="card-custom glass-panel">
                  <Card.Body>
                    <Card.Title className="fw-bold"> Certifications</Card.Title>
                    <ul>
                      <li>Optimus - Python Intern Certificate</li>
                      <li>Login 360 - Python Full Stack Certificate</li>
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            </>
          )}
        </Row>
      </Container>

      <Container className="py-5" id="skills">
        <h2 className="mb-4 border-bottom pb-2"> Technical & Soft Skills</h2>
        <Form.Control 
          placeholder=" Search skills..." 
          value={searchSkills}
          onChange={(e) => setSearchSkills(e.target.value)}
          className="mb-4 glass-panel"
          style={{ background: 'transparent' }}
        />
        {loading ? (
          <Spinner animation="border" />
        ) : filteredSkills.length > 0 ? (
          <Row>
            {filteredSkills.map(skill => (
              <Col md={3} sm={4} xs={6} className="mb-3 text-center" key={skill.id}>
                <Badge bg="primary" className="p-3 fs-6 w-100">{skill.name}</Badge>
              </Col>
            ))}
          </Row>
        ) : skills.length > 0 ? (
          <Alert variant="info" className="glass-panel">No skills match your search.</Alert>
        ) : (
          <Row>
            {['Python', 'SQL', 'Django', 'React JS', 'Node JS', 'Bootstrap', 'HTML/CSS', 'Leadership', 'Teamwork', 'Problem Solving'].map((skill, index) => (
              <Col md={3} sm={4} xs={6} className="mb-3 text-center" key={index}>
                <Badge bg="info" className="p-3 fs-6 w-100">{skill}</Badge>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <Container className="py-5" id="projects">
        <h2 className="mb-4 border-bottom pb-2"> Projects</h2>
        <Form.Control 
          placeholder=" Search projects..." 
          value={searchProjects}
          onChange={(e) => setSearchProjects(e.target.value)}
          className="mb-4 glass-panel"
          style={{ background: 'transparent' }}
        />
        <Row>
          {loading ? (
            <Spinner animation="border" />
          ) : filteredProjects.length > 0 ? (
            filteredProjects.map(proj => (
              <Col md={6} key={proj.id} className="mb-4">
                <Card className="card-custom glass-panel">
                  <Card.Body>
                    <Card.Title className="fw-bold">{proj.title}</Card.Title>
                    <Card.Text>{proj.description}</Card.Text>
                    <div className="mt-3">
                      <Badge bg="secondary">{proj.technologies}</Badge>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : projects.length > 0 ? (
             <Col md={12}><Alert variant="info" className="glass-panel">No projects match your search.</Alert></Col>
          ) : (
            <>
              <Col md={6} className="mb-4">
                <Card className="card-custom glass-panel">
                  <Card.Body>
                    <Card.Title className="fw-bold"> CAR ZONE</Card.Title>
                    <Card.Text>Developed a car dealership website using Django, HTML, CSS, and Python. Integrated a dynamic database to manage car details efficiently.</Card.Text>
                    <Badge bg="secondary" className="me-1">Django</Badge>
                    <Badge bg="secondary" className="me-1">Python</Badge>
                    <Badge bg="secondary" className="me-1">HTML/CSS</Badge>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6} className="mb-4">
                <Card className="card-custom glass-panel">
                  <Card.Body>
                    <Card.Title className="fw-bold"> WEATHER APPLICATION</Card.Title>
                    <Card.Text>Mini Project: Designed a responsive weather application UI using HTML and CSS. Ensured cross-browser compatibility.</Card.Text>
                    <Badge bg="secondary" className="me-1">HTML/CSS</Badge>
                  </Card.Body>
                </Card>
              </Col>
            </>
          )}
        </Row>
      </Container>

      <footer className="py-4 text-center mt-5 glass-panel" style={{ borderRadius: 0, borderTop: '1px solid var(--glass-border)' }}>
        <Container>
          <p className="mb-0">Built with React & Django | &copy; 2026 Sanjay S. All rights reserved.</p>
        </Container>
      </footer>
    </div>
  );
}

export default App;
