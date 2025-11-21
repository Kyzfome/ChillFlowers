import React, { useRef, useEffect, useState } from 'react'
import { playSound, SOUNDS } from '../../utils/sounds'

/**
 * CatchTheDrops Component
 * 
 * Canvas-based mini-game component for "Catch the Drops" game
 * 
 * Features:
 * - HTML5 Canvas for 60fps rendering
 * - Responsive canvas that adapts to container size
 * - Maintains aspect ratio (16:9)
 * - Render loop with requestAnimationFrame
 * - Ready for drops and bucket rendering (Story 4.3, 4.5)
 * 
 * Story 4.2: Canvas setup with responsive dimensions and render loop
 * Story 4.3: Falling raindrops rendering
 * Story 4.4: Click to catch drops
 * Story 4.5: Bucket fill visualization
 */
// Raindrop data structure
const createRaindrop = (canvasWidth) => ({
  id: Date.now() + Math.random(), // Unique ID
  x: Math.random() * canvasWidth, // Random horizontal position
  y: 0, // Start at top
  radius: 8 + Math.random() * 5, // Radius: 8-13px (larger, more visible)
  speed: 1.2 + Math.random() * 0.8, // Speed: 1.2-2.0 px/frame (slower, more meditative pace)
})

// Bucket configuration
const BUCKET_MAX_CAPACITY = 10 // Maximum drops to fill bucket

