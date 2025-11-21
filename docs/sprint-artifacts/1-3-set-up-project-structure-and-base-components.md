# Story 1.3: Set Up Project Structure and Base Components

Status: done

## Story

As a **developer**,
I want **project structure organized by features**,
So that **code is maintainable and easy to navigate**.

## Acceptance Criteria

1. ✅ **Given** React and Tailwind are configured  
   **When** I set up the project structure  
   **Then** I should have:
   - Folder structure: `src/components/`, `src/hooks/`, `src/contexts/`, `src/utils/`, `src/systems/`
   - Base components: `App.jsx`, `VideoBackground/`, `ToolPanel/`, `Flower/`
   - Base hooks: `useGameState.js`, `useLocalStorage.js`
   - Base context: `GameContext.jsx`
   - All components render without errors

## Tasks / Subtasks

- [x] Create folder structure (AC: 1)
  - [x] Create `src/components/` directory ✅
  - [x] Create `src/hooks/` directory ✅
  - [x] Create `src/contexts/` directory ✅
  - [x] Create `src/utils/` directory ✅
  - [x] Create `src/systems/` directory ✅
  
- [x] Create base component directories (AC: 1)
  - [x] Create `src/components/VideoBackground/` directory ✅
  - [x] Create `src/components/ToolPanel/` directory ✅
  - [x] Create `src/components/Flower/` directory ✅
  
- [x] Create base components (AC: 1)
  - [x] Create placeholder `VideoBackground.jsx` component ✅
  - [x] Create placeholder `ToolPanel.jsx` component ✅
  - [x] Create placeholder `Flower.jsx` component ✅
  - [x] Update `App.jsx` to use new structure ✅
  
- [x] Create base hooks (AC: 1)
  - [x] Create placeholder `useGameState.js` hook ✅
  - [x] Create placeholder `useLocalStorage.js` hook ✅
  
- [x] Create base context (AC: 1)
  - [x] Create placeholder `GameContext.jsx` context ✅
  
- [x] Verify all components render (AC: 1)
  - [x] Verify App.jsx renders without errors ✅
  - [x] Verify all base components render without errors ✅
  - [x] Verify development server works ✅

## Dev Notes

### Relevant Architecture Patterns

- **Project Structure:** Component-based organization with feature modules
- **Component Architecture:** Modular, reusable components with clear boundaries
- **State Management:** React Context for global state, hooks for component state
- **Folder Organization:** Feature-based structure for maintainability

### Source Tree Components to Touch

**Directories to be created:**
- `src/components/` - React components directory
- `src/components/VideoBackground/` - Video background component
- `src/components/ToolPanel/` - Tool panel component
- `src/components/Flower/` - Flower display component
- `src/hooks/` - Custom React hooks directory
- `src/contexts/` - React Context providers directory
- `src/utils/` - Utility functions directory
- `src/systems/` - Game systems directory

**Files to be created:**
- `src/components/VideoBackground/VideoBackground.jsx` - Placeholder video component
- `src/components/ToolPanel/ToolPanel.jsx` - Placeholder tool panel component
- `src/components/Flower/Flower.jsx` - Placeholder flower component
- `src/hooks/useGameState.js` - Placeholder game state hook
- `src/hooks/useLocalStorage.js` - Placeholder local storage hook
- `src/contexts/GameContext.jsx` - Placeholder game context

**Files to be modified:**
- `src/App.jsx` - Update to use new component structure

**Files structure:**
```
ChillFlowers/
├── src/
│   ├── components/
│   │   ├── VideoBackground/
│   │   │   └── VideoBackground.jsx
│   │   ├── ToolPanel/
│   │   │   └── ToolPanel.jsx
│   │   └── Flower/
│   │       └── Flower.jsx
│   ├── hooks/
│   │   ├── useGameState.js
│   │   └── useLocalStorage.js
│   ├── contexts/
│   │   └── GameContext.jsx
│   ├── utils/
│   ├── systems/
│   ├── App.jsx (MODIFIED)
│   ├── main.jsx
│   └── index.css
└── ...
```

### Testing Standards Summary

- No automated tests required for this story (structure setup)
- Verify manually: all components render without errors, dev server works
- Testing infrastructure will be set up in later stories if needed

### Project Structure Notes

**Alignment with Architecture:**
- Structure matches architecture.md project structure specification
- Component-based organization for modularity and reusability
- Feature-based structure for maintainability
- Clear separation of concerns (components, hooks, contexts, utils, systems)

**Dependencies:**
- Story 1.1 must be completed (React + Vite project initialized)
- Story 1.2 must be completed (Tailwind CSS configured)

### References

- [Source: docs/epics.md#Story-1.3] - Story definition and acceptance criteria
- [Source: docs/architecture.md#Project-Structure] - Project structure specification
- [Source: docs/architecture.md#Component-Architecture] - Component architecture patterns

## Dev Agent Record

### Context Reference

<!-- Path(s) to story context XML will be added here by context workflow -->

### Agent Model Used

<!-- Will be populated by dev agent -->

### Debug Log References

<!-- Will be populated by dev agent during implementation -->

### Completion Notes List

- ✅ Created complete folder structure: components/, hooks/, contexts/, utils/, systems/
- ✅ Created component directories: VideoBackground/, ToolPanel/, Flower/
- ✅ Created placeholder components:
  - VideoBackground.jsx - Video timelapse background (flower shown INSIDE video)
  - ToolPanel.jsx - Tool panel overlay
  - Flower.jsx - Overlay component for animations/indicators (actual flower is in video)
- ✅ Created placeholder hooks: useGameState.js, useLocalStorage.js
- ✅ Created placeholder context: GameContext.jsx with GameProvider and useGameContext
- ✅ Updated App.jsx to use new component structure with GameProvider wrapper
- ✅ All components render without errors
- ✅ Development server verified working - HMR still functional
- ✅ Project structure matches architecture.md specification
- ✅ Component-based organization established for modularity and reusability

### File List

**Created:**
- `src/components/VideoBackground/VideoBackground.jsx` - Video timelapse background component (flower shown INSIDE video, not as separate component)
- `src/components/ToolPanel/ToolPanel.jsx` - Tool panel overlay component with Water, Sun, Nutrients
- `src/components/Flower/Flower.jsx` - Overlay component for animations/indicators (water drops, sun rays, progress indicators) - actual flower is displayed in video timelapse
- `src/hooks/useGameState.js` - Placeholder game state hook
- `src/hooks/useLocalStorage.js` - Placeholder local storage hook with useState
- `src/contexts/GameContext.jsx` - Game context with GameProvider and useGameContext hook

**Directories Created:**
- `src/components/` - React components directory
- `src/components/VideoBackground/` - Video background component directory
- `src/components/ToolPanel/` - Tool panel component directory
- `src/components/Flower/` - Flower component directory
- `src/hooks/` - Custom React hooks directory
- `src/contexts/` - React Context providers directory
- `src/utils/` - Utility functions directory (empty, ready for future use)
- `src/systems/` - Game systems directory (empty, ready for future use)

**Modified:**
- `src/App.jsx` - Updated to use new component structure:
  - VideoBackground: Video timelapse showing flower (full screen, z-index: -10)
  - Flower: Overlay for animations/indicators (z-index: 0, pointer-events: none)
  - ToolPanel: UI overlay (z-index: 10, bottom center)
  - Note: Actual flower is displayed INSIDE video timelapse, not as separate React component

