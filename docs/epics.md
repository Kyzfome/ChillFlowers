# ChillFlowers - Epic Breakdown

**Author:** BMad
**Date:** 2025-11-21
**Project Level:** Intermediate
**Target Scale:** Low complexity (7 FRs)

---

## Overview

This document provides the complete epic and story breakdown for ChillFlowers, decomposing the requirements from the [PRD](./prd.md) into implementable stories.

**Living Document Notice:** This version incorporates PRD, UX Design, and Architecture documents for complete context.

---

## Functional Requirements Inventory

**FR1: Flower Growth System**
- FR1.1: Single Flower Display
- FR1.2: Growth Stages (5 stages: seed → sprout → first petals → stem/leaves → bud → full bloom)
- FR1.3: Growth Completion
- FR1.4: Video Background (HTML5 video with React overlay)

**FR2: Tool System**
- FR2.1: Water Tool (opens mini-game, collects water, uses water on flower)
- FR2.2: Sun Tool (cooldown timer, uses sun on flower)
- FR2.3: Nutrients Tool (purchasable with currency, uses nutrients on flower)
- FR2.4: Resource Limitations

**FR3: Mini-Game - Catch the Drops**
- FR3.1: Mini-Game Mechanics (bucket, falling drops, click to catch)
- FR3.2: Mini-Game Visuals (bucket fills, drop animations)
- FR3.3: Mini-Game Audio (rain ambiance, drop sounds)
- FR3.4: Mini-Game Completion (10 drops, 10-15 seconds)

**FR4: Currency System**
- FR4.1: Currency Earning (based on flower growth progress)
- FR4.2: Currency Display (current balance indicator)
- FR4.3: Currency Spending (purchase nutrients)

**FR5: Achievement System**
- FR5.1: Achievement Tracking (progress tracking)
- FR5.2: Achievement Display (modal window with list)
- FR5.3: Achievement Categories (early progress, collection, progress, combinations)

**FR6: Garden Collection**
- FR6.1: Garden Display (grid of pots with grown flowers)
- FR6.2: Garden Navigation (switch between growing view and garden view)

**FR7: Progress Persistence**
- FR7.1: Save System (local storage)
- FR7.2: Load System (restore progress on game start)

---

## Epic Summary

**Total Epics:** 7
**Total Stories:** 27 (estimated)

1. **Epic 1: Project Foundation** - React + Vite + Tailwind setup, project structure
2. **Epic 2: Core Flower Experience** - Video background, flower display, growth stages
3. **Epic 3: Tool System** - Water, Sun, Nutrients tools with resource management
4. **Epic 4: Water Collection Mini-Game** - "Catch the Drops" interactive mini-game
5. **Epic 5: Progress & Rewards** - Currency system and achievements
6. **Epic 6: Garden Collection** - Garden view and flower collection display
7. **Epic 7: Persistence & Polish** - Save/load system, responsive design, final polish

---

## Epic 1: Project Foundation

**Goal:** Set up React project with Vite, Tailwind CSS, and basic project structure to enable development.

**User Value:** Foundation enables all subsequent features and provides fast development experience with HMR.

**FRs Covered:** Foundation (enables all FRs)

### Story 1.1: Initialize React Project with Vite

As a **developer**,
I want **a React project initialized with Vite**,
So that **I have a fast development environment with hot module replacement**.

**Acceptance Criteria:**

**Given** the project directory is empty
**When** I run the Vite + React initialization command
**Then** I should have:
- React 18+ installed
- Vite configured with React plugin
- Basic project structure (src/, public/, index.html)
- Development server runs without errors
- Hot module replacement works

**Prerequisites:** None (first story)

**Technical Notes:**
- Use: `npm create vite@latest . -- --template react`
- Ensure Node.js 18+ is installed
- Verify package.json includes React and Vite dependencies

---

### Story 1.2: Configure Tailwind CSS

As a **developer**,
I want **Tailwind CSS configured in the project**,
So that **I can rapidly style components with utility classes**.

**Acceptance Criteria:**

**Given** the React project is initialized
**When** I configure Tailwind CSS
**Then** I should have:
- Tailwind CSS and PostCSS installed
- `tailwind.config.js` configured with content paths
- `postcss.config.js` configured
- Tailwind directives in main CSS file
- Tailwind classes work in React components

**Prerequisites:** Story 1.1 (React project initialized)

**Technical Notes:**
- Use: `npm install -D tailwindcss postcss autoprefixer`
- Initialize: `npx tailwindcss init -p`
- Configure content paths: `['./index.html', './src/**/*.{js,jsx}']`
- Add Tailwind directives to `src/index.css`

---

### Story 1.3: Set Up Project Structure and Base Components

