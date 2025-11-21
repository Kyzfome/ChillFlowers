import React from 'react'
import { useGameContext } from '../../contexts/GameContext'
import Pot from './Pot'

/**
 * GardenView Component
 * 
 * Garden view component displaying collection of planted flowers
 * 
 * Features:
 * - Grid layout showing pots with grown flowers
 * - Each pot displays a flower from garden collection
 * - Pots arranged in rows and columns
 * - Empty state when no flowers
 * - Smooth transitions
 * 
 * Story 6.2: Garden view component
 */
function GardenView() {
  const { garden } = useGameContext()

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-green-800 to-green-900 p-8">
      {/* Garden Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">🌿 My Garden</h1>
        <p className="text-green-200 text-lg">
          {garden.length === 0 
            ? "No flowers yet. Start growing to fill your garden!" 
            : `You have ${garden.length} ${garden.length === 1 ? 'flower' : 'flowers'} in your garden.`}
        </p>
      </div>

      {/* Garden Grid */}
      {garden.length > 0 ? (
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {garden.map((flower) => (
              <Pot key={flower.id} flower={flower} />
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto flex items-center justify-center h-64">
          <div className="text-center text-white/50">
            <p className="text-6xl mb-4">🌱</p>
            <p className="text-xl">Your garden is empty</p>
            <p className="text-sm mt-2">Grow flowers to full bloom to add them to your garden!</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default GardenView


