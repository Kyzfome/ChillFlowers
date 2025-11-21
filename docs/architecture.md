# Architecture

## Executive Summary

ChillFlowers is a minimalist web browser relaxation game built as a React Single Page Application (SPA) using Vite, Tailwind CSS, and modern React patterns. The architecture emphasizes simplicity, performance, and a seamless video-integrated experience. The application uses React components for modular UI, Tailwind CSS for rapid styling, HTML5 video timelapses as background with overlay interface, React Context for state management, and Local Storage for persistence.

**Key Architectural Principles:**
1. **React Component Architecture** - Modular, reusable components with clear boundaries
2. **Tailwind CSS Utility-First** - Rapid styling with consistent design system
3. **Performance Focused** - 60fps mini-game, smooth video playback, fast interactions
4. **Client-Side Only** - No backend required, all state in browser
5. **Video Integration** - Seamless video background with React overlay components
6. **Accessibility** - WCAG 2.1 Level AA compliance throughout
7. **Rich Ecosystem** - Leverage React ecosystem (icons, animations, utilities)

---

## Project Context Understanding

**Project Scale Assessment:**
- **Functional Requirements:** 7 main categories (FR1-FR7)
  - FR1: Flower Growth System
  - FR2: Tool System (Water, Sun, Nutrients)
  - FR3: Mini-Game - Catch the Drops
  - FR4: Currency System
  - FR5: Achievement System
  - FR6: Garden Collection
  - FR7: Progress Persistence

- **Complexity Level:** Low
  - Single-page application
  - Client-side only (no backend)
  - Minimal UI components
  - Simple state management

- **UX Complexity:** Medium-Low
  - Custom design system (Minimal Zen Garden)
  - Video integration with overlay
  - Animation requirements (gentle, 300ms ease)
  - Accessibility compliance (WCAG 2.1 AA)

- **Unique Challenges:**
  - Video background with overlay interface synchronization
  - Mini-game performance (60fps requirement)
  - Flower always centered and visible across screen sizes
  - Meditative pacing with smooth animations

---

## Decision Summary

| Category | Decision | Version | Affects Epics | Rationale |
| -------- | -------- | ------- | ------------- | --------- |
| **Frontend Framework** | React 18+ | Latest | All | Component-based UI, rich ecosystem, Tailwind integration |
| **Build Tool** | Vite | Latest | All | Fast development, optimized production builds |
| **Styling** | Tailwind CSS | Latest | All | Rapid styling, consistent design system, utility-first |
| **Video Integration** | HTML5 Video with custom controls | HTML5 | FR1 | Full control over pause/resume, better performance |
| **State Management** | React Context + useState/useReducer | React 18+ | All | Built-in React state, local storage for persistence |
| **Icons** | React Icons / Heroicons | Latest | All | Beautiful icon libraries with React components |
| **Fonts** | Google Fonts / Next Font | - | All | Easy font integration, optimized loading |
| **Animation** | Framer Motion + Canvas (mini-game) | Latest | FR3, FR1 | Smooth React animations, 60fps mini-game |
| **Project Structure** | React component-based + feature modules | - | All | Clear component boundaries, reusability |
| **Icons Library** | React Icons (Heroicons subset) | Latest | All | Beautiful, consistent icons |
| **Font Library** | Google Fonts (Inter/Poppins) | - | All | Clean, readable fonts |

---

## Project Structure

