# Reusable 3D Wedding Invitation Website --- Copilot Implementation Plan

> **Project goal:** Build a reusable, mobile-first, highly animated
> wedding invitation website using only **HTML, CSS, and vanilla
> JavaScript**. The result should feel like an elegant interactive
> wedding keepsake, not a conventional static invitation.
>
> **Reference:** https://aikathekedaar.in/invite/
>
> **Important:** Treat the reference website as visual inspiration. Do
> not copy its source code, assets, branding, or exact composition.
> Recreate the interaction patterns and overall level of polish with
> original code and replaceable user content.

------------------------------------------------------------------------

## How to use this document

1.  Open your project folder in VS Code.
2.  Open GitHub Copilot Chat in **Agent mode**.
3.  Give Copilot the **Project rules** below once.
4.  Send **one phase prompt at a time**, in order.
5.  After each phase, run the site, test it on mobile and desktop, fix
    issues, and commit your work before continuing.
6.  Do not ask Copilot to implement all phases at once. Each phase has a
    clear deliverable and acceptance criteria.

Copilot should inspect the existing project before changing files. If
the folder is empty, create the structure in Phase 1.

------------------------------------------------------------------------

# Project rules --- send to Copilot first

You are a senior creative frontend engineer specializing in immersive
interactive experiences, CSS 3D, animation performance, and accessible
vanilla JavaScript.

Build a reusable wedding invitation website using only: - HTML5 - CSS3 -
Vanilla JavaScript (ES modules are allowed)

Do not use React, Vue, Angular, Next.js, TypeScript, jQuery, Bootstrap,
Tailwind, or animation frameworks. Do not add a build system unless I
explicitly request it. Use browser-native APIs and CSS wherever
practical.

### Engineering rules

1.  **Reusable content:** All couple names, family names, dates, event
    schedules, venue details, photos, captions, music source, language,
    theme colors, and text must come from a central configuration object
    or JSON file. Never scatter wedding-specific content throughout HTML
    and JavaScript.
2.  **Separation:** Keep semantic HTML, styles, application logic, data,
    and assets organized in separate files.
3.  **No fake controls:** Every visible button, link, drag handle,
    carousel control, and audio control must work. If a feature is not
    implemented, do not display a misleading control.
4.  **Responsive first:** Design for narrow mobile screens first, then
    tablet and desktop. The invitation must remain readable and usable
    on small phones.
5.  **Performance:** Animate transforms and opacity preferentially.
    Avoid animating large-area blur, expensive filters, or layout
    properties. Pause or reduce nonessential off-screen animation.
6.  **Accessibility:** Use semantic elements, keyboard support, visible
    focus states, appropriate labels, sufficient contrast, and
    `prefers-reduced-motion`. Reduced-motion mode must genuinely reduce
    motion rather than force it on.
7.  **Audio:** Never assume autoplay will work. Start audio only after a
    clear user gesture, provide play/pause and mute controls, and handle
    missing or unsupported audio gracefully.
8.  **Progressive enhancement:** The invitation's essential information
    must remain available if animation, audio, or JavaScript
    enhancements fail.
9.  **Data safety:** Do not put private guest information, API keys, or
    secrets in frontend code. Do not collect or transmit RSVP data
    unless explicitly requested and a backend has been specified.
10. **Code quality:** Use descriptive names, small functions, comments
    for complex animation math, defensive validation, and no unnecessary
    dependencies.
11. **Assets:** Use original, licensed, or user-provided images and
    audio. Do not hotlink random images or copy assets from the
    reference website. Provide graceful placeholders when assets are
    missing.
12. **No fabricated details:** Use clearly marked sample data only in
    the demo configuration. Never invent real couple details.

### Workflow rules

-   Before each phase, inspect the current files and summarize what
    exists.
-   Implement only the requested phase, while preserving earlier working
    features.
-   Do not rewrite the whole project unnecessarily.
-   After implementation, list changed files and explain how to run and
    test the result.
-   Run available checks. If no automated test setup exists, provide a
    precise manual test checklist.
