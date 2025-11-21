# ChillFlowers - Product Requirements Document

**Author:** BMad
**Date:** 2025-11-21
**Version:** 1.0

---

## Project Classification

**Technical Type:** web_app
**Domain:** general
**Complexity:** low
**Track:** BMad Method (greenfield)

ChillFlowers is a web browser application that combines interactive game mechanics with relaxation-focused design. As a web application, it runs in modern browsers without installation, focusing on accessibility and ease of use. The project is categorized as "general" domain because while it incorporates game mechanics, it's fundamentally a web application designed for relaxation rather than a traditional game requiring specialized game development workflows.

**Key Technical Characteristics:**
- Single Page Application (SPA) architecture
- Video-based background with overlay interface
- Browser-based, no installation required
- Responsive design for various screen sizes
- Local storage for game progress

---

## Web App Specific Requirements

### Browser Support Matrix

**Primary Browsers (Full Support):**
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

**Minimum Requirements:**
- HTML5 video support
- CSS3 animations support
- Local Storage API
- JavaScript ES6+

### Responsive Design

**Device Categories:**
- **Desktop:** 1920x1080 and above (primary target)
- **Laptop:** 1366x768 and above
- **Tablet:** 768px and above (landscape preferred)
- **Mobile:** 375px and above (portrait/landscape)

**Critical Design Constraint:**
- Flower must always remain fully visible and centered on all screen sizes
- Black background fills entire viewport
- Interface overlays must not obstruct flower visibility

### Performance Targets

- **Initial Load:** Under 3 seconds on average connection
- **Video Loading:** Smooth playback without buffering interruptions
- **Mini-Game Performance:** 60fps during "Catch the Drops" mini-game
- **Interface Responsiveness:** All interactions respond within 100ms

### SEO Strategy

**Basic SEO:**
- Semantic HTML structure
- Meta tags for description
- Title optimization
- Basic Open Graph tags

**Note:** SEO is minimal priority as this is primarily a relaxation/entertainment application rather than a content-heavy website.

### Accessibility Level

**WCAG 2.1 Level AA Compliance:**
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratios meet AA standards
- Focus indicators for interactive elements
- Alt text for decorative elements

**Accessibility Considerations:**
- Minimize reliance on sound for gameplay (visual alternatives)
- Clear visual feedback for all actions
- Readable text sizes and clear iconography

### Real-Time Requirements

**None Required:**
- No real-time multiplayer features
- No server synchronization needed
- All gameplay is client-side with local storage

### Progressive Web App (PWA) Considerations

**Future Enhancement:**
- Service worker for offline functionality
- App manifest for "Add to Home Screen"
- Background sync for progress backup (future)

---

## User Experience Principles

### Core UX Principles

1. **Relaxation First:**
   - No stress-inducing elements (no timers, deadlines, or pressure)
   - Slow, meditative pace
   - Single focus at a time

2. **Visual Emphasis:**
   - Black background focuses attention on the flower
   - Flower always centered and fully visible
   - Minimal UI that doesn't distract

3. **Simplicity:**
   - Intuitive controls
   - Clear visual feedback
   - No overwhelming choices

4. **Progress Recognition:**
   - Achievements from the first petals
   - Visual garden collection
   - Currency rewards for progress

### Key Interactions

1. **Growing a Flower:**
   - Click water tool → opens mini-game modal
   - Complete mini-game → water collected
   - Click water on flower → flower grows slightly
   - Repeat with sun and nutrients → flower grows to full bloom
   - Plant in garden → earn currency → new flower appears

2. **Mini-Game (Catch the Drops):**
   - Click falling raindrops to catch them
   - Bucket fills visually as drops are caught
   - Complete when bucket is full (10 drops)
   - Close modal and return to main game

3. **Garden View:**
   - View collection of grown flowers
   - See progress and achievements
   - Return to growing new flower

4. **Achievement System:**
   - Open achievements modal
   - View unlocked achievements
   - See progress toward next achievements

---

## Functional Requirements

### FR1: Flower Growth System

**FR1.1: Single Flower Display**
- System shall display one flower at a time, centered on screen
- Flower shall be fully visible and never cropped
- Black background shall be used to focus attention on flower
- Flower size shall adapt to screen size while maintaining visibility

