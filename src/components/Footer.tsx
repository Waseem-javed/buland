import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo">BULAND<span>ACADEMY</span></div>
          <p>Excellence in education, bridging the gap between learning and career success.</p>
        </div>
        <div className="footer-links">
          <h4>Explore</h4>
          <a href="#courses">Courses</a>
          <a href="#why-us">Why Us</a>
          <a href="#pricing">Pricing</a>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>support@buland.pk</p>
          <p>Islamabad, Pakistan</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Buland Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}