-   If a requirement conflicts with an earlier implementation, explain
    the conflict and propose the smallest safe change.
-   Do not move to the next phase until the current phase's acceptance
    criteria pass.

------------------------------------------------------------------------

# Product vision and experience

Create a single-page, vertically scrollable wedding invitation with a
premium Indian/Nepali wedding aesthetic. The default art direction is
**wine velvet, ivory paper, blush, champagne gold, roses, marigold
details, and a subtle Ganesh-inspired ornamental emblem**. The design
must be themeable, and religious symbols must be optional and
configurable.

The intended guest journey:

1.  Guest opens a shareable invitation URL.
2.  A lightweight loading state prepares essential assets.
3.  Guest sees a closed, elegant 3D invitation book.
4.  Guest taps/clicks the book; the cover opens with a polished 3D
    animation.
5.  The first page introduces the couple and families.
6.  Guest scrolls to pull a tassel and reveal the wedding date.
7.  Guest explores ceremony cards, photos, reception details, and venue.
8.  Guest can play/pause music, add the wedding to a calendar, open
    directions, and copy the venue address.
9.  Guest reaches a warm closing message.

The site must work as a reusable template: a developer should be able to
create a different invitation by editing the configuration and replacing
assets, without changing component logic.

------------------------------------------------------------------------

# Suggested project structure

Create or adapt this structure. Keep it simple; do not create empty
abstractions that are not used.

``` text
wedding-invitation/
├── index.html
├── README.md
├── assets/
│   ├── images/
│   │   ├── couple/
│   │   ├── events/
│   │   ├── decorations/
│   │   └── placeholders/
│   ├── audio/
│   └── fonts/
├── css/
│   ├── reset.css
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── config/
│   │   └── invitation.js
│   ├── core/
│   │   ├── dom.js
│   │   ├── validation.js
│   │   └── motion.js
│   ├── components/
│   │   ├── loader.js
│   │   ├── book.js
│   │   ├── countdown.js
│   │   ├── scroll-reveal.js
│   │   ├── date-scroll.js
│   │   ├── event-carousel.js
│   │   ├── story-gallery.js
│   │   ├── audio-player.js
│   │   └── venue.js
│   └── utils/
│       ├── date.js
│       ├── calendar.js
│       └── clipboard.js
└── tests/
    └── manual-test-checklist.md
```

------------------------------------------------------------------------

# Phase 1 --- Project audit, architecture, and implementation plan

## Copilot prompt

Inspect the current workspace. Do not build the animations yet.

Establish the foundation for a reusable vanilla HTML/CSS/JavaScript
wedding invitation.

Tasks:

1.  Inspect all existing files and identify whether this is an empty
    project or an existing implementation.
2.  If needed, create the project structure described in this document.
    Keep the structure practical and avoid unnecessary files.
3.  Create `index.html` with semantic page landmarks and linked
    CSS/JavaScript files.
4.  Create a central `js/config/invitation.js` configuration module with
    clearly marked sample values for:
    -   couple names and family names
    -   wedding date/time and timezone
    -   venue name, postal address, and Google Maps URL
    -   language
    -   theme tokens
    -   optional music source
    -   photo list and captions
    -   ceremony/event list
    -   reception details
    -   closing message
5.  Create a validation module that checks required fields, valid dates,
    URLs, and missing optional media. Do not crash if optional fields
    are absent.
6.  Create a basic page that renders the invitation's essential text
    from the configuration.
7.  Add a README with setup instructions. The site should run with a
    simple local static server; do not assume opening `file://` supports
    JavaScript modules.
8.  Add a manual test checklist.

Do not implement 3D effects, complex animation, audio playback, or a
full visual design in this phase.

### Acceptance criteria

-   The site loads from a local static server.
-   All sample invitation text comes from the central configuration.
-   Missing optional photos/music do not break the page.
-   No framework or build tool is introduced.
-   The README explains how to run the project.

------------------------------------------------------------------------

