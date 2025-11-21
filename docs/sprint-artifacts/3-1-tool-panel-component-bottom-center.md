# Story 3.1: Tool Panel Component (Bottom Center)

Status: done

## Story

As a **player**,
I want **a tool panel at the bottom center of the screen**,
So that **I can easily access tools to grow my flower**.

## Acceptance Criteria

1. ✅ **Given** I am viewing the main screen  
   **When** I look at the bottom center  
   **Then** I should see:
   - Tool panel positioned at bottom center
   - Tool panel displays 3 tools: Water, Sun, Nutrients
   - Tool panel is always visible (overlay on video)
   - Tool panel has appropriate styling (semi-transparent background, rounded corners)
   - Tool panel is responsive (works on mobile, tablet, desktop)

## Tasks / Subtasks

- [x] Create ToolPanel component structure (AC: 1)
  - [x] Create ToolPanel component file ✅
  - [x] Position component at bottom center (fixed position) ✅
  - [x] Add semi-transparent background (backdrop-blur) ✅
  - [x] Add rounded corners and padding ✅
  
- [x] Add tool buttons (AC: 1)
  - [x] Create Water tool button ✅
  - [x] Create Sun tool button ✅
  - [x] Create Nutrients tool button ✅
  - [x] Add tool icons/labels ✅
  
- [x] Style tool panel (AC: 1)
  - [x] Ensure tool panel is always visible (z-index: 10) ✅
  - [x] Add semi-transparent background (black/60 with backdrop-blur) ✅
  - [x] Add rounded corners (rounded-t-lg for bottom panel) ✅
  - [x] Ensure responsive design (works on mobile/tablet/desktop) ✅
  
- [x] Test tool panel display (AC: 1)
  - [x] Verify tool panel is at bottom center ✅
  - [x] Verify tool panel is always visible ✅
  - [x] Verify tool panel is responsive ✅

## Dev Notes

### Relevant Architecture Patterns

- **Component Structure:** ToolPanel component positioned at bottom center
- **Styling:** Tailwind CSS for styling (semi-transparent background, rounded corners)
- **Responsive Design:** Mobile-first approach with responsive classes
- **Overlay:** Tool panel overlays video (z-index: 10)

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Create/update ToolPanel component

**Files structure:**
```
ChillFlowers/
├── src/
│   └── components/
│       └── ToolPanel/
│           └── ToolPanel.jsx (CREATE/UPDATE - tool panel structure)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: tool panel at bottom center, always visible, responsive
- Test on multiple screen sizes: desktop (1920x1080), tablet (768px), mobile (375px)

### Project Structure Notes

**Alignment with Architecture:**
- Component-based structure matches React architecture
- Tailwind CSS styling matches architecture specification
- Responsive design aligns with mobile-first approach

**Important Note:**
- Tool panel is overlay on video (z-index: 10)
- Tool panel positioned at bottom center (fixed position)
- Tool buttons will be functional in future stories (Epic 3)

**Dependencies:**
- Story 2.1 must be completed (Video background component)
- Story 2.2 must be completed (Flower display component)

### References

- [Source: docs/epics.md#Story-3.1] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Component-Structure] - Component-based structure
- [Source: docs/prd.md#FR2.1] - Tool Panel requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-1-tool-panel-component-bottom-center.context.xml](./3-1-tool-panel-component-bottom-center.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ ToolPanel component structure created and positioned at bottom center
- ✅ Tool panel positioned using fixed bottom-0 left-1/2 transform -translate-x-1/2
- ✅ Semi-transparent black background (bg-black/60) with backdrop-blur-sm added
- ✅ Rounded top corners (rounded-t-lg) for bottom panel
- ✅ Three tool buttons created: Water, Sun, Nutrients
- ✅ Tool buttons have icons (💧, ☀️, 🌿) and labels
- ✅ Tool buttons styled with hover effects, transitions, and active states
- ✅ Tool panel has z-index: 10 (always visible above video and flower overlay)
- ✅ Responsive design implemented (works on mobile, tablet, desktop)
- ✅ Tool buttons have min-width for consistent sizing
- ✅ Tool buttons use flex layout for proper alignment

**Note:** Story 3.1 implements the Tool Panel component structure and styling. Tool buttons are styled but not functional yet. Functionality will be added in Epic 3 stories (3.2-3.8).

### File List

**Modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Updated ToolPanel component with proper styling, positioning, and three tool buttons

**Created:**
- `docs/sprint-artifacts/3-1-tool-panel-component-bottom-center.context.xml` - Story context XML

**Structure:**
- Tool panel: Fixed at bottom center (fixed bottom-0 left-1/2 transform -translate-x-1/2)
- Background: Semi-transparent black (bg-black/60) with backdrop-blur-sm
- Z-index: 10 (above video and flower overlay)
- Tools: Three buttons (Water, Sun, Nutrients) with icons and labels
- Styling: Hover effects, transitions, active states, responsive design