```
ChillFlowers/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── index.html
├── src/
│   ├── main.jsx              # Entry point
│   ├── App.jsx               # Root component
│   ├── index.css             # Tailwind imports + global styles
│   │
│   ├── components/
│   │   ├── VideoBackground/
│   │   │   ├── VideoBackground.jsx
│   │   │   └── useVideoSync.js     # Custom hook for video sync
│   │   │
│   │   ├── Flower/
│   │   │   ├── Flower.jsx          # Main flower display
│   │   │   ├── FlowerStages.jsx    # Stage transitions
│   │   │   └── useFlowerGrowth.js  # Growth logic hook
│   │   │
│   │   ├── ToolPanel/
│   │   │   ├── ToolPanel.jsx       # Bottom center tool panel
│   │   │   ├── WaterTool.jsx
│   │   │   ├── SunTool.jsx
│   │   │   └── NutrientsTool.jsx
│   │   │
│   │   ├── MiniGame/
│   │   │   ├── CatchTheDrops.jsx   # Mini-game modal
│   │   │   ├── DropCanvas.jsx      # Canvas for drops
│   │   │   └── Bucket.jsx          # Water bucket visualization
│   │   │
│   │   ├── Modals/
│   │   │   ├── Modal.jsx           # Base modal component
│   │   │   ├── AchievementModal.jsx
│   │   │   └── GardenModal.jsx
│   │   │
│   │   ├── Garden/
│   │   │   ├── GardenView.jsx      # Garden grid view
│   │   │   └── Pot.jsx             # Individual pot component
│   │   │
│   │   └── UI/
│   │       ├── Button.jsx
│   │       ├── CurrencyDisplay.jsx
│   │       └── Notification.jsx
│   │
│   ├── hooks/
│   │   ├── useGameState.js         # Game state management
│   │   ├── useLocalStorage.js      # Persistence hook
│   │   ├── useAudio.js             # Audio management
│   │   └── useAchievements.js      # Achievement tracking
│   │
│   ├── contexts/
│   │   └── GameContext.jsx         # React Context for global state
│   │
│   ├── utils/
│   │   ├── storage.js              # Local storage utilities
│   │   ├── constants.js            # Game constants
│   │   └── helpers.js              # Utility functions
│   │
│   └── systems/
│       ├── currency.js             # Currency logic
│       ├── achievements.js         # Achievement system
│       └── garden.js               # Garden management
│
├── public/
│   ├── videos/
│   │   └── (video timelapse files)
│   ├── sounds/
│   │   ├── rain-ambience.mp3
│   │   ├── drop-catch.mp3
│   │   └── (other sounds)
│   └── favicon.ico
│
├── docs/
│   ├── prd.md
│   ├── ux-design-specification.md
│   └── architecture.md (this file)
│
└── node_modules/                  # Dependencies
```

---

## Technology Stack Details

### Core Technologies

**Frontend Framework:**
- **React 18+** - Component-based UI library
  - Hooks: useState, useEffect, useContext, useReducer
  - Component composition for modularity
  - Declarative UI updates

**Build Tool:**
- **Vite** - Fast build tool and dev server
  - Hot Module Replacement (HMR) for development
  - Optimized production builds
  - Fast refresh for React

**Styling:**
- **Tailwind CSS** - Utility-first CSS framework
  - Rapid UI development
  - Consistent design system
  - Custom theme configuration
  - JIT (Just-In-Time) compilation

**Icons:**
- **React Icons** - Comprehensive icon library
  - Heroicons subset (modern, clean icons)
  - Easy React integration
  - Tree-shakeable (import only used icons)

**Fonts:**
- **Google Fonts** - Web fonts
  - Inter or Poppins (clean, readable)
  - Optimized loading
  - Or system fonts for performance

**Animation:**
- **Framer Motion** - React animation library
  - Smooth UI animations (300ms ease)
  - React-friendly API
  - Performance optimized
- **Canvas API** - Mini-game rendering (60fps requirement)

**Video Integration:**
- **HTML5 Video API** - Video background playback control
- **React refs** - Direct video element control

**State Management:**
- **React Context API** - Global state management
- **useState/useReducer** - Component-level state
- **Browser Local Storage API** - Progress persistence

### Integration Points

**React Ecosystem:**
- **React Icons** - Icon library integration (Heroicons, Font Awesome, etc.)
- **Framer Motion** - Animation library for smooth React animations
- **React Context API** - Global state management
- **React Hooks** - Custom hooks for reusable logic