As a **developer**,
I want **project structure organized by features**,
So that **code is maintainable and easy to navigate**.

**Acceptance Criteria:**

**Given** React and Tailwind are configured
**When** I set up the project structure
**Then** I should have:
- Folder structure: `src/components/`, `src/hooks/`, `src/contexts/`, `src/utils/`, `src/systems/`
- Base components: `App.jsx`, `VideoBackground/`, `ToolPanel/`, `Flower/`
- Base hooks: `useGameState.js`, `useLocalStorage.js`
- Base context: `GameContext.jsx`
- All components render without errors

**Prerequisites:** Story 1.1, Story 1.2 (React + Tailwind configured)

**Technical Notes:**
- Create folder structure according to architecture.md
- Create placeholder components that render basic structure
- Use React functional components with proper imports
- Follow component-based organization pattern

---

## Epic 2: Core Flower Experience

**Goal:** Display flower with video background, centered and always visible, progressing through growth stages.

**User Value:** Users can see and interact with a beautiful, realistic flower growing in real-time.

**FRs Covered:** FR1 (Flower Growth System)

### Story 2.1: Video Background Component

As a **player**,
I want **a video background showing flower timelapse**,
So that **I can see realistic flower growth**.

**Acceptance Criteria:**

**Given** the app is loaded
**When** I view the main screen
**Then** I should see:
- HTML5 video element covering full viewport
- Video displays flower timelapse
- Video is centered and maintains aspect ratio
- Video is muted and loops
- Video plays automatically
- Video is positioned behind UI (z-index)

**Prerequisites:** Story 1.3 (Project structure setup)

**Technical Notes:**
- Use React ref for video element control
- CSS: `fixed inset-0 w-full h-full object-cover -z-10` (Tailwind)
- Video source in `public/videos/` folder
- Handle video loading states

---

### Story 2.2: Flower Display Component (Centered, Always Visible)

As a **player**,
I want **the flower centered on screen and always fully visible**,
So that **I can focus on the beautiful flower growth**.

**Acceptance Criteria:**

**Given** the video background is playing
**When** I view the main screen
**Then** I should see:
- Flower displayed centered horizontally and vertically
- Flower is fully visible (never cropped)
- Black background fills entire viewport
- Flower adapts to screen size while maintaining visibility
- Flower scales appropriately on different screen sizes

**Prerequisites:** Story 2.1 (Video background)

**Technical Notes:**
- Use Tailwind: `fixed inset-0 bg-black flex items-center justify-center`
- Flower component receives stage prop for different growth stages
- Responsive sizing: max-width/max-height constraints
- Video timelapse shows flower in center (matches component positioning)

---

### Story 2.3: Flower Growth Stages System

As a **player**,
I want **the flower to progress through growth stages**,
So that **I can see the flower growing from seed to bloom**.

**Acceptance Criteria:**

**Given** I am viewing a flower
**When** I use tools to grow the flower
**Then** I should see:
- Flower progresses through 5 stages: seed → sprout → first petals → stem/leaves → bud → full bloom
- Stage changes are synchronized with video timelapse
- Visual feedback shows growth progression
- Progress indicator (0.0 to 1.0) tracks growth

**Prerequisites:** Story 2.2 (Flower display)

**Technical Notes:**
- Use React state to track current stage and progress
- Video `currentTime` syncs with stage (useEffect hook)
- Stage transitions: `seed`, `sprout`, `firstPetals`, `stemLeaves`, `bud`, `fullBloom`
- Progress calculation: `progress = (currentStageIndex / totalStages) + stageProgress`

---

### Story 2.4: Video Synchronization with Growth Actions

As a **player**,
I want **video to pause/resume based on game state**,
So that **I can interact with tools without video continuing**.

**Acceptance Criteria:**

**Given** the video is playing
**When** I interact with tools (water, sun, nutrients)
**Then**:
- Video pauses when I open mini-game modal
- Video resumes when mini-game modal closes
- Video pauses when I use tools on flower
- Video resumes after tool action completes
- Video syncs with growth stage changes

**Prerequisites:** Story 2.3 (Growth stages)

**Technical Notes:**
- Use React useEffect to watch `isInteracting` state
- Video ref controls: `videoRef.current.pause()`, `videoRef.current.play()`
- Sync video position: `videoRef.current.currentTime = getTimeForStage(stage)`
- Handle video events (play, pause, loadedmetadata)

---

## Epic 3: Tool System

**Goal:** Provide three tools (Water, Sun, Nutrients) for growing flowers with resource constraints.

**User Value:** Users can actively participate in flower growth using intuitive tools.

**FRs Covered:** FR2 (Tool System), FR4 (Currency System - part for nutrients)

### Story 3.1: Tool Panel Component (Bottom Center)

