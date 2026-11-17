
import './Resume.css';

function Resume() {
    return (
        <div className="resume-page">
            <div className="resume-header">
                <div>
                    <h1>My Resume</h1>
                    <p>Explore my professional journey and experience.</p>
                </div>

                <a
                    href="/Priyadarrshini_M_Resume.pdf"
                    download="Priyadarrshini_M_Resume.pdf"
                    className="resume-download"
                >
                    Download Resume
                </a>
            </div>

            <div className="resume-viewer">
                <iframe
                    src="/Priyadarrshini_M_Resume.pdf#toolbar=1&navpanes=0"
                    title="My Resume"
                    width="100%"
                    height="100%"
                />
            </div>
        </div>
    );
}

export default Resume;
