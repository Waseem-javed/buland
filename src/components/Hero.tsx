import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Build Your Future with <span className="text-glow">Buland Academy</span>
        </h1>
        <p className="hero-subtitle">
          Practical, career-focused learning platform designed to launch your tech career.
        </p>
        <div className="hero-btns">
          <button className="btn-primary">Explore Courses</button>
          <button className="btn-secondary">Start Learning</button>
        </div>
      </div>
      <div className="floating-shapes">
        <div className="shape shape-1 float"></div>
        <div className="shape shape-2 float" style={{ animationDelay: '2s' }}></div>
        <div className="shape shape-3 float" style={{ animationDelay: '4s' }}></div>
      </div>
    </section>
  );
}
