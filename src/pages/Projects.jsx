
import './Projects.css';

const githubUrl = 'https://github.com/priyadarrshinim/career-connect';

function Projects() {
    const projects = [
        {
            id: '01',
            name: 'Career Connect',
            type: 'FULL-STACK WEB APPLICATION',
            description:
                'A job application tracking system designed to help users organize, manage and monitor their job applications through a centralized dashboard.',
            technologies: [
                'Java',
                'Spring Boot',
                'React.js',
                'JavaScript',
                'MySQL',
                'Spring Data JPA'
            ],
            features: [
                'Job application management',
                'REST API development',
                'Application status tracking',
                'Centralized dashboard'
            ],
            github: githubUrl
        },
        {
            id: '02',
            name: 'E-Waste Management'
        },
        {
            id: '03',
            name: 'EduBot'
        }
    ];

    const renderProject = (project, clone = false) => {
        const cardContent = (
            <>
                <div className="postcard-top">
                    <span className="postcard-number">
                        {project.id} / 03
                    </span>

                    {project.github && (
                        <span className="postcard-status">
                            IN PROGRESS
                        </span>
                    )}
                </div>

                <div className="postcard-content">
                    {project.github ? (
                        <>
                            <span className="postcard-category">
                                {project.type}
                            </span>

                            <h2>{project.name}</h2>

                            <p className="postcard-description">
                                {project.description}
                            </p>

                            <div className="postcard-features">
                                {project.features.map((feature) => (
                                    <span key={feature}>
                                        <span className="feature-arrow">↗</span>
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            <div className="postcard-technologies">
                                {project.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>
                        </>
                    ) : (
                        <h2 className="idea-title">
                            {project.name}
                        </h2>
                    )}
                </div>

                <div className="postcard-bottom">
                  
                        <>
                            <span>EXPLORE PROJECT</span>
                            <span className="postcard-link-icon">↗</span>
                        </>
                    
                </div>
            </>
        );

        if (project.github) {
            return (
                <a
                    className="project-postcard career-card"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Career Connect GitHub repository"
                    key={`${project.id}-${clone ? 'clone' : 'original'}`}
                >
                    {cardContent}
                </a>
            );
        }

        return (
            <article
                className={`project-postcard idea-card idea-${project.id}`}
                key={`${project.id}-${clone ? 'clone' : 'original'}`}
            >
                {cardContent}
            </article>
        );
    };

    return (
        <section className="projects-page">

            {/* Heading */}
            <div className="projects-header">
                <h1>
                   <span>Projects</span>
                </h1>
                <p className="projects-intro">
                    Ideas, experiments and applications
                    that bring technology to life.
                </p>

                

                
            </div>

            {/* Scrolling Gallery */}
            <div className="projects-gallery">

                

                <div className="postcard-window">

                    <div className="postcard-track">

                        {/* Original cards */}
                        {projects.map((project) =>
                            renderProject(project)
                        )}

    

                    </div>

                </div>

                <div className="gallery-footer">
                    <span>01 — 03</span>
                    <span>MORE IDEAS. MORE POSSIBILITIES.</span>
                </div>

            </div>

        </section>
    );
}

export default Projects;
