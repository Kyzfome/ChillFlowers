# Story 3.6: Sun Tool - Use Sun on Flower

Status: done

## Story

As a **player**,
I want **to use the sun tool on the flower to help it grow**,
So that **I can actively participate in the flower growth process**.

## Acceptance Criteria

1. ✅ **Given** I have sun tool available (cooldown = 0)  
   **When** I use the Sun tool on the flower  
   **Then** I should see:
   - Sun cooldown resets to max cooldown (30 seconds)
   - Flower growth advances (advanceGrowth function)
   - Visual feedback shows sun being used (animation/indicator)
   - Video position syncs with new growth progress
   - Flower progress updates

## Tasks / Subtasks

- [x] Add sun usage function to GameContext (AC: 1)
  - [x] Create useSun function in GameContext ✅
  - [x] Reset cooldown to max cooldown (30 seconds) ✅
  - [x] Call advanceGrowth function when sun is used ✅
  - [x] Prevent sun usage when cooldown > 0 ✅
  
- [x] Connect Sun tool button to sun usage (AC: 1)
  - [x] Add useSun function call to Sun button ✅
  - [x] Handle sun usage from button click ✅
  - [x] Update cooldown display after usage ✅
  
- [x] Add visual feedback for sun usage (AC: 1)
  - [x] Add sun rays animation on Flower component ✅
  - [x] Show visual indicator when sun is used ✅
  - [x] Ensure animation is visible over video ✅
  
- [x] Test sun usage functionality (AC: 1)
  - [x] Verify cooldown resets when sun is used ✅
  - [x] Verify flower growth advances when sun is used ✅
  - [x] Verify visual feedback shows sun usage ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for sun cooldown state and growth functions
- **Growth System:** advanceGrowth function from Story 2.3
- **Visual Feedback:** Animation overlay on Flower component
- **Cooldown System:** Cooldown reset when sun is used (Story 3.5)

### Source Tree Components to Touch

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add useSun function
- `src/components/ToolPanel/ToolPanel.jsx` - Connect sun usage to button
- `src/components/Flower/Flower.jsx` - Add sun rays animation

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add useSun function)
│   └── components/
│       ├── ToolPanel/
│       │   └── ToolPanel.jsx (MODIFIED - connect sun usage)
│       └── Flower/
│           └── Flower.jsx (MODIFIED - add sun animation)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: cooldown resets, flower growth advances, visual feedback shows
- Test sun usage with cooldown system

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture decision
- Growth system (advanceGrowth) matches Story 2.3 implementation
- Visual feedback aligns with Flower overlay component architecture

**Important Note:**
- Sun usage resets cooldown to max (30 seconds)
- Sun usage calls advanceGrowth function (Story 2.3)
- Visual feedback shows sun rays animation
- Sun can only be used when cooldown = 0

**Dependencies:**
- Story 3.5 must be completed (Sun tool cooldown display)
- Story 2.3 must be completed (Growth stages system)

### References

- [Source: docs/epics.md#Story-3.6] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR2.6] - Sun Tool Usage requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-6-sun-tool-use-sun-on-flower.context.xml](./3-6-sun-tool-use-sun-on-flower.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ useSun function added to GameContext
- ✅ Cooldown resets to max cooldown (30 seconds) when sun is used
- ✅ advanceGrowth function called when sun is used (progress increases by 0.1)
- ✅ Sun usage prevented when cooldown > 0 (returns false)
- ✅ Sun button onClick handler added (handleSunClick)
- ✅ Sun button connected to useSun function
- ✅ Cooldown display updates in real-time after usage
- ✅ Sun rays animation added to Flower component
- ✅ Visual feedback shows sun rays animation when sun is used
- ✅ Animation visible over video (absolute positioned with z-index: 0)
- ✅ Sun rays animation triggers when cooldown changes from 0 to > 0
- ✅ Animation shows sun icon falling down from top

**Note:** Story 3.6 implements sun usage functionality. The useSun function resets cooldown to 30 seconds and advances flower growth. Visual feedback shows sun rays animation on Flower component. Cooldown timer starts counting down automatically after usage (Story 3.5).

### File List

**Modified:**
- `src/contexts/GameContext.jsx` - Added useSun function that resets cooldown to MAX_SUN_COOLDOWN and calls advanceGrowth
- `src/components/ToolPanel/ToolPanel.jsx` - Added handleSunClick function and onClick handler to Sun button
- `src/components/Flower/Flower.jsx` - Added sun rays animation that triggers when sun is used

**Created:**
- `docs/sprint-artifacts/3-6-sun-tool-use-sun-on-flower.context.xml` - Story context XML

**Structure:**
- useSun function: Resets cooldown to MAX_SUN_COOLDOWN (30 seconds), calls advanceGrowth(0.1), returns true/false
- Sun animation: Rays fall from top to bottom, fade out, triggered by cooldown change from 0 to > 0
- Button handler: handleSunClick function calls useSun when button is clicked and not on cooldown
- Visual feedback: Sun rays animated with CSS keyframes, visible over video

