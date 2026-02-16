import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Ben Cybersecurity</h3>
          <p>
            Protecting businesses from cyber threats since 2018.
            Your trusted partner in enterprise security solutions.
          </p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Penetration Testing</Link></li>
            <li><Link to="/services">Threat Detection</Link></li>
            <li><Link to="/services">Cloud Security</Link></li>
            <li><Link to="/services">Compliance</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul>
            <li>📧 contact@bencybersecurity.com</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>📍 123 Security Way, Suite 100</li>
            <li>🕐 24/7 Support Available</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ben Cybersecurity. All rights reserved.</p>
        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