**Video Integration:**
- HTML5 `<video>` element with React refs for direct control
- React useEffect hooks for play/pause synchronization
- Tailwind CSS classes for overlay styling (z-index utilities)
- Video loading strategies (preload, buffering)

**Styling Integration:**
- **Tailwind CSS** - Utility-first CSS framework
- **Custom Tailwind Config** - Theme customization (colors, spacing)
- **Google Fonts** - Web font integration (Inter/Poppins)
- **Responsive Utilities** - Tailwind breakpoint system

**Browser APIs:**
- **Local Storage API** - Save/load game progress (via custom React hook)
- **Audio API** - Sound effects and ambient audio
- **Fullscreen API** - Optional fullscreen mode (future)
- **Canvas API** - Mini-game rendering with React integration

**Build Tools:**
- **Vite** - Build tool, dev server, HMR
- **PostCSS** - CSS processing for Tailwind
- **Autoprefixer** - Browser compatibility

**No External Services:**
- No backend API calls
- No third-party services (except CDN for fonts if using Google Fonts)
- Fully client-side application

---

## Implementation Patterns

### State Management Pattern

**React Context + Hooks:**
```jsx
// GameContext.jsx - Global state
import { createContext, useContext, useReducer } from 'react';

const GameContext = createContext();

function gameReducer(state, action) {
  switch (action.type) {
    case 'USE_WATER':
      return { ...state, resources: { ...state.resources, water: state.resources.water - 1 } };
    case 'GROW_FLOWER':
      return { ...state, currentFlower: { ...state.currentFlower, progress: state.currentFlower.progress + 0.1 } };
    // ... more actions
    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>;
}

export const useGame = () => useContext(GameContext);
```

**Rationale:**
- Built-in React state management
- Context for global state
- useReducer for complex state logic
- useState for component-level state
- Performance sufficient for game scale
- Easy to debug with React DevTools

### Video Control Pattern

**React Video Component with Hooks:**
```jsx
// VideoBackground.jsx - React component
import { useRef, useEffect } from 'react';
import { useGame } from '../contexts/GameContext';

export function VideoBackground() {
  const videoRef = useRef(null);
  const { state } = useGame();
  
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    // Pause/resume based on game state
    if (state.isInteracting) {
      video.pause();
    } else {
      video.play();
    }
  }, [state.isInteracting]);
  
  useEffect(() => {
    // Sync video with growth stage
    const video = videoRef.current;
    if (video && state.currentFlower.stage) {
      video.currentTime = getTimeForStage(state.currentFlower.stage);
    }
  }, [state.currentFlower.stage]);
  
  return (
    <video
      ref={videoRef}
      className="fixed inset-0 w-full h-full object-cover -z-10"
      autoPlay
      loop
      muted
    >
      <source src="/videos/flower-timelapse.mp4" type="video/mp4" />
    </video>
  );
}
```

**Rationale:**
- React refs for direct video element control
- useEffect hooks for side effects (pause/resume, sync)
- Declarative video element
- Full control over video playback
- Synchronization with game actions
- Better performance than YouTube IFrame

### Component Pattern

**React Functional Components:**
```jsx
// ToolPanel.jsx - React component
import { useGame } from '../contexts/GameContext';
import { WaterTool, SunTool, NutrientsTool } from './tools';
import { CurrencyDisplay } from './UI';

export function ToolPanel() {
  const { state, dispatch } = useGame();
  
  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 
                    flex gap-4 p-4 bg-black/50 rounded-t-lg">
      <WaterTool water={state.resources.water} />
      <SunTool 
        available={state.resources.sunCooldownRemaining === 0}
        cooldown={state.resources.sunCooldownRemaining}
      />
      <NutrientsTool 
        currency={state.resources.currency}
        price={10}
      />
      <CurrencyDisplay currency={state.resources.currency} />
    </div>
  );
}
```

