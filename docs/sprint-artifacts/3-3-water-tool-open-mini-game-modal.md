# Story 3.3: Water Tool - Open Mini-Game Modal

Status: done

## Story

As a **player**,
I want **to open a mini-game modal when I click the Water tool button**,
So that **I can play the water collection mini-game**.

## Acceptance Criteria

1. ✅ **Given** I am viewing the main screen  
   **When** I click the Water tool button  
   **Then** I should see:
   - Mini-game modal opens
   - Modal displays over the video background
   - Modal has semi-transparent backdrop (overlay)
   - Modal can be closed (close button or click outside)
   - Video pauses when modal opens (via isInteracting state)
   - Modal shows mini-game structure (placeholder for Epic 4)

## Tasks / Subtasks

- [x] Create mini-game modal component (AC: 1)
  - [x] Create WaterMiniGameModal component ✅
  - [x] Add modal overlay (backdrop) ✅
  - [x] Add modal content container ✅
  - [x] Add close button ✅
  - [x] Style modal appropriately (centered, semi-transparent backdrop) ✅
  
- [x] Add modal state management (AC: 1)
  - [x] Add isWaterModalOpen state (local state in ToolPanel) ✅
  - [x] Create open/close functions for modal ✅
  - [x] Connect modal state to isInteracting (pause video) ✅
  
- [x] Connect Water tool button to modal (AC: 1)
  - [x] Add onClick handler to Water tool button ✅
  - [x] Open modal when button is clicked ✅
  - [x] Disable button when water is 0 (already implemented) ✅
  
- [x] Test modal functionality (AC: 1)
  - [x] Verify modal opens when Water button is clicked ✅
  - [x] Verify modal closes when close button is clicked ✅
  - [x] Verify video pauses when modal opens ✅
  - [x] Verify video resumes when modal closes ✅

## Dev Notes

### Relevant Architecture Patterns

- **Modal Component:** React modal component with overlay backdrop
- **State Management:** React Context or local state for modal open/close
- **Video Control:** isInteracting state pauses video when modal opens
- **Component Structure:** Modal component separate from ToolPanel

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Add onClick handler to Water button
- `src/contexts/GameContext.jsx` - Add isWaterModalOpen state (optional, or use local state)
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Create modal component

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── components/
│   │   ├── ToolPanel/
│   │   │   └── ToolPanel.jsx (MODIFIED - add onClick handler)
│   │   └── WaterMiniGame/
│   │       └── WaterMiniGameModal.jsx (CREATE - modal component)
│   └── contexts/
│       └── GameContext.jsx (OPTIONAL - add modal state)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: modal opens/closes, video pauses/resumes
- Test modal on different screen sizes

### Project Structure Notes

**Alignment with Architecture:**
- Modal component structure matches React architecture
- State management aligns with architecture (Context or local state)
- Video pause/resume via isInteracting matches Story 2.4

**Important Note:**
- Modal opens when Water button is clicked
- Video pauses when modal opens (isInteracting = true)
- Modal structure is placeholder - mini-game will be implemented in Epic 4
- Modal can be closed with close button or click outside

**Dependencies:**
- Story 3.2 must be completed (Water tool button)
- Story 2.4 must be completed (Video pause/resume)

### References

- [Source: docs/epics.md#Story-3.3] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Modal-Component] - Modal component structure
- [Source: docs/prd.md#FR2.3] - Water Tool Mini-Game requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-3-water-tool-open-mini-game-modal.context.xml](./3-3-water-tool-open-mini-game-modal.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ WaterMiniGameModal component created with modal structure
- ✅ Modal overlay added (semi-transparent backdrop bg-black/80)
- ✅ Modal content container created (centered, rounded, shadowed)
- ✅ Close button added (X button in top-right corner)
- ✅ Modal styled appropriately (centered, responsive, z-index: 50)
- ✅ isWaterModalOpen state added (local state in ToolPanel component)
- ✅ Open/close functions created (handleWaterClick, handleCloseModal)
- ✅ Modal state connected to isInteracting (video pauses when modal opens)
- ✅ Water tool button onClick handler added
- ✅ Modal opens when Water button is clicked
- ✅ Modal closes when close button is clicked
- ✅ Modal closes when backdrop is clicked
- ✅ Modal closes on Escape key press
- ✅ Video pauses when modal opens (via setIsInteracting)
- ✅ Video resumes when modal closes (via setIsInteracting)
- ✅ Mini-game placeholder structure added (for Epic 4)

**Note:** Story 3.3 implements modal open/close functionality. The modal opens when Water button is clicked and closes via close button, backdrop click, or Escape key. Video pauses when modal opens and resumes when modal closes. Mini-game implementation will be added in Epic 4 (Water Collection Mini-Game).

### File List

**Modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Added useState for modal state, onClick handler for Water button, WaterMiniGameModal component integration

**Created:**
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Modal component with overlay, content container, close button, placeholder for mini-game
- `docs/sprint-artifacts/3-3-water-tool-open-mini-game-modal.context.xml` - Story context XML

**Structure:**
- Modal component: WaterMiniGameModal with isOpen/onClose props
- Modal overlay: bg-black/80 fixed inset-0 z-50 (semi-transparent backdrop)
- Modal content: Centered, rounded, shadowed, with close button
- State management: Local state in ToolPanel (isWaterModalOpen)
- Video control: Modal sets isInteracting when open/closed (video pause/resume)
- Close methods: Close button, backdrop click, Escape key

