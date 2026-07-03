export default function Career() {
  const experiences = [
    {
      role: 'Data Analyst (Power BI Intern)',
      location: 'Chennai, Tamil Nadu',
      date: 'June 2025 - July 2025',
      desc: 'Developed insightful dashboards using Power BI based on Spotify music data. Translated raw data into compelling visual stories to support business decisions.'
    },
    {
      role: 'Full Stack Developer (Intern)',
      location: 'Coimbatore, Tamil Nadu',
      date: 'July 2024 - August 2024',
      desc: 'Built responsive web applications using HTML, CSS, JavaScript, and backend tools. Contributed to UI/UX improvements and optimized app performance.'
    }
  ]

  const certs = [
    'Deloitte Data Analytics Job Simulation',
    'Azure AI Fundamentals',
    'Power Platform',
    'HP Data Science & Analytics',
    'Databricks GenAI Fundamentals'
  ]

  return (
    <div className="game-panel cut-corner" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h2 className="panel-title">TRACK RECORD (CAREER)</h2>
      
      <div className="timeline" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">{exp.date}</div>
            <div style={{ fontSize: '1.8rem', color: '#fff', fontWeight: 'bold', fontStyle: 'italic' }}>{exp.role}</div>
            <div style={{ color: 'var(--color-primary)', marginBottom: '0.5rem', fontWeight: 'bold' }}>{exp.location}</div>
            <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: '1.5' }}>{exp.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="panel-title" style={{ borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }}>
        CHAMPIONSHIP TROPHIES
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem' }}>
        {certs.map((cert, i) => (
          <div key={i} style={{
            background: 'rgba(255, 170, 0, 0.1)',
            border: '2px solid var(--color-danger)',
            padding: '0.8rem 1.5rem',
            color: '#fff',
            fontWeight: '600',
            fontStyle: 'italic',
            clipPath: 'polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)',
            transform: 'skewX(-10deg)'
          }}>
            <div style={{ transform: 'skewX(10deg)' }}>{cert}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