**FR1.2: Growth Stages**
- System shall progress through five growth stages:
  1. Seed/sprout from ground
  2. First petals
  3. Stem and leaves growth
  4. Bud formation
  5. Full bloom
- Each tool action shall advance growth slightly
- Visual feedback shall indicate growth progression

**FR1.3: Growth Completion**
- System shall detect when flower reaches full bloom
- System shall enable planting option when fully grown
- System shall transition to new flower after planting

**FR1.4: Video Background (Hybrid Approach - Option C)**
- System shall display video timelapse as background (full screen)
- Video shall pause/resume based on game state
- Interface overlay shall display above video (z-index)
- Video shall synchronize with growth actions

### FR2: Tool System

**FR2.1: Water Tool**
- System shall open "Catch the Drops" mini-game modal when water tool clicked
- Water shall be collected through mini-game completion
- Water quantity shall be limited and displayed
- Clicking water on flower shall advance growth and consume water

**FR2.2: Sun Tool**
- System shall have timeout/cooldown timer for sun tool
- Clicking sun tool shall illuminate flower when available
- Visual indication shall show when sun is available/unavailable
- Sun action shall advance flower growth

**FR2.3: Nutrients Tool**
- System shall display nutrients tool with price in currency
- Nutrients shall be purchasable with earned currency
- Clicking nutrients on flower shall advance growth and consume currency
- Currency balance shall update after purchase

**FR2.4: Resource Limitations**
- System shall prevent infinite tool usage
- Each tool shall have constraints (water: mini-game, sun: cooldown, nutrients: currency cost)
- Visual indicators shall show resource availability

### FR3: Mini-Game - Catch the Drops

**FR3.1: Mini-Game Mechanics**
- System shall display bucket and falling raindrops
- Drops shall fall at meditative speed (slow)
- 2-3 drops shall appear simultaneously
- Player shall click drops to catch them
- 10 drops shall be required to fill bucket

**FR3.2: Mini-Game Visuals**
- Bucket shall fill smoothly as drops are caught
- Drops shall animate falling motion
- Visual feedback shall indicate successful catches
- Modal shall display mini-game interface

**FR3.3: Mini-Game Audio**
- Rain sound ambiance shall play in background
- Soft sound effect shall play when drop caught
- Audio shall be calm and meditative

**FR3.4: Mini-Game Completion**
- System shall detect when 10 drops are caught
- Modal shall close automatically or allow manual close
- Water shall be added to player's inventory
- Duration shall be approximately 10-15 seconds

### FR4: Currency System

**FR4.1: Currency Earning**
- System shall award currency based on flower growth progress
- Currency shall be earned when flower is planted in garden
- Amount shall increase with successful flower completions

**FR4.2: Currency Display**
- System shall display current currency balance
- Visual indicator shall show currency amount
- Currency balance shall update in real-time

**FR4.3: Currency Spending**
- System shall allow purchasing nutrients with currency
- Purchase shall consume currency and update balance
- System shall prevent purchases when insufficient currency

### FR5: Achievement System

**FR5.1: Achievement Tracking**
- System shall track player progress for achievements
- Achievements shall be awarded from first petals onwards
- System shall detect achievement conditions automatically

**FR5.2: Achievement Display**
- System shall provide modal window with achievement list
- Each achievement shall display name and description
- Achievements shall show earned status
- Modal shall be accessible from main interface

**FR5.3: Achievement Categories**
- Early progress achievements (first petals, first flower)
- Collection achievements (different flower types)
- Progress achievements (total flowers grown)
- Combination achievements (specific sequences)

### FR6: Garden Collection

**FR6.1: Garden Display**
- System shall display grid of pots with grown flowers
- Each pot shall represent a successfully grown flower
- Visual collection shall serve as progress gallery
- Garden view shall be accessible from main interface

**FR6.2: Garden Navigation**
- System shall allow switching between growing view and garden view
- Garden shall preserve all grown flowers
- Flower details may be viewable in garden

### FR7: Progress Persistence

**FR7.1: Save System**
- System shall save game progress to local storage
- Saved data shall include: current flower progress, currency, achievements, garden collection
- Progress shall persist between sessions

