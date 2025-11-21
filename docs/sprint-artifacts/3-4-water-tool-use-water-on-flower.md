# Story 3.4: Water Tool - Use Water on Flower

Status: done

## Story

As a **player**,
I want **to use water on the flower to help it grow**,
So that **I can actively participate in the flower growth process**.

## Acceptance Criteria

1. ✅ **Given** I have water available (water > 0)  
   **When** I use the Water tool on the flower  
   **Then** I should see:
   - Water amount decreases by 1
   - Flower growth advances (advanceGrowth function)
   - Visual feedback shows water being used (animation/indicator)
   - Video position syncs with new growth progress
   - Flower progress updates

## Tasks / Subtasks

- [x] Add water usage function to GameContext (AC: 1)
  - [x] Create useWater function in GameContext ✅
  - [x] Decrease water amount by 1 ✅
  - [x] Call advanceGrowth function when water is used ✅
  - [x] Prevent water usage when water is 0 ✅
  
- [x] Connect Water tool button to water usage (AC: 1)
  - [x] Add useWater function call to modal (test button) ✅
  - [x] Handle water usage from modal (after mini-game in Epic 4) ✅
  - [x] Update water display after usage ✅
  
- [x] Add visual feedback for water usage (AC: 1)
  - [x] Add water drop animation on Flower component ✅
  - [x] Show visual indicator when water is used ✅
  - [x] Ensure animation is visible over video ✅
  
- [x] Test water usage functionality (AC: 1)
  - [x] Verify water amount decreases when used ✅
  - [x] Verify flower growth advances when water is used ✅
  - [x] Verify visual feedback shows water usage ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for water state and growth functions
- **Growth System:** advanceGrowth function from Story 2.3
- **Visual Feedback:** Animation overlay on Flower component
- **Data Flow:** GameContext → ToolPanel → Water Usage → Growth Advancement

### Source Tree Components to Touch

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add useWater function
- `src/components/ToolPanel/ToolPanel.jsx` - Connect water usage to button
- `src/components/Flower/Flower.jsx` - Add water drop animation
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Add water usage after mini-game (optional)

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add useWater function)
│   └── components/
│       ├── ToolPanel/
│       │   └── ToolPanel.jsx (MODIFIED - connect water usage)
│       ├── Flower/
│       │   └── Flower.jsx (MODIFIED - add water animation)
│       └── WaterMiniGame/
│           └── WaterMiniGameModal.jsx (OPTIONAL - water usage after mini-game)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: water amount decreases, flower growth advances, visual feedback shows
- Test water usage with different water amounts

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture decision
- Growth system (advanceGrowth) matches Story 2.3 implementation
- Visual feedback aligns with Flower overlay component architecture

**Important Note:**
- Water usage decreases water amount by 1
- Water usage calls advanceGrowth function (Story 2.3)
- Visual feedback shows water drop animation
- Water can be used from modal (after mini-game) or directly (for testing)

**Dependencies:**
- Story 3.2 must be completed (Water tool button)
- Story 3.3 must be completed (Water modal)
- Story 2.3 must be completed (Growth stages system)

### References

- [Source: docs/epics.md#Story-3.4] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR2.4] - Water Tool Usage requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-4-water-tool-use-water-on-flower.context.xml](./3-4-water-tool-use-water-on-flower.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ useWater function added to GameContext
- ✅ Water amount decreases by 1 when water is used
- ✅ advanceGrowth function called when water is used (progress increases by 0.1)
- ✅ Water usage prevented when water is 0 (returns false)
- ✅ Water usage test button added to modal (for testing without mini-game)
- ✅ Water drop animation added to Flower component
- ✅ Visual feedback shows water drops falling on flower when water is used
- ✅ Animation visible over video (absolute positioned with z-index: 0)
- ✅ Water display updates in real-time after usage
- ✅ Flower growth advances when water is used
- ✅ Modal closes after using water (for testing - will be replaced by mini-game completion in Epic 4)

**Note:** Story 3.4 implements water usage functionality. The useWater function decreases water by 1 and advances flower growth. Visual feedback shows water drop animation on Flower component. A test button in the modal allows testing water usage without the mini-game. In Epic 4, this will be replaced by the mini-game completion flow.

### File List

**Modified:**
- `src/contexts/GameContext.jsx` - Added useWater function that decreases water by 1 and calls advanceGrowth
- `src/components/Flower/Flower.jsx` - Added water drop animation that triggers when water is used
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Added water usage test button (temporary for testing)

**Created:**
- `docs/sprint-artifacts/3-4-water-tool-use-water-on-flower.context.xml` - Story context XML

**Structure:**
- useWater function: Decreases water by 1, calls advanceGrowth(0.1), returns true/false
- Water animation: Drops fall from top to bottom, fade out, triggered by water decrease
- Test button: "Use Water (Test)" button in modal footer (temporary - will be replaced by mini-game completion in Epic 4)
- Visual feedback: Water drops animated with CSS keyframes, visible over video