As a **player**,
I want **a tool panel at the bottom center of the screen**,
So that **I can easily access tools for growing flowers**.

**Acceptance Criteria:**

**Given** I am viewing the main screen
**When** I look at the bottom of the screen
**Then** I should see:
- Tool panel positioned at bottom center
- Panel has semi-transparent black background (bg-black/50)
- Panel contains three tool buttons: Water, Sun, Nutrients
- Panel has rounded top corners
- Panel is always visible above video
- Panel uses Tailwind utilities for styling

**Prerequisites:** Story 2.2 (Flower display)

**Technical Notes:**
- Use Tailwind: `fixed bottom-0 left-1/2 transform -translate-x-1/2`
- Styling: `bg-black/50 rounded-t-lg p-4 flex gap-4`
- Icons from React Icons (Heroicons subset)
- Responsive design for mobile/tablet

---

### Story 3.2: Water Tool - Button and Display

As a **player**,
I want **a water tool button showing my water level**,
So that **I know how much water I have available**.

**Acceptance Criteria:**

**Given** I am viewing the tool panel
**When** I look at the water tool
**Then** I should see:
- Water icon (droplet)
- Current water level displayed (e.g., "5/10")
- Button is clickable
- Visual indicator when water is low
- Button disabled state when water is 0

**Prerequisites:** Story 3.1 (Tool panel)

**Technical Notes:**
- Component: `WaterTool.jsx`
- Use React Icons: `FaTint` or Heroicons water icon
- Display: `{water}/{maxWater}`
- Use React Context to access water state
- Disabled: `disabled={water === 0}`

---

### Story 3.3: Water Tool - Open Mini-Game Modal

As a **player**,
I want **clicking the water tool to open the mini-game**,
So that **I can collect water by playing the mini-game**.

**Acceptance Criteria:**

**Given** I have the water tool available
**When** I click the water tool button
**Then**:
- Modal opens smoothly (fade in animation)
- Mini-game "Catch the Drops" appears
- Video background pauses
- Modal can be closed (X button or backdrop click)
- Returning to main screen resumes video

**Prerequisites:** Story 3.2 (Water tool button)

**Technical Notes:**
- Modal component: `CatchTheDrops.jsx` (Story 4.1)
- Use Framer Motion for fade animation
- Modal overlay: `bg-black/80 fixed inset-0 z-50`
- Close handler: `onClick` backdrop or X button

---

### Story 3.4: Water Tool - Use Water on Flower

As a **player**,
I want **to use water on the flower to make it grow**,
So that **I can progress the flower through growth stages**.

**Acceptance Criteria:**

**Given** I have water available (> 0)
**When** I click the water tool on the flower
**Then**:
- Water is consumed (water level decreases by 1)
- Flower grows slightly (progress increases)
- Visual feedback shows water being applied
- Animation shows water drops falling on flower
- Water level updates in real-time

**Prerequisites:** Story 3.3 (Mini-game modal), Story 2.3 (Growth stages)

**Technical Notes:**
- Use React Context to update water state
- Dispatch action: `{ type: 'USE_WATER' }`
- Update flower progress: `progress += 0.1` (or calculated amount)
- Use Framer Motion for water drop animation
- Check water availability before allowing use

---

### Story 3.5: Sun Tool - Button and Cooldown Display

As a **player**,
I want **a sun tool button showing cooldown timer**,
So that **I know when I can use the sun tool again**.

**Acceptance Criteria:**

**Given** I am viewing the tool panel
**When** I look at the sun tool
**Then** I should see:
- Sun icon
- Cooldown timer (e.g., "30s" or "Ready")
- Button is disabled during cooldown
- Button is enabled when cooldown expires
- Visual indicator shows cooldown progress

**Prerequisites:** Story 3.1 (Tool panel)

**Technical Notes:**
- Component: `SunTool.jsx`
- Use React Icons: `FaSun` or Heroicons sun icon
- Cooldown state: `sunCooldownRemaining` (seconds)
- Use `useEffect` with `setInterval` to countdown
- Display: `{cooldown > 0 ? `${cooldown}s` : 'Ready'}`

---

### Story 3.6: Sun Tool - Use Sun on Flower

As a **player**,
I want **to use the sun tool on the flower to make it grow**,
So that **I can progress the flower when sun is available**.

**Acceptance Criteria:**

**Given** the sun tool is available (cooldown = 0)
**When** I click the sun tool on the flower
**Then**:
- Sun tool enters cooldown (e.g., 60 seconds)
- Flower grows slightly (progress increases)
- Visual feedback shows sunlight on flower
- Animation shows sun rays on flower
- Cooldown timer starts counting down

**Prerequisites:** Story 3.5 (Sun tool button)

