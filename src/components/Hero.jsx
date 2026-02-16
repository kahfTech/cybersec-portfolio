export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Advanced Cybersecurity Solutions for the Modern Enterprise</h2>
        <p>
          Protect your digital infrastructure with cutting-edge security solutions. 
          We provide comprehensive threat detection, penetration testing, and 24/7 
          security monitoring to keep your business safe from evolving cyber threats.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Get Free Security Assessment</button>
          <button className="btn-secondary">View Our Services</button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Clients Protected</span>
          </div>
          <div className="stat">
            <span className="stat-number">99.9%</span>
            <span className="stat-label">Threat Detection Rate</span>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Monitoring</span>
          </div>
        </div>
      </div>
    </section>
  );
}