# Phase 2 --- Visual design system and responsive invitation shell

## Copilot prompt

Build the visual foundation while preserving the Phase 1 configuration
and rendering.

Create a premium, cohesive wedding invitation design system.

### Art direction

-   Primary wine: `#6e1f2f`
-   Ivory: `#fffaf1`
-   Blush: `#f4e4e2`
-   Champagne gold: `#c8a96b`
-   Deep text: `#33252a`
-   Use CSS custom properties for every reusable color, spacing, radius,
    shadow, and animation duration.
-   Use elegant serif typography for couple names and headings, and a
    clean sans-serif for supporting text. Load fonts responsibly with
    system fallbacks; do not make the page unusable if remote fonts
    fail.
-   Use delicate borders, paper-like surfaces, restrained ornamental
    details, and generous spacing.
-   Make the Ganesh-inspired emblem optional through configuration. If
    no approved image asset is provided, use a tasteful CSS ornament or
    text-free geometric emblem rather than inventing a religious
    illustration.

### Page sections

Create the full page structure, initially with restrained static
styling:

1.  Loading/intro layer
2.  Closed invitation book cover
3.  Couple introduction page
4.  Save-the-date section
5.  Wedding festivities section
6.  Our story photo gallery
7.  Reception section
8.  Venue/location section
9.  Closing section
10. Persistent but unobtrusive audio control placeholder

### Responsive requirements

-   Mobile-first, with a comfortable content width and no horizontal
    overflow.
-   The opening page should fit within the viewport where practical, but
    never clip important text.
-   Use `100svh` with a fallback where appropriate; account for mobile
    browser chrome.
-   At tablet/desktop widths, preserve the invitation's centered
    editorial composition rather than stretching text across the screen.
-   Use fluid typography with `clamp()`.

### Acceptance criteria

-   All sections render in the correct order.
-   The visual identity is consistent.
-   Layout works at 320px, 375px, 768px, 1024px, and 1440px widths.
-   Text remains readable and no section causes horizontal scrolling.
-   No complex animations are added yet.

------------------------------------------------------------------------

# Phase 3 --- 3D invitation book opening

## Copilot prompt

Implement the opening experience as a polished CSS 3D invitation book.

### Visual composition

-   Place a closed, portrait-oriented invitation book in the center of a
    soft blush/ivory stage.
-   Design a wine-colored velvet-like cover with a fine champagne-gold
    border, subtle highlights, and optional ornamental emblem.
-   Add restrained decorative roses or floral elements around the stage.
    Use supplied assets if present; otherwise use simple CSS decoration
    or placeholders.
-   Add a clear instruction: "Tap to open" or the configured localized
    equivalent.
-   Provide a graceful fallback if 3D transforms are unsupported.

### Interaction and animation

1.  The book begins closed.
2.  On click, tap, Enter, or Space, trigger the opening sequence once.
3.  Animate the front cover rotating around its spine using
    `transform-style: preserve-3d`, `perspective`, and
    `transform-origin`.
4.  Use layered page elements to create a convincing book depth effect
    without hundreds of DOM nodes.
5.  After the cover opens, transition focus and visual emphasis to the
    couple introduction section.
6.  Prevent repeated activation while the transition is running.
7.  Respect `prefers-reduced-motion`: replace the long 3D animation with
    a short, clear transition.
8.  Ensure the opening can be replayed only if a deliberate replay
    control is provided.

### Technical constraints

-   Prefer CSS transforms and opacity.
-   Avoid huge animated box-shadows and full-screen filters.
-   Keep the book usable on touch devices.
-   Do not use a canvas/WebGL engine or external 3D library.

### Acceptance criteria

-   The book opens reliably on mouse and touch.
-   Keyboard users can activate it.
-   The cover has believable depth and a clean end state.
-   No content is trapped behind the cover after opening.
-   Reduced-motion mode is supported.
-   The page remains responsive and scrollable.

------------------------------------------------------------------------

# Phase 4 --- Loader, asset readiness, and opening choreography