**Technical Notes:**
- Dispatch action: `{ type: 'USE_SUN' }`
- Update cooldown: `sunCooldownRemaining = 60`
- Update flower progress
- Use Framer Motion for sun ray animation
- Check cooldown availability before allowing use

---

### Story 3.7: Nutrients Tool - Button and Currency Display

As a **player**,
I want **a nutrients tool button showing price and currency**,
So that **I know if I can afford nutrients**.

**Acceptance Criteria:**

**Given** I am viewing the tool panel
**When** I look at the nutrients tool
**Then** I should see:
- Nutrients icon (flask/bottle)
- Price displayed (e.g., "10 💰")
- Button disabled if insufficient currency
- Button enabled if enough currency
- Visual indicator shows affordability

**Prerequisites:** Story 3.1 (Tool panel), Story 5.1 (Currency system)

**Technical Notes:**
- Component: `NutrientsTool.jsx`
- Use React Icons: `FaFlask` or Heroicons flask icon
- Price: `10` (configurable constant)
- Check: `disabled={currency < price}`
- Display: `{price} 💰` or currency icon

---

### Story 3.8: Nutrients Tool - Purchase and Use

As a **player**,
I want **to purchase and use nutrients on the flower**,
So that **I can progress the flower using earned currency**.

**Acceptance Criteria:**

**Given** I have enough currency (≥ price)
**When** I click the nutrients tool on the flower
**Then**:
- Currency is deducted (currency -= price)
- Nutrients are applied to flower
- Flower grows slightly (progress increases)
- Visual feedback shows nutrients being applied
- Currency balance updates in real-time
- Button disables if currency insufficient

**Prerequisites:** Story 3.7 (Nutrients tool button), Story 5.1 (Currency system)

**Technical Notes:**
- Dispatch action: `{ type: 'PURCHASE_NUTRIENTS', payload: { price } }`
- Check currency before purchase
- Update flower progress
- Use Framer Motion for nutrient application animation
- Show notification if insufficient currency

---

## Epic 4: Water Collection Mini-Game

**Goal:** Provide interactive "Catch the Drops" mini-game for collecting water.

**User Value:** Users can actively collect water through a meditative, engaging mini-game.

**FRs Covered:** FR3 (Mini-Game - Catch the Drops)

### Story 4.1: Mini-Game Modal Structure

As a **player**,
I want **a modal window for the mini-game**,
So that **I can play the water collection game**.

**Acceptance Criteria:**

**Given** I click the water tool
**When** the modal opens
**Then** I should see:
- Modal covers screen with semi-transparent backdrop
- Modal is centered on screen
- Modal has close button (X)
- Modal can be closed by clicking backdrop
- Smooth fade-in animation
- Modal content: bucket visualization and game area

**Prerequisites:** Story 3.3 (Open mini-game modal)

**Technical Notes:**
- Component: `CatchTheDrops.jsx`
- Modal: `fixed inset-0 bg-black/80 z-50 flex items-center justify-center`
- Use Framer Motion: `initial={{ opacity: 0 }} animate={{ opacity: 1 }}`
- Close handler: `onClick` backdrop or X button

---

### Story 4.2: Mini-Game Canvas Setup

As a **player**,
I want **a canvas area for the mini-game**,
So that **I can interact with falling raindrops**.

**Acceptance Criteria:**

**Given** the mini-game modal is open
**When** I view the game area
**Then** I should see:
- Canvas element covering game area
- Canvas is responsive (adapts to screen size)
- Canvas maintains aspect ratio
- Canvas is ready to render drops and bucket

**Prerequisites:** Story 4.1 (Mini-game modal)

**Technical Notes:**
- Use HTML5 Canvas API
- Canvas ref: `canvasRef`
- Context: `canvas.getContext('2d')`
- Size: responsive, e.g., `w-full h-[400px]` (Tailwind)
- Handle resize events

---

### Story 4.3: Falling Raindrops Rendering

As a **player**,
I want **raindrops to fall from the top**,
So that **I can catch them to fill the bucket**.

**Acceptance Criteria:**

**Given** the mini-game is active
**When** I view the canvas
**Then** I should see:
- Raindrops falling from top of canvas
- Drops fall at meditative speed (slow)
- 2-3 drops appear simultaneously
- Drops are visible and clickable
- Drops animate smoothly (60fps)

**Prerequisites:** Story 4.2 (Canvas setup)

**Technical Notes:**
- Drop class: `{ x, y, radius, speed, id }`
- Use `requestAnimationFrame` for 60fps
- Drop speed: `2-3 px/frame` (meditative pace)
- Spawn logic: `spawnInterval` creates 2-3 drops
- Render loop: `drawDrop(ctx, drop)` in game loop

---

### Story 4.4: Click to Catch Drops

