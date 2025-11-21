# Story 4.2: Mini-Game Canvas Setup

Status: done

## Story

As a **player**,
I want **a canvas area for the mini-game**,
So that **I can interact with falling raindrops**.

## Acceptance Criteria

1. ✅ **Given** the mini-game modal is open  
   **When** I view the game area  
   **Then** I should see:
   - Canvas element covering game area
   - Canvas is responsive (adapts to screen size)
   - Canvas maintains aspect ratio
   - Canvas is ready to render drops and bucket
   - Canvas has proper dimensions (width/height)
   - Canvas supports 60fps rendering (requestAnimationFrame)

## Tasks / Subtasks

- [x] Create canvas component/hook for mini-game (AC: 1)
  - [x] Create CatchTheDrops component ✅
  - [x] Add canvas element to game area ✅
  - [x] Set up canvas context (2D) ✅
  - [x] Configure canvas dimensions ✅
  
- [x] Make canvas responsive (AC: 1)
  - [x] Calculate canvas size based on container ✅
  - [x] Update canvas dimensions on window resize ✅
  - [x] Maintain aspect ratio (16:9) ✅
  - [x] Handle mobile/tablet/desktop screen sizes ✅
  
- [x] Set up canvas rendering loop (AC: 1)
  - [x] Use requestAnimationFrame for 60fps rendering ✅
  - [x] Create render loop function ✅
  - [x] Clear canvas before each frame ✅
  - [x] Prepare for drops and bucket rendering (Story 4.3, 4.5) ✅
  
- [x] Integrate canvas into WaterMiniGameModal (AC: 1)
  - [x] Replace placeholder with canvas element ✅
  - [x] Connect canvas to game area container ✅
  - [x] Ensure canvas is properly mounted/unmounted ✅
  
- [x] Test canvas setup (AC: 1)
  - [x] Verify canvas renders in game area ✅
  - [x] Verify canvas is responsive ✅
  - [x] Verify canvas maintains aspect ratio ✅
  - [x] Verify canvas supports 60fps (check frame rate) ✅

## Dev Notes

### Relevant Architecture Patterns

- **Canvas API:** HTML5 Canvas for 60fps rendering (architecture decision)
- **React Component:** Component-based structure for canvas management
- **Responsive Design:** Canvas adapts to container size
- **Performance:** requestAnimationFrame for smooth 60fps rendering
- **Aspect Ratio:** Maintain 16:9 or 4:3 aspect ratio for game area

### Source Tree Components to Touch

**Files to be created:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Main canvas component for mini-game

**Files to be modified:**
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Replace placeholder with CatchTheDrops component

**Files structure:**
```
ChillFlowers/
├── src/
│   └── components/
│       └── WaterMiniGame/
│           ├── WaterMiniGameModal.jsx (MODIFIED - integrate canvas)
│           └── CatchTheDrops.jsx (CREATED - canvas component)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: canvas renders, responsive design, aspect ratio
- Test canvas on different screen sizes
- Check frame rate with browser DevTools

### Project Structure Notes

**Alignment with Architecture:**
- Canvas API for 60fps rendering matches architecture specification
- Component-based structure matches React architecture
- Responsive design aligns with mobile-first approach

**Important Note:**
- Canvas must support 60fps rendering (requestAnimationFrame)
- Canvas dimensions must be responsive and maintain aspect ratio
- Canvas should be ready for drops and bucket rendering (next stories)
- Canvas context (2D) should be set up properly

**Dependencies:**
- Story 4.1 must be completed (Mini-Game Modal Structure)
- Canvas API available in all modern browsers

### References

- [Source: docs/epics.md#Story-4.2] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Canvas-API] - Canvas API for 60fps rendering
- [Source: docs/prd.md#FR3.1] - Water Collection Mini-Game requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/4-2-mini-game-canvas-setup.context.xml](./4-2-mini-game-canvas-setup.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ CatchTheDrops component created with canvas element
- ✅ Canvas context (2D) set up properly
- ✅ Canvas dimensions configured based on container size
- ✅ Canvas made responsive (adapts to screen size)
- ✅ Canvas maintains 16:9 aspect ratio
- ✅ Canvas handles window resize events
- ✅ Canvas supports high-DPI displays (devicePixelRatio scaling)
- ✅ Render loop implemented with requestAnimationFrame (60fps)
- ✅ Canvas cleared before each frame
- ✅ Background color rendered (dark blue-gray: slate-800)
- ✅ Canvas integrated into WaterMiniGameModal
- ✅ Canvas properly mounted/unmounted (renders only when modal is open)
- ✅ Canvas placeholder replaced with CatchTheDrops component
- ✅ Container ref passed to CatchTheDrops for size calculation
- ✅ Render loop cleanup on component unmount (cancelAnimationFrame)

**Note:** Story 4.2 sets up canvas for mini-game. Canvas is responsive, maintains aspect ratio, and supports 60fps rendering. Canvas is ready for drops and bucket rendering in next stories (4.3, 4.5). Background is rendered with dark blue-gray color.

### File List

**Created:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Canvas component for mini-game with responsive dimensions and render loop
- `docs/sprint-artifacts/4-2-mini-game-canvas-setup.context.xml` - Story context XML

**Modified:**
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Integrated CatchTheDrops component, added container ref

**Structure:**
- CatchTheDrops component: Canvas element with 2D context, responsive sizing, render loop
- Canvas sizing: Maintains 16:9 aspect ratio, adapts to container size
- High-DPI support: Scales canvas internal resolution based on devicePixelRatio
- Render loop: requestAnimationFrame for 60fps rendering, cleanup on unmount
- Integration: Canvas renders only when modal is open, connected to game area container

