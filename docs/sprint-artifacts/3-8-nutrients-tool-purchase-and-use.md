# Story 3.8: Nutrients Tool - Purchase and Use

Status: done

## Story

As a **player**,
I want **to purchase and use nutrients on the flower**,
So that **I can help the flower grow by spending currency**.

## Acceptance Criteria

1. ✅ **Given** I have enough currency (currency >= price)  
   **When** I click the Nutrients tool button  
   **Then** I should see:
   - Currency decreases by price amount (e.g., 10)
   - Flower growth advances (advanceGrowth function)
   - Visual feedback shows nutrients being used (animation/indicator)
   - Video position syncs with new growth progress
   - Flower progress updates
   - Button disables if currency becomes insufficient after purchase

## Tasks / Subtasks

- [x] Add nutrients purchase and usage function to GameContext (AC: 1)
  - [x] Create useNutrients function in GameContext ✅
  - [x] Decrease currency by price amount (e.g., 10) ✅
  - [x] Call advanceGrowth function when nutrients are used ✅
  - [x] Prevent nutrients usage when currency < price ✅
  
- [x] Connect Nutrients tool button to nutrients usage (AC: 1)
  - [x] Add useNutrients function call to Nutrients button ✅
  - [x] Handle nutrients usage from button click ✅
  - [x] Update currency display after usage ✅
  
- [x] Add visual feedback for nutrients usage (AC: 1)
  - [x] Add nutrients animation on Flower component ✅
  - [x] Show visual indicator when nutrients are used ✅
  - [x] Ensure animation is visible over video ✅
  
- [x] Test nutrients usage functionality (AC: 1)
  - [x] Verify currency decreases when nutrients are used ✅
  - [x] Verify flower growth advances when nutrients are used ✅
  - [x] Verify visual feedback shows nutrients usage ✅
  - [x] Verify button disables when currency becomes insufficient ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for currency state and growth functions
- **Growth System:** advanceGrowth function from Story 2.3
- **Visual Feedback:** Animation overlay on Flower component
- **Currency System:** Currency decrease when nutrients are purchased

### Source Tree Components to Touch

**Files to be modified:**
- `src/contexts/GameContext.jsx` - Add useNutrients function
- `src/components/ToolPanel/ToolPanel.jsx` - Connect nutrients usage to button
- `src/components/Flower/Flower.jsx` - Add nutrients animation

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── contexts/
│   │   └── GameContext.jsx (MODIFIED - add useNutrients function)
│   └── components/
│       ├── ToolPanel/
│       │   └── ToolPanel.jsx (MODIFIED - connect nutrients usage)
│       └── Flower/
│           └── Flower.jsx (MODIFIED - add nutrients animation)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: currency decreases, flower growth advances, visual feedback shows
- Test nutrients usage with different currency amounts

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture decision
- Growth system (advanceGrowth) matches Story 2.3 implementation
- Visual feedback aligns with Flower overlay component architecture

**Important Note:**
- Nutrients purchase decreases currency by price (e.g., 10)
- Nutrients usage calls advanceGrowth function (Story 2.3)
- Visual feedback shows nutrients animation
- Nutrients can only be used when currency >= price

**Dependencies:**
- Story 3.7 must be completed (Nutrients tool button and currency display)
- Story 2.3 must be completed (Growth stages system)

### References

- [Source: docs/epics.md#Story-3.8] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR2.8] - Nutrients Tool Purchase requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-8-nutrients-tool-purchase-and-use.context.xml](./3-8-nutrients-tool-purchase-and-use.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ useNutrients function added to GameContext
- ✅ Currency decreases by price amount (10) when nutrients are purchased
- ✅ advanceGrowth function called when nutrients are used (progress increases by 0.1)
- ✅ Nutrients usage prevented when currency < price (returns false)
- ✅ Nutrients button onClick handler added (handleNutrientsClick)
- ✅ Nutrients button connected to useNutrients function
- ✅ Currency display updates in real-time after usage
- ✅ Nutrients animation added to Flower component
- ✅ Visual feedback shows nutrients animation when nutrients are used
- ✅ Animation visible over video (absolute positioned with z-index: 0)
- ✅ Nutrients animation triggers when currency decreases
- ✅ Animation shows nutrients icon rotating and scaling
- ✅ Button disables automatically when currency becomes insufficient (via canAffordNutrients check)

**Note:** Story 3.8 implements nutrients purchase and usage functionality. The useNutrients function decreases currency by price (10) and advances flower growth. Visual feedback shows nutrients animation on Flower component. Button disables when currency becomes insufficient after purchase.

### File List

**Modified:**
- `src/contexts/GameContext.jsx` - Added useNutrients function that decreases currency by price and calls advanceGrowth
- `src/components/ToolPanel/ToolPanel.jsx` - Added handleNutrientsClick function and onClick handler to Nutrients button
- `src/components/Flower/Flower.jsx` - Added nutrients animation that triggers when nutrients are used

**Created:**
- `docs/sprint-artifacts/3-8-nutrients-tool-purchase-and-use.context.xml` - Story context XML

**Structure:**
- useNutrients function: Decreases currency by price (10), calls advanceGrowth(0.1), returns true/false
- Nutrients animation: Particles rotate and scale, fade out, triggered by currency decrease
- Button handler: handleNutrientsClick function calls useNutrients when button is clicked and currency >= price
- Visual feedback: Nutrients animated with CSS keyframes (rotation and scaling), visible over video

