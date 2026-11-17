
import './Home.css';

function Home() {
  return (
    <div className="home-page">

      <div className="hero-glow"></div>

      <div className="hero-top-strip">
        <div className="series-label">

          <div className="availability">
            <span className="availability-dot"></span>
            <span className="availability-text">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          <span className="strip-divider">|</span>

          <span className="developer-label">
            JAVA FULL STACK DEVELOPER
          </span>

        </div>
      </div>

      <div className="hero-content">

        <div className="hero-text">

          <h1>
            <b>PRIYADARRSHINI M</b>
          </h1>

          <h4>THE CREATIVE ENGINEER</h4>

          <div className="tech-tags">
            <span>Core Java</span>
            <span>Advanced Java</span>
            <span>OOPS</span>
            <span>Spring Boot</span>
            <span>Postman</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>React</span>
            <span>REST APIs</span>
            <span>MySQL</span>
            <span>MongoDB</span>
          </div>

          <p className="hero-description">
            Java Full Stack Developer passionate about building
            practical web applications with modern technologies.
            I bring creativity and problem-solving together to
            create meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              ▶ &nbsp; VIEW PROJECTS
            </a>

            <a href="#contact" className="secondary-btn">
              ◎ &nbsp; CONTACT ME
            </a>
          </div>

        </div>


        <div className="hero-profile-area">
  <div className="laptop-photo">

    <div className="laptop-display">
      <div className="laptop-camera"></div>

      <img
        src="/profile.jpg"
        alt="Priyadarrshini profile"
      />
    </div>

    <div className="laptop-base"></div>

  </div>
</div>

      </div>

      <div className="hero-footer">
        <span>WHERE CREATIVITY MEETS TECHNOLOGY</span>
      </div>

    </div>
  );
}

export default Home;
