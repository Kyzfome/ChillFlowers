/**
 * Sound System Utility
 * 
 * Manages audio playback for game events
 * All sound files should be placed in public/sounds/ directory
 */

// Sound file paths (relative to public/)
const SOUNDS = {
  // Tool usage sounds
  WATER_USE: '/sounds/water-use.mp3',           // Soft water splashing sound
  SUN_USE: '/sounds/sun-use.mp3',               // Gentle sunlight/warmth sound
  NUTRIENTS_USE: '/sounds/nutrients-use.mp3',   // Soft sprinkle/spray sound
  
  // Mini-game sounds
  DROP_CATCH: '/sounds/drop-catch.mp3',         // Short plink/plop sound when catching a drop
  BUCKET_FULL: '/sounds/bucket-full.mp3',       // Success sound when bucket fills
  RAIN_AMBIENCE: '/sounds/rain-ambience.mp3',   // Looping rain background sound
  
  // Achievement sounds
  ACHIEVEMENT_UNLOCK: '/sounds/achievement-unlock.mp3', // Gentle chime/notification sound
  
  // Flower growth sounds
  FLOWER_PLANT: '/sounds/flower-plant.mp3',     // Pleasant planting/success sound
  
  // UI sounds
  MODAL_OPEN: '/sounds/modal-open.mp3',         // Subtle whoosh/open sound
  MODAL_CLOSE: '/sounds/modal-close.mp3',       // Subtle close sound
  BUTTON_CLICK: '/sounds/button-click.mp3',     // Soft click sound
}

// Audio pool for simultaneous playback (prevents overlapping sound issues)
const audioPool = new Map()

/**
 * Play a sound effect
 * 
 * @param {string} soundKey - Key from SOUNDS object
 * @param {object} options - Playback options
 * @param {number} options.volume - Volume (0.0 to 1.0), default: 0.5
 * @param {boolean} options.loop - Whether to loop the sound, default: false
 * @param {boolean} options.overlap - Allow overlapping sounds, default: true
 * @returns {HTMLAudioElement|null} - Audio element if successful, null otherwise
 */
export function playSound(soundKey, options = {}) {
  const {
    volume = 0.5,
    loop = false,
    overlap = true,
  } = options

  const soundPath = SOUNDS[soundKey]
  
  if (!soundPath) {
    // Check if soundKey is already a path (for backward compatibility)
    const isPath = typeof soundKey === 'string' && soundKey.startsWith('/')
    
    if (isPath) {
      console.warn(`Sound key not found, but path provided: ${soundKey}. Make sure you're using SOUNDS constants like SOUNDS.WATER_USE instead of the path.`)
      // Try to use the path directly if it's a valid path
      return playSoundByPath(soundKey, options)
    } else {
      console.warn(`Sound key not found in SOUNDS object: ${soundKey}. Available keys:`, Object.keys(SOUNDS).join(', '))
      return null
    }
  }
  
  return playSoundByPath(soundPath, options, soundKey)
}

/**
 * Internal function to play sound by path
 */
function playSoundByPath(soundPath, options = {}, soundKey = null) {
  const {
    volume = 0.5,
    loop = false,
    overlap = true,
  } = options

  // Use soundPath as key for pool if soundKey not provided
  const poolKey = soundKey || soundPath
  
  try {
    let audio
    
    // If overlap is false and sound is already playing, stop it first
    if (!overlap && audioPool.has(poolKey)) {
      const existingAudio = audioPool.get(poolKey)
      if (existingAudio && !existingAudio.paused) {
        existingAudio.pause()
        existingAudio.currentTime = 0
      }
    }

    // Create new audio element or reuse existing
    if (audioPool.has(poolKey) && !overlap) {
      audio = audioPool.get(poolKey)
    } else {
      audio = new Audio(soundPath)
      audio.volume = Math.max(0, Math.min(1, volume))
      audio.loop = loop
      
      // Handle loading errors with detailed diagnostics
      audio.addEventListener('error', (e) => {
        const error = audio.error
        let errorMessage = `Failed to load sound file: ${soundPath}`
        
        if (error) {
          switch (error.code) {
            case MediaError.MEDIA_ERR_ABORTED:
              errorMessage += ' - Loading aborted'
              break
            case MediaError.MEDIA_ERR_NETWORK:
              errorMessage += ' - Network error. Make sure the file exists at public/sounds/ and dev server is running.'
              break
            case MediaError.MEDIA_ERR_DECODE:
              errorMessage += ' - Decode error. File may be corrupted or wrong format.'
              break
            case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:
              errorMessage += ' - Format not supported. Use MP3 format.'
              break
            default:
              errorMessage += ` - Error code: ${error.code}`
          }
        }
        
        console.warn(errorMessage)
        console.warn('Full error details:', e)
        console.warn('Audio element state:', {
          src: audio.src,
          readyState: audio.readyState,
          networkState: audio.networkState
        })
        
        // Remove from pool if it fails to load
        audioPool.delete(poolKey)
      })
      
      // Clean up when sound finishes (if not looping)
      if (!loop) {
        audio.addEventListener('ended', () => {
          audioPool.delete(poolKey)
        })
      }
      
      audioPool.set(poolKey, audio)
    }

    // Reset and play
    if (audio.readyState >= 2) { // HAVE_CURRENT_DATA
      audio.currentTime = 0
      audio.play().catch((error) => {
        // Silently handle autoplay restrictions
        console.debug(`Could not play sound ${soundPath}:`, error.message)
      })
    } else {
      // Wait for audio to load
      const handleCanPlay = () => {
        audio.currentTime = 0
        audio.play().catch((error) => {
          console.debug(`Could not play sound ${soundPath}:`, error.message)
        })
      }
      
      audio.addEventListener('canplay', handleCanPlay, { once: true })
      audio.addEventListener('error', () => {
        console.warn(`Sound file not found or cannot be loaded: ${soundPath}. Make sure the file exists in public/sounds/ directory.`)
      }, { once: true })
      
      audio.load()
    }

    return audio
  } catch (error) {
    console.warn(`Error playing sound ${soundPath}:`, error)
    return null
  }
}

/**
 * Stop a playing sound
 * 
 * @param {string} soundKey - Key from SOUNDS object
 */
export function stopSound(soundKey) {
  if (audioPool.has(soundKey)) {
    const audio = audioPool.get(soundKey)
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
  }
}

/**
 * Set volume for a specific sound type
 * 
 * @param {string} soundKey - Key from SOUNDS object
 * @param {number} volume - Volume (0.0 to 1.0)
 */
export function setSoundVolume(soundKey, volume) {
  if (audioPool.has(soundKey)) {
    const audio = audioPool.get(soundKey)
    if (audio) {
      audio.volume = Math.max(0, Math.min(1, volume))
    }
  }
}

/**
 * Stop all playing sounds
 */
export function stopAllSounds() {
  audioPool.forEach((audio) => {
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
  })
  audioPool.clear()
}

// Export sound keys for use in components
export { SOUNDS }

