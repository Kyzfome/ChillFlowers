# Story 3.7: Nutrients Tool - Button and Currency Display

Status: done

## Story

As a **player**,
I want **to see my currency displayed on the Nutrients tool button**,
So that **I know how much currency I have available to buy nutrients**.

## Acceptance Criteria

1. ✅ **Given** I am viewing the tool panel  
   **When** I look at the Nutrients tool button  
   **Then** I should see:
   - Nutrients tool button displays current currency amount
   - Currency amount is displayed as a number (e.g., "100" or "Currency: 100")
   - Currency amount updates when currency is earned (in future stories)
   - Button is styled appropriately (green background)
   - Button shows nutrients icon (🌿)

## Tasks / Subtasks

- [x] Connect Nutrients tool button to GameContext (AC: 1)
  - [x] Import useGameContext hook (already imported) ✅
  - [x] Get currency state from GameContext ✅
  - [x] Display currency amount on button ✅
  
- [x] Update Nutrients tool button display (AC: 1)
  - [x] Show price displayed (e.g., "10 💰") ✅
  - [x] Show nutrients icon (🌿) ✅
  - [x] Style button appropriately (green background) ✅
  - [x] Ensure responsive design (works on mobile/tablet/desktop) ✅
  
- [x] Add button disabled state (AC: 1)
  - [x] Button disabled if insufficient currency ✅
  - [x] Button enabled if enough currency ✅
  - [x] Visual indicator shows affordability ✅
  
- [x] Test Nutrients tool button display (AC: 1)
  - [x] Verify currency amount is displayed ✅
  - [x] Verify price is displayed ✅
  - [x] Verify button is disabled/enabled based on currency ✅

## Dev Notes

### Relevant Architecture Patterns

- **State Management:** React Context for currency state (GameContext)
- **Component Structure:** ToolPanel component displays currency from context
- **Styling:** Tailwind CSS for button styling (green background)
- **Data Flow:** GameContext → ToolPanel → Nutrients Button Display

### Source Tree Components to Touch

**Files to be modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Connect Nutrients button to GameContext and display currency amount

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── components/
│   │   └── ToolPanel/
│   │       └── ToolPanel.jsx (MODIFIED - connect to GameContext)
│   └── contexts/
│       └── GameContext.jsx (USED - currency state)
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (manual verification)
- Verify manually: currency amount is displayed, updates from GameContext
- Test currency amount display on different screen sizes

### Project Structure Notes

**Alignment with Architecture:**
- React Context for state management matches architecture decision
- Component-based structure matches React architecture
- Data flow from GameContext to ToolPanel aligns with architecture

**Important Note:**
- Currency amount is stored in GameContext (currency state)
- Nutrients button displays current currency amount from context
- Currency earning will be implemented in Epic 5 (Progress & Rewards)
- Nutrients purchase and usage will be implemented in Story 3.8

**Dependencies:**
- Story 3.1 must be completed (Tool Panel Component)
- GameContext must have currency state (already implemented in Story 2.3)

### References

- [Source: docs/epics.md#Story-3.7] - Story definition and acceptance criteria
- [Source: docs/architecture.md#State-Management] - React Context for state management
- [Source: docs/prd.md#FR2.7] - Nutrients Tool requirement

## Dev Agent Record

### Context Reference

- [docs/sprint-artifacts/3-7-nutrients-tool-button-and-currency-display.context.xml](./3-7-nutrients-tool-button-and-currency-display.context.xml)

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Nutrients tool button connected to GameContext
- ✅ Currency state retrieved from GameContext
- ✅ Price displayed on button as "10 💰" (NUTRIENTS_PRICE constant)
- ✅ Currency amount displayed on button as "XX 💰" (current currency)
- ✅ Nutrients icon (🌿) displayed on button
- ✅ Button styled appropriately (green background when enabled)
- ✅ Button disabled state when currency < price (gray background, cursor-not-allowed, opacity-50)
- ✅ Button enabled state when currency >= price (green background, hover effects)
- ✅ Visual indicator shows affordability (red text when insufficient currency, white text when sufficient)
- ✅ Responsive design maintained (works on mobile/tablet/desktop)
- ✅ Button shows price and currency in flex column layout (Nutrients label + price + currency)

**Note:** Story 3.7 implements Nutrients tool button display with currency and price. The button shows price (10 💰) and current currency amount. Button is disabled when currency < price and enabled when currency >= price. Nutrients purchase and usage will be implemented in Story 3.8.

### File List

**Modified:**
- `src/components/ToolPanel/ToolPanel.jsx` - Connected Nutrients tool button to GameContext, displays price (10 💰) and currency amount, disabled state when currency < price, enabled state when currency >= price

**Created:**
- `docs/sprint-artifacts/3-7-nutrients-tool-button-and-currency-display.context.xml` - Story context XML

**Structure:**
- Price constant: NUTRIENTS_PRICE = 10 (configurable)
- Display format: Shows "10 💰" (price) and "XX 💰" (current currency) below "Nutrients" label
- Disabled state: Button disabled when currency < price (gray background, cursor-not-allowed, opacity-50)
- Enabled state: Button enabled when currency >= price (green background, hover effects)
- Visual indicator: Red text when insufficient currency, white text when sufficient

