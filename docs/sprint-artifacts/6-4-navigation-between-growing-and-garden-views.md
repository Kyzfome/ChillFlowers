# Story 6.4: Navigation Between Growing and Garden Views

Status: done

## Story

As a **player**,
I want **to switch between growing and garden views**,
So that **I can grow new flowers or view my collection**.

## Acceptance Criteria

1. ✅ **Given** I am in growing view or garden view  
   **When** I click the navigation button  
   **Then**:
   - View switches smoothly (fade transition)
   - Growing view shows current flower and tools
   - Garden view shows collection of grown flowers
   - Navigation button indicates current view
   - State persists between view switches

## Tasks / Subtasks

- [x] Add viewMode state to GameContext (AC: 1)
  - [x] Create viewMode state ('growing' or 'garden') ✅
  - [x] Add setViewMode function ✅
  - [x] Provide viewMode in context value ✅
  
- [x] Create navigation button (AC: 1)
  - [x] Add ViewNavigation component ✅
  - [x] Button positioned (top left) ✅
  - [x] Button text changes based on viewMode ✅
  - [x] Button icon changes based on viewMode ✅
  
- [x] Implement view switching (AC: 1)
  - [x] AppContent component switches views ✅
  - [x] Growing view shows VideoBackground, Flower, ToolPanel ✅
  - [x] Garden view shows GardenView ✅
  - [x] Smooth transition between views ✅
  
- [x] Add navigation button to UI (AC: 1)
  - [x] Button added to CurrencyDisplay component ✅
  - [x] Button always visible ✅
  - [x] Button styled appropriately ✅

## Completion Notes List

- ✅ viewMode state added to GameContext ('growing' or 'garden')
- ✅ setViewMode function added to switch views
- ✅ ViewNavigation component created (top left button)
- ✅ Navigation button text changes ("View Garden" / "Grow Flower")
- ✅ Navigation button icon changes (🌿 / 🌱)
- ✅ AppContent component switches between views
- ✅ Growing view shows VideoBackground, Flower, ToolPanel
- ✅ Garden view shows GardenView component
- ✅ View state persists between switches
- ✅ Navigation button always visible

### File List

**Created:**
- `src/components/Garden/GardenView.jsx` - Garden view component (Story 6.2)
- `src/components/Garden/Pot.jsx` - Pot component (Story 6.3)

**Modified:**
- `src/contexts/GameContext.jsx` - Added viewMode state and setViewMode function
- `src/App.jsx` - Added AppContent component to switch between views
- `src/components/CurrencyDisplay/CurrencyDisplay.jsx` - Added ViewNavigation component

**Structure:**
- View state: viewMode in GameContext ('growing' or 'garden')
- Navigation: ViewNavigation button in top left corner
- View switching: AppContent component conditionally renders views
- Growing view: VideoBackground + Flower + ToolPanel
- Garden view: GardenView component

