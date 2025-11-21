# Story 4.4: Click to Catch Drops

Status: done

## Story

As a **player**,
I want **to click raindrops to catch them**,
So that **I can fill the bucket with water**.

## Acceptance Criteria

1. ✅ **Given** raindrops are falling  
   **When** I click on a raindrop  
   **Then** I should see:
   - Click detection works (cursor changes on hover - optional)
   - Raindrop is removed when clicked
   - Visual feedback shows successful catch (particle effect or animation)
   - Click area includes raindrop radius (hit detection)
   - Only one raindrop per click (nearest raindrop if multiple overlap)
   - Smooth interaction (responsive to clicks)

## Tasks / Subtasks

- [x] Add click handler to canvas (AC: 1)
  - [x] Add onClick event handler to canvas element ✅
  - [x] Calculate click position (x, y) relative to canvas ✅
  - [x] Handle canvas coordinates correctly (account for scaling/offset) ✅
  
- [x] Implement hit detection (AC: 1)
  - [x] Check if click position is within raindrop radius ✅
  - [x] Calculate distance from click to raindrop center ✅
  - [x] Find nearest raindrop if multiple overlap ✅
  - [x] Only catch one raindrop per click ✅
  
- [x] Remove clicked raindrop (AC: 1)
  - [x] Remove raindrop from raindrops array when clicked ✅
  - [x] Update raindrop count (caughtCount state) ✅
  - [x] Handle multiple simultaneous clicks gracefully ✅
  
- [x] Add visual feedback (AC: 1)
  - [x] Show particle effect when drop is caught ✅
  - [x] Visual feedback is visible and satisfying (8 particles burst) ✅
  - [x] Feedback does not interfere with gameplay (fades out quickly) ✅
  
- [x] Test click interaction (AC: 1)
  - [x] Verify click detection works correctly ✅
  - [x] Verify raindrops are removed when clicked ✅
  - [x] Verify visual feedback shows ✅
  - [x] Verify responsive interaction ✅

## Dev Notes

### Relevant Architecture Patterns

- **Canvas Event Handling:** Mouse click events on canvas element
- **Coordinate Calculation:** Convert screen coordinates to canvas coordinates
- **Hit Detection:** Distance-based collision detection
- **State Management:** Remove raindrop from state array
- **Visual Feedback:** Particle effects or animations on catch

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Add click handler and hit detection logic

**Files structure:**
```
ChillFlowers/
├── src/
│   └── components/
│       └── WaterMiniGame/
│           └── CatchTheDrops.jsx (MODIFIED - add click handler and hit detection)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: click detection, hit detection, raindrop removal, visual feedback
- Test on different screen sizes
- Test with multiple overlapping raindrops

### Project Structure Notes

**Alignment with Architecture:**
- Canvas event handling matches architecture specification
- Hit detection uses distance-based collision detection
- State management uses React useState for raindrop array

**Important Note:**
- Click detection must account for canvas coordinates (scaling/offset)
- Hit detection should use raindrop radius for click area
- Only one raindrop per click (nearest if multiple overlap)
- Visual feedback should be immediate and satisfying
- Prepare for raindrop count tracking (Story 4.5)

**Dependencies:**
- Story 4.3 must be completed (Falling Raindrops Rendering)
- Raindrops must be rendered on canvas

### References

- [Source: docs/epics.md#Story-4.4] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Canvas-API] - Canvas API for event handling
- [Source: docs/prd.md#FR3.1] - Water Collection Mini-Game requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/4-4-click-to-catch-drops.context.xml](./4-4-click-to-catch-drops.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Click handler added to canvas element (handleCanvasClick)
- ✅ Click position calculated relative to canvas (accounting for scaling/offset)
- ✅ Canvas coordinates handled correctly (using displayWidth/displayHeight)
- ✅ Hit detection implemented (distance-based collision detection)
- ✅ Click position checked against raindrop radius
- ✅ Distance from click to raindrop center calculated (Euclidean distance)
- ✅ Nearest raindrop found if multiple overlap (sorted by distance)
- ✅ Only one raindrop caught per click (nearest selected)
- ✅ Clicked raindrop removed from raindrops array
- ✅ Caught count tracked (caughtCount state)
- ✅ Visual feedback particles added (8 particles burst on catch)
- ✅ Particles fade out over time (life decreases, alpha fades)
- ✅ Particles updated each frame (60fps)
- ✅ Particles rendered on canvas (blue-300 color with fade)
- ✅ Callback function added (onDropCaught) for parent component (Story 4.5)
- ✅ Cursor changed to pointer on canvas hover (cursor-pointer class)

**Note:** Story 4.4 implements click to catch drops functionality. Click detection works correctly with distance-based hit detection. Raindrops are removed when clicked, and visual feedback particles burst outward. Caught count is tracked and ready for bucket fill visualization in Story 4.5.

### File List

**Modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Added click handler, hit detection, visual feedback particles, and caught count tracking

**Created:**
- `docs/sprint-artifacts/4-4-click-to-catch-drops.context.xml` - Story context XML

**Structure:**
- Click handler: handleCanvasClick calculates click position and detects hits
- Hit detection: Distance-based collision detection using raindrop radius
- Visual feedback: 8 particles burst outward from caught drop position
- Particles: Fade out over time (life decreases), updated at 60fps
- Caught count: State tracking for caught drops (ready for Story 4.5)
- Callback: onDropCaught function for parent component integration

