
import './Skills.css';

function Skills() {

    const skillCategories = [
        {
            title: "Programming Languages",
            skills: [
                { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
                { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" }
            ]
        },
        {
            title: "Frontend Development",
            skills: [
                { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }
            ]
        },
        {
            title: "Backend Development",
            skills: [
                { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
                { name: "REST APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
                { name: "Spring Data JPA", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" }
            ]
        },
        {
            title: "Databases & Tools",
            skills: [
                { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" }
            ]
        }
    ];

   const positions = [
    { x: 50, y: 16 },
    { x: 68.5, y: 21.5 },
    { x: 81, y: 36 },
    { x: 83.5, y: 55 },
    { x: 75, y: 73 },
    { x: 59, y: 83 },
    { x: 39.5, y: 82 },
    { x: 23.5, y: 71 },
    { x: 16, y: 54 },
    { x: 20, y: 35 },
    { x: 33, y: 21 }
];

    const allSkills = skillCategories.flatMap((category, categoryIndex) =>
        category.skills.map(skill => ({
            ...skill,
            category: category.title,
            categoryIndex
        }))
    );

    return (
        <section className="skills-container">
            <div className="skills-eyebrow">
            <div className="skills-heading">
                <span>MY TECH STACK</span>
               
            </div>
            </div>

            <div className="skills-wheel">

                {/* Outer Orbit */}
                <div className="wheel-outer-ring"></div>

                {/* Inner Orbit */}
                <div className="wheel-inner-ring"></div>

                {/* Centre */}
                <div className="wheel-center">
                    <span>THE CREATIVE</span>
                    <h2>What I<br />Build With</h2>
                    <span className="center-line"></span>
                    <small>TECHNOLOGY • CREATIVITY</small>
                </div>

                {/* Technology Logos */}
                {allSkills.map((skill, index) => {
                    const position = positions[index];

                    return (
                        <div
                            className={`technology-node node-${index}`}
                            key={skill.name}
                            style={{
                                left: `${position.x}%`,
                                top: `${position.y}%`
                            }}
                            title={`${skill.name} — ${skill.category}`}
                        >
                            <div className="technology-icon">
                                <img
                                    src={skill.logo}
                                    alt={skill.name}
                                />
                            </div>

                            <span className="technology-name">
                                {skill.name}
                            </span>
                        </div>
                    );
                })}

                {/* Outer Category Labels */}
                {skillCategories.map((category, index) => (
                    <div
                        className={`category-label category-${index}`}
                        key={category.title}
                    >
                        <span className="category-number">
                            0{index + 1}
                        </span>
                        {category.title}
                    </div>
                ))}

            </div>

        </section>
    );
}

export default Skills;
