import './CourseGrid.css';

const courses = [
  {
    title: 'Web Development',
    description: 'Full Stack, real-world projects with React & Node.js',
    icon: '🚀',
    accent: 'blue'
  },
  {
    title: 'Cybersecurity',
    description: 'Hands-on practical training, certification prep.',
    icon: '🛡️',
    accent: 'purple'
  },
  {
    title: 'Data Science',
    description: 'Python, AI, analytics and machine learning.',
    icon: '📊',
    accent: 'magenta'
  },
  {
    title: 'Marketing & Content',
    description: 'Social media, branding, video content creation.',
    icon: '📱',
    accent: 'blue'
  },
  {
    title: 'App Development',
    description: 'Android/iOS, real projects with Flutter/React Native.',
    icon: '📲',
    accent: 'purple'
  },
  {
    title: 'Entrepreneurship',
    description: 'Build and scale your business with modern marketing.',
    icon: '💼',
    accent: 'magenta'
  }
];

export default function CourseGrid() {
  return (
    <section id="courses" className="courses-section">
      <div className="section-header">
        <h2 className="section-title">Our Programs</h2>
        <p className="section-subtitle">Master the skills that the industry demands.</p>
      </div>
      <div className="courses-grid">
        {courses.map((course, index) => (
          <div key={index} className={`course-card glass glow-${course.accent}`}>
            <div className="course-icon">{course.icon}</div>
            <h3 className="course-title">{course.title}</h3>
            <p className="course-desc">{course.description}</p>
            <button className="btn-enroll">Enroll Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}
