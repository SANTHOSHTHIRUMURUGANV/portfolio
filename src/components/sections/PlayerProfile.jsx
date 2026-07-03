export default function PlayerProfile() {
  return (
    <div className="game-panel cut-corner" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="panel-title">DRIVER LICENSE</h2>
      
      <div className="profile-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="stat-box">
            <div className="stat-label">RACING CLASS</div>
            <div className="stat-value" style={{ color: 'var(--color-primary)' }}>AI ENGINEER</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">WIN RATE (PROJECTS)</div>
            <div className="stat-value">100%</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">HOME TRACK</div>
            <div className="stat-value">TAMIL NADU</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">COMMS</div>
            <div className="stat-value" style={{ fontSize: '1rem', wordBreak: 'break-all' }}>
              vijayanvijayank006@gmail.com
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="stat-box" style={{ flex: 1, transform: 'skewX(0)' }}>
            <div className="stat-label">DRIVER BIO</div>
            <p style={{ marginTop: '1rem', fontSize: '1.1rem', lineHeight: '1.6', color: '#e0e0e0', fontStyle: 'normal' }}>
              Aspiring AI Engineer with a strong foundation in Data Science, skilled in Python, SQL, and Power BI. 
              Experienced in building AI-driven solutions through projects and internships, with a focus on solving 
              real-world problems using data and intelligent systems.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="https://github.com/SANTHOSHTHIRUMURUGANV" target="_blank" rel="noreferrer" 
               className="nav-tab" style={{ flex: 1, textAlign: 'center', textDecoration: 'none', background: 'rgba(255,255,255,0.1)' }}>
              <div style={{ transform: 'skewX(15deg)' }}>GITHUB</div>
            </a>
            <a href="https://linkedin.com/in/santhosh-thirumurugan-v" target="_blank" rel="noreferrer" 
               className="nav-tab" style={{ flex: 1, textAlign: 'center', textDecoration: 'none', background: 'var(--color-primary)', color: '#fff' }}>
              <div style={{ transform: 'skewX(15deg)' }}>LINKEDIN</div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
