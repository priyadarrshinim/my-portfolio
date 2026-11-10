
import './Projects.css';

function Projects() {
    return (
        <div className="projects-page">
            <h1>My Projects</h1>
            <p className="projects-intro">
                Here are some of the projects I am building
                to strengthen my full-stack development skills.
            </p>

            <div className="project-card">
                <div className="project-heading">
                    <h2>Career Connect</h2>
                    <span className="project-status">In Progress</span>
                </div>

                <h3>Job Application Tracking System</h3>

                <p>
                    Developing a full-stack web application to help
                    users manage and track their job applications
                    through a centralized dashboard.
                </p>

                <h3>Key Features</h3>
                <ul>
                    <li>Job application management</li>
                    <li>REST API development for application operations</li>
                    <li>Dashboard for tracking application status</li>
                    <li>Frontend navigation and user interface</li>
                </ul>

                <h3>Technologies Used</h3>
                <div className="project-tech">
                    <span>Java</span>
                    <span>Spring Boot</span>
                    <span>React.js</span>
                    <span>JavaScript</span>
                    <span>MySQL</span>
                    <span>Spring Data JPA</span>
                </div>
            </div>
        </div>
    );
}

export default Projects;
