import { Link } from "react-router-dom";
import logo from '../assets/logo.png';

export default function Navbar() {
  return (
    <nav className="nav">
       <img src={logo} alt="Ben Cybersecurity Specialist Logo" style={{ height: '90px' }} />
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
