import './Pricing.css';

export default function Pricing() {
  return (
    <section id="pricing" className="pricing-section">
      <div className="section-header">
        <h2 className="section-title">Affordable Plans</h2>
        <p className="section-subtitle">Invest in yourself with zero compromises.</p>
      </div>
      <div className="pricing-grid">
        <div className="pricing-card glass">
          <h3 className="plan-name">Individual Course</h3>
          <div className="price">$49<span>/month</span></div>
          <ul className="plan-features">
            <li>✓ Full access to 1 course</li>
            <li>✓ Community support</li>
            <li>✓ Certificate of completion</li>
          </ul>
          <button className="btn-plan">Get Started</button>
        </div>
        <div className="pricing-card glass best-value">
          <div className="badge">Best Value</div>
          <h3 className="plan-name">Pro Access</h3>
          <div className="price">$199<span>/year</span></div>
          <ul className="plan-features">
            <li>✓ Access all 10+ courses</li>
            <li>✓ 1-on-1 mentorship</li>
            <li>✓ Career placement aid</li>
          </ul>
          <button className="btn-plan primary">Become a Pro</button>
        </div>
      </div>
    </section>
  );
}
