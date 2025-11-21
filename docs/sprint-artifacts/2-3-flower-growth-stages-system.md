# Story 2.3: Flower Growth Stages System

Status: done

## Story

As a **player**,
I want **the flower to progress through growth stages**,
So that **I can see the flower growing from seed to bloom**.

## Acceptance Criteria

1. ✅ **Given** I am viewing a flower  
   **When** I use tools to grow the flower  
   **Then** I should see:
   - Flower progresses through 5 stages: seed → sprout → first petals → stem/leaves → bud → full bloom
   - Stage changes are synchronized with video timelapse
   - Visual feedback shows growth progression
   - Progress indicator (0.0 to 1.0) tracks growth

## Tasks / Subtasks

- [x] Implement growth stage state management (AC: 1)
  - [x] Add growth stage state to GameContext (currentStage, progress) ✅
  - [x] Define stage constants: seed, sprout, firstPetals, stemLeaves, bud, fullBloom ✅
  - [x] Create stage progression logic ✅
  
- [x] Create progress tracking system (AC: 1)
  - [x] Implement progress calculation: `progress = (currentStageIndex / totalStages) + stageProgress` ✅
  - [x] Track progress from 0.0 to 1.0 ✅
  - [x] Update progress when tools are used (in future stories) ✅
  
- [x] Synchronize video with growth stages (AC: 1)
  - [x] Create function to map stage to video time position ✅
  - [x] Update video currentTime based on current stage ✅
  - [x] Use useEffect to sync video position with stage changes ✅
  
- [x] Add visual feedback for growth (AC: 1)
  - [x] Update Flower overlay component to show progress indicator ✅
  - [x] Prepare component structure for stage transitions ✅
  - [x] Ensure progress indicator is visible over video ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for global game state (flower progress, current stage)
- **Video Synchronization:** Video currentTime syncs with growth stages
- **Progress Tracking:** Numeric progress (0.0 to 1.0) for UI feedback
- **Component Architecture:** Flower overlay component shows progress/indicators

### Source Tree Components to Touch

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add growth stage state (currentStage, progress)
- `src/components/VideoBackground/VideoBackground.jsx` - Add video sync logic
- `src/components/Flower/Flower.jsx` - Add progress indicator overlay

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add growth stages)
│   └── components/
│       ├── VideoBackground/
│       │   └── VideoBackground.jsx (MODIFIED - video sync)
│       └── Flower/
│           └── Flower.jsx (MODIFIED - progress indicator)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: stages progress, video syncs, progress indicator shows
- Test stage transitions and video synchronization

### Project Structure Notes

**Alignment with Architecture:**
- React Context for global state matches architecture decision
- Video synchronization approach matches architecture specification
- Progress tracking system aligns with game mechanics

**Important Note:**
- Flower is displayed in video timelapse, not as React component
- Growth stages correspond to video time positions
- Progress indicator is overlay element (Flower component)

**Dependencies:**
- Story 2.1 must be completed (Video background component)
- Story 2.2 must be completed (Flower display verified)

### References

- [Source: docs/epics.md#Story-2.3] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for game state
- [Source: docs/prd.md#FR1.2] - Growth Stages requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/2-3-flower-growth-stages-system.context.xml](./2-3-flower-growth-stages-system.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Growth stage state management implemented in GameContext
- ✅ Defined 5 growth stages: seed, sprout, firstPetals, stemLeaves, bud, fullBloom
- ✅ Created stage progression logic with advanceGrowth function
- ✅ Progress tracking system implemented: tracks progress from 0.0 to 1.0
- ✅ Progress calculation: `progress = (currentStageIndex / totalStages) + stageProgress`
- ✅ Video synchronization with growth stages: video currentTime syncs with flowerProgress
- ✅ Visual feedback for growth: progress indicator shows in Flower overlay component
- ✅ Progress indicator displays: stage name, progress bar, and percentage (0-100%)

**Note:** Story 2.3 implements the growth stages system. The video syncs with flowerProgress, and the progress indicator shows current stage and progress. Tools integration will be added in Epic 3.

### File List

**Modified:**
- `src/contexts/GameContext.jsx` - Added growth stage state management (currentStage, flowerProgress, stageProgress), stage constants, and advanceGrowth function
- `src/components/VideoBackground/VideoBackground.jsx` - Added video synchronization with growth stages using useEffect
- `src/components/Flower/Flower.jsx` - Added progress indicator overlay showing stage name, progress bar, and percentage

**Created:**
- `docs/sprint-artifacts/2-3-flower-growth-stages-system.context.xml` - Story context XML

**Structure:**
- Growth stages: 5 stages (seed → sprout → firstPetals → stemLeaves → bud → fullBloom)
- Progress calculation: `progress = (currentStageIndex / totalStages) + stageProgress`
- Video sync: video currentTime = flowerProgress * video.duration
- Progress indicator: top center overlay with stage name, progress bar, and percentage