## Copilot prompt

Implement a lightweight asset-loading and opening choreography system.

### Loader behavior

-   Preload only essential above-the-fold assets: cover art, emblem,
    primary font if local, and first-page portrait/background image.
-   Do not wait indefinitely for optional gallery images or audio.
-   Show a progress indicator or subtle loading state without pretending
    to know exact network progress if it is not measurable.
-   Use a timeout/fallback so a failed image or font cannot permanently
    block the invitation.
-   When essential assets are ready or timed out, reveal the "Tap to
    open" instruction.

### Opening choreography

After the guest opens the book:

1.  Complete the cover animation.
2.  Reveal the first page.
3.  Add a restrained petal-fall effect using a small number of
    lightweight elements.
4.  Begin the first-page name reveal.
5.  Offer music playback through a user-visible play control; do not
    assume autoplay permission.
6.  Ensure decorative animation does not block clicks or text selection.

### Acceptance criteria

-   Missing or slow assets never leave the loader stuck.
-   Optional assets load lazily.
-   The loader does not delay access to essential invitation details
    unnecessarily.
-   Animation remains smooth on mid-range phones.
-   Audio only starts after a user gesture.

------------------------------------------------------------------------

# Phase 5 --- Couple introduction and animated typography

## Copilot prompt

Implement the first invitation page using the central configuration.

### Content order

1.  Optional emblem
2.  "Together with their families" (localized/configurable)
3.  Groom's name
4.  Groom's parent names
5.  Ampersand or decorative separator
6.  Bride's name
7.  Bride's parent names
8.  Invitation sentence
9.  Scroll-down indicator

### Visual behavior

-   Center the content with balanced vertical spacing.
-   Use the configured display font for names and a readable supporting
    font for other text.
-   Reveal names with a gentle letter-by-letter or word-by-word
    animation, but keep the full text available to assistive technology.
-   Use opacity and small transforms rather than large blur animations.
-   Avoid excessive delays; guests should not wait several seconds to
    read the invitation.
-   Add a subtle animated scroll cue that disappears after the guest
    scrolls.
-   Handle long names and long family names without clipping.

### Acceptance criteria

-   All content is configuration-driven.
-   Long names wrap gracefully.
-   Screen readers receive complete text.
-   Reduced-motion mode displays content immediately or with minimal
    movement.
-   The opening section remains legible on small phones.

------------------------------------------------------------------------

# Phase 6 --- Save-the-date scroll and countdown

## Copilot prompt

Build the interactive Save the Date section.

### Visual design

-   Create a decorative gold rod, rolled ivory scroll, and hanging
    tassel.
-   Add a subtle finger/gesture hint only while the scroll is unopened.
-   Use layered CSS elements and shadows to create depth without
    image-heavy rendering.
-   Keep the scroll content readable and do not make the interaction the
    only way to access the date.

### Interaction

-   Support pointer drag and touch drag on the tassel.
-   Also support a normal tap/click to reveal the scroll.
-   Support keyboard activation through a button.
-   Avoid relying only on swipe gestures.
-   Prevent accidental page scrolling from being blocked across the
    whole section; restrict pointer handling to the tassel interaction.
-   On reveal, animate the scroll unrolling and reveal:
    -   optional emblem
    -   wedding date
    -   muhurat/ceremony time
    -   venue short name
-   Add a small, restrained petal/confetti accent after reveal.

### Countdown

-   Calculate days, hours, minutes, and seconds until the configured
    wedding date/time.
-   Use the configured timezone or an explicit ISO timestamp with
    offset. Do not silently interpret an ambiguous date in the visitor's
    local timezone.
-   Update once per second while the page is visible; pause updates when
    the page is hidden if appropriate.
-   Show a clear "The celebration has begun" or "The wedding day has
    passed" state after the target time.
-   Validate invalid or missing dates.

### Calendar

-   Add an "Add to calendar" action that creates a valid `.ics` calendar
    file in the browser.
-   Include event title, start/end times if configured, venue, and a
    safe description.
