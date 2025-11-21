import React, { useState } from 'react'
import { useGameContext } from '../../contexts/GameContext'
import WaterMiniGameModal from '../WaterMiniGame/WaterMiniGameModal'
import { playSound, SOUNDS } from '../../utils/sounds'

/**
 * ToolPanel Component
 * 
 * Bottom center tool panel with Water, Sun, and Nutrients tools
 * 
 * Position: Fixed at bottom center (fixed bottom-0 left-1/2 transform -translate-x-1/2)
 * Styling: Semi-transparent black background (bg-black/60) with backdrop-blur
 * Z-index: 10 (above video and flower overlay)
 * Responsive: Works on mobile, tablet, desktop
 * 
 * Water tool displays water amount from GameContext (Story 3.2)
 * Water tool opens mini-game modal (Story 3.3)
 * Tool buttons will be functional in Epic 3 stories
 */

// Maximum water capacity (for display purposes)
const MAX_WATER = 10

// Nutrients price (configurable constant)
const NUTRIENTS_PRICE = 10

function ToolPanel() {
  const { water, sunCooldown, useSun, currency, useNutrients, useWater } = useGameContext()
  const [isWaterModalOpen, setIsWaterModalOpen] = useState(false)
  
  // Check if water is low (less than 3)
  const isWaterLow = water < 3
  // Check if water is zero (button disabled)
  const isWaterZero = water === 0
  
  // Check if sun is on cooldown (Story 3.5)
  const isSunOnCooldown = sunCooldown > 0
  
  // Check if nutrients can be afforded (Story 3.7)
  const canAffordNutrients = currency >= NUTRIENTS_PRICE

  const handleWaterClick = () => {
    // If water is available, use it to water the flower
    if (water > 0) {
      useWater()
      playSound(SOUNDS.WATER_USE, { volume: 0.6 })
    } else {
      // If no water, open modal to collect water
      setIsWaterModalOpen(true)
      playSound(SOUNDS.MODAL_OPEN, { volume: 0.4 })
    }
  }

  const handleCloseModal = () => {
    setIsWaterModalOpen(false)
    playSound(SOUNDS.MODAL_CLOSE, { volume: 0.4 })
  }

  const handleSunClick = () => {
    if (!isSunOnCooldown) {
      useSun()
      playSound(SOUNDS.SUN_USE, { volume: 0.6 })
    } else {
      playSound(SOUNDS.BUTTON_CLICK, { volume: 0.3 })
    }
  }

  const handleNutrientsClick = () => {
    if (canAffordNutrients) {
      useNutrients(NUTRIENTS_PRICE)
      playSound(SOUNDS.NUTRIENTS_USE, { volume: 0.6 })
    } else {
      playSound(SOUNDS.BUTTON_CLICK, { volume: 0.3 })
    }
  }

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 z-10 bg-black/60 backdrop-blur-sm rounded-t-lg p-2 sm:p-4 flex gap-2 sm:gap-4 items-center justify-center shadow-lg w-full sm:w-auto">
      {/* Water Tool Button */}
      <button
        onClick={handleWaterClick}
        className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg text-white font-medium transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black min-w-[80px] sm:min-w-[100px] justify-center ${
          isWaterZero
            ? 'bg-blue-600/70 hover:bg-blue-600/90 border-2 border-red-400/50'
            : isWaterLow
            ? 'bg-blue-600/70 hover:bg-blue-600/90 border-2 border-yellow-400/50'
            : 'bg-blue-600/70 hover:bg-blue-600/90'
        }`}
        aria-label={`Water tool - ${water}/${MAX_WATER} water available. Click to collect more water.`}
        type="button"
      >
        <span className="text-xl">💧</span>
        <div className="flex flex-col items-center">
          <span className="text-sm sm:text-base">Water</span>
          <span className={`text-xs ${isWaterLow ? 'text-yellow-300 font-bold' : 'text-white/80'}`}>
            {water}/{MAX_WATER}
          </span>
        </div>
      </button>
      
      {/* Sun Tool Button (Story 3.5: Cooldown Display, Story 3.6: Use Sun) */}
      <button
        onClick={handleSunClick}
        className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg text-white font-medium transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black min-w-[80px] sm:min-w-[100px] justify-center ${
          isSunOnCooldown
            ? 'bg-gray-600/70 cursor-not-allowed opacity-50'
            : 'bg-yellow-600/70 hover:bg-yellow-600/90'
        }`}
        aria-label={`Sun tool - ${isSunOnCooldown ? `${sunCooldown}s cooldown` : 'Ready'}`}
        type="button"
        disabled={isSunOnCooldown}
      >
        <span className="text-xl">☀️</span>
        <div className="flex flex-col items-center">
          <span className="text-sm sm:text-base">Sun</span>
          <span className={`text-xs ${isSunOnCooldown ? 'text-yellow-300 font-bold' : 'text-white/80'}`}>
            {isSunOnCooldown ? `${sunCooldown}s` : 'Ready'}
          </span>
        </div>
      </button>
      
      {/* Nutrients Tool Button (Story 3.7: Currency Display, Story 3.8: Purchase and Use) */}
      <button
        onClick={handleNutrientsClick}
        className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg text-white font-medium transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black min-w-[80px] sm:min-w-[100px] justify-center ${
          !canAffordNutrients
            ? 'bg-gray-600/70 cursor-not-allowed opacity-50'
            : 'bg-green-600/70 hover:bg-green-600/90'
        }`}
        aria-label={`Nutrients tool - ${currency} currency, ${NUTRIENTS_PRICE} price`}
        type="button"
        disabled={!canAffordNutrients}
      >
        <span className="text-xl">🌿</span>
        <div className="flex flex-col items-center">
          <span className="text-sm sm:text-base">Nutrients</span>
          <span className={`text-xs ${!canAffordNutrients ? 'text-gray-300' : 'text-white/80'}`}>
            {NUTRIENTS_PRICE} 💰
          </span>
        </div>
      </button>

      {/* Water Mini-Game Modal */}
      <WaterMiniGameModal isOpen={isWaterModalOpen} onClose={handleCloseModal} />
    </div>
  )
}

export default ToolPanel

