# ChillFlowers UX Design Specification

_Created on 2025-11-21 by BMad_
_Generated using BMad Method - Create UX Design Workflow v1.0_

---

## Executive Summary

ChillFlowers is a web browser relaxation game centered on growing beautiful flowers. Players nurture flowers from seed to full bloom using three core tools: water, sunlight, and nutrients. The experience focuses on visual beauty, meditative gameplay, and stress-free interaction to create a calming digital gardening experience.

---

## 1. Project & User Understanding

### 1.1 Project Summary

**Project:** ChillFlowers - Web Browser Relaxation Game

**Core Concept:**
- Relaxation-focused flower growing game
- Single flower at a time for maximum focus
- Realistic growth timelapses as background
- Simple, calming mechanics without stress

**Target Users:**
- People seeking relaxation and calm
- No specific age or technical skill restrictions
- Accessible to all users seeking peaceful digital experience
- Those who appreciate visual beauty and natural processes

---

## 2. Core Experience & Platform

### 2.1 Core Experience

**The ONE thing users will do most:**
- Grow flowers by using tools (water, sun, nutrients) to advance growth stages
- Focus on one flower at a time, watching it bloom in realistic detail

**What should be absolutely effortless:**
- Clicking tools to advance flower growth
- Understanding how to collect water through mini-game
- Seeing progress and earning achievements

**Most critical user action to get right:**
- The tool interaction loop: collect water → use water → collect water → repeat
- The satisfaction moment when flower fully blooms and can be planted in garden

### 2.2 Platform

**Platform:** Web Browser (Desktop/Laptop Primary, Tablet/Mobile Secondary)

**Technical Constraints:**
- Browser-based (no installation)
- Responsive design for all screen sizes
- Video background (YouTube or HTML5 video)
- Interface overlay on top of video (z-index)

**Critical Design Constraint:**
- Flower must always remain fully visible and centered
- Black background fills entire viewport
- Interface overlays must never obstruct flower visibility

---

## 3. Desired Emotional Response

**Target Emotion:** Calm and Focused

**Specific Emotional States:**
1. **Peaceful** - No stress, no pressure, just calm interaction
2. **Satisfied** - Visual pleasure from watching flower grow
3. **Accomplished** - Progress recognition through achievements and garden collection
4. **Meditative** - Slow, rhythmic pace allows for mental relaxation
5. **Delighted** - Beautiful visuals and smooth animations create joy

**Emotional Journey:**
- Start: Curious and ready to relax
- During: Calm and focused on the beautiful flower
- Mini-game: Gentle engagement without pressure
- Achievement: Proud and satisfied with progress
- Garden: Content and accomplished with collection

**What feeling would make them tell a friend:**
- "This game is so relaxing and beautiful - it helped me unwind"
- "I love watching the flowers grow - it's so satisfying"
- "It's like digital meditation - peaceful and calming"

---

## 4. Design System Foundation

### 4.1 Design System Choice

**Selected Approach: Custom Design System**

**Rationale:**
- Unique visual concept (black background, centered flower, video background)
- Relaxation-focused aesthetic doesn't align with standard design systems
- Minimal UI requirements - only essential interface elements
- Custom video overlay interaction needs specific solutions

**Key Principles:**
1. **Minimalism** - UI stays out of the way of the flower
2. **Contrast** - Black background makes flower pop
3. **Focus** - Single focus point (centered flower)
4. **Calm** - Soft animations, no jarring transitions
5. **Accessibility** - Clear focus states, keyboard navigation

**Component Needs:**
- Tool panel (water, sun, nutrients)
- Modal window (mini-game, achievements)
- Progress indicators (currency, water level)
- Button elements (interactions)
- Overlay elements (video controls, notifications)

---

## 5. Visual Foundation

### 5.1 Color System

**Primary Color Palette:**

