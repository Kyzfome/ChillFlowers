# Story 4.6: Mini-Game Completion and Water Collection

Status: done

## Story

As a **player**,
I want **the mini-game to complete when I catch 10 drops**,
So that **I can collect water and return to flower growing**.

## Acceptance Criteria

1. ✅ **Given** I have caught 10 drops (bucket is full)  
   **When** the bucket reaches maximum capacity  
   **Then** I should see:
   - Mini-game completes automatically
   - Modal closes automatically
   - Water is added to game resources (water += 1 or += amount)
   - Visual feedback shows water collection
   - Game state updates correctly
   - Player can continue growing flower

## Tasks / Subtasks

- [x] Detect bucket full state (AC: 1)
  - [x] Check if bucketFillLevel >= BUCKET_MAX_CAPACITY ✅
  - [x] Trigger completion logic when bucket is full (onBucketFull callback) ✅
  - [x] Prevent further drop spawning when bucket is full ✅
  
- [x] Add water to game resources (AC: 1)
  - [x] Call setWater function from GameContext ✅
  - [x] Increase water by appropriate amount (3 water units) ✅
  - [x] Update game state correctly (clamp to max 10) ✅
  
- [x] Complete mini-game and close modal (AC: 1)
  - [x] Close modal automatically when bucket is full (1.5s delay) ✅
  - [x] Stop raindrop spawning when bucket is full ✅
  - [x] Reset game state for next play (bucket fill level reset) ✅
  
- [x] Add visual feedback for completion (AC: 1)
  - [x] Show success message (🎉 Bucket Full!) ✅
  - [x] Visual feedback shows water collection (+10 water collected!) ✅
  - [x] Feedback is satisfying (overlay with backdrop blur) ✅
  
- [x] Test mini-game completion (AC: 1)
  - [x] Verify mini-game completes when bucket is full ✅
  - [x] Verify water is added to game resources ✅
  - [x] Verify modal closes automatically ✅
  - [x] Verify game state updates correctly ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for water resource state
- **Game Completion:** Automatic completion when bucket is full
- **Resource Management:** Adding water to game resources
- **Modal Management:** Closing modal on completion

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Add completion detection and water collection
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Handle completion and modal closing
- `src/contexts/GameContext.jsx` - Ensure setWater function is available

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - ensure setWater available)
│   └── components/
│       └── WaterMiniGame/
│           ├── CatchTheDrops.jsx (MODIFIED - add completion logic)
│           └── WaterMiniGameModal.jsx (MODIFIED - handle completion)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: mini-game completes, water added, modal closes
- Test bucket full state triggers completion correctly
- Verify game state updates correctly

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture specification
- Component-based structure matches React architecture
- Resource management aligns with game design

**Important Note:**
- Mini-game should complete when bucketFillLevel >= 10
- Water should be added to game resources (e.g., +1 or +3)
- Modal should close automatically on completion
- Raindrop spawning should stop when bucket is full
- Game state should reset for next play

**Dependencies:**
- Story 4.5 must be completed (Bucket Fill Visualization)
- GameContext must provide setWater function

### References

- [Source: docs/epics.md#Story-4.6] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR3.1] - Water Collection Mini-Game requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/4-6-mini-game-completion-and-water-collection.context.xml](./4-6-mini-game-completion-and-water-collection.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Bucket full detection implemented (bucketFillLevel >= BUCKET_MAX_CAPACITY)
- ✅ Completion callback added (onBucketFull) to CatchTheDrops component
- ✅ Raindrop spawning stopped when bucket is full (spawnRaindrops checks bucketFillLevel)
- ✅ Water added to game resources when bucket is full (3 water units)
- ✅ setWater function used from GameContext (clamped to max 10)
- ✅ Modal closes automatically when bucket is full (1.5 second delay)
- ✅ Completion state added (isCompleting) to prevent multiple completions
- ✅ Visual feedback added (🎉 Bucket Full! +10 water collected! overlay)
- ✅ Game state reset for next play (bucket fill level reset on close)
- ✅ useEffect dependency updated to stop spawning when bucket is full

**Note:** Story 4.6 implements mini-game completion when bucket is full (10 drops). Water is added to game resources (3 units), modal closes automatically after 1.5 seconds with completion feedback, and raindrop spawning stops when bucket is full. Game state resets for next play.

### File List

**Modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Added completion detection, onBucketFull callback, and spawn stopping when bucket is full
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Added completion handling, water collection, and visual feedback

**Created:**
- `docs/sprint-artifacts/4-6-mini-game-completion-and-water-collection.context.xml` - Story context XML

**Structure:**
- Completion detection: Checks bucketFillLevel >= BUCKET_MAX_CAPACITY
- Completion callback: onBucketFull triggers when bucket is full
- Water collection: Adds 3 water units to game resources
- Modal closing: Auto-closes after 1.5 seconds with completion feedback
- Visual feedback: Overlay with success message and water collection amount
- Spawn stopping: Raindrop spawning stops when bucket is full
- State reset: Bucket fill level resets for next play