**Rationale:**
- Declarative React components
- Clear component boundaries
- Reusable UI elements
- Easy to test and maintain
- Tailwind CSS for styling
- Props for component communication

### Mini-Game Pattern

**Canvas-based Mini-Game:**
```javascript
// Mini-game using Canvas for performance
class CatchTheDrops {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.drops = [];
    this.bucket = { level: 0, maxLevel: 10 };
    this.animationId = null;
  }
  
  gameLoop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.updateDrops();
    this.renderBucket();
    this.renderDrops();
    this.animationId = requestAnimationFrame(() => this.gameLoop());
  }
}
```

**Rationale:**
- Canvas API for 60fps performance
- Smooth animations
- Full control over rendering
- Optimized for meditative pace

---

## Consistency Rules

### Naming Conventions

**Files:**
- `camelCase.js` for JavaScript files
- `kebab-case.css` for CSS files
- Descriptive names that indicate purpose

**Variables:**
- `camelCase` for variables and functions
- `PascalCase` for classes
- `UPPER_CASE` for constants
- Descriptive names: `waterLevel`, `flowerStage`, `currencyBalance`

**CSS Classes:**
- `kebab-case` for class names
- BEM-like structure: `tool-panel`, `tool-panel__water-button`
- Descriptive: `flower-container`, `mini-game-modal`

### Code Organization

**Modular Structure:**
- One file per feature/system
- Clear separation of concerns
- State management separate from UI rendering
- Event handlers separated from business logic

**Dependencies:**
- Explicit imports (if using modules)
- No circular dependencies
- Clear dependency graph

### Error Handling

**Approach:**
- Graceful degradation for missing features
- Console logging for development
- User-friendly error messages
- Local storage error handling (try-catch)

**Examples:**
```javascript
// Safe local storage access
function saveToLocalStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to save to local storage:', error);
    // Continue without saving (graceful degradation)
  }
}
```

### Logging Strategy

**Development:**
- Console logging for debugging
- Performance metrics logging
- State change logging (if needed)

**Production:**
- Minimal logging
- Error logging only
- No sensitive data logging

---

## Data Architecture

### Data Models

**Game State Structure:**
```javascript
{
  currentFlower: {
    id: 'flower-001',
    type: 'daisy',
    stage: 'bud', // seed, sprout, firstPetals, stemLeaves, bud, fullBloom
    progress: 0.75, // 0.0 to 1.0
    waterLevel: 5, // current water available
    sunCooldownRemaining: 30, // seconds until sun available
    videoTimestamp: 45.2 // video time position
  },
  resources: {
    water: 10, // current water inventory
    currency: 150, // earned currency
    sunCooldownDuration: 60 // seconds between sun uses
  },
  garden: [
    {
      id: 'pot-001',
      flowerType: 'rose',
      datePlanted: '2025-11-21T10:00:00Z'
    },
    // ... more pots
  ],
  achievements: [
    {
      id: 'first-petals',
      unlocked: true,
      unlockedAt: '2025-11-21T09:30:00Z'
    },
    // ... more achievements
  ],
  settings: {
    soundEnabled: true,
    soundVolume: 0.7
  }
}
```

### Local Storage Schema

**Storage Keys:**
- `chillflowers_gameState` - Complete game state
- `chillflowers_settings` - User preferences

**Data Persistence:**
- Save on every significant state change
- Auto-save before closing (beforeunload event)
- Load on application start
- Validate loaded data structure

---

## API Contracts

**Not Applicable** - Client-side only application, no API endpoints required.

**Internal Function Contracts:**

**Video Player:**
```javascript
VideoPlayer.pauseForInteraction()
VideoPlayer.resumeAfterInteraction()
VideoPlayer.syncWithGrowthStage(stage: string)
VideoPlayer.getTimeForStage(stage: string): number
```

**State Manager:**
```javascript
StateManager.updateState(updates: object)
StateManager.saveToLocalStorage()
StateManager.loadFromLocalStorage(): GameState
StateManager.resetState()
```

