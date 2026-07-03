export default function Vault() {
  const projects = [
    {
      name: 'MED_AI',
      desc: 'AI-based healthcare analysis system. Predicts diseases based on input symptoms using trained ML models.',
      type: 'CLASS S (SUPERCAR)'
    },
    {
      name: 'TrustMirror',
      desc: 'Data-driven transparency platform. Analyzes and visualizes public data for open governance.',
      type: 'CLASS A'
    },
    {
      name: 'EcoPulse',
      desc: 'Environmental monitoring solution. Tracks real-time air quality and environmental metrics.',
      type: 'CLASS A'
    },
    {
      name: 'DR.MECH',
      desc: 'Predictive maintenance system for fault detection in heavy machinery using sensor data.',
      type: 'CLASS B'
    }
  ]

  return (
    <div className="game-panel cut-corner">
      <h2 className="panel-title" style={{ borderColor: 'var(--color-secondary)', color: 'var(--color-secondary)' }}>
        SHOWROOM (PROJECTS)
      </h2>
      
      <div className="vault-grid" style={{ marginTop: '2rem' }}>
        {projects.map((proj, i) => (
          <div key={i} className="project-card">
            <div style={{ color: 'var(--color-secondary)', fontSize: '1rem', marginBottom: '0.5rem', fontWeight: 'bold', fontStyle: 'italic' }}>
              [{proj.type}]
            </div>
            <div className="project-title glitch-hover" style={{ display: 'inline-block' }}>{proj.name}</div>
            <div className="project-desc">{proj.desc}</div>
            
            <button style={{
              marginTop: '1.5rem',
              background: 'transparent',
              border: '2px solid var(--color-secondary)',
              color: 'var(--color-secondary)',
              padding: '0.5rem 1.5rem',
              cursor: 'pointer',
              fontFamily: 'var(--font-header)',
              fontSize: '1.5rem',
              fontStyle: 'italic',
              clipPath: 'polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)',
              transition: 'all 0.2s',
              transform: 'skewX(-10deg)'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(0, 255, 255, 0.2)' }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent' }}
            >
              <div style={{ transform: 'skewX(10deg)' }}>TEST DRIVE</div>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
