import React from 'react'
import { GameProvider, useGameContext } from './contexts/GameContext'
import VideoBackground from './components/VideoBackground/VideoBackground'
import Flower from './components/Flower/Flower'
import ToolPanel from './components/ToolPanel/ToolPanel'
import CurrencyDisplay from './components/CurrencyDisplay/CurrencyDisplay'
import AchievementNotification from './components/AchievementNotification/AchievementNotification'
import GardenView from './components/Garden/GardenView'

/**
 * AppContent Component
 * 
 * Main content component that switches between growing and garden views
 * 
 * Story 6.4: Navigation between views
 */
function AppContent() {
  const { viewMode } = useGameContext()

  if (viewMode === 'garden') {
    return (
      <>
        <GardenView />
        <CurrencyDisplay />
        <AchievementNotification />
      </>
    )
  }

  // Growing view (default)
  return (
    <>
      {/* Video background - flower is shown in video timelapse */}
      <VideoBackground />
      
      {/* Flower overlay - for animations and indicators (water drops, sun rays, progress) */}
      <Flower />
      
      {/* Tool panel - overlay on top of video */}
      <ToolPanel />
      
      {/* Currency display - top right corner (Story 5.1) */}
      <CurrencyDisplay />
      
      {/* Achievement notifications - top center (Story 5.5) */}
      <AchievementNotification />
    </>
  )
}

/**
 * App Component
 * 
 * Root component of the application
 * 
 * Structure:
 * - VideoBackground: Video timelapse showing flower growth (full screen, z-index: -10)
 * - Flower: Overlay component for animations/indicators (pointer-events: none, z-index: 0)
 * - ToolPanel: UI tools overlay (z-index: 10, positioned at bottom)
 * - GardenView: Garden collection view (Story 6.2)
 * 
 * Note: The actual flower is displayed INSIDE the video timelapse, not as a separate React component
 * 
 * Story 6.4: View switching between growing and garden views
 */
function App() {
  return (
    <GameProvider>
      <div className="min-h-screen">
        <AppContent />
      </div>
    </GameProvider>
  )
}

export default App

