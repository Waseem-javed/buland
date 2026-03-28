import './Features.css';

const features = [
  { title: 'Live Sessions', desc: 'Interact with industry experts in real-time.', icon: '📺' },
  { title: 'Recorded Content', desc: 'Learn at your own pace with lifetime access.', icon: '📼' },
  { title: 'Community Support', desc: 'Join a network of learners and mentors.', icon: '🤝' },
  { title: 'Career Guidance', desc: 'Resume reviews and interview preparation.', icon: '👔' }
];

export default function Features() {
  return (
    <section id="why-us" className="features-section">
      <div className="section-header">
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">Education that matters for your career growth.</p>
      </div>
      <div className="features-container glass">
        {features.map((f, i) => (
          <div key={i} className="feature-item">
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-text">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
