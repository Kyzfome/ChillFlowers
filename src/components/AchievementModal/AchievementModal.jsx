import React from 'react'
import { useGameContext } from '../../contexts/GameContext'
import { ACHIEVEMENTS } from '../../utils/achievements'
import Modal from '../Modal/Modal'

/**
 * AchievementModal Component
 * 
 * Modal component for displaying achievements
 * 
 * Features:
 * - Semi-transparent backdrop overlay
 * - Centered modal content
 * - Close button (X)
 * - Close on backdrop click
 * - Close on Escape key
 * - List of all achievements (locked and unlocked)
 * - Highlighted unlocked achievements
 * 
 * Story 5.4: Achievement modal display
 */
function AchievementModal({ isOpen, onClose }) {
  const { achievements } = useGameContext()

  // Get achievement status from GameContext
  const getAchievementStatus = (achievementId) => {
    return achievements.find((a) => a.id === achievementId) || {
      id: achievementId,
      unlocked: false,
      unlockedAt: null,
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="🏆 Achievements"
      description="Track your progress and accomplishments"
      ariaLabel="Achievements"
      maxHeight="max-h-[80vh]"
      footer={
        <button
          onClick={onClose}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200"
          type="button"
        >
          Close
        </button>
      }
    >
      {/* Achievements List */}
      <div className="p-6">
        <div className="space-y-3">
          {ACHIEVEMENTS.map((achievementDef) => {
            const achievementStatus = getAchievementStatus(achievementDef.id)
            const isUnlocked = achievementStatus.unlocked

            return (
              <div
                key={achievementDef.id}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  isUnlocked
                    ? 'bg-green-900/30 border-green-500/50'
                    : 'bg-gray-800/50 border-gray-700/50 opacity-60'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Achievement Icon */}
                  <div className={`text-2xl ${isUnlocked ? '' : 'grayscale opacity-50'}`}>
                    {isUnlocked ? '🏆' : '🔒'}
                  </div>
                  
                  {/* Achievement Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-semibold ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>
                        {achievementDef.name}
                      </h3>
                      {isUnlocked && (
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">
                          Unlocked
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${isUnlocked ? 'text-gray-300' : 'text-gray-500'}`}>
                      {achievementDef.description}
                    </p>
                    {isUnlocked && achievementStatus.unlockedAt && (
                      <p className="text-xs text-gray-500 mt-1">
                        Unlocked: {new Date(achievementStatus.unlockedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Modal>
  )
}

export default AchievementModal