As a **player**,
I want **to click raindrops to catch them**,
So that **I can fill the bucket with water**.

**Acceptance Criteria:**

**Given** raindrops are falling
**When** I click on a drop
**Then**:
- Drop is removed from screen
- Drop count increases
- Visual feedback shows successful catch
- Sound effect plays (soft drop sound)
- Bucket fill level increases

**Prerequisites:** Story 4.3 (Falling drops)

**Technical Notes:**
- Click handler: `handleCanvasClick(e)`
- Calculate click position: `getBoundingClientRect()`
- Check collision: `distance(drop.position, clickPosition) < drop.radius`
- Remove drop from array
- Play sound: `new Audio('/sounds/drop-catch.mp3').play()`
- Update bucket level: `bucketLevel += 1`

---

### Story 4.5: Bucket Fill Visualization

As a **player**,
I want **to see the bucket filling with water**,
So that **I can track my progress toward collecting 10 drops**.

**Acceptance Criteria:**

**Given** I am catching drops
**When** I view the bucket
**Then** I should see:
- Bucket visualization on canvas
- Water level rises as drops are caught
- Water level shows current/max (e.g., "7/10")
- Smooth animation as bucket fills
- Visual indicator when bucket is full

**Prerequisites:** Story 4.4 (Catch drops)

**Technical Notes:**
- Bucket rendering: `drawBucket(ctx, fillLevel)`
- Fill calculation: `fillLevel = (dropsCaught / 10) * bucketHeight`
- Display: `{dropsCaught}/10` text
- Animation: smooth water level rise using easing
- Full state: `if (dropsCaught >= 10) { /* show full */ }`

---

### Story 4.6: Mini-Game Completion and Water Collection

As a **player**,
I want **the mini-game to complete when I catch 10 drops**,
So that **I can collect water and return to flower growing**.

**Acceptance Criteria:**

**Given** I catch 10 drops
**When** the bucket is full
**Then**:
- Mini-game completes automatically
- Success feedback appears (animation/sound)
- Modal closes automatically (or after short delay)
- Water is added to inventory (water += 10)
- Video background resumes
- I return to main flower view

**Prerequisites:** Story 4.5 (Bucket fill)

**Technical Notes:**
- Check: `if (dropsCaught >= 10) { completeGame() }`
- Dispatch action: `{ type: 'ADD_WATER', payload: { amount: 10 } }`
- Success animation: Framer Motion
- Auto-close: `setTimeout(() => closeModal(), 1000)`
- Resume video: `dispatch({ type: 'RESUME_VIDEO' })`

---

### Story 4.7: Mini-Game Audio (Rain Ambiance and Drop Sounds)

As a **player**,
I want **meditative rain sounds during the mini-game**,
So that **I can enjoy a calming audio experience**.

**Acceptance Criteria:**

**Given** the mini-game is active
**When** I play the mini-game
**Then** I should hear:
- Rain ambiance sound playing in background (looping)
- Soft drop sound when I catch a drop
- Sounds are calm and meditative
- Audio can be muted/unmuted
- Volume is adjustable

**Prerequisites:** Story 4.1 (Mini-game modal)

**Technical Notes:**
- Rain sound: `new Audio('/sounds/rain-ambience.mp3').play()` (loop)
- Drop sound: `new Audio('/sounds/drop-catch.mp3').play()`
- Audio context: `useAudio` hook
- Volume control: `audio.volume = 0.7`
- Mute toggle: settings integration (future)

---

## Epic 5: Progress & Rewards

**Goal:** Provide currency earning and achievement system to reward player progress.

**User Value:** Users feel rewarded for growing flowers and can track their accomplishments.

**FRs Covered:** FR4 (Currency System), FR5 (Achievement System)

### Story 5.1: Currency System - Earning and Display

As a **player**,
I want **to earn currency when I plant flowers**,
So that **I can purchase nutrients and other items**.

**Acceptance Criteria:**

**Given** I grow a flower to full bloom
**When** I plant the flower in the garden
**Then**:
- Currency is awarded (e.g., 50 currency)
- Currency balance updates in real-time
- Currency display shows new total
- Visual feedback shows currency earned
- Amount increases with successful flower completions

**Prerequisites:** Story 6.1 (Plant flower in garden), Story 2.3 (Growth stages)

**Technical Notes:**
- Currency state: `currency` in GameContext
- Award calculation: `baseAmount * flowerValue`
- Dispatch: `{ type: 'AWARD_CURRENCY', payload: { amount } }`
- Display: `CurrencyDisplay.jsx` component
- Animation: Framer Motion for currency counter

---

### Story 5.2: Currency Display Component

As a **player**,
I want **to see my current currency balance**,
So that **I know how much currency I have available**.

**Acceptance Criteria:**

