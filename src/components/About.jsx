export default function About() {
  return (
    <section className="section dark">
      <h2>About Ben Cybersecurity</h2>
      <p className="section-subtitle">
        Leading the fight against cyber threats since 2018
      </p>
      <div className="about-content">
        <div className="about-text">
          <p>
            Ben Cybersecurity is a premier cybersecurity solutions provider dedicated to protecting 
            businesses from sophisticated digital threats. With over 15 years of experience in 
            information security, we help organizations across industries safeguard their critical 
            assets and maintain business continuity.
          </p>
          <p>
            Our team consists of certified security experts, ethical hackers, and compliance 
            specialists who are passionate about cybersecurity. We combine cutting-edge technology 
            with proven methodologies to deliver comprehensive protection for our clients.
          </p>
          <div className="about-features">
            <div className="about-feature">
              <span className="feature-icon">✓</span>
              <span>Industry-Leading Certifications</span>
            </div>
            <div className="about-feature">
              <span className="feature-icon">✓</span>
              <span>24/7 Security Operations Center</span>
            </div>
            <div className="about-feature">
              <span className="feature-icon">✓</span>
              <span>Zero-Trust Security Framework</span>
            </div>
            <div className="about-feature">
              <span className="feature-icon">✓</span>
              <span>Rapid Incident Response</span>
            </div>
          </div>
        </div>
        <div className="about-stats">
          <div className="about-stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="about-stat">
            <span className="stat-number">50+</span>
            <span className="stat-label">Security Experts</span>
          </div>
          <div className="about-stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Businesses Protected</span>
          </div>
          <div className="about-stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
}
