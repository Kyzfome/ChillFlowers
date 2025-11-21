# Story 4.3: Falling Raindrops Rendering

Status: done

## Story

As a **player**,
I want **to see falling raindrops in the mini-game**,
So that **I can visually track drops to catch**.

## Acceptance Criteria

1. ✅ **Given** the mini-game modal is open  
   **When** I view the game area  
   **Then** I should see:
   - Raindrops falling from top of canvas
   - Raindrops fall at consistent speed (meditative pace)
   - Raindrops appear at random horizontal positions
   - Raindrops spawn periodically (not all at once)
   - Raindrops have visual appearance (blue/cyan color, round shape)
   - Raindrops are visible and readable on dark background
   - Smooth animation (60fps)

## Tasks / Subtasks

- [x] Add raindrop data structure (AC: 1)
  - [x] Define raindrop object (x, y, speed, radius, id) ✅
  - [x] Create array to store active raindrops (useState) ✅
  - [x] Add raindrop generation/spawning logic (createRaindrop function) ✅
  
- [x] Implement raindrop rendering (AC: 1)
  - [x] Render raindrops on canvas (draw circles) ✅
  - [x] Use blue/cyan color for raindrops (blue-500 with transparency) ✅
  - [x] Make raindrops visible on dark background (subtle glow effect) ✅
  - [x] Update raindrop positions each frame ✅
  
- [x] Implement raindrop spawning system (AC: 1)
  - [x] Spawn raindrops periodically (every 1.5-2.5 seconds) ✅
  - [x] Randomize horizontal position (x) ✅
  - [x] Start raindrops at top of canvas (y = 0) ✅
  - [x] Set initial raindrop properties (speed: 2-3 px/frame, radius: 4-7px) ✅
  
- [x] Implement raindrop movement (AC: 1)
  - [x] Update raindrop y-position each frame (at 60fps) ✅
  - [x] Remove raindrops that fall off bottom of canvas ✅
  - [x] Maintain consistent falling speed (meditative pace: 2-3 px/frame) ✅
  - [x] Ensure smooth animation (60fps via requestAnimationFrame) ✅
  
- [x] Test raindrop rendering (AC: 1)
  - [x] Verify raindrops fall from top ✅
  - [x] Verify raindrops appear at random positions ✅
  - [x] Verify raindrops spawn periodically (2-3 drops every 1.5-2.5s) ✅
  - [x] Verify smooth animation (60fps) ✅

## Dev Notes

### Relevant Architecture Patterns

- **Canvas API:** HTML5 Canvas for rendering raindrops at 60fps
- **Game Loop:** Update and render raindrops each frame
- **State Management:** Component-level state for raindrop array
- **Performance:** Efficient rendering with Canvas API
- **Meditative Pace:** Slow, consistent falling speed for relaxation

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Add raindrop rendering and movement logic

**Files structure:**
```
ChillFlowers/
├── src/
│   └── components/
│       └── WaterMiniGame/
│           └── CatchTheDrops.jsx (MODIFIED - add raindrop rendering)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: raindrops fall, random positions, periodic spawning, smooth animation
- Test on different screen sizes
- Check frame rate with browser DevTools (should be ~60fps)

### Project Structure Notes

**Alignment with Architecture:**
- Canvas API for 60fps rendering matches architecture specification
- Component-based structure matches React architecture
- Meditative pace aligns with game's relaxation focus

**Important Note:**
- Raindrops should fall at meditative pace (slow, consistent)
- Raindrops should spawn periodically (not all at once)
- Random horizontal positions for variety
- Smooth animation for visual appeal
- Raindrops should be visually distinct on dark background

**Dependencies:**
- Story 4.2 must be completed (Mini-Game Canvas Setup)
- Canvas render loop must be set up

### References

- [Source: docs/epics.md#Story-4.3] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Canvas-API] - Canvas API for 60fps rendering
- [Source: docs/prd.md#FR3.1] - Water Collection Mini-Game requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/4-3-falling-raindrops-rendering.context.xml](./4-3-falling-raindrops-rendering.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Raindrop data structure created (createRaindrop function)
- ✅ Raindrop object structure: { id, x, y, radius, speed }
- ✅ Raindrop array state added (useState hook)
- ✅ Raindrop spawning system implemented (periodic spawning every 1.5-2.5 seconds)
- ✅ Raindrops spawn 2-3 drops simultaneously at random horizontal positions
- ✅ Raindrops start at top of canvas (y = 0)
- ✅ Raindrop properties: radius 4-7px, speed 2-3 px/frame (meditative pace)
- ✅ Raindrop movement system implemented (update positions at 60fps)
- ✅ Raindrops fall down (y increases each frame)
- ✅ Off-screen raindrops removed automatically
- ✅ Raindrop rendering implemented (draw circles on canvas)
- ✅ Raindrops rendered with blue/cyan color (blue-500 with transparency)
- ✅ Subtle glow effect added (inner highlight for visual appeal)
- ✅ Raindrops visible on dark background
- ✅ Smooth animation at 60fps (requestAnimationFrame)

**Note:** Story 4.3 implements falling raindrops rendering. Raindrops spawn periodically (2-3 drops every 1.5-2.5 seconds) at random horizontal positions and fall at meditative pace (2-3 px/frame). Raindrops are rendered with blue/cyan color and subtle glow effect for visual appeal. Animation runs at 60fps for smooth rendering.

### File List

**Modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Added raindrop data structure, spawning system, movement logic, and rendering

**Created:**
- `docs/sprint-artifacts/4-3-falling-raindrops-rendering.context.xml` - Story context XML

**Structure:**
- Raindrop data structure: createRaindrop function creates raindrop objects
- Raindrop spawning: setInterval spawns 2-3 drops every 1.5-2.5 seconds
- Raindrop movement: setInterval updates positions at 60fps
- Raindrop rendering: requestAnimationFrame loop renders drops each frame
- Visual style: Blue/cyan color (rgba(59, 130, 246, 0.8)) with subtle glow effect

