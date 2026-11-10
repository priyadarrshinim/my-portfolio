
import './About.css';

function About() {
    return (
        <div className="about-container">

            <div className="about-heading">
                <h1>About Me</h1>
                <p>Get to know my professional journey</p>
            </div>

            <div className="about-content">

                <div className="about-text">
                    <h2>I'm Priyadarrshini M</h2>

                    <h3>Java Full Stack Developer</h3>

                    <p>
                        I am a Software Engineer with 3.5 years
                        of professional experience at Verizon
                        Data Services India, specializing in
                        Java development.
                    </p>

                    <p>
                        During my professional experience, I
                        contributed to enterprise applications,
                        workflow automation, task assignment
                        modules and integration with downstream
                        systems.
                    </p>

                    <p>
                        I have recently enhanced my technical
                        skills in Spring Boot, REST APIs, React
                        and database technologies. I enjoy
                        developing practical applications and
                        solving real-world problems through
                        technology.
                    </p>

                    <p>
                        I am passionate about continuous learning,
                        writing clean code and building
                        user-friendly applications.
                    </p>
                </div>

                <div className="about-highlights">

                    <div className="highlight-card">
                        <h2>3.5 Years</h2>
                        <p>Professional Experience</p>
                    </div>

                    <div className="highlight-card">
                        <h2>9.10 CGPA</h2>
                        <p>Engineering Education</p>
                    </div>

                    <div className="highlight-card">
                        <h2>Full Stack</h2>
                        <p>Java & React Development</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default About;