-   Escape text correctly for the iCalendar format.
-   Do not invent an event duration if it is not configured; use a
    clearly documented default only if the configuration explicitly
    enables one.

### Acceptance criteria

-   Scroll opens by drag, tap, and keyboard.
-   Countdown handles timezone and past dates correctly.
-   Calendar file imports into common calendar applications.
-   Date remains visible without opening the scroll.

------------------------------------------------------------------------

# Phase 7 --- Wedding festivities 3D event carousel

## Copilot prompt

Implement a reusable wedding-event carousel driven entirely by the
`events` array in the invitation configuration.

### Event data

Each event may contain: - unique ID - event name - date - start time and
optional end time - venue - dress-code text - dress-code color -
optional illustration/photo - optional short description

Do not hardcode Haldi, Mehendi, Sangeet, or Pheras in the component.
Those are sample data only.

### Visual design

-   One large central card at a time.
-   Neighboring cards may peek into view on wider screens, but must not
    make the current card hard to read.
-   Use rounded paper-like cards with wine/gold details.
-   Use an optional event image or a graceful decorative fallback.
-   Add a small event icon/ornament, date, time, venue, and dress-code
    color swatch.
-   Use a restrained 3D tilt/scale effect. Avoid continuous heavy
    animation.

### Interaction

-   Touch swipe on mobile.
-   Previous/next buttons.
-   Keyboard arrow navigation when the carousel has focus.
-   Pagination dots with accessible labels.
-   Optional looping, controlled by configuration.
-   Do not auto-advance by default.
-   If auto-advance is later enabled, pause it on hover, focus, touch,
    and reduced-motion preference.

### Acceptance criteria

-   Any number of events can be rendered from configuration.
-   Zero events produces a friendly empty state or hides the section.
-   Carousel works with touch, mouse, and keyboard.
-   Long venue names and dress-code text wrap correctly.
-   No hardcoded event-specific DOM.

------------------------------------------------------------------------

# Phase 8 --- Our Story photo gallery

## Copilot prompt

Implement an accessible, responsive photo gallery driven by the
configured photo array.

### Requirements

-   Display photos in a swipeable horizontal carousel or a responsive
    gallery.
-   Each photo may include a caption and meaningful alt text.
-   Use lazy loading for off-screen images.
-   Preserve image aspect ratios; use `object-fit` intentionally.
-   Add pagination dots and previous/next controls.
-   Provide keyboard navigation.
-   Tapping a photo may open a lightweight accessible lightbox.
-   Lightbox must close through a visible close button, Escape key, and
    backdrop click.
-   Prevent background page scrolling only while the lightbox is open,
    and restore it afterward.
-   Do not expose private image filenames or metadata unnecessarily.
-   If no photos exist, hide the gallery or show a deliberate optional
    placeholder.

### Acceptance criteria

-   Gallery supports one or many images.
-   Broken images show a graceful fallback.
-   Captions and alt text are configuration-driven.
-   Lightbox is keyboard-accessible and mobile-friendly.
-   Off-screen images are lazy-loaded.

------------------------------------------------------------------------

# Phase 9 --- Music player and audio experience

## Copilot prompt

Implement a small, elegant, accessible audio player.

### Configuration

Support: - no music - a local MP3 path - an optional external music link
that opens in a new tab

Do not attempt to extract or play audio from arbitrary YouTube pages. A
YouTube URL should be a clearly labeled external link unless an
officially supported embed is explicitly configured.

### Player behavior

-   Display a compact play/pause button and mute/volume control.
-   Start playback only after the guest presses play or performs a
    clearly documented opening gesture.
-   Handle browser autoplay restrictions and rejected `play()` promises.
-   Display loading, playing, paused, and error states accessibly.
-   Loop only if configured.
-   Do not unexpectedly restart music when the guest navigates between
    sections.
-   Stop or pause audio when the guest explicitly pauses it; do not
    silently override their choice.
-   Avoid downloading large audio files before the guest requests
    playback.

### Acceptance criteria