**Given** I am viewing the main screen
**When** I look at the currency display
**Then** I should see:
- Currency icon (💰 or coin)
- Current balance displayed (e.g., "150 💰")
- Display updates in real-time when currency changes
- Display is visible and readable
- Display is positioned near tool panel or top of screen

**Prerequisites:** Story 5.1 (Currency earning)

**Technical Notes:**
- Component: `CurrencyDisplay.jsx`
- Use React Context to access currency state
- Display: `{currency} 💰` or use currency icon
- Positioning: `fixed top-4 right-4` or near tool panel
- Styling: Tailwind utilities

---

### Story 5.3: Achievement System - Tracking and Detection

As a **player**,
I want **to earn achievements as I progress**,
So that **I feel recognized for my accomplishments**.

**Acceptance Criteria:**

**Given** I am playing the game
**When** I reach certain milestones
**Then**:
- Achievements are automatically detected
- Achievement conditions are tracked
- Achievements unlock when conditions are met
- Achievement data is stored in game state
- Achievements persist between sessions

**Prerequisites:** Story 2.3 (Growth stages), Story 6.1 (Garden collection)

**Technical Notes:**
- Achievement state: `achievements: [{ id, unlocked, unlockedAt }]`
- Check conditions: `checkAchievements(state)`
- Dispatch: `{ type: 'UNLOCK_ACHIEVEMENT', payload: { id } }`
- Store in local storage (Story 7.1)
- Example achievements: "First Petals", "First Flower", "Five Flowers"

---

### Story 5.4: Achievement Modal Display

As a **player**,
I want **to view my achievements in a modal**,
So that **I can see what I've accomplished**.

**Acceptance Criteria:**

**Given** I have achievements
**When** I open the achievements modal
**Then** I should see:
- Modal opens smoothly (fade in)
- List of all achievements (locked and unlocked)
- Each achievement shows: name, description, unlocked status
- Unlocked achievements are highlighted
- Progress shown for incomplete achievements
- Modal can be closed (X button or backdrop)

**Prerequisites:** Story 5.3 (Achievement tracking)

**Technical Notes:**
- Component: `AchievementModal.jsx`
- Display: grid or list of achievement cards
- Unlocked: green checkmark or highlighted
- Locked: grayed out with lock icon
- Use Framer Motion for modal animation
- Achievement data: `{ id, name, description, icon, unlocked }`

---

### Story 5.5: Achievement Notifications

As a **player**,
I want **to receive notifications when I unlock achievements**,
So that **I feel rewarded for my progress**.

**Acceptance Criteria:**

**Given** I unlock an achievement
**When** the achievement is unlocked
**Then** I should see:
- Notification appears (bottom right or center)
- Notification shows achievement name and icon
- Notification displays briefly (e.g., 3 seconds)
- Notification fades out smoothly
- Sound effect plays (gentle chime)

**Prerequisites:** Story 5.3 (Achievement tracking)

**Technical Notes:**
- Component: `AchievementNotification.jsx`
- Position: `fixed bottom-4 right-4 z-50`
- Use Framer Motion: `animate` with `exit` for fade out
- Auto-hide: `setTimeout(() => hide(), 3000)`
- Sound: `new Audio('/sounds/achievement-unlock.mp3').play()`

---

## Epic 6: Garden Collection

**Goal:** Display garden view with collection of successfully grown flowers.

**User Value:** Users can see and appreciate their collection of grown flowers as a visual gallery of progress.

**FRs Covered:** FR6 (Garden Collection)

### Story 6.1: Plant Flower in Garden

As a **player**,
I want **to plant my fully grown flower in the garden**,
So that **I can add it to my collection**.

**Acceptance Criteria:**

**Given** I have a fully grown flower (full bloom)
**When** I click the "Plant" button
**Then**:
- "Plant" button appears when flower is fully grown
- Clicking "Plant" adds flower to garden collection
- Flower is removed from growing view
- Currency is awarded (Story 5.1)
- Achievement may unlock (Story 5.3)
- New flower appears for growing

**Prerequisites:** Story 2.3 (Growth stages), Story 5.1 (Currency earning)

**Technical Notes:**
- Button: `{progress >= 1.0 && <PlantButton />}`
- Dispatch: `{ type: 'PLANT_FLOWER', payload: { flowerData } }`
- Garden state: `garden: [{ id, type, datePlanted }]`
- Transition: fade out current flower, fade in new flower
- Award currency: dispatch currency action

---

### Story 6.2: Garden View Component

As a **player**,
I want **to view my garden collection**,
So that **I can see all the flowers I've grown**.

**Acceptance Criteria:**

