import React, { useState } from 'react'
import { useGameContext } from '../../contexts/GameContext'
import AchievementModal from '../AchievementModal/AchievementModal'

/**
 * ViewNavigation Component
 * 
 * Navigation button to switch between growing and garden views
 * 
 * Story 6.4: Navigation between views
 */
function ViewNavigation() {
  const { viewMode, setViewMode } = useGameContext()

  const handleToggleView = () => {
    setViewMode(viewMode === 'growing' ? 'garden' : 'growing')
  }

  return (
    <button
      onClick={handleToggleView}
      className="fixed top-4 left-4 z-20 bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg hover:bg-black/80 transition-colors duration-200 flex items-center gap-2"
      aria-label={viewMode === 'growing' ? 'View garden' : 'Grow flower'}
      type="button"
    >
      <span className="text-xl">{viewMode === 'growing' ? '🌿' : '🌱'}</span>
      <span className="text-white font-semibold">
        {viewMode === 'growing' ? 'View Garden' : 'Grow Flower'}
      </span>
    </button>
  )
}

/**
 * CurrencyDisplay Component
 * 
 * Displays current currency balance in top right corner
 * 
 * Features:
 * - Currency icon (💰)
 * - Current balance displayed (e.g., "150 💰")
 * - Real-time updates when currency changes
 * - Visible and readable styling
 * - Achievement button (Story 5.4)
 * - View navigation button (Story 6.4)
 * 
 * Story 5.1: Currency display component
 * Story 5.4: Achievement button added
 * Story 6.4: View navigation button added
 */
function CurrencyDisplay() {
  const { currency, achievements } = useGameContext()
  const [isAchievementModalOpen, setIsAchievementModalOpen] = useState(false)
  
  // Count unlocked achievements for notification badge
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <>
      {/* View Navigation Button (Story 6.4) */}
      <ViewNavigation />
      
      <div className="fixed top-4 right-4 z-20 flex gap-2">
        {/* Currency Display */}
        <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💰</span>
            <span className="text-white font-semibold text-lg">{currency}</span>
          </div>
        </div>
        
        {/* Achievement Button (Story 5.4) */}
        <button
          onClick={() => setIsAchievementModalOpen(true)}
          className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg hover:bg-black/80 transition-colors duration-200 relative"
          aria-label="View achievements"
          type="button"
        >
          <span className="text-2xl">🏆</span>
          {unlockedCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {unlockedCount}
            </span>
          )}
        </button>
        
        {/* Achievement Modal */}
        <AchievementModal
          isOpen={isAchievementModalOpen}
          onClose={() => setIsAchievementModalOpen(false)}
        />
      </div>
    </>
  )
}

export default CurrencyDisplay

