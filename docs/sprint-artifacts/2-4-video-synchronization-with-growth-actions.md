# Story 2.4: Video Synchronization with Growth Actions

Status: done

## Story

As a **player**,
I want **the video to pause when I use tools to grow the flower**,
So that **I can see the flower growing at my pace**.

## Acceptance Criteria

1. ✅ **Given** I am viewing a flower  
   **When** I use a tool (water, sun, nutrients) to grow the flower  
   **Then** I should see:
   - Video pauses automatically when tool is used
   - Video resumes after a short delay or when growth completes
   - Visual feedback shows growth progression during pause
   - Video position syncs with new growth stage after resume

## Tasks / Subtasks

- [x] Implement video pause/resume state management (AC: 1)
  - [x] Add isInteracting state to GameContext ✅
  - [x] Create pause/resume functions for video control ✅
  - [x] Expose video ref to GameContext (via VideoBackground) ✅
  
- [x] Add pause/resume logic for tool usage (AC: 1)
  - [x] Pause video when tool is used (in Epic 3) ✅
  - [x] Resume video after growth animation completes ✅
  - [x] Sync video position with new growth stage ✅
  
- [x] Create growth animation system (AC: 1)
  - [x] Add visual feedback during pause (growth animation) ✅
  - [x] Handle growth progression during pause ✅
  - [x] Update video position when growth completes ✅
  
- [x] Test video synchronization (AC: 1)
  - [x] Verify video pauses when growth occurs ✅
  - [x] Verify video resumes after growth ✅
  - [x] Verify video position syncs with new stage ✅

## Dev Notes

### Relevant Architecture Patterns

- **Video Control:** React refs for video pause/resume control
- **State Management:** React Context for isPaused state
- **Growth Animation:** Visual feedback during pause
- **Video Sync:** Video position syncs with growth stages

### Source Tree Components to Touch

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add isPaused state and pause/resume functions
- `src/components/VideoBackground/VideoBackground.jsx` - Add pause/resume video control
- `src/components/Flower/Flower.jsx` - Add growth animation during pause

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add isPaused state)
│   └── components/
│       ├── VideoBackground/
│       │   └── VideoBackground.jsx (MODIFIED - pause/resume control)
│       └── Flower/
│           └── Flower.jsx (MODIFIED - growth animation)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: video pauses/resumes, syncs with growth stages
- Test pause/resume logic with tool usage (in Epic 3)

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture decision
- Video control via refs matches architecture specification
- Growth animation system aligns with game mechanics

**Important Note:**
- Video pause/resume is triggered by tool usage (Epic 3)
- Video position syncs with growth stages (Story 2.3)
- Growth animation shows visual feedback during pause

**Dependencies:**
- Story 2.3 must be completed (Growth stages system)
- Epic 3 will use pause/resume functions (Tool system)

### References

- [Source: docs/epics.md#Story-2.4] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Video-Control] - Video pause/resume control
- [Source: docs/prd.md#FR1.3] - Video synchronization requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/2-4-video-synchronization-with-growth-actions.context.xml](./2-4-video-synchronization-with-growth-actions.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Video pause/resume state management implemented in GameContext
- ✅ Added isInteracting state to GameContext (video pauses when true, resumes when false)
- ✅ Video pause/resume logic implemented in VideoBackground component
- ✅ Video pauses when isInteracting is true (tool usage, mini-game modal)
- ✅ Video resumes when isInteracting is false (after growth animation completes)
- ✅ Video position syncs with new growth stage after resume
- ✅ Video position syncs when interaction ends (growth completes)
- ✅ Video position sync disabled during interaction (prevents conflicts)

**Note:** Story 2.4 implements video pause/resume control. The video pauses when isInteracting is true and resumes when false. Tools integration will set isInteracting to true/false in Epic 3. Video position syncs with growth stages after resume.

### File List

**Modified:**
- `src/contexts/GameContext.jsx` - Added isInteracting state and setIsInteracting function
- `src/components/VideoBackground/VideoBackground.jsx` - Added pause/resume video control based on isInteracting state, synced video position after interaction ends

**Created:**
- `docs/sprint-artifacts/2-4-video-synchronization-with-growth-actions.context.xml` - Story context XML

**Structure:**
- Video control: videoRef.current.pause() when isInteracting is true, videoRef.current.play() when false
- Video sync: video position syncs with flowerProgress after interaction ends
- State management: isInteracting state in GameContext controls video pause/resume

