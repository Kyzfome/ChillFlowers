# Story 4.1: Mini-Game Modal Structure

Status: done

## Story

As a **player**,
I want **a mini-game modal with proper structure for the water collection game**,
So that **I can play "Catch the Drops" mini-game in a dedicated space**.

## Acceptance Criteria

1. ✅ **Given** I click the Water tool button  
   **When** the mini-game modal opens  
   **Then** I should see:
   - Modal has proper structure with header, game area, and footer
   - Modal displays "Catch the Drops" title
   - Modal shows game instructions (optional)
   - Modal has close button (X)
   - Modal has placeholder for game canvas/area
   - Modal is properly styled and responsive

## Tasks / Subtasks

- [x] Update WaterMiniGameModal structure (AC: 1)
  - [x] Add modal header with title "Catch the Drops" ✅
  - [x] Add game area container (for canvas in Story 4.2) ✅
  - [x] Add modal footer with instructions/controls ✅
  - [x] Keep close button (X) in header ✅
  - [x] Style modal appropriately (centered, responsive) ✅
  
- [x] Add game instructions (AC: 1)
  - [x] Add instructions text (e.g., "Click falling raindrops to collect water") ✅
  - [x] Style instructions appropriately ✅
  - [x] Position instructions in header ✅
  
- [x] Test modal structure (AC: 1)
  - [x] Verify modal has proper structure (header, game area, footer) ✅
  - [x] Verify modal displays title correctly ✅
  - [x] Verify modal is responsive ✅
  - [x] Verify close button works ✅

## Dev Notes

### Relevant Architecture Patterns

- **Modal Component:** React modal component with overlay backdrop (already implemented in Story 3.3)
- **Component Structure:** Header, game area, footer layout
- **Styling:** Tailwind CSS for modal styling
- **Responsive Design:** Mobile-first approach with responsive classes

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Update modal structure with header, game area, footer

**Files structure:**
```
ChillFlowers/
├── src/
│   └── components/
│       └── WaterMiniGame/
│           └── WaterMiniGameModal.jsx (MODIFIED - update structure)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: modal structure, title display, responsive design
- Test modal on different screen sizes

### Project Structure Notes

**Alignment with Architecture:**
- Modal component structure matches React architecture
- Tailwind CSS styling matches architecture specification
- Responsive design aligns with mobile-first approach

**Important Note:**
- Modal structure already exists (Story 3.3)
- This story focuses on improving structure for mini-game (header, game area, footer)
- Game canvas will be added in Story 4.2
- Modal should be ready for canvas integration

**Dependencies:**
- Story 3.3 must be completed (Water tool open mini-game modal)
- Modal component already exists, needs structure update

### References

- [Source: docs/epics.md#Story-4.1] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Modal-Component] - Modal component structure
- [Source: docs/prd.md#FR3.1] - Water Collection Mini-Game requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/4-1-mini-game-modal-structure.context.xml](./4-1-mini-game-modal-structure.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ WaterMiniGameModal structure updated with proper layout
- ✅ Modal header added with title "💧 Catch the Drops" and instructions
- ✅ Game area container added (ready for canvas in Story 4.2)
- ✅ Modal footer added with water collection status placeholder and controls
- ✅ Close button (X) positioned in header top-right
- ✅ Modal structure: header (with title + instructions), game area, footer (with status + controls)
- ✅ Modal styled appropriately (max-w-2xl, centered, responsive)
- ✅ Instructions text added: "Click falling raindrops to collect water. Fill your bucket to earn water!"
- ✅ Water collection status placeholder added in footer (will be implemented in Story 4.5)
- ✅ Responsive design maintained (works on mobile/tablet/desktop)
- ✅ Modal covers screen with semi-transparent backdrop (bg-black/80)
- ✅ Modal can be closed by clicking backdrop or X button (already implemented)

**Note:** Story 4.1 improves modal structure for mini-game. Modal now has clear header, game area, and footer sections. Game area is ready for canvas integration in Story 4.2. Footer includes water collection status placeholder for Story 4.5.

### File List

**Modified:**
- `src/components/WaterMiniGame/WaterMiniGameModal.jsx` - Updated modal structure with header (title + instructions), game area container (ready for canvas), footer (water collection status + controls)

**Created:**
- `docs/sprint-artifacts/4-1-mini-game-modal-structure.context.xml` - Story context XML

**Structure:**
- Modal layout: Header (title + instructions) → Game Area (for canvas) → Footer (status + controls)
- Header: Title "💧 Catch the Drops" + instructions text + close button (X)
- Game area: Container ready for canvas (min-h-[400px], border, overflow-hidden)
- Footer: Water collection status placeholder + test button + close button
- Modal size: max-w-2xl (larger for game area)