-   Missing audio does not break the page.
-   Play/pause and mute work.
-   Playback errors are handled without unhandled promise rejections.
-   External music links are safe and open with
    `rel="noopener noreferrer"`.
-   No autoplay assumption.

------------------------------------------------------------------------

# Phase 10 --- Reception, venue, directions, and copy address

## Copilot prompt

Implement the reception and venue sections from configuration.

### Reception section

-   Use a deep wine-colored feature card with gold typography.
-   Include reception date, time, venue, and dress code when available.
-   Add subtle corner floral decorations using supplied assets or CSS.
-   Hide absent optional fields rather than displaying "undefined" or
    empty labels.

### Venue section

-   Show venue name, full address, and optional landmark.
-   Add a tasteful map-style visual card. Do not pretend a decorative
    illustration is a live map.
-   Provide:
    -   "Open in Google Maps" link using the configured URL
    -   "Get directions" link, using a safe Google Maps directions URL
        when coordinates/address are available
    -   "Copy address" button using the Clipboard API with a fallback
-   Validate external URLs and use safe link attributes.
-   If the map URL is missing, do not render a broken link.

### Acceptance criteria

-   Venue and reception content are configuration-driven.
-   Directions open the intended destination.
-   Copy address gives visible success/failure feedback.
-   No false claim that a static map illustration is interactive.

------------------------------------------------------------------------

# Phase 11 --- Closing section and complete visual polish

## Copilot prompt

Complete the invitation's final section and polish the full guest
journey.

### Closing section

-   Optional emblem or floral ornament.
-   Configurable closing sentence.
-   Configurable family sign-off.
-   Elegant wine/ivory/gold visual treatment.
-   Add a "Back to top" link/button if it improves navigation.

### Global polish

-   Ensure visual continuity between sections: no harsh default section
    borders.
-   Add subtle scroll-triggered reveals using `IntersectionObserver`.
-   Do not hide essential text if JavaScript or IntersectionObserver is
    unavailable.
-   Add restrained marigold strings, roses, petals, or corner ornaments
    only where they support the composition.
-   Use a small number of decorative elements and avoid
    performance-heavy parallax.
-   Make decorative elements `aria-hidden="true"` and non-interactive.
-   Add a clear focus style and hover states without relying on hover
    for essential interactions.
-   Ensure the site remains beautiful with images disabled or missing.

### Acceptance criteria

-   The full invitation has a coherent visual story.
-   No section feels unfinished.
-   All essential details remain readable without animation.
-   Decorative elements do not cover text or controls.
-   Reduced-motion mode is polished, not broken.

------------------------------------------------------------------------

# Phase 12 --- Responsive, accessibility, and performance hardening

## Copilot prompt

Audit the entire implementation as a senior frontend QA engineer. Fix
issues rather than merely listing them.

### Test viewport sizes

-   320 × 640
-   360 × 800
-   375 × 812
-   390 × 844
-   430 × 932
-   768 × 1024
-   1024 × 768
-   1366 × 768
-   1440 × 900

### Audit

1.  Horizontal overflow and clipped content.
2.  Mobile browser viewport behavior and safe areas.
3.  Text contrast and font scaling.
4.  Keyboard-only navigation.
5.  Screen-reader labels and semantic heading order.
6.  Reduced-motion behavior.
7.  Touch target sizes.
8.  Focus visibility.
9.  Image dimensions, lazy loading, and broken-image handling.
10. Audio loading and playback errors.
11. Countdown timezone correctness.
12. Calendar file validity.
13. Carousel behavior with one item, two items, many items, and zero
    items.
14. Missing or malformed configuration values.
15. Console errors and unhandled promise rejections.
16. Performance of decorative animation on lower-powered phones.

### Performance rules

-   Prefer transform/opacity animations.
-   Avoid permanent `will-change` on many elements.
-   Use `content-visibility` only where it does not interfere with
    animation or accessibility.
-   Pause nonessential animations when off-screen or when the document
    is hidden.
