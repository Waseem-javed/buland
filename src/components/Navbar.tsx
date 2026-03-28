import Link from 'next/link';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar glass">
      <div className="nav-container">
        <Link href="/" className="logo">
          BULAND<span>ACADEMY</span>
        </Link>
        <div className="nav-links">
          <Link href="#courses">Courses</Link>
          <Link href="#why-us">Why Us</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#contact" className="btn-glow">Join Now</Link>
        </div>
      </div>
    </nav>
  );
}
