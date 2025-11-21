import React, { useState, useEffect, useRef } from 'react'
import { useGameContext } from '../../contexts/GameContext'
import { GROWTH_STAGES, STAGE_ORDER } from '../../contexts/GameContext'

/**
 * Flower Component
 * 
 * Overlay component for flower-related UI elements
 * Note: The actual flower is displayed via video timelapse in VideoBackground component
 * This component handles overlay elements like:
 * - Progress indicator
 * - Water/sun/nutrients animation effects
 * - Growth stage indicators
 * 
 * Progress indicator implemented in Story 2.3
 * Water animation implemented in Story 3.4
 */
function Flower() {
  const { currentStage, flowerProgress, stageProgress, water, sunCooldown, currency, plantFlower } = useGameContext()
  const [waterDrops, setWaterDrops] = useState([])
  const [previousWater, setPreviousWater] = useState(water)
  const [sunRays, setSunRays] = useState([])
  const previousStageProgressRef = useRef(stageProgress)
  const previousWaterRef = useRef(water)
  const previousCurrencyRef = useRef(currency)
  const [nutrientsAnimations, setNutrientsAnimations] = useState([])

  // Detect water usage and trigger animation
  useEffect(() => {
    if (previousWater > water) {
      // Water was used - add water drop animation
      const newDrop = {
        id: Date.now(),
        x: 50 + Math.random() * 20 - 10, // Random x position around center (50%)
        y: 0,
      }
      setWaterDrops((prev) => [...prev, newDrop])
      
      // Remove drop after animation
      setTimeout(() => {
        setWaterDrops((prev) => prev.filter((drop) => drop.id !== newDrop.id))
      }, 2000)
    }
    setPreviousWater(water)
  }, [water, previousWater])

  // Detect sun usage and trigger animation (Story 3.6)
  // Since MAX_SUN_COOLDOWN is 0, we detect sun usage by checking stageProgress change
  // when water and currency haven't changed (to distinguish from water/nutrients usage)
  useEffect(() => {
    const prevStageProgress = previousStageProgressRef.current
    const prevWater = previousWaterRef.current
    const prevCurrency = previousCurrencyRef.current
    
    // If stageProgress increased but water and currency didn't change, it's sun usage
    if (stageProgress > prevStageProgress && water === prevWater && currency === prevCurrency) {
      // Sun was used - add sun rays animation
      const newRays = {
        id: Date.now(),
        x: 50, // Center x position
        y: 20, // Top position
      }
      setSunRays((prev) => [...prev, newRays])
      
      // Remove rays after animation
      setTimeout(() => {
        setSunRays((prev) => prev.filter((rays) => rays.id !== newRays.id))
      }, 1500)
    }
    
    previousStageProgressRef.current = stageProgress
    previousWaterRef.current = water
    previousCurrencyRef.current = currency
  }, [stageProgress, water, currency])

  // Detect nutrients usage and trigger animation (Story 3.8)
  useEffect(() => {
    const prevCurrency = previousCurrencyRef.current
    
    if (prevCurrency > currency) {
      // Nutrients were purchased and used - add nutrients animation
      const newNutrients = {
        id: Date.now(),
        x: 50 + Math.random() * 20 - 10, // Random x position around center (50%)
        y: 50 + Math.random() * 10 - 5, // Random y position around center (50%)
      }
      setNutrientsAnimations((prev) => [...prev, newNutrients])
      
      // Remove nutrients after animation
      setTimeout(() => {
        setNutrientsAnimations((prev) => prev.filter((nutrients) => nutrients.id !== newNutrients.id))
      }, 2000)
    }
    
    previousCurrencyRef.current = currency
  }, [currency])
  
  // Get stage name for display
  const getStageName = (stage) => {
    const names = {
      [GROWTH_STAGES.SEED]: 'Seed',
      [GROWTH_STAGES.SPROUT]: 'Sprout',
      [GROWTH_STAGES.FIRST_PETALS]: 'First Petals',
      [GROWTH_STAGES.STEM_LEAVES]: 'Stem & Leaves',
      [GROWTH_STAGES.BUD]: 'Bud',
      [GROWTH_STAGES.FULL_BLOOM]: 'Full Bloom',
    }
    return names[stage] || stage
  }

  // Calculate percentage for display
  const progressPercent = Math.round(flowerProgress * 100)

  // Check if flower is fully grown (Story 6.1)
  const isFullyGrown = currentStage === GROWTH_STAGES.FULL_BLOOM && flowerProgress >= 1.0

  // Handle plant flower button click (Story 6.1)
  const handlePlantFlower = () => {
    if (isFullyGrown) {
      const success = plantFlower()
      if (success) {
        // Visual feedback could be added here (notification, animation, etc.)
        // For now, flower will reset automatically via GameContext
      }
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-10">
      {/* Progress indicator - top center */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="bg-black/60 rounded-lg px-4 py-2 backdrop-blur-sm">
          <p className="text-white text-sm mb-1">{getStageName(currentStage)}</p>
          <div className="w-48 bg-gray-700 rounded-full h-2 mb-1">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-white/70 text-xs">{progressPercent}%</p>
        </div>
      </div>
      
      {/* Water Drop Animation (Story 3.4) */}
      {waterDrops.map((drop) => (
        <div
          key={drop.id}
          className="absolute text-4xl pointer-events-none animate-bounce"
          style={{
            left: `${drop.x}%`,
            top: `${drop.y}%`,
            animation: 'waterDrop 2s ease-out forwards',
          }}
        >
          💧
        </div>
      ))}
      
      {/* Sun Rays Animation (Story 3.6) */}
      {sunRays.map((rays) => (
        <div
          key={rays.id}
          className="absolute text-6xl pointer-events-none"
          style={{
            left: `${rays.x}%`,
            top: `${rays.y}%`,
            animation: 'sunRays 1.5s ease-out forwards',
            transform: 'translate(-50%, 0)',
          }}
        >
          ☀️
        </div>
      ))}
      
      {/* Nutrients Animation (Story 3.8) */}
      {nutrientsAnimations.map((nutrients) => (
        <div
          key={nutrients.id}
          className="absolute text-4xl pointer-events-none"
          style={{
            left: `${nutrients.x}%`,
            top: `${nutrients.y}%`,
            animation: 'nutrientsParticle 2s ease-out forwards',
            transform: 'translate(-50%, -50%)',
          }}
        >
          🌿
        </div>
      ))}
      
      {/* Overlay elements for future stories:
          - Growth stage transition effects
      */}
      
      {/* CSS Animations */}
      <style>{`
        @keyframes waterDrop {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translateY(20vh) scale(1.2);
          }
          100% {
            opacity: 0;
            transform: translateY(40vh) scale(0.8);
          }
        }
        
        @keyframes sunRays {
          0% {
            opacity: 0;
            transform: translate(-50%, -20%) scale(0.5);
          }
          30% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1.2);
          }
          70% {
            opacity: 1;
            transform: translate(-50%, 10%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, 20%) scale(0.8);
          }
        }
        
        @keyframes nutrientsParticle {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5) rotate(0deg);
          }
          30% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2) rotate(180deg);
          }
          70% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1) rotate(360deg);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3) rotate(540deg);
          }
        }
      `}</style>
    </div>
  )
}

export default Flower

