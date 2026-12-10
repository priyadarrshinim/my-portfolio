
import './Projects.css';

const githubUrl = 'https://github.com/priyadarrshinim/career-connect';

function Projects() {

    const projects = [
        {
            id: '01',
            name: 'Career Connect',
            type: 'FULL-STACK WEB APPLICATION',
            status: 'IN PROGRESS',
            description:
    'Career Connect is a job application management platform designed to help job seekers organize their career search in one place. It provides a centralized dashboard to manage job applications, monitor application statuses, and keep track of opportunities. The goal is to simplify the job search process through an organized and user-friendly experience.',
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
            name: 'SmartStock AI',
            type: 'AI-POWERED FULL-STACK APPLICATION',
            status: 'DEVELOPED',
            description:
    'SmartStock AI is an intelligent inventory management and business decision support application designed to help businesses manage their day-to-day inventory operations. It brings product and supplier management, purchase and sales tracking, stock monitoring, and business analytics together in one platform. Integrated with Gemini AI, it analyzes inventory data to identify potential risks, generate business insights, and provide practical recommendations for smarter inventory decisions.',
    technologies: [
                'Java',
                'Spring Boot',
                'React.js',
                'MySQL',
                'Spring Security',
                'JWT',
                'REST APIs',
                'Gemini AI'
            ],
            features: [
                'Product and supplier management',
                'Purchase and sales tracking',
                'Inventory monitoring and low-stock alerts',
                'Business analytics and stock forecasting',
                'Gemini AI business recommendations'
            ],
            github: 'https://github.com/priyadarrshinim/smartstock-ai-frontend'
        }
    ];

    const renderProject = (project, clone = false) => {

        const hasDetails = Boolean(project.type);

        const cardContent = (
            <>
                <div className="postcard-top">
                    <span className="postcard-number">
                        {project.id} / {String(projects.length).padStart(2, '0')}
                    </span>

                    {project.status && (
                        <span className="postcard-status">
                            {project.status}
                        </span>
                    )}
                </div>

                <div className="postcard-content">

                    {hasDetails ? (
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
                    <span>
                        {project.github ? 'EXPLORE PROJECT' : 'PROJECT SHOWCASE'}
                    </span>
                    <span className="postcard-link-icon">↗</span>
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
                    aria-label={`Open ${project.name} GitHub repository`}
                    key={`${project.id}-${clone ? 'clone' : 'original'}`}
                >
                    {cardContent}
                </a>
            );
        }

        return (
            <article
                className={`project-postcard ${hasDetails ? 'career-card' : `idea-card idea-${project.id}`}`}
                key={`${project.id}-${clone ? 'clone' : 'original'}`}
            >
                {cardContent}
            </article>
        );
    };

    return (
        <section className="projects-page">

            <div className="projects-header">
                <h1>
                    <span>Projects</span>
                </h1>

                <p className="projects-intro">
                    Ideas, experiments and applications
                    that bring technology to life.
                </p>
            </div>

            <div className="projects-gallery">

                <div className="postcard-window">

                    <div className="postcard-track">

                        {projects.map((project) =>
                            renderProject(project)
                        )}

                    </div>

                </div>

                <div className="gallery-footer">
                    <span>01 — 02</span>
                    <span>MORE IDEAS. MORE POSSIBILITIES.</span>
                </div>

            </div>

        </section>
    );
}

export default Projects;
