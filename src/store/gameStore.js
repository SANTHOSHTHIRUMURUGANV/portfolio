import { create } from 'zustand';

export const useGameStore = create((set) => ({
  xp: 0,
  level: 1,
  unlockedSections: ['lobby'],
  currentObjective: 'Find the Crystal Key to unlock the Hall of Knowledge.',
  inventory: [],
  hasStarted: false,
  
  startGame: () => set({ hasStarted: true }),
  
  addXp: (amount) => set((state) => {
    const newXp = state.xp + amount;
    const newLevel = Math.floor(newXp / 100) + 1;
    return { xp: newXp, level: newLevel };
  }),
  
  unlockSection: (section) => set((state) => {
    if (!state.unlockedSections.includes(section)) {
      return { unlockedSections: [...state.unlockedSections, section] };
    }
    return state;
  }),
  
  setObjective: (objective) => set({ currentObjective: objective }),
  
  addToInventory: (item) => set((state) => ({
    inventory: [...state.inventory, item]
  }))
}));