**FR7.2: Load System**
- System shall load saved progress on game start
- Previous session state shall be restored
- Garden collection shall remain intact

---

## Non-Functional Requirements

### Performance Requirements

**NFR1.1: Loading Performance**
- Initial page load shall complete in under 3 seconds on average connection (3G)
- Video loading shall not block interface display
- Progressive loading shall be implemented where possible

**NFR1.2: Runtime Performance**
- Mini-game shall maintain 60fps during "Catch the Drops"
- Interface interactions shall respond within 100ms
- Video playback shall be smooth without buffering
- No noticeable lag during growth animations

**NFR1.3: Memory Management**
- Application shall not exceed 500MB memory usage
- Video caching shall be optimized
- Local storage usage shall be monitored and optimized

### Security Requirements

**NFR2.1: Data Security**
- Local storage data shall be validated before use
- No sensitive user data shall be stored
- Input validation shall prevent injection attacks

**NFR2.2: Content Security**
- Video content shall be from trusted sources
- External scripts shall be validated
- CSP headers shall be implemented if applicable

### Accessibility Requirements

**NFR3.1: WCAG 2.1 Level AA Compliance**
- All interactive elements shall be keyboard accessible
- Screen reader compatibility for interface elements
- Color contrast ratios shall meet AA standards (4.5:1 for text)
- Focus indicators shall be visible and clear

**NFR3.2: Inclusive Design**
- Visual alternatives for audio cues
- Text alternatives for decorative elements
- Clear visual feedback for all actions
- Readable text sizes (minimum 16px)

### Scalability Requirements

**NFR4.1: Browser Compatibility**
- Application shall work in all modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Progressive enhancement where possible

**NFR4.2: Screen Size Support**
- Responsive design for all screen sizes from 375px to 4K
- Flower visibility maintained at all sizes
- Interface elements adapt to screen dimensions

### Usability Requirements

**NFR5.1: User Experience**
- Interface shall be intuitive without tutorials
- Error messages shall be clear and helpful
- Loading states shall be clearly indicated
- All actions shall provide visual feedback

**NFR5.2: Reliability**
- Application shall handle errors gracefully
- No data loss in case of errors
- Fallback mechanisms for video loading failures
- Progress shall be saved frequently

### Integration Requirements

**NFR6.1: Video Integration**
- YouTube IFrame API or HTML5 video support
- Video controls (play/pause) synchronized with game state
- Fallback for video loading failures
- Video quality adaptation if needed

**NFR6.2: Local Storage**
- Browser local storage API support
- Data structure designed for extensibility
- Migration path for future data schema changes

---

## Success Criteria

**Primary Success Indicators:**

1. **User Experience Success:**
   - Users feel relaxed and calm while playing
   - Players experience visual satisfaction from watching flowers grow
   - The meditative mini-game (Catch the Drops) provides enjoyable interaction without stress
   - Users find the single-focus design conducive to relaxation

2. **Engagement Success:**
   - Users return to grow more flowers
   - Achievement system motivates continued play from the first petals
   - Garden collection serves as meaningful progress visualization
   - Currency system provides satisfying progression loop

3. **Technical Success:**
   - Smooth video playback without interruptions
   - Responsive interface overlays work correctly on all screen sizes
   - Mini-game performs smoothly with meditative pacing
   - Progress saves correctly using local storage

4. **Visual Success:**
   - Flowers remain centered and fully visible on all screen sizes
   - Black background effectively focuses attention on the flower
   - Video timelapses provide realistic plant growth experience
   - Overall aesthetic creates a calming, beautiful experience

**Key Value Moment:** The moment when a player successfully grows their first flower and sees it bloom in realistic detail, followed by the satisfaction of adding it to their garden collection.

---

## Product Scope

### MVP - Minimum Viable Product

**Core Features Required for Launch:**

1. **Single Flower Growth System:**
   - One flower at a time displayed centered on screen
   - Black background with flower always fully visible
   - Five growth stages: seed → first petals → stem/leaves → bud → full bloom
   - Video timelapse background (Option C: hybrid approach)
   - Video pause/resume control synchronized with growth actions