**Background:**
- Pure Black (#000000) - Primary background for focus on flower
- Purpose: Maximum contrast with flower, creates gallery-like viewing experience

**Flower Colors (Dynamic - from video timelapse):**
- Rich Reds - Petal colors (#C91F37, #E63946) - Vibrant, life-affirming
- Teal/Turquoise - Center colors (#2A9D8F, #264653) - Natural, calming
- Greens - Stem and leaves (#2D6A4F, #40916C) - Fresh, organic
- These colors come from real flower timelapses, providing authentic beauty

**Interface Colors:**
- **Primary UI:** Soft White (#F5F5F5) - Readable on black, gentle
- **Accent:** Gold/Yellow (#F4A261) - Warmth, progress, achievement
- **Interactive:** Soft Blue (#457B9D) - Trust, clarity, action
- **Success:** Soft Green (#52B788) - Growth, completion
- **Disabled:** Gray (#6C757D) - Inactive states

**Color Usage Rules:**
- UI elements use soft, muted colors to not compete with flower
- High contrast only for critical actions
- Achievements use warm gold accent for celebration
- Progress indicators use gentle green

### 5.2 Typography

**Font Strategy: Minimal, Clean**

**Primary Font:** System sans-serif stack
- `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif`
- Purpose: Native, fast-loading, readable

**Usage:**
- UI Labels: 14px, medium weight
- Modal Headings: 18px, regular weight
- Achievement Names: 16px, medium weight
- Body Text: 14px, regular weight
- Currency/Achievements: 16px, bold

**Typography Principles:**
- Minimal text - mostly icons and visual feedback
- High contrast for readability on black
- Comfortable line height (1.5) for relaxed reading

---

## 6. Design Direction

### 6.1 Chosen Design Approach

**Direction: "Minimal Zen Garden"**

**Visual Style:**
- **Aesthetic:** Minimalist, meditative, gallery-like
- **Inspiration:** Art galleries, zen gardens, photography exhibitions
- **Mood:** Calm, focused, beautiful, peaceful

**Key Design Elements:**

1. **Black Canvas Approach:**
   - Pure black background creates gallery viewing experience
   - Flower becomes the artwork
   - No distractions from the main subject

2. **Centered Composition:**
   - Flower always centered (rule of thirds would be too casual)
   - Symmetrical balance creates calm
   - Works at all screen sizes

3. **Floating UI Elements:**
   - Tools panel floats above video
   - Modals overlay with subtle backdrop
   - UI feels weightless, non-intrusive

4. **Video Integration:**
   - Video fills entire viewport
   - Interface overlays with transparency where appropriate
   - Video pause/resume creates interactive rhythm

5. **Gentle Animations:**
   - Soft transitions (300ms ease)
   - No jarring movements
   - Organic, natural feeling

**Design Philosophy:**
- Less is more - UI stays minimal
- Nature is the hero - flower dominates
- Technology is invisible - seamless integration
- Calm is the goal - every element supports relaxation

---

## 7. User Journey Flows

### 7.1 Critical User Paths

**Primary Flow: Growing a Flower**

1. **Start:**
   - Black screen fades in
   - Video timelapse begins (seed/sprout stage)
   - Flower centered, fully visible
   - Tool panel appears at bottom center

2. **Collect Water:**
   - Click water tool icon
   - Modal opens smoothly (fade in)
   - Mini-game "Catch the Drops" starts
   - Meditative pace, rain sounds
   - Complete 10 drops → bucket full
   - Modal closes, water added to inventory

3. **Use Water:**
   - Click water tool on flower
   - Gentle animation (water drops falling)
   - Flower grows slightly
   - Visual feedback shows progress
   - Water level decreases

4. **Use Sun (with cooldown):**
   - Click sun tool (if available)
   - Sunlight animation on flower
   - Flower grows
   - Tool enters cooldown (visual indicator)
   - Timer shows when available again

5. **Use Nutrients:**
   - Check currency balance
   - Click nutrients tool (if affordable)
   - Purchase confirmation (subtle)
   - Nutrients applied to flower
   - Flower grows, currency deducted

6. **Repeat Until Full Bloom:**
   - Continue tool usage cycle
   - Watch flower progress through stages
   - Visual satisfaction from growth

7. **Plant in Garden:**
   - Flower fully bloomed
   - "Plant" button appears
   - Click to plant
   - Currency earned animation
   - Achievement notification (if earned)
   - Transition to new flower

8. **View Garden:**
   - Switch to garden view
   - Grid of pots with grown flowers
   - Visual collection display
   - Return to growing new flower

**Secondary Flow: Mini-Game (Catch the Drops)**

1. **Open Mini-Game:**
   - Click water tool
   - Modal opens with fade
   - Bucket visible, empty

2. **Play:**
   - Drops fall slowly from top
   - 2-3 drops simultaneously
   - Click to catch
   - Bucket fills smoothly
   - Rain sounds, soft drop sounds

3. **Complete:**
   - 10 drops caught
   - Bucket full animation
   - Success feedback
   - Modal closes
   - Water added to inventory

**Tertiary Flow: Achievements**

1. **Earn Achievement:**
   - Condition met (e.g., first petals)
   - Subtle notification appears
   - Achievement badge animation
   - Sound (gentle chime)

2. **View Achievements:**
   - Click achievements icon
   - Modal opens with list
   - Unlocked achievements highlighted
   - Progress shown for incomplete

---

## 8. Component Library

### 8.1 Component Strategy

**Minimal Component Set:**

**Tool Panel (Bottom Center):**
- **Water Tool:** Icon button with water level indicator
- **Sun Tool:** Icon button with cooldown timer
- **Nutrients Tool:** Icon button with price display
- **Currency Display:** Current balance indicator

**Modal Components:**
- **Mini-Game Modal:** Full-screen overlay with game
- **Achievement Modal:** Scrollable list with cards
- **Garden Modal:** Grid view of grown flowers

**Interactive Elements:**
- **Icon Buttons:** Large, touch-friendly (48px minimum)
- **Progress Indicators:** Gentle animations
- **Notifications:** Subtle, non-intrusive

**Component Principles:**
- Large touch targets (48px minimum)
- High contrast for visibility on black
- Soft shadows for depth
- Gentle hover states
- Clear disabled states

---

## 9. UX Pattern Decisions

### 9.1 Consistency Rules

**Visual Consistency:**
- All UI elements use soft white/gray on black
- Icons use consistent style (outline or filled)
- Animations use same easing (ease)
- Spacing uses consistent rhythm (8px grid)

**Interaction Consistency:**
- Click/tap is primary interaction
- No double-click needed
- No right-click menu
- Hover states show affordances

**Feedback Consistency:**
- All actions provide immediate visual feedback
- Success = gentle green glow
- Error = soft red highlight (rare)
- Loading = subtle pulse animation

**Information Architecture:**
- Single screen for main activity (growing)
- Modals for secondary activities (mini-game, achievements)
- Garden view as separate screen/modal
- No nested navigation needed

---

## 10. Responsive Design & Accessibility

### 10.1 Responsive Strategy

**Critical Constraint:** Flower must always remain fully visible and centered

**Breakpoint Strategy:**
- **Mobile (< 768px):** Flower scales down, UI adjusts size
- **Tablet (768px - 1024px):** Optimal viewing size
- **Desktop (> 1024px):** Flower at comfortable size, UI remains minimal

**Adaptive Elements:**
- Tool panel adjusts spacing on small screens
- Modal sizes adapt to viewport
- Touch targets remain 48px minimum
- Text scales for readability

**Video Handling:**
- Video maintains aspect ratio
- Letterboxing on extreme aspect ratios
- Flower remains centered always

### 10.2 Accessibility Strategy

**WCAG 2.1 Level AA Compliance:**

**Keyboard Navigation:**
- All interactive elements keyboard accessible
- Tab order: Tools → Modals → Buttons
- Enter/Space to activate
- Escape to close modals

**Screen Reader Support:**
- Semantic HTML structure
- ARIA labels for all interactive elements
- Alt text for decorative elements
- Live regions for dynamic content

**Visual Accessibility:**
- High contrast (UI elements on black)
- Clear focus indicators
- No reliance on color alone
- Readable text sizes (14px minimum)

**Motor Accessibility:**
- Large touch targets (48px minimum)
- No precision required
- Generous spacing between elements
- Timeout allowances (no rush)

**Cognitive Accessibility:**
- Simple, clear interactions
- No complex navigation
- Visual feedback for all actions
- Minimal cognitive load

---