**Given** I have planted flowers
**When** I navigate to garden view
**Then** I should see:
- Grid layout showing pots with grown flowers
- Each pot displays the flower I grew
- Pots are arranged in rows and columns
- Garden view is accessible from main screen
- Smooth transition between growing view and garden view

**Prerequisites:** Story 6.1 (Plant flower)

**Technical Notes:**
- Component: `GardenView.jsx`
- Grid: `grid grid-cols-3 gap-4 p-4` (Tailwind)
- Map over garden array: `garden.map(flower => <Pot key={flower.id} flower={flower} />)`
- Navigation: button or tab to switch views
- State: `viewMode: 'growing' | 'garden'`

---

### Story 6.3: Garden Pot Component

As a **player**,
I want **to see individual pots with my flowers**,
So that **I can appreciate each flower I've grown**.

**Acceptance Criteria:**

**Given** I am viewing the garden
**When** I look at a pot
**Then** I should see:
- Pot visualization (container)
- Flower image/thumbnail in pot
- Flower type identifier (if different types exist)
- Date planted (optional)
- Pot is styled consistently with garden theme

**Prerequisites:** Story 6.2 (Garden view)

**Technical Notes:**
- Component: `Pot.jsx`
- Display: pot image/icon + flower thumbnail
- Flower data: `{ id, type, datePlanted, image }`
- Styling: Tailwind utilities for pot appearance
- Hover effects: show flower details on hover (optional)

---

### Story 6.4: Navigation Between Growing and Garden Views

As a **player**,
I want **to switch between growing and garden views**,
So that **I can grow new flowers or view my collection**.

**Acceptance Criteria:**

**Given** I am in growing view or garden view
**When** I click the navigation button
**Then**:
- View switches smoothly (fade transition)
- Growing view shows current flower and tools
- Garden view shows collection of grown flowers
- Navigation button indicates current view
- State persists between view switches

**Prerequisites:** Story 6.2 (Garden view)

**Technical Notes:**
- Navigation: toggle button or tabs
- State: `const [viewMode, setViewMode] = useState('growing')`
- Transition: Framer Motion `AnimatePresence`
- Button: `{viewMode === 'growing' ? 'View Garden' : 'Grow Flower'}`

---

## Epic 7: Persistence & Polish

**Goal:** Save/load game progress, ensure responsive design, and final polish.

**User Value:** Users can continue their progress across sessions and enjoy a polished experience on all devices.

**FRs Covered:** FR7 (Progress Persistence), NFRs (Performance, Accessibility, Responsive Design)

### Story 7.1: Save System - Local Storage Integration

As a **player**,
I want **my game progress to save automatically**,
So that **I don't lose my progress when I close the browser**.

**Acceptance Criteria:**

**Given** I am playing the game
**When** my game state changes (flower progress, currency, achievements, garden)
**Then**:
- Progress is saved to local storage automatically
- All game state is persisted: current flower, currency, achievements, garden
- Save happens without blocking UI
- Save errors are handled gracefully
- Progress persists between browser sessions

**Prerequisites:** Story 5.1 (Currency), Story 5.3 (Achievements), Story 6.1 (Garden)

**Technical Notes:**
- Hook: `useLocalStorage(key, initialValue)`
- Save: `localStorage.setItem('chillflowers_gameState', JSON.stringify(state))`
- Load: `JSON.parse(localStorage.getItem('chillflowers_gameState'))`
- Save on state changes: `useEffect(() => save(state), [state])`
- Error handling: try-catch with graceful degradation

---

### Story 7.2: Load System - Restore Game State

As a **player**,
I want **my saved progress to load when I return**,
So that **I can continue where I left off**.

**Acceptance Criteria:**

**Given** I have saved progress
**When** I open the game
**Then**:
- Saved progress is loaded from local storage
- All game state is restored: flower, currency, achievements, garden
- Game starts with restored state
- If no save exists, game starts with default state
- Load errors are handled gracefully

**Prerequisites:** Story 7.1 (Save system)

**Technical Notes:**
- Load on mount: `useEffect(() => load(), [])`
- Initialize state: `const [state, setState] = useState(() => load() || initialState)`
- Validate loaded data: check structure and types
- Fallback: default state if load fails or data invalid

---

### Story 7.3: Responsive Design - Mobile Support

As a **player**,
I want **the game to work on mobile devices**,
So that **I can play on my phone or tablet**.

**Acceptance Criteria:**

**Given** I am using a mobile device
**When** I open the game
**Then** I should see:
- Flower remains centered and fully visible
- Tool panel adapts to smaller screens
- Touch interactions work (tap instead of click)
- Text and icons are readable
- Layout adapts to portrait/landscape orientations
- Modal and mini-game work on mobile

**Prerequisites:** Story 2.2 (Flower display), Story 3.1 (Tool panel)

