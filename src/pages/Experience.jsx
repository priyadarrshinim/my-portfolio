
import './Experience.css';

function Experience() {
    return (
        <div className="experience-container">

            <div className="experience-heading">
                <h1>Professional Experience</h1>
                <p>My professional journey and contributions</p>
            </div>

            <div className="experience-timeline">

                <div className="experience-card">

                    <div className="experience-top">
                        <div>
                            <h2>Software Engineer</h2>
                            <h3>Verizon Data Services India</h3>
                        </div>

                        <span className="experience-date">
                            Aug 2012 – Jan 2016
                        </span>
                    </div>

                    <p className="experience-location">
                        Chennai, Tamil Nadu
                    </p>

                    <p className="experience-summary">
                        Worked on enterprise provisioning applications,
                        contributing to workflow automation, task
                        assignment and integration with downstream systems.
                    </p>

                    <h4>Key Contributions</h4>

                    <ul>
                        <li>
                            Contributed to the Task Assignment Module
                            in Provisioning Controller to streamline
                            workflows and improve operational efficiency.
                        </li>

                        <li>
                            Developed a system to identify suitable
                            provisioners for task assignments,
                            reducing manual effort.
                        </li>

                        <li>
                            Improved ITCC ticket-routing processes
                            to enhance workflow efficiency.
                        </li>

                        <li>
                            Developed logical interfaces with
                            downstream systems (VDDS and SNM)
                            supporting Layer 2 provisioning services.
                        </li>

                        <li>
                            Implemented Cost To Connect features
                            to automate logical and completion steps.
                        </li>

                        <li>
                            Performed D2D testing and supported
                            UAT and quality deliverables.
                        </li>
                    </ul>

                    <div className="experience-tech">
                        <span>Java</span>
                        <span>Oracle</span>
                        <span>Eclipse</span>
                        <span>WebLogic</span>
                        <span>CVS</span>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Experience;