2. **Three Core Tools:**
   - **Water Tool:** Opens "Catch the Drops" mini-game in modal
     - Meditative speed (slow)
     - 10 drops to fill bucket
     - 2-3 drops simultaneously
     - Visual: bucket fills smoothly
     - Sounds: rain ambiance + soft drop sounds
     - Duration: 10-15 seconds
   - **Sun Tool:** Clickable with timeout/cooldown timer
   - **Nutrients Tool:** Purchasable with currency earned from flower growth

3. **Growth Mechanics:**
   - Click tools to advance flower growth slightly
   - Resource limitations prevent infinite clicking
   - When fully grown, flower can be planted in garden
   - New flower appears after planting previous one

4. **Garden Collection:**
   - Simple grid of pots showing successfully grown flowers
   - Visual representation of progress

5. **Basic Achievement System:**
   - Modal window with achievement list
   - Name + description for each achievement
   - Achievements from first petals onwards

6. **Currency System:**
   - Earned based on flower growth progress
   - Used to purchase nutrients
   - Visual indicator of current currency

7. **Essential Audio:**
   - Relaxing ambient sounds
   - Soft sounds for tool actions (watering, sunlight)
   - Rain sounds for mini-game

**MVP Technical Requirements:**
- HTML5/CSS3/JavaScript implementation
- YouTube IFrame API or HTML5 video for timelapse background
- CSS overlay (z-index) for interface elements
- Local storage for save game progress
- Responsive design ensuring flower never crops

### Growth Features (Post-MVP)

**Enhancements for Extended Engagement:**

1. **Multiple Flower Varieties:**
   - Different flower types after successful growth
   - Variety in colors, shapes, growth patterns
   - New flowers unlockable through achievements

2. **Enhanced Achievement System:**
   - More detailed achievement categories
   - Visual badges/icons
   - Achievement progress tracking

3. **Garden Enhancements:**
   - Ability to view garden in detail
   - Flower arrangement options
   - Garden themes or backgrounds

4. **Sun Tool Cooldown Visualization:**
   - Visual countdown timer
   - Clear indication of when sun is available again

5. **Additional Mini-Games:**
   - Alternative water collection methods
   - Other resource-gathering mini-games

6. **Sound Customization:**
   - Multiple ambient sound options
   - Volume controls
   - Sound toggle

7. **Progress Statistics:**
   - Total flowers grown
   - Play time
   - Achievement completion percentage

### Vision (Future)

**Long-Term Aspirations:**

1. **Themed Garden Sections:**
   - Different environments (seasons, locations)
   - Special flower collections per theme

2. **Social Features (Optional):**
   - Share garden collections
   - Flower gifting to other players

3. **Advanced Customization:**
   - Custom garden layouts
   - Flower naming
   - Personal garden stories

4. **Educational Content:**
   - Real flower information
   - Growth facts
   - Botanical details

5. **Mobile App Version:**
   - Native mobile experience
   - Touch-optimized controls
   - Offline play capability

6. **Premium Features:**
   - Exclusive flower varieties
   - Advanced customization options
   - Ad-free experience

---

## Executive Summary

ChillFlowers is a minimalist web browser relaxation game centered on growing beautiful flowers. Players take on the role of a gardener, nurturing flowers from seed to full bloom using three core tools: water, sunlight, and nutrients. The game combines realistic plant growth timelapses with simple, calming mechanics to create a meditative experience focused on relaxation and visual satisfaction.

**Core Value Proposition:** A peaceful, stress-free digital gardening experience that provides visual beauty and meditative gameplay without competition or pressure.

### What Makes This Special

**Key Differentiators:**

1. **Realistic Visual Experience** - Uses real plant growth timelapse videos as the central visual element, creating an authentic connection with nature
2. **Single-Focus Design** - One flower at a time for maximum focus and relaxation, avoiding overwhelming choices
3. **Meditative Mini-Game** - The "Catch the Drops" water collection mini-game is designed to be calming and rhythmic, not stressful
4. **Visual Emphasis** - Black background with centered flower ensures the beauty of the plant is the star, never cropped
5. **Achievement from Start** - Recognition from the very first petals, making progress meaningful from the beginning
6. **Collection Garden** - Visual collection of successfully grown flowers in pots serves as a peaceful achievement gallery

---