**Tool Handlers:**
```javascript
WaterTool.collectWater() // Opens mini-game
WaterTool.useWater() // Applies to flower
SunTool.useSun() // Applies to flower (if available)
NutrientsTool.purchase(amount: number): boolean
NutrientsTool.applyNutrients() // Applies to flower
```

---

## Security Architecture

**Client-Side Security:**
- Input validation for user interactions
- XSS prevention (sanitize user input if any)
- Local storage data validation

**No Sensitive Data:**
- No user authentication
- No personal data collection
- No payment processing
- All data stored locally only

**Content Security:**
- Video sources from trusted domains (if external)
- No external scripts unless necessary
- CSP headers for production (if deployed)

---

## Performance Considerations

### Optimization Strategies

**Loading Performance:**
- Lazy load video on first interaction
- Optimize asset sizes (compress sounds, optimize images)
- Minimize initial JavaScript bundle
- Use browser caching

**Runtime Performance:**
- 60fps target for mini-game (Canvas API)
- Efficient state updates (only render what changed)
- Debounce/throttle frequent events
- Use CSS animations for UI (GPU accelerated)

**Video Performance:**
- Preload video metadata only
- Progressive loading
- Handle buffering gracefully
- Optimize video quality/format

### Performance Targets

- **Initial Load:** < 3 seconds (3G connection)
- **Mini-Game FPS:** 60fps maintained
- **UI Interactions:** < 100ms response time
- **Video Playback:** Smooth, no buffering interruptions

---

## Deployment Architecture

**Deployment Strategy:**
- Static file hosting (no server required)
- Options: 
  - **Vercel** - Optimized for Vite + React, automatic deployments
  - **Netlify** - Static site hosting with CI/CD
  - **GitHub Pages** - Free static hosting
  - Any static host supporting SPA routing

**Build Process:**
```bash
# Production build command
npm run build

# Output: dist/ folder with optimized static files
# - Minified JavaScript (React components bundled)
# - Optimized CSS (Tailwind JIT compiled, unused classes removed)
# - Optimized assets (videos, sounds, images)
# - HTML with asset references
```

**Vite Build Optimizations:**
- Code splitting (automatic for routes/components)
- Tree shaking (unused code removed)
- Minification (JS/CSS)
- Asset optimization
- Tailwind CSS purging (unused classes removed)

**No Infrastructure Required:**
- No backend server
- No database
- No API endpoints
- Pure static hosting
- Build artifacts from `dist/` folder

---

## Development Environment

### Prerequisites

- **Node.js** 18+ (for npm and Vite)
- **Modern web browser** (Chrome, Firefox, Safari, Edge)
- **Code editor** (VS Code, WebStorm, etc.)
- **Git** (recommended for version control)

### Setup Commands

**Initial Project Setup:**
```bash
# Create Vite + React project
npm create vite@latest . -- --template react

# Install dependencies
npm install

# Install Tailwind CSS and PostCSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Install additional libraries
npm install react-icons framer-motion
```

**Tailwind Configuration:**
```bash
# tailwind.config.js will be created
# Configure content paths for JIT compilation
```

