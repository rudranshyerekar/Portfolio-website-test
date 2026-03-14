import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Software Developer</h4>
                <h5>RBrickks Technology, Pune</h5>
              </div>
              <h3>Oct 2025 - Present</h3>
            </div>
            <p>
              Worked as a Full-Stack Developer handling frontend, backend, and database development.
              Built responsive UIs using React.js, HTML, CSS, and designed screens in Figma.
              Developed REST APIs and backend logic using Java and Spring Boot. Managed data using SQL.
              Used GitHub for version control and resolved merge conflicts in team projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer Intern</h4>
                <h5>RBrickks Technology, Pune</h5>
              </div>
              <h3>May 2025 - Sept 2025</h3>
            </div>
            <p>
              Assisted in developing frontend components using React.js, HTML, and CSS under senior developer guidance.
              Implemented basic backend APIs using Java and Spring Boot and integrated them with frontend modules.
              Gained hands-on experience with GitHub version control, including commits, pulls, and basic conflict resolution.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Intern</h4>
                <h5>PhoenixGen Systems Private Limited</h5>
              </div>
              <h3>Oct 2024 - Mar 2025</h3>
            </div>
            <p>
              Developed backend application logic using Java, and integrated services with a HTML and CSS-based frontend,
              improving overall system performance. Reduced application load time by 40% and increased user engagement by 25%.
              Utilized Docker for dependency management and environment consistency, improving deployment stability by 50%.
              Created and optimized Docker images, reducing image size by 35% and build time by 20%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
