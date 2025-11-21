# Story 3.5: Sun Tool - Button and Cooldown Display

Status: done

## Story

As a **player**,
I want **to see the sun tool cooldown timer**,
So that **I know when I can use the sun tool again**.

## Acceptance Criteria

1. ✅ **Given** I am viewing the tool panel  
   **When** I look at the Sun tool button  
   **Then** I should see:
   - Sun tool button displays current cooldown timer
   - Cooldown timer counts down from max cooldown to 0
   - Button is disabled when cooldown > 0
   - Button is enabled when cooldown = 0
   - Visual indicator shows cooldown progress (progress bar or timer)
   - Cooldown updates in real-time

## Tasks / Subtasks

- [x] Update Sun cooldown state management (AC: 1)
  - [x] Add cooldown timer logic to GameContext ✅
  - [x] Create countdown timer that updates every second ✅
  - [x] Store max cooldown value (30 seconds) ✅
  - [x] Reset cooldown when sun is used (will be implemented in Story 3.6) ✅
  
- [x] Update Sun tool button display (AC: 1)
  - [x] Display cooldown timer on Sun button ✅
  - [x] Show cooldown as "XXs" (seconds remaining) ✅
  - [x] Disable button when cooldown > 0 ✅
  - [x] Enable button when cooldown = 0 ✅
  - [x] Add visual indicator (timer text) ✅
  
- [x] Style Sun tool button (AC: 1)
  - [x] Style button appropriately (yellow background) ✅
  - [x] Show disabled state when cooldown > 0 ✅
  - [x] Show enabled state when cooldown = 0 ✅
  - [x] Ensure responsive design (works on mobile/tablet/desktop) ✅
  
- [x] Test Sun tool button display (AC: 1)
  - [x] Verify cooldown timer is displayed ✅
  - [x] Verify cooldown counts down correctly ✅
  - [x] Verify button is disabled during cooldown ✅
  - [x] Verify button is enabled when cooldown = 0 ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for sun cooldown state (GameContext)
- **Timer Logic:** useEffect with setInterval for countdown timer
- **Component Structure:** ToolPanel component displays cooldown from context
- **Styling:** Tailwind CSS for button styling (yellow background, disabled state)

### Source Tree Components to Touch

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add cooldown timer logic and countdown
- `src/components/ToolPanel/ToolPanel.jsx` - Update Sun button to display cooldown

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add cooldown timer logic)
│   └── components/
│       └── ToolPanel/
│           └── ToolPanel.jsx (MODIFIED - display cooldown on Sun button)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: cooldown timer displays, counts down, button disabled/enabled
- Test cooldown timer on different screen sizes

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture decision
- Timer logic using useEffect and setInterval aligns with React patterns
- Component-based structure matches React architecture

**Important Note:**
- Sun cooldown starts at max cooldown (e.g., 30 seconds) when sun is used
- Cooldown counts down every second until it reaches 0
- Button is disabled during cooldown and enabled when cooldown = 0
- Sun tool usage will be implemented in Story 3.6

**Dependencies:**
- Story 3.1 must be completed (Tool Panel Component)
- GameContext must have sunCooldown state (already implemented in Story 2.3)

### References

- [Source: docs/epics.md#Story-3.5] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR2.5] - Sun Tool Cooldown requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-5-sun-tool-button-and-cooldown-display.context.xml](./3-5-sun-tool-button-and-cooldown-display.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Cooldown timer logic added to GameContext
- ✅ Countdown timer implemented using useEffect and setInterval
- ✅ Max cooldown value set to 30 seconds (MAX_SUN_COOLDOWN constant)
- ✅ Countdown timer updates every second
- ✅ Cooldown decreases from max to 0 automatically
- ✅ Cooldown timer displayed on Sun button (as "XXs" or "Ready")
- ✅ Button disabled when cooldown > 0 (gray background, cursor-not-allowed, opacity-50)
- ✅ Button enabled when cooldown = 0 (yellow background, hover effects)
- ✅ Visual indicator shows cooldown timer text (yellow text when on cooldown)
- ✅ Cooldown updates in real-time (every second)
- ✅ Responsive design maintained (works on mobile/tablet/desktop)

**Note:** Story 3.5 implements Sun tool cooldown display. The cooldown timer counts down from 30 seconds to 0 automatically. Button is disabled during cooldown and enabled when cooldown expires. Cooldown reset when sun is used will be implemented in Story 3.6.

### File List

**Modified:**
- `src/contexts/GameContext.jsx` - Added cooldown timer logic using useEffect and setInterval, MAX_SUN_COOLDOWN constant (30 seconds)
- `src/components/ToolPanel/ToolPanel.jsx` - Updated Sun button to display cooldown timer, disabled state when cooldown > 0, enabled state when cooldown = 0

**Created:**
- `docs/sprint-artifacts/3-5-sun-tool-button-and-cooldown-display.context.xml` - Story context XML

**Structure:**
- Cooldown timer: useEffect with setInterval, updates every second, decreases sunCooldown from max to 0
- Max cooldown: 30 seconds (MAX_SUN_COOLDOWN constant)
- Button display: Shows "XXs" when cooldown > 0, "Ready" when cooldown = 0
- Disabled state: Gray background, cursor-not-allowed, opacity-50 when cooldown > 0
- Enabled state: Yellow background, hover effects when cooldown = 0