**Development Workflow:**
```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**Development Process:**
1. Start dev server: `npm run dev`
2. Vite opens browser automatically with HMR
3. Make changes to React components
4. Changes hot-reload automatically
5. Use React DevTools for debugging
6. Use browser DevTools for performance

**Key Features:**
- **Hot Module Replacement (HMR)** - Instant updates without page refresh
- **Fast Refresh** - React component state preserved during updates
- **Optimized Builds** - Production builds are automatically optimized
- **Development Server** - Fast local server with automatic reloading

---

## Architecture Decision Records (ADRs)

### ADR-001: React over Vanilla JavaScript (REVISED)

**Decision:** Use React 18+ with Vite + Tailwind CSS instead of vanilla JavaScript

**Original Decision:** Vanilla JavaScript (ES6+) was initially chosen for simplicity.

**Revised Rationale:**
- **Rich Ecosystem:** Extensive library ecosystem (icons, animations, utilities)
- **Tailwind CSS:** Rapid styling with utility-first approach, perfect for "Minimal Zen Garden" aesthetic
- **Component Architecture:** Better code organization with React components for UI elements
- **State Management:** Built-in React state (Context, hooks) simplifies state management
- **Developer Experience:** Hot Module Replacement, React DevTools, better debugging
- **Icons & Fonts:** Easy integration of React Icons and Google Fonts
- **Maintainability:** Component-based structure easier to maintain and extend
- **Production Ready:** Vite provides optimized production builds

**Trade-offs:**
- **Bundle Size:** Larger initial bundle (mitigated by Vite optimization)
- **Learning Curve:** Requires React knowledge (but widely adopted)
- **Complexity:** More moving parts (but well-established patterns)

**Status:** Revised - React with Vite + Tailwind chosen for better ecosystem and development experience

**Initialization Command:**
```bash
npm create vite@latest . -- --template react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-icons framer-motion
```

---

### ADR-002: HTML5 Video over YouTube IFrame

**Decision:** Use HTML5 Video API instead of YouTube IFrame API

**Rationale:**
- Full control over video playback (pause/resume sync)
- Better performance (no iframe overhead)
- No external dependencies
- Easier to synchronize with game actions

**Trade-offs:**
- Need to host/store video files
- Video file size considerations
- No YouTube's video optimization benefits

**Status:** Accepted (Option C - Hybrid approach from brainstorming)

---

### ADR-003: Local Storage over IndexedDB

**Decision:** Use Browser Local Storage API instead of IndexedDB

**Rationale:**
- Simplicity: Easier API, sufficient for game data size
- Game state is small (JSON object < 1MB typically)
- No complex queries needed
- Better browser support

**Trade-offs:**
- Size limitations (5-10MB typically)
- Synchronous API (may block on large saves)
- No advanced querying capabilities

**Status:** Accepted

---

### ADR-004: Canvas for Mini-Game

**Decision:** Use Canvas API for "Catch the Drops" mini-game

**Rationale:**
- Performance: 60fps achievable with Canvas
- Full control over rendering
- Smooth animations
- No DOM manipulation overhead

**Trade-offs:**
- More complex than CSS animations
- Accessibility considerations (need alternative)
- Canvas sizing/responsiveness handling

**Status:** Accepted

---

### ADR-005: Tailwind CSS for Styling

**Decision:** Use Tailwind CSS utility-first framework instead of custom CSS

**Rationale:**
- **Rapid Development:** Quick styling with utility classes
- **Consistency:** Built-in design system prevents inconsistencies
- **Responsive:** Easy responsive design with breakpoint utilities
- **Customization:** Easy theme customization (colors, spacing, etc.)
- **Performance:** JIT compilation includes only used classes
- **Developer Experience:** Fast styling without writing custom CSS
- **Integration:** Seamless React integration

**Trade-offs:**
- **Learning Curve:** Need to learn utility classes (but well-documented)
- **HTML Verbosity:** More classes in JSX (but Tailwind IntelliSense helps)
- **Custom Styles:** Some complex styles may still need custom CSS

**Status:** Accepted

---

### ADR-006: React Component-Based Organization

**Decision:** Organize code by React components and features

**Rationale:**
- React component boundaries naturally separate concerns
- Easy to locate related code (component + its styles/hooks)
- Scalable structure with clear component hierarchy
- Feature isolation within component folders
- Tailwind classes colocated with components

**Structure:**
```
src/
├── components/     (React components by feature)
│   ├── VideoBackground/
│   ├── Flower/
│   ├── ToolPanel/
│   ├── MiniGame/
│   └── Garden/
├── hooks/          (Custom React hooks)
├── contexts/       (React Context providers)
├── utils/          (Utility functions)
└── systems/        (Game logic modules)
```

**Status:** Accepted

---

