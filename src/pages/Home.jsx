
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-container">

            <div className="home-content">

                <p className="welcome-text">HELLO, I'M</p>

                <h1>Priyadarrshini M</h1>

                <h2>Java Full Stack Developer</h2>

                <p className="home-description">
                    Software Engineer with 3.5 years of professional
                    experience at Verizon Data Services India.
                    Passionate about developing reliable and scalable
                    web applications using Java, Spring Boot and React.
                </p>

                <div className="home-buttons">
                    <Link to="/projects" className="project-btn">
                        View My Projects
                    </Link>

                    <Link to="/contact" className="contact-btn">
                        Contact Me
                    </Link>
                </div>

                <div className="home-social">
                    <a href="https://github.com/priyadarrshinim"
                       target="_blank" rel="noreferrer">
                        GitHub
                    </a>

                    <a href="https://www.linkedin.com/in/priyadarrshini-m"
                       target="_blank" rel="noreferrer">
                        LinkedIn
                    </a>
                </div>

            </div>

        </div>
    );
}

export default Home;
