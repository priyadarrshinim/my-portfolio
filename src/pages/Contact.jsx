
import './Contact.css';

function Contact() {
    return (
        <div className="contact-page">
            <h1>Get In Touch</h1>

            <p className="contact-intro">
                I am open to Java Full Stack Developer opportunities.
                Feel free to connect with me!
            </p>

            <div className="contact-card">
                <div className="contact-item">
                    <h3>Email</h3>
                    <a href="mailto:priyadarrshini.m@gmail.com">
                        priyadarrshini.m@gmail.com
                    </a>
                </div>

                <div className="contact-item">
                    <h3>Phone</h3>
                    <a href="tel:7708493758">
                        +917708493758
                    </a>
                </div>

                <div className="contact-item">
                    <h3>LinkedIn</h3>
                    <a
                        href="https://www.linkedin.com/in/priyadarrshini-m"
                        target="_blank"
                        rel="noreferrer"
                    >
                        View LinkedIn Profile
                    </a>
                </div>

                <div className="contact-item">
                    <h3>GitHub</h3>
                    <a
                        href="https://github.com/priyadarrshinim"
                        target="_blank"
                        rel="noreferrer"
                    >
                        View GitHub Profile
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Contact;
