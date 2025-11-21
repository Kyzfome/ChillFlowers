# Story 3.2: Water Tool - Button and Display

Status: done

## Story

As a **player**,
I want **to see my water resource displayed on the Water tool button**,
So that **I know how much water I have available**.

## Acceptance Criteria

1. ✅ **Given** I am viewing the main screen  
   **When** I look at the Water tool button  
   **Then** I should see:
   - Water tool button displays current water amount
   - Water amount is displayed as a number (e.g., "5" or "Water: 5")
   - Water amount updates when water is collected (in future stories)
   - Water button is styled appropriately (blue background)
   - Water button shows water icon (💧)

## Tasks / Subtasks

- [x] Connect Water tool button to GameContext (AC: 1)
  - [x] Import useGameContext hook ✅
  - [x] Get water state from GameContext ✅
  - [x] Display water amount on button ✅
  
- [x] Update Water tool button display (AC: 1)
  - [x] Show water amount as number (e.g., "5/10") ✅
  - [x] Show water icon (💧) ✅
  - [x] Style button appropriately (blue background) ✅
  - [x] Ensure responsive design (works on mobile/tablet/desktop) ✅
  
- [x] Test Water tool button display (AC: 1)
  - [x] Verify water amount is displayed ✅
  - [x] Verify water amount updates from GameContext ✅
  - [x] Verify button is styled correctly ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for water state (GameContext)
- **Component Structure:** ToolPanel component displays water from context
- **Styling:** Tailwind CSS for button styling (blue background)
- **Data Flow:** GameContext → ToolPanel → Water Button Display

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Connect Water button to GameContext and display water amount

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── components/
│   │   └── ToolPanel/
│   │       └── ToolPanel.jsx (MODIFIED - connect to GameContext)
│   └── contexts/
│       └── GameContext.jsx (USED - water state)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: water amount is displayed, updates from GameContext
- Test water amount display on different screen sizes

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture decision
- Component-based structure matches React architecture
- Data flow from GameContext to ToolPanel aligns with architecture

**Important Note:**
- Water amount is stored in GameContext (water state)
- Water button displays current water amount from context
- Water collection will be implemented in Epic 4 (Water Collection Mini-Game)

**Dependencies:**
- Story 3.1 must be completed (Tool Panel Component)
- GameContext must have water state (already implemented in Story 2.3)

### References

- [Source: docs/epics.md#Story-3.2] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR2.2] - Water Tool requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-2-water-tool-button-and-display.context.xml](./3-2-water-tool-button-and-display.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Water tool button connected to GameContext
- ✅ Imported useGameContext hook in ToolPanel component
- ✅ Water state retrieved from GameContext
- ✅ Water amount displayed on button as "water/maxWater" (e.g., "5/10")
- ✅ Water icon (💧) displayed on button
- ✅ Button styled appropriately (blue background)
- ✅ Button disabled state when water is 0 (gray background, cursor-not-allowed, opacity-50)
- ✅ Visual indicator when water is low (less than 3) - yellow border and yellow text
- ✅ Responsive design maintained (works on mobile/tablet/desktop)
- ✅ Button shows water amount in flex column layout (Water label + amount)

**Note:** Story 3.2 implements Water tool button display. The button now shows water amount from GameContext. Button is disabled when water is 0, and shows visual indicator when water is low. Water collection will be implemented in Epic 4 (Water Collection Mini-Game).

### File List

**Modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Connected Water tool button to GameContext, displays water amount (water/maxWater), disabled state when water is 0, visual indicator when water is low

**Created:**
- `docs/sprint-artifacts/3-2-water-tool-button-and-display.context.xml` - Story context XML

**Structure:**
- Water display: Shows "water/maxWater" (e.g., "5/10") below "Water" label
- Disabled state: Button disabled when water is 0 (gray background, cursor-not-allowed, opacity-50)
- Low water indicator: Yellow border and yellow text when water < 3
- Styling: Blue background, responsive design, icon + label + amount layout

