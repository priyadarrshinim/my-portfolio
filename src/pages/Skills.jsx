
import './Skills.css';

function Skills() {

    const skillCategories = [
        {
            title: "Programming Languages",
            skills: ["Java", "JavaScript"]
        },
        {
            title: "Frontend Development",
            skills: ["HTML", "CSS", "React.js"]
        },
        {
            title: "Backend Development",
            skills: ["Spring Boot", "REST APIs", "Spring Data JPA"]
        },
        {
            title: "Databases & Tools",
            skills: ["MySQL", "MongoDB", "GitHub"]
        }
    ];

    return (
        <div className="skills-container">

            <div className="skills-heading">
                <h1>Technical Skills</h1>
                <p>Technologies and tools I work with</p>
            </div>

            <div className="skills-grid">

                {skillCategories.map((category, index) => (
                    <div className="skill-card" key={index}>

                        <h2>{category.title}</h2>

                        <div className="skill-list">
                            {category.skills.map((skill, i) => (
                                <span className="skill-item" key={i}>
                                    {skill}
                                </span>
                            ))}
                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Skills;
