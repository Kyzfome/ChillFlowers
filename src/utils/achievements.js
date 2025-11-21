/**
 * Achievement System
 * 
 * Defines achievement objects and condition checking logic
 * 
 * Features:
 * - Achievement definitions (id, name, description, condition)
 * - Condition checking functions
 * - Achievement unlock detection
 * 
 * Story 5.3: Achievement system tracking and detection
 */

/**
 * Achievement IDs
 */
export const ACHIEVEMENT_IDS = {
  FIRST_PETALS: 'first-petals',
  FIRST_FLOWER: 'first-flower',
  FIVE_FLOWERS: 'five-flowers',
  TEN_FLOWERS: 'ten-flowers',
  CURRENCY_100: 'currency-100',
  CURRENCY_500: 'currency-500',
  MASTER_GARDENER: 'master-gardener',
}

/**
 * Achievement definitions
 */
export const ACHIEVEMENTS = [
  {
    id: ACHIEVEMENT_IDS.FIRST_PETALS,
    name: 'First Petals',
    description: 'Grow your first flower to the petals stage',
    condition: (gameState) => {
      // Check if flower has reached FIRST_PETALS stage
      return gameState.currentStage === 'firstPetals'
    },
  },
  {
    id: ACHIEVEMENT_IDS.FIRST_FLOWER,
    name: 'First Bloom',
    description: 'Grow your first flower to full bloom',
    condition: (gameState) => {
      // Check if flower has reached FULL_BLOOM stage
      return gameState.currentStage === 'fullBloom'
    },
  },
  {
    id: ACHIEVEMENT_IDS.FIVE_FLOWERS,
    name: 'Gardener',
    description: 'Grow 5 flowers to full bloom',
    condition: (gameState) => {
      // Check if 5 flowers have been grown (future - Epic 6)
      return gameState.totalFlowersGrown >= 5
    },
  },
  {
    id: ACHIEVEMENT_IDS.TEN_FLOWERS,
    name: 'Expert Gardener',
    description: 'Grow 10 flowers to full bloom',
    condition: (gameState) => {
      // Check if 10 flowers have been grown (future - Epic 6)
      return gameState.totalFlowersGrown >= 10
    },
  },
  {
    id: ACHIEVEMENT_IDS.CURRENCY_100,
    name: 'Wealthy',
    description: 'Accumulate 100 currency',
    condition: (gameState) => {
      // Check if currency >= 100
      return gameState.currency >= 100
    },
  },
  {
    id: ACHIEVEMENT_IDS.CURRENCY_500,
    name: 'Millionaire',
    description: 'Accumulate 500 currency',
    condition: (gameState) => {
      // Check if currency >= 500
      return gameState.currency >= 500
    },
  },
  {
    id: ACHIEVEMENT_IDS.MASTER_GARDENER,
    name: 'Master Gardener',
    description: 'Complete all achievements',
    condition: (gameState) => {
      // Check if all other achievements are unlocked
      const unlockedAchievements = gameState.achievements.filter((a) => a.unlocked)
      return unlockedAchievements.length >= ACHIEVEMENTS.length - 1 // All except this one
    },
  },
]

/**
 * Check achievements and return newly unlocked achievements
 * 
 * @param {Object} gameState - Current game state
 * @param {Array} currentAchievements - Current achievements array
 * @returns {Array} Newly unlocked achievements
 */
export function checkAchievements(gameState, currentAchievements) {
  const newlyUnlocked = []
  
  ACHIEVEMENTS.forEach((achievementDef) => {
    // Skip if already unlocked
    const existingAchievement = currentAchievements.find((a) => a.id === achievementDef.id)
    if (existingAchievement && existingAchievement.unlocked) {
      return
    }
    
    // Check condition
    if (achievementDef.condition(gameState)) {
      newlyUnlocked.push({
        id: achievementDef.id,
        name: achievementDef.name,
        description: achievementDef.description,
        unlocked: true,
        unlockedAt: Date.now(),
      })
    }
  })
  
  return newlyUnlocked
}

/**
 * Get achievement definition by ID
 * 
 * @param {string} achievementId - Achievement ID
 * @returns {Object} Achievement definition or null
 */
export function getAchievementDefinition(achievementId) {
  return ACHIEVEMENTS.find((a) => a.id === achievementId) || null
}

/**
 * Initialize achievements array (all locked)
 * 
 * @returns {Array} Initial achievements array
 */
export function initializeAchievements() {
  return ACHIEVEMENTS.map((achievementDef) => ({
    id: achievementDef.id,
    name: achievementDef.name,
    description: achievementDef.description,
    unlocked: false,
    unlockedAt: null,
  }))
}


