# Story 6.2: Garden View Component

Status: done

## Story

As a **player**,
I want **to view my garden collection**,
So that **I can see all the flowers I've grown**.

## Acceptance Criteria

1. ✅ **Given** I have planted flowers  
   **When** I navigate to garden view  
   **Then** I should see:
   - Grid layout showing pots with grown flowers
   - Each pot displays the flower I grew
   - Pots are arranged in rows and columns
   - Garden view is accessible from main screen
   - Smooth transition between growing view and garden view

## Tasks / Subtasks

- [x] Create GardenView component (AC: 1)
  - [x] Create component with grid layout ✅
  - [x] Display garden collection from GameContext ✅
  - [x] Map over garden array to display pots ✅
  - [x] Add empty state when no flowers ✅
  
- [x] Implement grid layout (AC: 1)
  - [x] Use Tailwind grid utilities (grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4) ✅
  - [x] Add gap between pots ✅
  - [x] Responsive grid layout ✅
  
- [x] Add garden header (AC: 1)
  - [x] Display garden title ✅
  - [x] Show flower count ✅
  - [x] Style header appropriately ✅
  
- [x] Integrate with navigation (AC: 1)
  - [x] Garden view accessible via viewMode state ✅
  - [x] View switches smoothly between growing and garden ✅
  - [x] Garden view shows collection ✅

## Completion Notes List

- ✅ GardenView component created with grid layout
- ✅ Grid layout displays pots with grown flowers (responsive: 1-4 columns)
- ✅ Empty state added when no flowers planted
- ✅ Garden header displays title and flower count
- ✅ Garden collection accessed from GameContext
- ✅ Pots mapped from garden array
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Styled with green gradient background (garden theme)

### File List

**Created:**
- `src/components/Garden/GardenView.jsx` - Garden view component

**Modified:**
- `src/App.jsx` - Added AppContent component to switch between views

**Structure:**
- Grid layout: Tailwind grid with responsive columns (1-4 columns)
- Empty state: Message when garden is empty
- Garden header: Title and flower count display

