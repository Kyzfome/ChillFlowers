# Story 5.1: Currency System - Earning and Display

Status: done

## Story

As a **player**,
I want **to earn currency as my flower grows**,
So that **I can track my progress and purchase nutrients**.

## Acceptance Criteria

1. ✅ **Given** my flower is growing  
   **When** I use tools to advance flower growth  
   **Then** I should see:
   - Currency increases as flower grows (e.g., +1 per growth stage)
   - Currency is displayed in UI (top right or near nutrients tool)
   - Currency balance updates in real-time
   - Currency persists across sessions (via local storage - future story)
   - Currency can be spent on nutrients (already implemented in Story 3.8)

## Tasks / Subtasks

- [x] Add currency earning logic (AC: 1)
  - [x] Award currency when flower grows (e.g., +2 per growth stage advancement) ✅
  - [x] Award currency when flower reaches new stage ✅
  - [x] Calculate currency based on growth progress (2, 4, 6, 8, 10 per stage) ✅
  
- [x] Update currency display (AC: 1)
  - [x] Add currency display component (top right) ✅
  - [x] Display current currency balance ✅
  - [x] Show currency icon/emoji (💰) ✅
  - [x] Update display in real-time ✅
  
- [x] Integrate currency earning with growth system (AC: 1)
  - [x] Award currency when advanceGrowth is called ✅
  - [x] Award currency when stage changes ✅
  - [x] Update currency state in GameContext ✅
  
- [x] Test currency earning (AC: 1)
  - [x] Verify currency increases as flower grows ✅
  - [x] Verify currency is displayed correctly ✅
  - [x] Verify currency updates in real-time ✅
  - [x] Verify currency can be spent on nutrients ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for currency state (already exists)
- **Growth System:** Currency awarded based on growth stages
- **UI Display:** Currency display component near tools or top right
- **Real-time Updates:** Currency updates when growth advances

### Source Tree Components to Touch

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add currency earning logic to advanceGrowth
- `src/components/ToolPanel/ToolPanel.jsx` - Add currency display component

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add currency earning)
│   └── components/
│       └── ToolPanel/
│           └── ToolPanel.jsx (MODIFIED - add currency display)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: currency increases, display updates, real-time updates
- Test currency earning with different growth stages
- Verify currency spending on nutrients still works

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture specification
- Currency state already exists in GameContext (from Story 2.3)
- Currency spending already implemented (Story 3.8)

**Important Note:**
- Currency should increase as flower grows (e.g., +1 per stage advancement)
- Currency display should be visible and accessible
- Currency earning should be tied to growth progress
- Currency state already exists, just need to add earning logic

**Dependencies:**
- Story 2.3 must be completed (Flower Growth Stages System - currency state exists)
- Story 3.8 must be completed (Nutrients Tool - currency spending exists)

### References

- [Source: docs/epics.md#Story-5.1] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR4] - Currency System requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/5-1-currency-system-earning-and-display.context.xml](./5-1-currency-system-earning-and-display.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Currency earning logic added to advanceGrowth function
- ✅ Currency awarded when flower advances to new stage (2, 4, 6, 8, 10 per stage)
- ✅ Currency amount increases with later stages (more currency for later growth stages)
- ✅ Currency state updated in GameContext (setCurrency)
- ✅ CurrencyDisplay component created (top right corner)
- ✅ Currency display shows current balance with currency icon (💰)
- ✅ Currency display updates in real-time (React Context)
- ✅ CurrencyDisplay component added to App.jsx (top right positioning)
- ✅ Currency display styled appropriately (semi-transparent black background, backdrop blur)
- ✅ Currency earning integrated with growth system (advanceGrowth callback)

**Note:** Story 5.1 implements currency earning when flower advances to new growth stages. Currency is awarded based on stage advancement (2 for sprout, 4 for firstPetals, 6 for stemLeaves, 8 for bud, 10 for fullBloom). CurrencyDisplay component shows current balance in top right corner. Currency can be spent on nutrients (already implemented in Story 3.8).

### File List

**Created:**
- `src/components/CurrencyDisplay/CurrencyDisplay.jsx` - Currency display component (top right corner)
- `docs/sprint-artifacts/5-1-currency-system-earning-and-display.context.xml` - Story context XML

**Modified:**
- `src/contexts/GameContext.jsx` - Added currency earning logic to advanceGrowth (award currency on stage advancement)
- `src/App.jsx` - Added CurrencyDisplay component (top right corner)

**Structure:**
- Currency earning: Awarded when advancing to new growth stage (2, 4, 6, 8, 10 per stage)
- Currency calculation: (currentIndex + 1) * 2 currency per stage advancement
- CurrencyDisplay component: Top right corner, semi-transparent background, currency icon + balance
- Real-time updates: Currency display updates automatically via React Context

