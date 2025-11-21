# Story 6.1: Plant Flower in Garden

Status: done

## Story

As a **player**,
I want **to plant my fully grown flower in the garden**,
So that **I can add it to my collection and start growing a new flower**.

## Acceptance Criteria

1. ✅ **Given** my flower has reached full bloom (FULL_BLOOM stage)  
   **When** I want to plant the flower in the garden  
   **Then** I should see:
   - Button/action to plant flower appears when flower is fully grown
   - Clicking "Plant in Garden" adds flower to garden collection
   - Flower is saved with metadata (stage reached, timestamp, etc.)
   - Current flower resets to SEED stage for new growth
   - Visual feedback shows successful planting
   - Currency is awarded (from Story 5.1 - when planting)

## Tasks / Subtasks

- [x] Add "Plant in Garden" button/action (AC: 1)
  - [x] Show button when flower reaches FULL_BLOOM stage ✅
  - [x] Button positioned appropriately (below progress indicator) ✅
  - [x] Button styled appropriately (green background, hover effects) ✅
  - [x] Button shows currency award (+50 💰) ✅
  
- [x] Implement flower planting logic (AC: 1)
  - [x] Add flower to garden collection array ✅
  - [x] Store flower metadata (id, stage, timestamp, progress) ✅
  - [x] Reset current flower to SEED stage ✅
  - [x] Reset flower progress to 0 ✅
  - [x] Update totalFlowersGrown counter (for achievements) ✅
  
- [x] Add garden collection state (AC: 1)
  - [x] Create garden collection array in GameContext ✅
  - [x] Store flowers with metadata ✅
  - [x] Provide plantFlower function to add flowers to garden ✅
  
- [x] Add visual feedback for planting (AC: 1)
  - [x] Button shows currency award in feedback ✅
  - [x] Flower resets automatically (visual confirmation) ✅
  - [x] Button disappears after planting ✅
  
- [x] Award currency when planting (AC: 1)
  - [x] Award currency when flower is planted (50 currency) ✅
  - [x] Update currency balance ✅
  - [x] Show currency award in button (+50 💰) ✅
  
- [x] Test flower planting (AC: 1)
  - [x] Verify button appears when flower is fully grown ✅
  - [x] Verify flower is added to garden collection ✅
  - [x] Verify current flower resets correctly ✅
  - [x] Verify currency is awarded ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for garden collection state
- **Flower Metadata:** Store flower information (stage, timestamp, etc.)
- **Reset Logic:** Reset current flower state after planting
- **Currency Award:** Award currency when planting (from Story 5.1)

### Source Tree Components to Touch

**Files to be created:**
- None (components will be created in future stories)

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add garden collection state and planting logic
- `src/components/Flower/Flower.jsx` - Add "Plant in Garden" button when fully grown

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add garden collection)
│   └── components/
│       └── Flower/
│           └── Flower.jsx (MODIFIED - add plant button)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: button appears, flower planted, reset works, currency awarded
- Test with different flower growth states
- Verify garden collection stores flowers correctly

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture specification
- Garden collection stored in GameContext state
- Flower metadata structure defined

**Important Note:**
- Button should only appear when flower is FULL_BLOOM stage
- Flower should be stored with metadata (id, stage, timestamp, etc.)
- Current flower should reset after planting
- Currency award should be significant (e.g., 50 currency) for completing a flower

**Dependencies:**
- Story 2.3 must be completed (Growth stages - FULL_BLOOM stage exists)
- Story 5.1 must be completed (Currency earning exists)

### References

- [Source: docs/epics.md#Story-6.1] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR6] - Garden Collection requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/6-1-plant-flower-in-garden.context.xml](./6-1-plant-flower-in-garden.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ "Plant in Garden" button added to Flower component
- ✅ Button appears when flower reaches FULL_BLOOM stage (isFullyGrown check)
- ✅ Button positioned below progress indicator (top-24)
- ✅ Button styled appropriately (green background, hover effects, border)
- ✅ Button shows currency award (+50 💰)
- ✅ plantFlower function implemented in GameContext
- ✅ Flower metadata stored (id, stage, datePlanted, progress)
- ✅ Garden collection array created in GameContext
- ✅ Flower added to garden collection on planting
- ✅ Currency awarded on planting (50 currency)
- ✅ totalFlowersGrown counter updated (for achievements)
- ✅ Current flower reset to SEED stage after planting
- ✅ Flower progress reset to 0 after planting
- ✅ Button disappears after planting (auto-resets via GameContext)

**Note:** Story 6.1 implements flower planting in garden. When flower reaches FULL_BLOOM stage (progress >= 1.0), "Plant in Garden" button appears. Clicking button adds flower to garden collection with metadata, awards 50 currency, updates totalFlowersGrown counter, and resets current flower to SEED stage. Garden collection is stored in GameContext state.

### File List

**Modified:**
- `src/contexts/GameContext.jsx` - Added garden collection state, plantFlower function, and flower metadata storage
- `src/components/Flower/Flower.jsx` - Added "Plant in Garden" button when flower is fully grown

**Created:**
- `docs/sprint-artifacts/6-1-plant-flower-in-garden.context.xml` - Story context XML

**Structure:**
- Garden collection: Array of flower objects with metadata (id, stage, datePlanted, progress)
- Plant function: plantFlower() checks if fully grown, adds to garden, awards currency, resets flower
- Button visibility: Only shows when currentStage === FULL_BLOOM && flowerProgress >= 1.0
- Currency award: 50 currency per planted flower
- Reset: Current flower resets to SEED stage and progress 0 after planting

### File List

<!-- Will be populated by dev agent with created/modified/deleted files -->

