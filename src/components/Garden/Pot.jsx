import React from 'react'

/**
 * Pot Component
 * 
 * Individual pot component displaying a planted flower
 * 
 * Features:
 * - Pot visualization (container)
 * - Flower icon/emoji in pot
 * - Date planted (optional)
 * - Hover effects
 * - Styled consistently with garden theme
 * 
 * Story 6.3: Garden pot component
 */
function Pot({ flower }) {
  const datePlanted = flower.datePlanted ? new Date(flower.datePlanted).toLocaleDateString() : null

  return (
    <div className="bg-gradient-to-b from-amber-900/80 to-amber-800/80 rounded-lg p-4 border-2 border-amber-700/50 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
      {/* Pot Container */}
      <div className="bg-gradient-to-b from-amber-700/90 to-amber-900/90 rounded-t-lg p-3 border-2 border-amber-600/50">
        {/* Flower Display */}
        <div className="flex items-center justify-center h-32 bg-black/20 rounded-lg mb-2 overflow-hidden">
          {flower.screenshot ? (
            <img 
              src={flower.screenshot} 
              alt="Full bloom flower" 
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-6xl">🌺</span>
          )}
        </div>
        
        {/* Flower Info */}
        <div className="text-center">
          <p className="text-white font-semibold text-sm mb-1">Full Bloom</p>
          {datePlanted && (
            <p className="text-amber-200 text-xs opacity-75">Planted: {datePlanted}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Pot