function CatchTheDrops({ containerRef, onDropCaught, onBucketFillChange, onBucketFull }) {
  const canvasRef = useRef(null)
  const animationFrameRef = useRef(null)
  const spawnIntervalRef = useRef(null)
  const [raindrops, setRaindrops] = useState([])
  const [caughtCount, setCaughtCount] = useState(0) // Track caught drops (Story 4.4)
  const [particles, setParticles] = useState([]) // Visual feedback particles (Story 4.4)
  const [bucketFillLevel, setBucketFillLevel] = useState(0) // Bucket fill level (0-10) (Story 4.5)

  // Aspect ratio: 16:9 (for game area)
  const ASPECT_RATIO = 16 / 9

  // Set up canvas and handle resize
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const container = containerRef?.current || canvas.parentElement
    if (!container) return

    // Function to update canvas size
    const updateCanvasSize = () => {
      const containerRect = container.getBoundingClientRect()
      const containerWidth = containerRect.width
      const containerHeight = containerRect.height

      // Calculate canvas size maintaining aspect ratio
      let canvasWidth = containerWidth
      let canvasHeight = containerWidth / ASPECT_RATIO

      // If height exceeds container, fit to height instead
      if (canvasHeight > containerHeight) {
        canvasHeight = containerHeight
        canvasWidth = containerHeight * ASPECT_RATIO
      }

      // Set canvas display size (CSS)
      canvas.style.width = `${canvasWidth}px`
      canvas.style.height = `${canvasHeight}px`

      // Set canvas internal resolution (for sharp rendering on high-DPI displays)
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvasWidth * dpr
      canvas.height = canvasHeight * dpr

      // Scale context for high-DPI displays
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.scale(dpr, dpr)
      }
    }

    // Initial size update
    updateCanvasSize()

    // Handle window resize
    const handleResize = () => {
      updateCanvasSize()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [containerRef])

  // Raindrop spawning and movement system (Story 4.3)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Get canvas display dimensions
    const getCanvasDimensions = () => {
      const displayWidth = parseInt(canvas.style.width) || canvas.width / (window.devicePixelRatio || 1)
      const displayHeight = parseInt(canvas.style.height) || canvas.height / (window.devicePixelRatio || 1)
      return { displayWidth, displayHeight }
    }

    // Spawn raindrops periodically (2-3 drops every 1.5-2.5 seconds) (Story 4.6: Stop when full)
    const spawnRaindrops = () => {
      // Don't spawn if bucket is full (Story 4.6)
      if (bucketFillLevel >= BUCKET_MAX_CAPACITY) {
        return
      }
      
      const { displayWidth } = getCanvasDimensions()
      if (!displayWidth) return

      // Spawn 2-3 raindrops
      const numDrops = 2 + Math.floor(Math.random() * 2) // 2 or 3 drops
      const newDrops = []
      
      for (let i = 0; i < numDrops; i++) {
        newDrops.push(createRaindrop(displayWidth))
      }

      setRaindrops((prev) => [...prev, ...newDrops])
    }

    // Update raindrop positions and remove off-screen drops
    const updateRaindrops = () => {
      const { displayHeight } = getCanvasDimensions()
      if (!displayHeight) return

      setRaindrops((prevDrops) => {
        return prevDrops
          .map((drop) => ({
            ...drop,
            y: drop.y + drop.speed, // Move raindrop down
          }))
          .filter((drop) => drop.y < displayHeight + drop.radius * 2) // Remove drops off screen
      })
    }

    // Initial spawn
    spawnRaindrops()

    // Spawn raindrops every 1.5-2.5 seconds (meditative pace)
    const spawnInterval = setInterval(() => {
      spawnRaindrops()
    }, 1500 + Math.random() * 1000) // 1.5-2.5 seconds

    spawnIntervalRef.current = spawnInterval

    // Update raindrop positions at 60fps (every frame)
    const updateInterval = setInterval(() => {
      updateRaindrops()
      
      // Update particles for visual feedback (Story 4.4)
      setParticles((prevParticles) => {
        return prevParticles
          .map((particle) => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            life: particle.life - 0.02, // Fade out
          }))
          .filter((particle) => particle.life > 0) // Remove faded particles
      })
    }, 1000 / 60) // ~16.67ms for 60fps

    // Cleanup: clear intervals on unmount
    return () => {
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current)
      }
      clearInterval(updateInterval)
    }
  }, [bucketFillLevel]) // Depend on bucketFillLevel to stop spawning when full (Story 4.6)

  // Render loop with requestAnimationFrame (60fps) - Story 4.3: Raindrop rendering
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Get canvas display dimensions
    const getCanvasDimensions = () => {
      const displayWidth = parseInt(canvas.style.width) || canvas.width / (window.devicePixelRatio || 1)
      const displayHeight = parseInt(canvas.style.height) || canvas.height / (window.devicePixelRatio || 1)
      return { displayWidth, displayHeight }
    }

    // Render function
    const render = () => {
      const { displayWidth, displayHeight } = getCanvasDimensions()

      // Clear canvas before each frame
      ctx.clearRect(0, 0, displayWidth, displayHeight)

      // Background (dark blue-gray for game area)
      ctx.fillStyle = '#1e293b' // slate-800
      ctx.fillRect(0, 0, displayWidth, displayHeight)

      // Render raindrops (Story 4.3)
      raindrops.forEach((drop) => {
        // Draw raindrop (circle with blue/cyan color)
        ctx.beginPath()
        ctx.arc(drop.x, drop.y, drop.radius, 0, Math.PI * 2)
        
        // Blue/cyan color with slight transparency for visual appeal
        ctx.fillStyle = `rgba(59, 130, 246, 0.8)` // blue-500 with transparency
        ctx.fill()
        
        // Add subtle glow effect (inner highlight)
        ctx.beginPath()
        ctx.arc(drop.x - drop.radius * 0.3, drop.y - drop.radius * 0.3, drop.radius * 0.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(147, 197, 253, 0.6)` // blue-300 with transparency
        ctx.fill()
      })

      // Render particles for visual feedback (Story 4.4)
      particles.forEach((particle) => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(147, 197, 253, ${particle.life})` // blue-300 with fade
        ctx.fill()
      })

      // Render bucket at bottom of canvas (Story 4.5)
      const bucketWidth = displayWidth * 0.15 // 15% of canvas width
      const bucketHeight = displayHeight * 0.25 // 25% of canvas height
      const bucketX = displayWidth / 2 - bucketWidth / 2 // Center horizontally
      const bucketY = displayHeight - bucketHeight - 20 // 20px from bottom
      const bucketCornerRadius = 8 // Rounded corners
      
      // Draw bucket outline
      ctx.strokeStyle = '#94a3b8' // slate-400
      ctx.lineWidth = 3
      ctx.beginPath()
      // Bucket shape: rounded rectangle with slight trapezoid top
      ctx.moveTo(bucketX + bucketCornerRadius, bucketY)
      ctx.lineTo(bucketX + bucketWidth - bucketCornerRadius, bucketY)
      ctx.quadraticCurveTo(bucketX + bucketWidth, bucketY, bucketX + bucketWidth, bucketY + bucketCornerRadius)
      ctx.lineTo(bucketX + bucketWidth - 10, bucketY + bucketHeight - bucketCornerRadius)
      ctx.quadraticCurveTo(bucketX + bucketWidth - 10, bucketY + bucketHeight, bucketX + bucketWidth - 10 - bucketCornerRadius, bucketY + bucketHeight)
      ctx.lineTo(bucketX + 10 + bucketCornerRadius, bucketY + bucketHeight)
      ctx.quadraticCurveTo(bucketX + 10, bucketY + bucketHeight, bucketX + 10, bucketY + bucketHeight - bucketCornerRadius)
      ctx.lineTo(bucketX, bucketY + bucketCornerRadius)
      ctx.quadraticCurveTo(bucketX, bucketY, bucketX + bucketCornerRadius, bucketY)
      ctx.closePath()
      ctx.stroke()
      
      // Draw water level inside bucket (fills from bottom)
      const waterHeight = (bucketFillLevel / BUCKET_MAX_CAPACITY) * (bucketHeight - 10) // 10px padding
      const waterY = bucketY + bucketHeight - 10 - waterHeight // Fill from bottom
      
      if (waterHeight > 0) {
        ctx.fillStyle = `rgba(59, 130, 246, 0.7)` // blue-500 with transparency
        ctx.beginPath()
        ctx.moveTo(bucketX + 10, bucketY + bucketHeight - 10)
        ctx.lineTo(bucketX + bucketWidth - 10, bucketY + bucketHeight - 10)
        ctx.lineTo(bucketX + bucketWidth - 10 - (waterHeight / bucketHeight) * 10, waterY)
        ctx.lineTo(bucketX + 10 + (waterHeight / bucketHeight) * 10, waterY)
        ctx.closePath()
        ctx.fill()
        
        // Add subtle water surface line
        ctx.strokeStyle = `rgba(147, 197, 253, 0.8)` // blue-300
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(bucketX + 10 + (waterHeight / bucketHeight) * 10, waterY)
        ctx.lineTo(bucketX + bucketWidth - 10 - (waterHeight / bucketHeight) * 10, waterY)
        ctx.stroke()
      }
      
      // Draw bucket full indicator (Story 4.5)
      if (bucketFillLevel >= BUCKET_MAX_CAPACITY) {
        ctx.fillStyle = '#10b981' // green-500
        ctx.font = 'bold 16px sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('✓ Full!', bucketX + bucketWidth / 2, bucketY - 25)
      }
      
      // Draw bucket fill level text (current/max)
      ctx.fillStyle = '#e2e8f0' // slate-200
      ctx.font = '14px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(`${bucketFillLevel}/${BUCKET_MAX_CAPACITY}`, bucketX + bucketWidth / 2, bucketY + bucketHeight + 15)

      // Continue render loop
      animationFrameRef.current = requestAnimationFrame(render)
    }

    // Start render loop
    animationFrameRef.current = requestAnimationFrame(render)

    // Cleanup: stop render loop on unmount
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [raindrops, particles, bucketFillLevel])

  // Click handler for catching raindrops (Story 4.4)
  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Get canvas bounding rectangle
    const rect = canvas.getBoundingClientRect()
    
    // Get canvas display dimensions (CSS size)
    const displayWidth = parseInt(canvas.style.width) || canvas.width / (window.devicePixelRatio || 1)
    const displayHeight = parseInt(canvas.style.height) || canvas.height / (window.devicePixelRatio || 1)
    
    // Calculate click position in canvas coordinates (account for DPR scaling)
    // The canvas might be scaled for high-DPI, but our coordinates are in display pixels
    const scaleX = displayWidth / rect.width
    const scaleY = displayHeight / rect.height
    const clickX = (e.clientX - rect.left) * scaleX
    const clickY = (e.clientY - rect.top) * scaleY

    // Find clicked raindrop (hit detection)
    setRaindrops((prevDrops) => {
      // Find all raindrops that are clicked (within radius)
      const clickedDrops = prevDrops
        .map((drop) => {
          // Calculate distance from click to raindrop center
          const distance = Math.sqrt(
            Math.pow(clickX - drop.x, 2) + Math.pow(clickY - drop.y, 2)
          )
          
          return { drop, distance }
        })
        .filter(({ distance }) => distance <= 20) // Larger hit area (max radius is 13, so 20 gives some tolerance)
        .sort((a, b) => a.distance - b.distance) // Sort by distance (nearest first)

      // If a raindrop was clicked
      if (clickedDrops.length > 0) {
        const caughtDrop = clickedDrops[0].drop // Get nearest raindrop
        
        // Play drop catch sound
        playSound(SOUNDS.DROP_CATCH, { volume: 0.4 })
        
        // Add visual feedback particles (Story 4.4)
        const newParticles = []
        for (let i = 0; i < 8; i++) {
          const angle = (Math.PI * 2 * i) / 8
          const speed = 2 + Math.random() * 2
          newParticles.push({
            id: Date.now() + i,
            x: caughtDrop.x,
            y: caughtDrop.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1.0, // Fade out over time
          })
        }
        setParticles((prev) => [...prev, ...newParticles])
        
        // Remove caught raindrop from array
        const remainingDrops = prevDrops.filter((drop) => drop.id !== caughtDrop.id)
        
        // Update caught count
        setCaughtCount((prev) => prev + 1)
        
        // Update bucket fill level and notify parent (Story 4.5, 4.6: Completion)
        setBucketFillLevel((prev) => {
          const newLevel = Math.min(prev + 1, BUCKET_MAX_CAPACITY) // Clamp to max capacity
          
          // Notify parent component of bucket fill change immediately
          if (onBucketFillChange) {
            onBucketFillChange(newLevel, BUCKET_MAX_CAPACITY)
          }
          
          // Callback for parent component (Story 4.4: drop caught) - add water to game
          if (onDropCaught) {
            onDropCaught(caughtDrop)
          }
          
          // Check if bucket is full (Story 4.6)
          if (newLevel >= BUCKET_MAX_CAPACITY && onBucketFull) {
            // Play bucket full sound
            playSound(SOUNDS.BUCKET_FULL, { volume: 0.6 })
            // Use setTimeout to ensure callbacks are processed first
            setTimeout(() => {
              onBucketFull()
            }, 50)
          }
          
          return newLevel
        })
        
        return remainingDrops
      }
      
      // No raindrop was clicked
      return prevDrops
    })
  }

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-pointer"
      style={{
        display: 'block',
        maxWidth: '100%',
        maxHeight: '100%',
      }}
      onClick={handleCanvasClick}
      aria-label="Catch the Drops mini-game canvas. Click on falling raindrops to catch them."
    />
  )
}

export default CatchTheDrops

