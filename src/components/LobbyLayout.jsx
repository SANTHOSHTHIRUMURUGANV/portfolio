import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Wrench, Flag, Car } from 'lucide-react'

import PlayerProfile from './sections/PlayerProfile'
import Loadout from './sections/Loadout'
import Career from './sections/Career'
import Vault from './sections/Vault'

export default function LobbyLayout() {
  const [activeTab, setActiveTab] = useState('LICENSE')

  const tabs = [
    { id: 'LICENSE', icon: <User size={20} /> },
    { id: 'TUNING', icon: <Wrench size={20} /> },
    { id: 'TRACK RECORD', icon: <Flag size={20} /> },
    { id: 'SHOWROOM', icon: <Car size={20} /> }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'LICENSE': return <PlayerProfile />
      case 'TUNING': return <Loadout />
      case 'TRACK RECORD': return <Career />
      case 'SHOWROOM': return <Vault />
      default: return <PlayerProfile />
    }
  }

  return (
    <>
      <nav className="lobby-nav">
        <div className="player-info">
          <div className="avatar-frame">SV</div>
          <div>
            <div className="player-name glitch-hover">SANTHOSH V.</div>
            <div className="player-rank">PRO RACER (AI CLASS)</div>
          </div>
        </div>

        <div className="nav-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {tab.icon}
                {tab.id}
              </div>
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -50, skewX: 10 }}
            animate={{ opacity: 1, x: 0, skewX: 0 }}
            exit={{ opacity: 0, x: 50, skewX: -10 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{ height: '100%' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  )
}
