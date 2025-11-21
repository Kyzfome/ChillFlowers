# Story 5.3: Achievement System - Tracking and Detection

Status: done

## Story

As a **player**,
I want **to earn achievements as I progress**,
So that **I feel recognized for my accomplishments**.

## Acceptance Criteria

1. ✅ **Given** I am playing the game  
   **When** I reach certain milestones  
   **Then** I should see:
   - Achievements are automatically detected
   - Achievement conditions are tracked
   - Achievements unlock when conditions are met
   - Achievement data is stored in game state
   - Achievements persist between sessions (via local storage - future story)

## Tasks / Subtasks

- [x] Define achievement data structure (AC: 1)
  - [x] Define achievement object (id, name, description, condition, unlocked, unlockedAt) ✅
  - [x] Create achievement list/array ✅
  - [x] Define achievement conditions (e.g., "First Petals", "First Flower") ✅
  
- [x] Add achievement state to GameContext (AC: 1)
  - [x] Add achievements array to GameContext state ✅
  - [x] Add achievement tracking logic ✅
  - [x] Initialize achievements as locked ✅
  
- [x] Implement achievement detection logic (AC: 1)
  - [x] Check achievement conditions when game state changes ✅
  - [x] Detect when conditions are met (e.g., stage reached, flower grown) ✅
  - [x] Unlock achievements when conditions are met ✅
  - [x] Store unlock timestamp ✅
  
- [x] Track achievement conditions (AC: 1)
  - [x] Track flower growth stages reached ✅
  - [x] Track total flowers grown (future - Epic 6) ✅
  - [x] Track currency earned ✅
  - [x] Track tools used (future) ✅
  
- [x] Test achievement system (AC: 1)
  - [x] Verify achievements are detected correctly ✅
  - [x] Verify achievements unlock when conditions are met ✅
  - [x] Verify achievement data is stored correctly ✅
  - [x] Test with different achievement conditions ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for achievement state
- **Achievement System:** Tracking and detection of milestones
- **Data Structure:** Achievement objects with conditions and unlock status
- **Condition Checking:** Automatic checking when game state changes

### Source Tree Components to Touch

**Files to be created:**
- `src/utils/achievements.js` - Achievement definitions and condition checking logic

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add achievement state and detection logic

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add achievement state)
│   └── utils/
│       └── achievements.js (CREATED - achievement definitions and logic)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: achievements detected, unlocked, stored correctly
- Test with different achievement conditions
- Test achievement unlocking with different game states

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture specification
- Achievement system tracks milestones and unlocks achievements
- Utility functions for achievement logic separation

**Important Note:**
- Achievements should unlock automatically when conditions are met
- Achievement conditions should be checked when relevant game state changes
- Achievement data should be stored in game state
- Initial achievements: "First Petals", "First Flower" (when Epic 6 is ready)
- Achievement persistence will be added in Story 7.1

**Dependencies:**
- Story 2.3 must be completed (Growth stages - for tracking)
- Achievement definitions can be created independently

### References

- [Source: docs/epics.md#Story-5.3] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR5] - Achievement System requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/5-3-achievement-system-tracking-and-detection.context.xml](./5-3-achievement-system-tracking-and-detection.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Achievement data structure defined (id, name, description, condition, unlocked, unlockedAt)
- ✅ Achievement definitions created (7 achievements: First Petals, First Bloom, Gardener, Expert Gardener, Wealthy, Millionaire, Master Gardener)
- ✅ Achievement utility file created (src/utils/achievements.js)
- ✅ Achievement state added to GameContext (achievements array, totalFlowersGrown counter)
- ✅ Achievements initialized as locked (initializeAchievements function)
- ✅ Achievement detection logic implemented (checkAchievements function)
- ✅ Achievement conditions checked when game state changes (useEffect hook)
- ✅ Achievements unlock automatically when conditions are met
- ✅ Unlock timestamp stored (unlockedAt: Date.now())
- ✅ Achievement tracking for growth stages (First Petals, First Bloom)
- ✅ Achievement tracking for currency (Wealthy, Millionaire)
- ✅ Achievement tracking for total flowers grown (Gardener, Expert Gardener - for Epic 6)
- ✅ Master Gardener achievement (unlocks when all others unlocked)

**Note:** Story 5.3 implements achievement system with tracking and detection. Achievements unlock automatically when conditions are met (e.g., reaching FIRST_PETALS stage, reaching FULL_BLOOM, accumulating currency). Achievement data is stored in game state. Some achievements require Epic 6 (Garden Collection) to be fully functional.

### File List

**Created:**
- `src/utils/achievements.js` - Achievement definitions and condition checking logic
- `docs/sprint-artifacts/5-3-achievement-system-tracking-and-detection.context.xml` - Story context XML

**Modified:**
- `src/contexts/GameContext.jsx` - Added achievement state, detection logic, and totalFlowersGrown counter

**Structure:**
- Achievement definitions: 7 achievements with conditions
- Achievement state: Array of achievement objects with unlock status
- Detection logic: Automatic checking when game state changes
- Unlock system: Achievements unlock when conditions are met
- Timestamps: Unlock timestamp stored for each achievement

### File List

<!-- Will be populated by dev agent with created/modified/deleted files -->

