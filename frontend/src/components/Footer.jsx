
import { Activity, Heart, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2><Activity size={25} /> BreastCare <span>AI</span></h2>
          <p>
            Supporting breast health awareness through
            responsible AI-powered educational technology.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/prediction">AI Prediction</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p><Mail size={16} /> support@breastcareai.com</p>
          <p><Phone size={16} /> Contact information coming soon</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BreastCare AI. All rights reserved.</p>
        <p><Heart size={15} /> Built for awareness and education</p>
      </div>

      <p className="footer-disclaimer">
        Educational prototype only. This tool is not a medical diagnosis
        and must not replace professional medical advice.
      </p>
    </footer>
  );
}

export default Footer;