**Technical Notes:**
- Tailwind responsive breakpoints: `sm:`, `md:`, `lg:`
- Touch events: `onTouchStart`, `onTouchEnd`
- Viewport meta: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- Test on multiple screen sizes: 375px, 768px, 1024px+

---

### Story 7.4: Accessibility - Keyboard Navigation and Screen Reader

As a **player with accessibility needs**,
I want **keyboard navigation and screen reader support**,
So that **I can play the game using assistive technologies**.

**Acceptance Criteria:**

**Given** I am using a keyboard or screen reader
**When** I interact with the game
**Then**:
- All interactive elements are keyboard accessible
- Tab order is logical
- Focus indicators are visible
- Screen reader announces game state changes
- ARIA labels are provided for interactive elements
- WCAG 2.1 Level AA compliance

**Prerequisites:** All UI components

**Technical Notes:**
- Keyboard: `onKeyDown` handlers, `tabIndex` attributes
- Focus: visible focus rings (`focus:ring-2 focus:ring-blue-500`)
- ARIA: `aria-label`, `aria-describedby`, `role` attributes
- Screen reader: announce currency, achievements, flower progress
- Semantic HTML: buttons, headings, landmarks

---

### Story 7.5: Performance Optimization - Mini-Game 60fps

As a **player**,
I want **smooth animations in the mini-game**,
So that **I can enjoy a responsive gameplay experience**.

**Acceptance Criteria:**

**Given** I am playing the mini-game
**When** drops are falling and I'm catching them
**Then**:
- Mini-game runs at 60fps consistently
- Animations are smooth without stuttering
- Canvas rendering is optimized
- No performance degradation during gameplay
- Memory usage remains stable

**Prerequisites:** Story 4.2 (Canvas setup)

**Technical Notes:**
- Use `requestAnimationFrame` for game loop
- Optimize rendering: clear and redraw only changed areas
- Object pooling for drops (reuse objects)
- Limit particle effects
- Monitor performance: `performance.now()` timing

---

### Story 7.6: Final Polish - Loading States and Error Handling

As a **player**,
I want **clear loading states and error messages**,
So that **I understand what's happening in the game**.

**Acceptance Criteria:**

**Given** the game is loading or encounters errors
**When** I interact with the game
**Then** I should see:
- Loading spinner when video is loading
- Loading states for async operations
- Clear error messages if something goes wrong
- Graceful error handling (game doesn't crash)
- Fallback UI if content fails to load

**Prerequisites:** All previous stories

**Technical Notes:**
- Loading states: `isLoading` boolean in components
- Error boundaries: React ErrorBoundary component
- Error messages: user-friendly text
- Fallbacks: default images if video fails to load
- Retry mechanisms for failed operations

---

## FR Coverage Matrix

| FR | Epic | Stories | Status |
|----|------|---------|--------|
| **FR1: Flower Growth System** | Epic 2 | 2.1, 2.2, 2.3, 2.4 | ✅ |
| **FR2: Tool System** | Epic 3 | 3.1-3.8 | ✅ |
| **FR3: Mini-Game - Catch the Drops** | Epic 4 | 4.1-4.7 | ✅ |
| **FR4: Currency System** | Epic 5 | 5.1, 5.2 | ✅ |
| **FR5: Achievement System** | Epic 5 | 5.3, 5.4, 5.5 | ✅ |
| **FR6: Garden Collection** | Epic 6 | 6.1, 6.2, 6.3, 6.4 | ✅ |
| **FR7: Progress Persistence** | Epic 7 | 7.1, 7.2 | ✅ |

**Coverage:** 100% - All functional requirements are covered by epics and stories.

---

## Summary

**Epic Breakdown:**
- **7 Epics** covering all functional requirements
- **27 Stories** organized for incremental delivery
- **User Value Focus:** Each epic delivers tangible value to users
- **Technical Foundation:** Epic 1 provides React + Tailwind setup
- **Core Experience:** Epics 2-4 provide main gameplay loop
- **Progress & Collection:** Epics 5-6 provide progression systems
- **Polish & Persistence:** Epic 7 ensures quality and persistence

**Story Characteristics:**
- **Bite-Sized:** Each story is completable in one focused session
- **Clear Acceptance Criteria:** Detailed criteria for each story
- **Technical Notes:** Implementation guidance for developers
- **Prerequisites:** Clear dependencies between stories
- **User-Focused:** Stories written from user perspective

**Next Steps:**
- Use `create-story` workflow to generate individual story implementation plans
- Stories can be implemented incrementally following epic sequence
- Each story builds on previous stories to deliver complete features

---

_For implementation: Use the `create-story` workflow to generate individual story implementation plans from this epic breakdown._

_This document incorporates PRD, UX Design, and Architecture documents for complete context._


