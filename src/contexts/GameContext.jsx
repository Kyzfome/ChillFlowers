import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { initializeAchievements, checkAchievements } from '../utils/achievements'
import { playSound, SOUNDS } from '../utils/sounds'

/**
 * Growth Stage Constants
 * 
 * Five stages of flower growth:
 * 0: seed (seed/sprout from ground)
 * 1: sprout (first growth)
 * 2: firstPetals (first petals appear)
 * 3: stemLeaves (stem and leaves growth)
 * 4: bud (bud formation)
 * 5: fullBloom (full bloom - complete)
 */
export const GROWTH_STAGES = {
  SEED: 'seed',
  SPROUT: 'sprout',
  FIRST_PETALS: 'firstPetals',
  STEM_LEAVES: 'stemLeaves',
  BUD: 'bud',
  FULL_BLOOM: 'fullBloom',
}

export const STAGE_ORDER = [
  GROWTH_STAGES.SEED,
  GROWTH_STAGES.SPROUT,
  GROWTH_STAGES.FIRST_PETALS,
  GROWTH_STAGES.STEM_LEAVES,
  GROWTH_STAGES.BUD,
  GROWTH_STAGES.FULL_BLOOM,
]

/**
 * GameContext
 * 
 * React Context for global game state management
 * Manages flower growth stages, progress, and game state
 */

// Create context with default values
const GameContext = createContext({
  // Growth stages
  currentStage: GROWTH_STAGES.SEED,
  flowerProgress: 0, // 0.0 to 1.0
  stageProgress: 0, // 0.0 to 1.0 within current stage
  
  // Game resources
  currency: 0,
  water: 0,
  sunCooldown: 0,
  
  // Video control
  isInteracting: false, // Video pauses when true, resumes when false
  setIsInteracting: () => {},
  
  // Actions
  setCurrentStage: () => {},
  setFlowerProgress: () => {},
  setStageProgress: () => {},
  advanceGrowth: () => {},
  useWater: () => {},
  useSun: () => {},
  useNutrients: () => {},
  
  // Additional state will be added in future stories
})

/**
 * GameProvider Component
 * 
 * Provides game state to all child components
 */
// Maximum cooldown for Sun tool (in seconds)
const MAX_SUN_COOLDOWN = 20

// List of flower videos (cycles through them)
const FLOWER_VIDEOS = [
  '/videos/flower-timelapse.mp4',
  '/videos/flower-timelapse-2.mp4',
  '/videos/flower-timelapse-3.mp4',
]

// Helper function to create default game state (Story 7.1, 7.2)
function getDefaultGameState() {
  return {
    currentStage: GROWTH_STAGES.SEED,
    stageProgress: 0,
    currency: 0,
    water: 0,
    sunCooldown: 0,
    achievements: initializeAchievements(),
    totalFlowersGrown: 0,
    garden: [],
    viewMode: 'growing',
    previousStage: GROWTH_STAGES.SEED,
    currentVideoIndex: 0, // Current video index (0, 1, or 2)
  }
}

