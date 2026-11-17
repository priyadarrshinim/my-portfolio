
import { useEffect, useRef } from 'react';
import './About.css';

const journeyStages = [
  {
    number: '01',
    year: 'THE FOUNDATION',
    title: 'The Beginning',
    subtitle: 'Where my journey with technology started.',
    description:
      'My engineering background in Electronics and Communication helped me develop an analytical mindset and an interest in solving technical problems.',
    highlights: [
      'BE – Electronics & Communication',
      'Built a foundation in logical thinking',
      'Discovered my interest in software development'
    ],
    symbol: '01'
  },
  {
     number: '02',
    year: 'PROFESSIONAL EXPERIENCE',
    title: 'The Professional Chapter',
    subtitle: 'Building solutions. Learning through experience.',

   description:
  'From August 2012 to January 2016, I was based in Chennai, working as a Software Engineer at Verizon Data Services India. During my 3.5 years there, I contributed to enterprise application development and enhancements, including the Task Assignment Module and logical interfacing with downstream systems.',
    highlights: [
      '3.5 years of experience at Verizon Data Services India',
      'Contributed to the Task Assignment Module',
      'Worked on logical interfacing with downstream systems',
      'Enhanced application workflows and operational efficiency',
      'Collaborated on enterprise application enhancements'
    ],
    
    symbol: '02'
  },
  {
    number: '03',
    year: 'LEARNING & REINVENTION',
    title: 'The Reawakening',
    subtitle: 'A renewed commitment to technology.',
    description:
      'I returned to hands-on development with a strong focus on modern full-stack technologies. Every new concept became an opportunity to strengthen my skills and build practical applications.',
    highlights: [
      'Java and Object-Oriented Programming',
      'Spring Boot, REST APIs and JPA',
      'React, JavaScript, HTML and CSS',
      'MySQL, MongoDB and backend development'
    ],
    symbol: '03'
  },
  {
    number: '04',
    year: 'THE PRESENT',
    title: 'The Creative Engineer',
    subtitle: 'Where creativity meets technology.',
    description:
      'Today, I am focused on building meaningful web applications by combining backend problem-solving with creative frontend experiences.',
    highlights: [
      'Developing full-stack portfolio projects',
      'Building practical applications with React and Spring Boot',
      'Continuously improving coding and problem-solving skills',
      'Looking forward to contributing to a collaborative development team'
    ],
    symbol: '04'
  }
];

function About() {
  const journeyRef = useRef(null);

  useEffect(() => {
    const stages = journeyRef.current?.querySelectorAll(
      '.journey-stage'
    );

    if (!stages || !stages.length) return;

    if (!('IntersectionObserver' in window)) {
      stages.forEach((stage) => {
        stage.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    stages.forEach((stage) => {
      observer.observe(stage);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">

      {/* Section Heading */}

      <div className="about-heading">
        <span className="about-eyebrow">
          <span className="eyebrow-line"></span>
          GET TO KNOW ME
          <span className="eyebrow-line"></span>
        </span>

        <h2>
          My <span>Journey</span>
        </h2>

        <p>
          Every experience has shaped the developer I am becoming.
          Here is a little story behind my journey.
        </p>
      </div>


      {/* Journey Timeline */}

      <div className="journey-container" ref={journeyRef}>

        <div className="journey-line"></div>

        {journeyStages.map((stage, index) => (

          <article
            className={`journey-stage ${
              index % 2 === 0 ? 'stage-left' : 'stage-right'
            }`}
            key={stage.number}
          >

            {/* Timeline Number */}

            <div className="stage-marker">
              <span>{stage.number}</span>
            </div>


            {/* Stage Content */}

            <div className="stage-card">

              <div className="stage-card-top">
                <span className="stage-number">
                  {stage.number}
                </span>

                <span className="stage-year">
                  {stage.year}
                </span>
              </div>

              <div className="stage-symbol">
                {stage.symbol}
              </div>

              <h3>{stage.title}</h3>

              <h4>{stage.subtitle}</h4>

              <p className="stage-description">
                {stage.description}
              </p>

              <div className="stage-divider"></div>

              <ul className="stage-highlights">
                {stage.highlights.map((highlight, i) => (
                  <li key={i}>
                    <span className="highlight-dot"></span>
                    {highlight}
                  </li>
                ))}
              </ul>

            </div>

          </article>

        ))}

      </div>


      {/* Closing Statement */}

      <div className="about-closing">
        <span className="closing-line"></span>

        <h3>
          Still learning. Still building.
          <span> Always creating.</span>
        </h3>

        <p>
          My journey continues with curiosity, creativity
          and a passion for technology.
        </p>

        <span className="closing-line"></span>
      </div>

    </section>
  );
}

export default About;
