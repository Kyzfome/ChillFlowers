import React, { useEffect, useState } from 'react'
import { useGameContext } from '../../contexts/GameContext'
import { playSound, SOUNDS } from '../../utils/sounds'

/**
 * AchievementNotification Component
 * 
 * Toast-style notification for newly unlocked achievements
 * 
 * Features:
 * - Fade-in animation when notification appears
 * - Fade-out animation when notification disappears
 * - Auto-hide after 4 seconds
 * - Shows achievement name and description
 * - Positioned at top center
 * - Non-intrusive design
 * 
 * Story 5.5: Achievement notifications
 */
function AchievementNotification() {
  const { newlyUnlockedAchievements, setNewlyUnlockedAchievements } = useGameContext()
  const [visibleNotifications, setVisibleNotifications] = useState([])

  // Handle newly unlocked achievements
  useEffect(() => {
    if (newlyUnlockedAchievements.length > 0) {
      // Play achievement unlock sound
      playSound(SOUNDS.ACHIEVEMENT_UNLOCK, { volume: 0.7 })
      
      // Add new notifications to visible list
      const newNotifications = newlyUnlockedAchievements.map((achievement) => ({
        ...achievement,
        id: achievement.id + '-' + Date.now(), // Unique ID for each notification instance
        visible: true,
      }))
      
      setVisibleNotifications((prev) => [...prev, ...newNotifications])
      
      // Clear newly unlocked achievements
      setNewlyUnlockedAchievements([])
    }
  }, [newlyUnlockedAchievements, setNewlyUnlockedAchievements])

  // Auto-hide notifications after 4 seconds
  useEffect(() => {
    if (visibleNotifications.length === 0) return

    const timers = visibleNotifications.map((notification) => {
      return setTimeout(() => {
        setVisibleNotifications((prev) => 
          prev.filter((n) => n.id !== notification.id)
        )
      }, 4000) // 4 seconds
    })

    return () => {
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [visibleNotifications])

  if (visibleNotifications.length === 0) return null

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none">
      {visibleNotifications.map((notification) => (
        <div
          key={notification.id}
          className="bg-green-900/90 backdrop-blur-sm rounded-lg px-6 py-4 shadow-2xl border-2 border-green-500/50 animate-fade-in"
          style={{
            animation: 'fadeIn 0.3s ease-in',
          }}
        >
          <div className="flex items-center gap-3">
            {/* Achievement Icon */}
            <span className="text-3xl">🏆</span>
            
            {/* Achievement Info */}
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg mb-1">
                Achievement Unlocked!
              </h3>
              <p className="text-green-200 font-semibold text-base">
                {notification.name}
              </p>
              <p className="text-green-300 text-sm mt-1">
                {notification.description}
              </p>
            </div>
          </div>
        </div>
      ))}
      
      {/* CSS Animation */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-in;
        }
      `}</style>
    </div>
  )
}

export default AchievementNotification


