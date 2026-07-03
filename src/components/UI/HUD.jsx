import { useGameStore } from '../../store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function HUD() {
  const { xp, level, currentObjective, hasStarted, startGame } = useGameStore();

  const maxLevelXp = level * 100;
  const xpPercent = (xp / maxLevelXp) * 100;

  if (!hasStarted) {
    return (
      <div className="start-screen">
        <motion.h1 
          className="title-main"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2 }}
        >
          THE TIME VAULT
        </motion.h1>
        <motion.p 
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          A journey through the career of Santhosh Thirumurugan V. <br/>
          Solve puzzles, unlock memories, and discover the timeline.
        </motion.p>
        <motion.button 
          className="start-btn"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          onClick={startGame}
        >
          ENTER THE VAULT
        </motion.button>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div 
        className="hud-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="hud-top">
          {/* Level and XP */}
          <div className="hud-panel">
            <div className="level-indicator">Level {level} Explorer</div>
            <div className="xp-bar-container">
              <div className="xp-bar-fill" style={{ width: `${xpPercent}%` }}></div>
            </div>
            <div style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.7 }}>
              XP: {xp} / {maxLevelXp}
            </div>
          </div>

          {/* Current Objective */}
          <div className="hud-panel objective-panel">
            <div className="objective-title">Current Objective</div>
            <div className="objective-text">{currentObjective}</div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
