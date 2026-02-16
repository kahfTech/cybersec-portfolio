export default function Contact() {
  return (
    <section className="section">
      <h2>Get In Touch</h2>
      <p className="section-subtitle">
        Ready to secure your business? Contact us today for a free consultation
      </p>
      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-icon">📧</span>
            <div>
              <h4>Email Us</h4>
              <p>contact@bencybersecurity.com</p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <div>
              <h4>Call Us</h4>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div>
              <h4>Visit Us</h4>
              <p>123 Security Way, Suite 100<br />Cyber City, CA 90210</p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">🕐</span>
            <div>
              <h4>24/7 Support</h4>
              <p>We're always here to help</p>
            </div>
          </div>
        </div>
        <form className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="form-row">
            <input type="tel" placeholder="Phone Number" />
            <select>
              <option value="">Select Service</option>
              <option value="pentesting">Penetration Testing</option>
              <option value="security-audit">Security Audit</option>
              <option value="incident-response">Incident Response</option>
              <option value="compliance">Compliance</option>
              <option value="other">Other</option>
            </select>
          </div>
          <input type="text" placeholder="Company Name" />
          <textarea placeholder="Tell us about your security needs..." rows="5" required></textarea>
          <button type="submit" className="btn-submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
