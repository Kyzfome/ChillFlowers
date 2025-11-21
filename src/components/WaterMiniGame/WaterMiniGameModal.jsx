import React, { useEffect, useRef, useState } from 'react'
import { useGameContext } from '../../contexts/GameContext'
import CatchTheDrops from './CatchTheDrops'
import Modal from '../Modal/Modal'
import { playSound, stopSound, SOUNDS } from '../../utils/sounds'

/**
 * WaterMiniGameModal Component
 * 
 * Modal component for water collection mini-game
 * 
 * Features:
 * - Semi-transparent backdrop overlay
 * - Centered modal content
 * - Close button (X)
 * - Close on backdrop click
 * - Pauses video when open (via isInteracting state)
 * - Mini-game structure (placeholder for Epic 4)
 * - Water usage test button (Story 3.4 - for testing)
 * 
 * Story 3.3: Modal structure and open/close functionality
 * Story 3.4: Water usage test button (for testing without mini-game)
 * Epic 4: Mini-game implementation (Catch the Drops)
 */
function WaterMiniGameModal({ isOpen, onClose }) {
  const { setIsInteracting, setWater } = useGameContext()
  const gameAreaRef = useRef(null)
  const [bucketFillLevel, setBucketFillLevel] = useState(0) // Bucket fill level (Story 4.5)
  const [bucketMaxCapacity, setBucketMaxCapacity] = useState(10) // Bucket max capacity (Story 4.5)
  const [isCompleting, setIsCompleting] = useState(false) // Completion state (Story 4.6)
  const rainAmbianceRef = useRef(null) // Rain ambiance audio reference (Story 4.7)

  // Handle bucket fill change from CatchTheDrops component (Story 4.5)
  const handleBucketFillChange = (fillLevel, maxCapacity) => {
    setBucketFillLevel(fillLevel)
    setBucketMaxCapacity(maxCapacity)
  }

  // Handle drop caught - add water immediately when drop is caught
  const handleDropCaught = () => {
    // Add 1 water for each caught drop
    setWater((prev) => Math.min(prev + 1, 10)) // Max water is 10 (from Story 3.2)
  }

  // Handle bucket full completion (Story 4.6)
  const handleBucketFull = () => {
    if (isCompleting) return // Prevent multiple completions
    
    setIsCompleting(true)
    
    // Bucket is full - water was already added per drop
    // Close modal after short delay (for visual feedback)
    setTimeout(() => {
      onClose()
      // Reset completion state for next play
      setIsCompleting(false)
      setBucketFillLevel(0) // Reset bucket for next play
    }, 1500) // 1.5 second delay for completion feedback
  }

  // Reset bucket when modal closes
  useEffect(() => {
    if (!isOpen) {
      setBucketFillLevel(0)
      setIsCompleting(false)
    }
  }, [isOpen])

  // Pause video when modal opens, resume when modal closes
  useEffect(() => {
    setIsInteracting(isOpen)
  }, [isOpen, setIsInteracting])

  // Rain ambiance audio
  useEffect(() => {
    if (!isOpen) {
      // Stop rain ambiance when modal closes
      stopSound(SOUNDS.RAIN_AMBIENCE)
      return
    }

    // Play rain ambiance when modal opens (looping, calm volume)
    const rainAudio = playSound(SOUNDS.RAIN_AMBIENCE, { 
      volume: 0.5, // Calm and meditative volume (50%)
      loop: true,
      overlap: false // Don't allow overlapping rain sounds
    })
    
    rainAmbianceRef.current = rainAudio

    // Cleanup: stop audio on unmount
    return () => {
      stopSound(SOUNDS.RAIN_AMBIENCE)
    }
  }, [isOpen])

  // Close modal logic handled by Modal component

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="💧 Catch the Drops"
      description="Click falling raindrops to collect water for your flower. Fill your bucket to earn water!"
      ariaLabel="Water collection mini-game"
      maxHeight="max-h-[90vh]"
    >

      {/* Game Area Container (Story 4.1: Structure, Story 4.2: Canvas Setup) */}
      <div className="p-6">
        <div
          ref={gameAreaRef}
          className="relative bg-gray-800 rounded-lg min-h-[400px] flex items-center justify-center border-2 border-gray-700 overflow-hidden"
        >
          {/* Canvas Component (Story 4.2, 4.5: Bucket Fill, 4.6: Completion) */}
          {isOpen && (
            <CatchTheDrops
              containerRef={gameAreaRef}
              onDropCaught={handleDropCaught}
              onBucketFillChange={handleBucketFillChange}
              onBucketFull={handleBucketFull}
            />
          )}
          
          {/* Completion Message (Story 4.6) */}
          {isCompleting && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-10 rounded-lg">
              <div className="text-center text-white">
                <p className="text-3xl font-bold mb-2">🎉 Bucket Full!</p>
                <p className="text-lg">+{bucketMaxCapacity} water collected!</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal Footer (Story 4.1, 4.5: Bucket Status) */}
      <div className="p-6 border-t border-gray-700 flex justify-between items-center">
        {/* Water Collection Status (Story 4.5) */}
        <div className="flex items-center gap-2 text-white/70 text-sm">
          <span>💧</span>
          <span>
            Water collected: {bucketFillLevel}/{bucketMaxCapacity}
            {bucketFillLevel >= bucketMaxCapacity && (
              <span className="ml-2 text-green-400 font-bold">✓ Full!</span>
            )}
          </span>
        </div>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200"
          type="button"
        >
          Close
        </button>
      </div>
    </Modal>
  )
}

export default WaterMiniGameModal

