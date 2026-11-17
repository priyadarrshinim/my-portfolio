
import './Contact.css';

import { useState } from 'react';

function Contact() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = `Portfolio Contact - ${formData.name}`;

        const body = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
        `;

        const mailtoLink =
            `mailto:priyadarrshini.m@gmail.com` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;
    };

    return (
        <section className="contact-page">

            {/* Heading */}
            <div className="contact-header">

                <span className="contact-eyebrow">
                    LET'S CONNECT
                </span>

                <h1>
                    Get In <span>Touch.</span>
                </h1>

                <p className="contact-intro">
                    Have an opportunity or want to connect?
                    I'd love to hear from you.
                </p>

            </div>

            {/* Main Contact Layout */}
            <div className="contact-layout">

                {/* Left: Contact Information */}
                <div className="contact-info">

                    <span className="contact-section-label">
                        CONTACT INFORMATION
                    </span>

                    <h2>
                        Let's build something
                        <span> meaningful.</span>
                    </h2>

                    <p className="contact-description">
                        I am open to Java Full Stack Developer
                        opportunities and professional connections.
                        Feel free to reach out.
                    </p>

                    <div className="contact-details">

                        <div className="contact-detail">
                            <span className="contact-icon">✉</span>

                            <div>
                                <small>EMAIL</small>
                                <a href="mailto:priyadarrshini.m@gmail.com">
                                    priyadarrshini.m@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <span className="contact-icon">☎</span>

                            <div>
                                <small>PHONE</small>
                                <a href="tel:+917708493758">
                                    +91 77084 93758
                                </a>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <span className="contact-icon">in</span>

                            <div>
                                <small>LINKEDIN</small>
                                <a
                                    href="https://www.linkedin.com/in/priyadarrshini-m"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View LinkedIn Profile ↗
                                </a>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <span className="contact-icon">⌘</span>

                            <div>
                                <small>GITHUB</small>
                                <a
                                    href="https://github.com/priyadarrshinim"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View GitHub Profile ↗
                                </a>
                            </div>
                        </div>

                    </div>

                    <a
                        href="/Priyadarrshini_M_Resume.pdf"
                        download="Priyadarrshini_M_Resume.pdf"
                        className="resume-btn"
                    >
                        <span>↓</span>
                        Download Resume
                    </a>

                </div>

                {/* Right: Contact Form */}
                <div className="contact-form-card">

                    <div className="form-heading">
                        <span className="contact-section-label">
                            SEND A MESSAGE
                        </span>

                        <p>
                            Fill in the details below and I would
                            look forward to hear from you.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="contact-name">
                                Your Name
                            </label>

                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-email">
                                Email Address
                            </label>

                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-message">
                                Your Message
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                placeholder="Write your message here..."
                                rows="6"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="send-message-btn"
                        >
                            Send Message
                            <span>↗</span>
                        </button>

                    </form>

                </div>

            </div>

            {/* Footer */}
            <div className="contact-footer">
                <span>Priyadarrshini M</span>
                <span>THANK YOU FOR VISITING.</span>
            </div>

        </section>
    );
}

export default Contact;
