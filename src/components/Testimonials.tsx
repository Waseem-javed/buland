import './Testimonials.css';

const testimonials = [
  { name: 'Sameer Khan', role: 'Full Stack Dev', text: 'Buland Academy changed my career trajectory completely. The practical projects are top-notch.' },
  { name: 'Ayesha Malik', role: 'Data Scientist', text: 'The mentorship here is incredible. I felt supported every step of the way.' }
];

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="section-header">
        <h2 className="section-title">Success Stories</h2>
      </div>
      <div className="testimonial-slider">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card glass">
            <p className="testimonial-text">"{t.text}"</p>
            <div className="testimonial-author">
              <div className="author-info">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
