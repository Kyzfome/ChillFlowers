# Story 6.3: Garden Pot Component

Status: done

## Story

As a **player**,
I want **to see individual pots with my flowers**,
So that **I can appreciate each flower I've grown**.

## Acceptance Criteria

1. ✅ **Given** I am viewing the garden  
   **When** I look at a pot  
   **Then** I should see:
   - Pot visualization (container)
   - Flower image/thumbnail in pot
   - Flower type identifier (if different types exist)
   - Date planted (optional)
   - Pot is styled consistently with garden theme

## Tasks / Subtasks

- [x] Create Pot component (AC: 1)
  - [x] Create component to display individual pot ✅
  - [x] Display pot visualization (container) ✅
  - [x] Display flower icon/emoji in pot ✅
  - [x] Show date planted ✅
  
- [x] Style pot component (AC: 1)
  - [x] Style pot container (amber/brown theme) ✅
  - [x] Style flower display area ✅
  - [x] Add hover effects ✅
  - [x] Consistent styling with garden theme ✅
  
- [x] Display flower information (AC: 1)
  - [x] Show flower stage/info ✅
  - [x] Show date planted (formatted) ✅
  - [x] Display flower icon/emoji ✅
  
- [x] Integrate with GardenView (AC: 1)
  - [x] Pot component used in GardenView ✅
  - [x] Each flower gets its own pot ✅
  - [x] Pots arranged in grid ✅

## Completion Notes List

- ✅ Pot component created to display individual planted flower
- ✅ Pot visualization with amber/brown container theme
- ✅ Flower icon (🌺) displayed in pot
- ✅ Date planted displayed (formatted with toLocaleDateString)
- ✅ Flower stage displayed ("Full Bloom")
- ✅ Hover effects added (scale-105, shadow-xl)
- ✅ Styled consistently with garden theme (amber gradient)
- ✅ Integrated with GardenView component (grid layout)

### File List

**Created:**
- `src/components/Garden/Pot.jsx` - Individual pot component

**Structure:**
- Pot container: Amber/brown gradient theme
- Flower display: Large flower icon (🌺) in centered area
- Flower info: Stage name and date planted
- Hover effects: Scale and shadow on hover

