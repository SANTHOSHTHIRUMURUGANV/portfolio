import { Database, Code2, LineChart, Brain, Cog, Wrench } from 'lucide-react'

export default function Loadout() {
  const skills = [
    { name: 'Python', type: 'Engine Block (Primary)', icon: <Code2 size={40} /> },
    { name: 'SQL', type: 'Turbo Charger (Secondary)', icon: <Database size={40} /> },
    { name: 'Power BI', type: 'Nitrous System', icon: <LineChart size={40} /> },
    { name: 'Data Analytics', type: 'Aerodynamics', icon: <Brain size={40} /> },
    { name: 'AI Fundamentals', type: 'Custom ECU', icon: <Cog size={40} /> },
    { name: 'Problem Solving', type: 'Pit Crew Skills', icon: <Wrench size={40} /> },
  ]

  return (
    <div className="game-panel cut-corner">
      <h2 className="panel-title">PERFORMANCE TUNING (SKILLS)</h2>
      
      <div className="loadout-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card cut-corner">
            <div className="skill-icon">{skill.icon}</div>
            <div style={{ color: 'var(--color-primary)', fontWeight: 'bold', fontSize: '1.4rem', marginBottom: '0.2rem', fontStyle: 'italic' }}>
              {skill.name}
            </div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', textTransform: 'uppercase' }}>
              {skill.type}
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '3rem' }}>
        <h3 style={{ color: 'var(--color-secondary)', marginBottom: '1rem', fontStyle: 'italic' }}>RACING ACADEMY (EDUCATION)</h3>
        <div className="stat-box" style={{ borderLeftColor: 'var(--color-secondary)', transform: 'skewX(-10deg)' }}>
          <div style={{ transform: 'skewX(10deg)' }}>
            <div style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 'bold', fontStyle: 'italic' }}>B.Tech in Artificial Intelligence and Data Science</div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>SNS College of Engineering (2023 - 2027)</div>
          </div>
        </div>
      </div>
    </div>
  )
}
