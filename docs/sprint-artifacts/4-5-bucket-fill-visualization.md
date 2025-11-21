# Story 4.5: Bucket Fill Visualization

Status: done

## Story

As a **player**,
I want **to see a bucket filling with water as I catch drops**,
So that **I can track my progress and know when the bucket is full**.

## Acceptance Criteria

1. ✅ **Given** I am playing the mini-game  
   **When** I catch raindrops  
   **Then** I should see:
   - Bucket visualized at bottom of canvas
   - Bucket fill level increases as drops are caught
   - Bucket shows visual progress (water level rises)
   - Bucket has maximum capacity (e.g., 10 drops)
   - Bucket full indicator when capacity reached
   - Water collection status updates in modal footer

## Tasks / Subtasks

- [x] Add bucket data structure (AC: 1)
  - [x] Define bucket object (fillLevel, maxCapacity, position, dimensions) ✅
  - [x] Create bucket state in CatchTheDrops component (bucketFillLevel) ✅
  - [x] Initialize bucket fill level (0) ✅
  
- [x] Implement bucket rendering (AC: 1)
  - [x] Render bucket shape at bottom of canvas ✅
  - [x] Render water level inside bucket (fills from bottom) ✅
  - [x] Style bucket appropriately (bucket color, water color) ✅
  - [x] Make bucket visible on dark background ✅
  
- [x] Update bucket fill level (AC: 1)
  - [x] Increase bucket fill when drop is caught ✅
  - [x] Update bucket fill level in state ✅
  - [x] Clamp fill level to max capacity (BUCKET_MAX_CAPACITY = 10) ✅
  - [x] Show bucket full indicator when full (green checkmark) ✅
  
- [x] Integrate bucket with drop catching (AC: 1)
  - [x] Connect onDropCaught callback to bucket fill ✅
  - [x] Update bucket fill level when drop is caught ✅
  - [x] Render bucket in render loop ✅
  
- [x] Update modal footer with bucket status (AC: 1)
  - [x] Show current bucket fill level ✅
  - [x] Show maximum bucket capacity ✅
  - [x] Update status in real-time ✅
  
- [x] Test bucket visualization (AC: 1)
  - [x] Verify bucket renders correctly ✅
  - [x] Verify bucket fill increases when drops are caught ✅
  - [x] Verify bucket full indicator shows when full ✅
  - [x] Verify status updates in modal footer ✅

## Dev Notes

### Relevant Architecture Patterns

- **Canvas API:** HTML5 Canvas for rendering bucket and water level
- **State Management:** Component-level state for bucket fill level
- **Visual Feedback:** Real-time bucket fill visualization
- **Progress Tracking:** Bucket fill level tracking for game completion

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Add bucket rendering and fill level logic
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Update footer with bucket status

**Files structure:**
```
ChillFlowers/
├── src/
│   └── components/
│       └── WaterMiniGame/
│           ├── CatchTheDrops.jsx (MODIFIED - add bucket rendering)
│           └── WaterMiniGameModal.jsx (MODIFIED - update footer status)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: bucket renders, fill level increases, full indicator shows
- Test bucket fill with different numbers of drops
- Verify status updates in modal footer

### Project Structure Notes

**Alignment with Architecture:**
- Canvas API for 60fps rendering matches architecture specification
- Component-based structure matches React architecture
- State management uses React useState for bucket fill level

**Important Note:**
- Bucket should be visualized at bottom of canvas
- Bucket fill level increases by 1 per caught drop
- Maximum capacity: 10 drops (configurable)
- Bucket full indicator should be visible when capacity reached
- Water level should fill from bottom up (animated)
- Status should update in modal footer in real-time

**Dependencies:**
- Story 4.4 must be completed (Click to Catch Drops)
- onDropCaught callback must be available

### References

- [Source: docs/epics.md#Story-4.5] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Canvas-API] - Canvas API for 60fps rendering
- [Source: docs/prd.md#FR3.1] - Water Collection Mini-Game requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/4-5-bucket-fill-visualization.context.xml](./4-5-bucket-fill-visualization.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Bucket data structure added (bucketFillLevel state, BUCKET_MAX_CAPACITY constant)
- ✅ Bucket state created in CatchTheDrops component (bucketFillLevel: 0-10)
- ✅ Bucket rendering implemented (bottom of canvas, trapezoid shape)
- ✅ Bucket shape drawn with rounded corners (slate-400 color, 3px stroke)
- ✅ Water level rendering implemented (fills from bottom up)
- ✅ Water level calculation: (bucketFillLevel / maxCapacity) * bucketHeight
- ✅ Water color: blue-500 with transparency (rgba(59, 130, 246, 0.7))
- ✅ Water surface line added (blue-300, 2px stroke)
- ✅ Bucket fill level updated when drop is caught (+1 per drop)
- ✅ Bucket fill level clamped to max capacity (10 drops)
- ✅ Bucket full indicator added (green checkmark "✓ Full!" above bucket)
- ✅ Bucket fill level text displayed (current/max format, e.g., "7/10")
- ✅ Bucket integrated with drop catching (onDropCaught callback)
- ✅ onBucketFillChange callback added for parent component
- ✅ Modal footer updated with bucket status (current/max format)
- ✅ Full indicator shown in modal footer when bucket is full
- ✅ Status updates in real-time as drops are caught

**Note:** Story 4.5 implements bucket fill visualization. Bucket is rendered at bottom of canvas with water level that fills from bottom up. Bucket fill level increases by 1 per caught drop (max 10 drops). When bucket is full, green checkmark indicator appears. Modal footer shows current bucket fill status in real-time.

### File List

**Modified:**
- `src/components/WaterMiniGame/CatchTheDrops.jsx` - Added bucket rendering, fill level state, and water level visualization
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Updated footer with bucket status display

**Created:**
- `docs/sprint-artifacts/4-5-bucket-fill-visualization.context.xml` - Story context XML

**Structure:**
- Bucket configuration: BUCKET_MAX_CAPACITY = 10 drops
- Bucket state: bucketFillLevel (0-10) in CatchTheDrops component
- Bucket rendering: Trapezoid shape at bottom of canvas, water fills from bottom
- Water visualization: Blue water level with surface line, fills based on bucketFillLevel
- Full indicator: Green checkmark "✓ Full!" when bucketFillLevel >= 10
- Status display: Current/max format in modal footer (e.g., "7/10")
- Callback: onBucketFillChange for parent component communication