export function GameProvider({ children }) {
  // Always start with default state (no localStorage loading)
  const defaultState = getDefaultGameState()
  
  const [currentStage, setCurrentStage] = useState(defaultState.currentStage)
  const [stageProgress, setStageProgress] = useState(defaultState.stageProgress)
  const [currency, setCurrency] = useState(defaultState.currency)
  const [water, setWater] = useState(defaultState.water)
  const [sunCooldown, setSunCooldown] = useState(defaultState.sunCooldown)
  const [isInteracting, setIsInteracting] = useState(false) // Video pauses when true (don't persist)
  const [previousStage, setPreviousStage] = useState(defaultState.previousStage) // Track stage changes for currency (Story 5.1)
  const [achievements, setAchievements] = useState(() => defaultState.achievements) // Achievement system (Story 5.3)
  const [totalFlowersGrown, setTotalFlowersGrown] = useState(defaultState.totalFlowersGrown) // Total flowers grown (for achievements, Story 5.3)
  const [newlyUnlockedAchievements, setNewlyUnlockedAchievements] = useState([]) // Newly unlocked achievements for notifications (Story 5.5) (don't persist)
  const [garden, setGarden] = useState(defaultState.garden) // Garden collection of planted flowers (Story 6.1)
  const [viewMode, setViewMode] = useState(defaultState.viewMode) // View mode: 'growing' or 'garden' (Story 6.4)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(defaultState.currentVideoIndex) // Current video index (0, 1, or 2)
  const previousAchievementsRef = useRef(achievements) // Track previous achievements for detection (Story 5.5)
  const videoRefForScreenshot = useRef(null) // Reference to video element for screenshots

  // Countdown timer for Sun cooldown (Story 3.5)
  useEffect(() => {
    if (sunCooldown <= 0) return

    const timer = setInterval(() => {
      setSunCooldown((prev) => {
        if (prev <= 1) {
          return 0 // Cooldown finished
        }
        return prev - 1 // Decrease cooldown by 1 second
      })
    }, 1000) // Update every second

    return () => {
      clearInterval(timer)
    }
  }, [sunCooldown])

  // Calculate total flower progress (0.0 to 1.0)
  // Progress = (currentStageIndex / totalStages) + (stageProgress / totalStages)
  const totalStages = STAGE_ORDER.length - 1 // 5 stages (0-5 = 6 stages, but we use 0-4 as progress)
  const currentStageIndex = STAGE_ORDER.indexOf(currentStage)
  const flowerProgress = Math.min(1.0, (currentStageIndex / totalStages) + (stageProgress / totalStages))

  // Advance growth (will be called when tools are used) (Story 5.1: Currency earning)
  // amount is percentage of total progress (0.0 to 1.0), e.g., 0.1 = 10% of total progress
  const advanceGrowth = useCallback((amount = 0.1) => {
    // Convert total progress amount to stage progress amount
    // Since stageProgress is divided by totalStages in flowerProgress calculation,
    // we need to multiply by totalStages to get the correct stage progress increment
    const totalStagesForCalc = STAGE_ORDER.length - 1
    const stageProgressAmount = amount * totalStagesForCalc // 0.1 * 5 = 0.5 for 10% total
    
    setStageProgress((prevStageProgress) => {
      let newProgress = prevStageProgress + stageProgressAmount
      let remainingProgress = newProgress
      let currentStageForCalc = currentStage
      let totalCurrencyAward = 0
      
      // Handle stage transitions (may advance multiple stages if amount is large)
      while (remainingProgress >= 1.0) {
        const currentIndex = STAGE_ORDER.indexOf(currentStageForCalc)
        if (currentIndex < STAGE_ORDER.length - 1) {
          // Advance to next stage
          const nextStage = STAGE_ORDER[currentIndex + 1]
          currentStageForCalc = nextStage
          remainingProgress -= 1.0
          
          // Award currency when advancing to new stage (Story 5.1)
          // Award more currency for later stages
          const currencyAward = (currentIndex + 1) * 2 // 2, 4, 6, 8, 10 currency per stage
          totalCurrencyAward += currencyAward
        } else {
          // Already at final stage, cap progress at 1.0
          remainingProgress = 1.0
          break
        }
      }
      
      // Update stage if advanced (use setTimeout to avoid nested state updates)
      if (currentStageForCalc !== currentStage) {
        setTimeout(() => {
          setCurrentStage(currentStageForCalc)
        }, 0)
      }
      
      // Award currency if any stages were advanced (use setTimeout to avoid nested state updates)
      if (totalCurrencyAward > 0) {
        setTimeout(() => {
          setCurrency((prevCurrency) => prevCurrency + totalCurrencyAward)
        }, 0)
      }
      
      // Return remaining progress (clamped to 1.0)
      return Math.min(1.0, remainingProgress)
    })
  }, [currentStage])
  
  // Track stage changes for currency earning (Story 5.1)
  useEffect(() => {
    if (previousStage !== currentStage) {
      // Stage changed - currency already awarded in advanceGrowth
      setPreviousStage(currentStage)
    }
  }, [currentStage, previousStage])

  // Check achievements when game state changes (Story 5.3, 5.5: Notifications)
  useEffect(() => {
    const gameState = {
      currentStage,
      flowerProgress,
      stageProgress,
      currency,
      water,
      sunCooldown,
      totalFlowersGrown,
      achievements,
    }
    
    const newlyUnlocked = checkAchievements(gameState, achievements)
    
    if (newlyUnlocked.length > 0) {
      // Update achievements with newly unlocked ones
      setAchievements((prev) => {
        const updated = prev.map((achievement) => {
          const newlyUnlockedAchievement = newlyUnlocked.find((a) => a.id === achievement.id)
          if (newlyUnlockedAchievement) {
            return newlyUnlockedAchievement
          }
          return achievement
        })
        return updated
      })
      
      // Track newly unlocked achievements for notifications (Story 5.5)
      setNewlyUnlockedAchievements((prev) => [...prev, ...newlyUnlocked])
    }
  }, [currentStage, flowerProgress, currency, totalFlowersGrown, achievements])

  // Use water on flower (Story 3.4)
  // Updated: Water gives 10% progress (0.1)
  const useWater = useCallback(() => {
    if (water > 0) {
      // Decrease water by 1
      setWater((prev) => Math.max(0, prev - 1))
      // Advance flower growth by 10% (0.1)
      advanceGrowth(0.1)
      return true // Water was used successfully
    }
    return false // Water not available
  }, [water, advanceGrowth])

  // Use sun on flower (Story 3.6)
  // Updated: Sun gives 10% progress (0.1)
  const useSun = useCallback(() => {
    if (sunCooldown === 0) {
      // Reset cooldown to max
      setSunCooldown(MAX_SUN_COOLDOWN)
      // Advance flower growth by 10% (0.1)
      advanceGrowth(0.1)
      return true // Sun was used successfully
    }
    return false // Sun on cooldown
  }, [sunCooldown, advanceGrowth])

  // Use nutrients on flower (Story 3.8)
  // Updated: Nutrients give 20% progress (0.2)
  // Price constant should be passed as parameter or imported
  const useNutrients = useCallback((price = 10) => {
    // Check if we have enough currency (use current value from state)
    if (currency >= price) {
      // Decrease currency by price (functional update ensures atomic operation)
      setCurrency(currency - price)
      // Advance flower growth by 20% (0.2)
      advanceGrowth(0.2)
      return true // Nutrients were used successfully
    }
    return false // Insufficient currency
  }, [currency, advanceGrowth])

  // Function to capture screenshot from video element
  const captureVideoScreenshot = useCallback((videoElement) => {
    if (!videoElement || !videoElement.videoWidth || !videoElement.videoHeight) {
      return null
    }

    try {
      // Create canvas to capture video frame
      const canvas = document.createElement('canvas')
      canvas.width = videoElement.videoWidth
      canvas.height = videoElement.videoHeight

      const ctx = canvas.getContext('2d')
      if (!ctx) return null

      // Draw current video frame to canvas
      ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height)

      // Convert canvas to base64 image
      const screenshotDataUrl = canvas.toDataURL('image/png')
      return screenshotDataUrl
    } catch (error) {
      console.warn('Failed to capture video screenshot:', error)
      return null
    }
  }, [])

  // Plant flower in garden (Story 6.1)
  // Updated: Captures screenshot from video and cycles through videos
  const plantFlower = useCallback(() => {
    // Check if flower is fully grown (FULL_BLOOM stage and progress >= 1.0)
    if (currentStage !== GROWTH_STAGES.FULL_BLOOM || flowerProgress < 1.0) {
      return false // Flower is not fully grown
    }

    // Capture screenshot from video (if video element is available)
    let screenshot = null
    if (videoRefForScreenshot.current) {
      screenshot = captureVideoScreenshot(videoRefForScreenshot.current)
    }

    // Create flower metadata with screenshot
    const flowerData = {
      id: Date.now(), // Unique ID
      stage: currentStage, // Stage reached (FULL_BLOOM)
      datePlanted: Date.now(), // Timestamp when planted
      progress: flowerProgress, // Final progress (should be 1.0)
      videoIndex: currentVideoIndex, // Which video was used
      screenshot: screenshot, // Base64 screenshot of the flower at full bloom
    }

    // Add flower to garden collection
    setGarden((prev) => [...prev, flowerData])

    // Award currency for planting (50 currency for completing a flower)
    const currencyAward = 50
    setCurrency((prev) => prev + currencyAward)

    // Update total flowers grown (for achievements)
    setTotalFlowersGrown((prev) => prev + 1)

    // Play flower plant sound
    playSound(SOUNDS.FLOWER_PLANT, { volume: 0.7 })

    // Cycle to next video (0 -> 1 -> 2 -> 0)
    const nextVideoIndex = (currentVideoIndex + 1) % FLOWER_VIDEOS.length
    setCurrentVideoIndex(nextVideoIndex)

    // Reset current flower to SEED stage
    setCurrentStage(GROWTH_STAGES.SEED)
    setStageProgress(0)

    return true // Flower was planted successfully
  }, [currentStage, flowerProgress, currentVideoIndex, captureVideoScreenshot])

  // Auto-plant flower when fully grown (100% progress)
  useEffect(() => {
    if (currentStage === GROWTH_STAGES.FULL_BLOOM && flowerProgress >= 1.0) {
      // Small delay to ensure video is at the end frame
      const timeout = setTimeout(() => {
        plantFlower()
      }, 500) // Wait 500ms for video to reach end frame
      
      return () => clearTimeout(timeout)
    }
  }, [currentStage, flowerProgress, plantFlower])


  const value = {
    // Growth stages
    currentStage,
    flowerProgress: Math.min(1.0, flowerProgress), // Clamp to 1.0
    stageProgress,
    
    // Game resources
    currency,
    water,
    sunCooldown,
    
    // Achievements (Story 5.3, 5.5)
    achievements,
    totalFlowersGrown,
    newlyUnlockedAchievements,
    setNewlyUnlockedAchievements, // Clear notifications after display
    
    // Garden collection (Story 6.1, 6.4)
    garden,
    plantFlower,
    viewMode, // Current view mode (Story 6.4)
    setViewMode, // Switch view mode (Story 6.4)
    
    // Video control
    isInteracting,
    setIsInteracting,
    currentVideoIndex, // Current video index (0, 1, or 2)
    currentVideoPath: FLOWER_VIDEOS[currentVideoIndex], // Current video path
    setVideoRefForScreenshot: (ref) => { videoRefForScreenshot.current = ref }, // Set video ref for screenshots
    
    // Actions
    setCurrentStage,
    setFlowerProgress: (progress) => {
      // Calculate stage and stage progress from total progress
      const totalStages = STAGE_ORDER.length - 1
      const stageIndex = Math.floor(progress * totalStages)
      const stage = STAGE_ORDER[Math.min(stageIndex, STAGE_ORDER.length - 1)]
      const stageProg = (progress * totalStages) % 1
      
      setCurrentStage(stage)
      setStageProgress(stageProg)
    },
    setStageProgress,
    advanceGrowth,
    useWater,
    useSun,
    useNutrients,
    
    // Setters for resources (will be used in future stories)
    setCurrency,
    setWater,
    setSunCooldown,
  }

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  )
}

/**
 * useGameContext Hook
 * 
 * Hook to access game context
 */
export function useGameContext() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGameContext must be used within GameProvider')
  }
  return context
}