-   Avoid large DOM particle systems.
-   Use responsive images and modern formats where available.
-   Avoid loading every gallery image at initial page load.

### Acceptance criteria

-   No critical console errors.
-   No horizontal overflow at the listed viewport sizes.
-   Core invitation details are accessible with keyboard and screen
    reader.
-   Reduced-motion mode is functional.
-   The experience remains usable on a mid-range Android phone.

------------------------------------------------------------------------

# Phase 13 --- Reusability, themes, and invitation data workflow

## Copilot prompt

Make the project easy to reuse for a different couple without editing
component code.

### Configuration requirements

Create a clearly documented invitation configuration format. It should
support:

-   couple and parent names
-   language and optional localized labels
-   wedding date/time and timezone
-   ceremony/event list
-   reception details
-   venue address and Maps URL
-   photos and captions
-   music source and loop setting
-   theme colors and typography choices
-   optional emblem and decorative asset paths
-   closing message
-   optional sections enabled/disabled

### Theme requirements

-   Provide at least three original theme presets:
    1.  Wine & Champagne --- luxurious traditional
    2.  Emerald & Antique Gold --- heritage-inspired
    3.  Ivory & Botanical --- modern floral
-   Theme selection should change CSS variables, not duplicate the whole
    stylesheet.
-   Validate theme values and fall back safely.
-   Keep content independent from theme styling.

### Reuse workflow

Document exactly how to: 1. Duplicate the project for a new couple. 2.
Replace the sample configuration. 3. Add/replace photos. 4. Add an MP3
file or external music URL. 5. Change the theme. 6. Enable/disable event
sections. 7. Preview locally. 8. Publish as a static website.

Do not build a backend, payment system, admin dashboard, or online
template editor in this phase.

### Acceptance criteria

-   A new invitation can be created by editing configuration and
    replacing assets only.
-   Three themes work without duplicating components.
-   Sample data is clearly labeled.
-   README includes a complete reuse guide.

------------------------------------------------------------------------

# Phase 14 --- Final QA, documentation, and deployment readiness

## Copilot prompt

Perform a final production-readiness review of the complete static
wedding invitation.

### Tasks

1.  Review every file and remove dead code, unused CSS, duplicate logic,
    and console debugging.
2.  Verify all local asset paths and provide placeholders for missing
    assets.
3.  Verify every button and link.
4.  Check all configuration-driven content and optional sections.
5.  Confirm that the site works when hosted from a subdirectory, not
    only the domain root.
6.  Confirm there are no hardcoded secrets or private guest details.
7.  Confirm external links use safe attributes.
8.  Add a final README containing:
    -   project overview
    -   feature list
    -   folder structure
    -   local setup
    -   configuration reference
    -   asset replacement instructions
    -   theme customization
    -   accessibility/performance notes
    -   static deployment instructions
9.  Update the manual QA checklist with pass/fail steps.
10. Report known limitations honestly.

### Deployment target

Prepare for static hosting such as GitHub Pages, Netlify, or Cloudflare
Pages. Do not add a server or backend. Ensure relative asset paths and
static routing work correctly.

### Final acceptance criteria

-   The complete guest journey works from opening to closing.
-   A new couple's invitation can be produced by changing configuration
    and assets.
-   The site works on mobile and desktop.
-   Essential information is available without audio or animation.
-   No critical console errors or broken controls remain.
-   Documentation is sufficient for another developer to reuse the
    project.

------------------------------------------------------------------------

# Final Copilot instruction

Do not implement multiple phases in one response. Work phase by phase.

For every phase: 1. Inspect the current implementation. 2. State a short
plan. 3. Implement only that phase. 4. Test it. 5. List changed files.
6. Report acceptance criteria as PASS, FAIL, or NOT TESTED. 7. Explain
the exact next manual action for me.

If you discover that the reference experience requires an effect that is
not practical or performant with vanilla HTML/CSS/JavaScript, explain
the trade-off and implement the closest high-quality alternative without
introducing a framework.

**Start with Phase 1 only.**
