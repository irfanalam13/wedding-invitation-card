# Wedding Invitation: Execution Runbook (Implement → Verify → Fix, per phase)

Use this together with `wedding-invite-copilot-phases.md`. That file says **what** to build. This file gives you **the exact loop to run so each phase is finished correctly before you move on**.

No tool can promise 100% on its own, so this runbook gets there by making every phase **testable**: each phase has fixed names, a written contract, a verification prompt and a pass/fail gate. Do not start Phase N+1 until Phase N passes its gate.

---

## The loop (repeat for every phase)

1. **Implement prompt:** paste it into Copilot Chat (Agent mode).
2. **Run it:** open the page on your real phone (same Wi-Fi) or Chrome DevTools device mode.
3. **Verify prompt:** paste it. Copilot reviews its own code against the spec and lists failures.
4. **Manual gate:** tick every box in the phase gate yourself.
5. **Fix prompt:** if anything fails, paste the fix template with the exact symptom.
6. **Commit:** `git add . && git commit -m "Phase N done"` so you can always roll back.

---

## Step A: Session starter (paste once, first message)

```
ROLE: Senior front-end engineer. We are building a reusable mobile-first 3D animated wedding invitation. Plain HTML, CSS, JavaScript only. No frameworks, no npm, no bundlers.

WORKING STYLE (strict):
1. Work ONLY on the phase I give you. Do not add features from later phases.
2. Never rename files, functions, events, CSS classes or ids that are listed in the CONTRACT below.
3. After coding, print: (a) files created, (b) files changed, (c) how to test, (d) known limitations. Never claim something works unless you traced the code path.
4. If a requirement is impossible or ambiguous, say so and propose the simplest option. Do not silently skip it.
5. Keep each JS file under 250 lines. Add short comments. No unused code.

CONTRACT (these names are fixed for the whole project)

Files:
index.html
css/base.css, css/book.css, css/sections.css, css/carousel.css, css/effects.css
js/config.js, js/loader.js, js/book.js, js/typing.js, js/scroll-reveal.js, js/countdown.js, js/carousel.js, js/parallax.js, js/audio.js, js/main.js
assets/photos/, assets/music/, assets/flowers/, assets/icons/

Section ids: #loader #cover #hero #save-date #festivities #story #reception #location #closing

Global data: const INVITE (in config.js). All visible text comes from INVITE or from a STRINGS object. No names, dates or places hard-coded elsewhere.

Custom events (dispatched on document):
- 'invite:ready'   fired when loading is finished and "Tap to open" is shown
- 'invite:opened'  fired when the book finishes opening

Global functions (defined once, called with optional chaining):
- window.startPetals()
- window.burstConfetti()
- window.startMusic()
- window.pauseMusic()

CSS variables (in :root, base.css): --ivory --blush --wine --gold --ink --green --font-head --font-body

RULES THAT NEVER CHANGE
- Animate only transform and opacity. Never animate blur or box-shadow on large areas.
- Pause off-screen animation with IntersectionObserver.
- Keep animations on even if prefers-reduced-motion is set.
- Tap targets >= 44px. Use real <button> elements. Add alt text.
- Muslim wedding content: Bismillah text, crescent and star, geometric patterns, arches, lanterns, roses, jasmine. No idols and no drawings of people.
- Relative paths only (must work from any folder or subpath).

Reply "READY" and wait for Phase 0.
```

---

## Phase 0: Setup and config

### Implement
```
PHASE 0 ONLY. Create the full folder structure with empty placeholder files for every file in the CONTRACT, then implement:

index.html
- <html lang="en">, viewport meta with viewport-fit=cover, theme-color meta, Google Fonts (Playfair Display 500/700, Montserrat 400/500) with font-display: swap.
- Body contains the 9 section ids in the CONTRACT order, each an empty <section>.
- All CSS in <head>, all JS before </body> with defer, js/config.js FIRST, js/main.js LAST.

css/base.css
- :root variables from the CONTRACT (--ivory:#fbf3ea; --blush:#f6dcd5; --wine:#6e1f2f; --gold:#c9a24b; --ink:#4a2a30; --green:#1f5d4a; --font-head:'Playfair Display',Georgia,serif; --font-body:'Montserrat',system-ui,sans-serif).
- Box-sizing reset, body gradient background, text-align center, a centred column max-width 480px, safe-area padding using env(safe-area-inset-*), .reveal (opacity 0, translateY 14px, transition) and .reveal.in (visible).

js/config.js: define const INVITE with: language, theme, bismillahText, blessingLine, inviteLine, closingLine, familyNames, couple{groom{name,fatherName,motherName},bride{...}}, nikah{dateISO,timeLabel,venueName,address,mapsUrl}, events[ {id,name,dateLabel,timeLabel,place,dressCode,colorHex,icon,enabled} for Dholki, Mayun, Mehndi, Nikah, Rukhsati ], walima{dateLabel,timeLabel,place,dressCode}, photos[ {src,caption} x6 using placeholder paths ], music{src,youtubeUrl}. Also const STRINGS = { en:{ tapToOpen, saveTheDate, addToCalendar, getDirections, copyAddress, copied, ... } }.

js/main.js: on DOMContentLoaded call render() which fills text from INVITE into each section placeholder. Use textContent, never innerHTML with config values.

At the end give me the command to run a local static server.
```

### Verify
```
VERIFY PHASE 0. Review the code you just wrote. For each item answer PASS or FAIL with the file and line:
1. Every file in the CONTRACT exists.
2. config.js loads before main.js; no globals other than INVITE, STRINGS.
3. Changing INVITE.couple.groom.name changes text on screen; no name is hard-coded in HTML or JS.
4. No console errors on load.
5. Fonts load with fallbacks; viewport meta correct.
6. Column is centred on desktop and full-width on a 390px viewport.
List only FAILs with a fix, then apply the fixes.
```

### Gate (you tick)
- [ ] Page opens without console errors
- [ ] Editing a name in `config.js` updates the page after refresh
- [ ] Looks centred on desktop, full-width on phone

---

## Phase 1: Loader and preloading

### Implement
```
PHASE 1 ONLY. Implement js/loader.js and the #loader markup/CSS (put loader CSS in base.css).

REQUIREMENTS
- Full-screen fixed overlay, blush background, centred pulsing crescent-and-star inline SVG, a thin gold progress bar (width driven by transform: scaleX), and a text line from STRINGS.
- Lock scrolling (document.body.style.overflow='hidden') until Phase 2 opens the book.
- Preload: document.fonts.ready; every src in INVITE.photos; assets/flowers images that exist in a list at the top of loader.js; the audio file (preload metadata only). Treat each failure as "done" so nothing blocks.
- Progress = loaded / total. Smoothly animate the bar.
- Safety timeout 8000 ms: finish anyway.
- When finished: fade out the loader (opacity transition 500 ms, then display:none), show a "Tap to open" prompt (STRINGS.tapToOpen) over the cover, and dispatch document 'invite:ready'. Also set window.__inviteReady = true.
```

### Verify
```
VERIFY PHASE 1. Trace the code and report PASS/FAIL:
1. Progress bar reaches 100% with all assets present.
2. If one photo path is wrong, the loader still finishes.
3. If I disable the network, the 8s timeout fires and the page continues.
4. 'invite:ready' fires exactly once.
5. No animation on blur/box-shadow; bar uses transform only.
6. Scroll is locked while loading.
Fix any FAIL.
```

### Gate
- [ ] DevTools "Slow 3G": bar moves, then page continues
- [ ] Wrong image name does not freeze the page
- [ ] "Tap to open" shows only after loading

---

## Phase 2: 3D book cover and opening

### Implement
```
PHASE 2 ONLY. Implement css/book.css and js/book.js for #cover.

STRUCTURE (create in JS or HTML)
#cover > .scene > .book > (.book-back, .book-pages, .book-cover)
- .scene: perspective 1200px. .book: transform-style: preserve-3d, width min(62vw, 260px), aspect-ratio 5/7.
- .book-cover: hinged at left (transform-origin: left center), wine velvet gradient, gold double border (outline + inset box-shadow, static), gold crescent-and-star SVG emblem, groom and bride initials from INVITE in gold Playfair.
- Behind and in front of the book: 2 to 4 blurred rose images from assets/flowers (placeholder gradients if files missing) at different translateZ for depth. Static blur only (pre-blurred images), no animated blur.
- Idle float: translateY(-6px) loop 3s on .book.
- Hint text STRINGS.tapToOpen with a soft opacity pulse.

BEHAVIOUR
- Active only after 'invite:ready'. Tap/click/Enter/Space on the book opens it. Ignore repeat taps.
- Open sequence (use CSS classes and transitionend, no timers longer than needed):
  1) .book-cover rotateY(-160deg), 1.4s ease-in-out
  2) Scene scales to 1.7 and fades to 0 over 0.9s
  3) #cover gets display:none, body overflow restored, scroll to top
  4) Dispatch document 'invite:opened'; call window.startPetals?.() and window.startMusic?.()
- Add class .opened on <body>.
```

### Verify
```
VERIFY PHASE 2. Report PASS/FAIL with line refs:
1. Tapping twice does not run the sequence twice.
2. 'invite:opened' fires once, after the animation ends.
3. Only transform and opacity animate; no layout properties.
4. The book is not cut off on a 360x640 and a 430x932 viewport.
5. Keyboard (Tab to book, Enter) works.
6. If assets/flowers files are missing, nothing breaks.
Fix FAILs.
```

### Gate
- [ ] Opening feels smooth (no jank) on your phone
- [ ] After opening you can scroll; cover never reappears
- [ ] Looks right on small and large phones

---

## Phase 3: First page and typing

### Implement
```
PHASE 3 ONLY. Implement #hero, js/typing.js and js/scroll-reveal.js.

#hero: min-height 100svh, flex column, centred, padding for safe area; content must fit one phone screen at 360x640 (reduce font sizes with clamp()).
Order: gold arch frame (SVG or border-radius 200px 200px 0 0) with blurred photo background from INVITE.photos[0] (static pre-blurred, slow transform scale 1 to 1.08 over 20s, paused off screen) > Bismillah (lang="ar", dir="rtl", font stack 'Amiri', 'Noto Naskh Arabic', serif) > blessingLine > groom name (#gname) > "Son of ..." > "&" > bride name (#bname) > "Daughter of ..." > inviteLine > animated down arrow (translateY loop).

typing.js: export function typeText(el, text, delayPerChar=90) returning a Promise. Render each character as a <span> that fades in with opacity and a one-time short blur (0 to 6px to 0) transition on that single small span. Preserve spaces (use a non-breaking space). Set aria-label on the element to the full text so screen readers read it once.

Sequence starts on 'invite:opened': groom typed, then 300ms pause, then bride typed, then reveal remaining lines.

scroll-reveal.js: one IntersectionObserver (threshold 0.2) adding .in to .reveal elements once, then unobserving. Apply .reveal to all text blocks in later sections as they are built.
```

### Verify
```
VERIFY PHASE 3. PASS/FAIL:
1. #hero fits one screen at 360x640 with no clipping.
2. Names type in only after 'invite:opened'; bride starts after groom.
3. Arabic Bismillah renders RTL and is not broken.
4. Long names (e.g. 22 characters) wrap or scale without overflow.
5. Screen reader gets full names (aria-label).
6. Observer unobserves after reveal.
Fix FAILs.
```

### Gate
- [ ] Nothing cut off on your phone
- [ ] Typing looks smooth and finishes
- [ ] Try a very long name in config and it still fits

---

## Phase 4: Save the Date and countdown

### Implement
```
PHASE 4 ONLY. Implement #save-date and js/countdown.js.

UI: heading (STRINGS.saveTheDate); a golden rod (div with gradient and end caps); a scroll panel (.scroll-body) collapsed by default using transform: scaleY(0) with transform-origin top and opacity (avoid animating height); a tassel (#tassel: cord + tassel head) hanging under the rod; an animated hand/arrow hint (.pull-hint).

INTERACTION (js in main.js or a new function in countdown.js is NOT allowed; put it in a new file js/tassel.js and add it to index.html before main.js)
- Pointer Events on #tassel: pointerdown (setPointerCapture), pointermove translates the tassel down up to 70px (transform), pointerup: if dragged >= 45px OR it was a tap, unroll; otherwise spring back.
- touch-action: none, user-select: none. Also Enter/Space keyboard support and role="button" aria-label.
- Unroll once only: add .unrolled to the scroll panel, hide .pull-hint, call window.startPetals?.() and window.burstConfetti?.().
- Scroll content: crescent-and-star ornament, "We are getting married", formatted date from INVITE.nikah.dateISO (Intl.DateTimeFormat, locale from INVITE.language), weekday, and nikah.timeLabel, inside gold border with rose-corner images/SVG.

COUNTDOWN (countdown.js)
- One line: days · hrs · min · sec in four small boxes with padStart(2,'0').
- Update every second via setInterval, only while #save-date is visible (IntersectionObserver start/stop).
- If the date has passed show STRINGS.married text instead.
- Use the local timezone of the viewer; compute from INVITE.nikah.dateISO.

ADD TO CALENDAR
- Button opens https://calendar.google.com/calendar/render?action=TEMPLATE with encoded title, dates (UTC format YYYYMMDDTHHMMSSZ, +3h duration), details and location. Also a second small link "Download .ics" that builds a Blob and triggers a download (note: wrap in try/catch).
```

### Verify
```
VERIFY PHASE 4. PASS/FAIL:
1. A drag of 20px springs back; 50px unrolls; a tap unrolls.
2. Unroll runs once; petals/confetti fire once.
3. No height animation; only transform/opacity.
4. Countdown stops when off screen and resumes on return, no duplicate intervals.
5. After the date passes the message shows instead of negative numbers.
6. Calendar URL encodes correctly (test with an "&" in the venue name).
7. Works with touch on mobile and mouse on desktop.
Fix FAILs.
```

### Gate
- [ ] Pull works with your finger, hint disappears afterwards
- [ ] Countdown matches your date (compare with a phone timer)
- [ ] Calendar button opens a pre-filled event

---

## Phase 5: Festivities 3D carousel

### Implement
```
PHASE 5 ONLY. Implement js/carousel.js (class Carousel3D) and css/carousel.css, then build #festivities.

CLASS API (fixed)
new Carousel3D({ container, items, renderItem, loop:true, onChange }) with methods next(), prev(), goTo(i), destroy(), property index.
- renderItem(item, i) returns an HTMLElement.
- Layout: cards absolutely positioned in a perspective container (perspective 1000px). For offset d = (i - index) wrapped for looping: d=0 scale 1, z 0, opacity 1; |d|=1 translateX(+-62%) rotateY(-+32deg) translateZ(-120px) scale .86 opacity .7; |d|>=2 hidden (opacity 0, pointer-events none). Use only transform/opacity with transition .5s.
- Input: Pointer Events swipe (threshold 40px, one card per swipe), mouse drag, ArrowLeft/ArrowRight, clickable dots (role="tablist"), tap a neighbour to go there.
- Pause any CSS animation in non-centre cards (class .is-active on centre only).
- Cleanup removes listeners.

FESTIVITIES
- Items = INVITE.events filtered by enabled !== false.
- Card content: CSS/SVG themed scene background (no people): lanterns for Dholki and Mehndi, marigold/jasmine for Mayun, arch and crescent for Nikah, bouquet and car motif for Rukhsati; small animated icon (only when .is-active); name; date; time; place; dress-code row with a round colour swatch (colorHex) and text.
- Card height fixed so the section never jumps.
- Dots below show the active index.
```

### Verify
```
VERIFY PHASE 5. PASS/FAIL:
1. One swipe moves exactly one card, both directions, wraps at the ends.
2. Fast double swipes do not skip or break state.
3. Only transform/opacity animate; neighbour cards are NOT blurred with CSS filter.
4. Dots, keyboard arrows and tap-on-neighbour all work.
5. destroy() removes listeners (no leaks).
6. Vertical page scroll still works when swiping vertically over the carousel (touch-action: pan-y).
7. Works with 1, 2, 3 and 8 items.
Fix FAILs.
```

### Gate
- [ ] Swiping feels natural and does not block page scrolling
- [ ] Set `enabled:false` on one event and it disappears
- [ ] Dress-code swatch colours are correct

---

## Phase 6: Our Story photo carousel

### Implement
```
PHASE 6 ONLY. Build #story by reusing Carousel3D (do not copy the class).

- Items = INVITE.photos. Each item: <figure> with <img> (object-fit: cover, aspect-ratio 3/4, border-radius 16px, 2px gold border, soft static shadow) and <figcaption>.
- Images: loading="lazy" decoding="async" (first image eager), width/height attributes, onerror swaps to assets/photos/placeholder.svg (create it).
- Caption and dots update on change (use onChange).
- Tap the centre photo to open a lightbox: fixed overlay, dark scrim, the image contained, close button (44px), Esc to close, swipe left/right to change photo, focus trap, restore focus on close, body scroll locked while open.
- If photos.length < 3, render a simple crossfade slider instead (still same section markup).
```

### Verify
```
VERIFY PHASE 6. PASS/FAIL:
1. Carousel3D class is unchanged (reused).
2. Missing image falls back to placeholder.svg.
3. Lightbox opens/closes via button, Esc, scrim tap; focus returns to the photo.
4. Page scroll is restored after closing the lightbox.
5. 1, 2 and 3+ photos all render correctly.
6. No layout shift when images load.
Fix FAILs.
```

### Gate
- [ ] Lightbox opens and closes cleanly on phone
- [ ] Broken image path shows placeholder
- [ ] Captions match photos

---

## Phase 7: Walima, Location, Closing

### Implement
```
PHASE 7 ONLY. Build #reception, #location, #closing.

#reception (Walima): deep wine card (var(--wine)) with gold text, heading "Walima", date, time, place, dress code from INVITE.walima. 8 to 12 CSS sparkle stars (twinkle via opacity/transform, paused off screen). Two corner flower elements that bloom (scale .3→1 and rotate -20deg→0) once when the card first enters the viewport.

#location: venue name and address (textContent). Illustrated inline SVG map: streets, a dashed route path animated with stroke-dashoffset, a bouncing pin (transform). The whole map is an <a href=INVITE.nikah.mapsUrl target="_blank" rel="noopener">. Two buttons: "Get directions" (same link) and "Copy address" using navigator.clipboard.writeText with a fallback to a hidden textarea + document.execCommand('copy'). Show a small "Copied" toast (aria-live="polite") for 1.6s.

#closing: crescent-and-star ornament, "We can't wait to celebrate with you" (STRINGS), du'a line "May Allah bless the couple and unite them in goodness.", "Jazakallah Khair for your prayers and presence", then INVITE.closingLine and INVITE.familyNames.

All text blocks use .reveal.
```

### Verify
```
VERIFY PHASE 7. PASS/FAIL:
1. Maps link opens in a new tab with rel noopener.
2. Copy works on HTTPS and on the fallback path; toast announced to screen readers.
3. Blooming flowers trigger once only.
4. Route animation and sparkles pause off screen.
5. Missing walima fields do not show "undefined".
6. Text contrast on the wine card meets AA.
Fix FAILs.
```

### Gate
- [ ] Map opens your real venue
- [ ] Copy address pastes correct text
- [ ] No "undefined" anywhere

---

## Phase 8: Atmosphere (parallax, garland, petals, confetti, music)

### Implement
```
PHASE 8 ONLY. Implement css/effects.css, js/parallax.js, js/audio.js.

PARALLAX FLOWERS
- Fixed layer (pointer-events:none, z-index below text, above background) with 3 depth groups of rose images at corners and edges. Each group has a data-speed (0.2, 0.4, 0.6).
- One passive scroll listener updates a variable and a single requestAnimationFrame loop applies transform: translate3d(0, y*speed, 0). Idle sway with CSS keyframes (rotate +-3deg, 6s).

GARLAND
- Fixed top strip (height 70px) of hanging jasmine/marigold strings. Each string swings with rotate based on damped scroll velocity (clamp +-8deg, ease back to 0).

EFFECTS
- window.startPetals(): spawn ~20 petals from an object pool (reuse nodes), random x, duration 5 to 9s, rotate and sway, auto-recycle. Skip if a run is already active.
- window.burstConfetti(): ~40 small elements from the tassel/centre, fall and fade over 2s, then removed. No canvas libraries.

AUDIO (audio.js)
- window.startMusic(): create Audio(INVITE.music.src), loop=true, volume 0 → 0.4 over 3s (setInterval or rAF), play() inside the tap handler context with try/catch for autoplay rejection.
- Fixed small play/pause button (44px, bottom-right, aria-pressed) toggling state; icon updates.
- If music.src is empty and music.youtubeUrl is set: show a small "Our song" button opening YouTube in a new tab and do not create Audio.
- Pause on document.visibilitychange hidden; resume only if the user had it playing.
- window.pauseMusic() available.
```

### Verify
```
VERIFY PHASE 8. PASS/FAIL:
1. Exactly one scroll listener, passive; rAF loop stops when idle.
2. Parallax uses translate3d only; no layout thrash.
3. Petals reuse nodes; no DOM growth after 5 calls.
4. Music starts only after the open tap; fades in; loops; button state correct.
5. iOS Safari: audio unlocks on the open tap.
6. YouTube-only mode shows the button and plays nothing.
7. Switching tabs pauses music and returns correctly.
Fix FAILs.
```

### Gate
- [ ] Roses move subtly with scroll, nothing covers text
- [ ] Music fades in after opening, button toggles it
- [ ] Phone does not get hot or lag after 1 minute of scrolling

---

## Phase 9: Performance and device QA

### Implement
```
PHASE 9 ONLY. Audit the whole project and fix performance issues. Do not add features.

1. Search all CSS for animated filter/blur/box-shadow/top/left/width/height and replace with transform/opacity.
2. Ensure every <img> has width/height or aspect-ratio. Add decoding="async".
3. Add will-change: transform only on the few large moving layers (parallax groups, book). Remove elsewhere.
4. Add a low-power mode: if navigator.hardwareConcurrency <= 4 or navigator.deviceMemory <= 2, set document.documentElement.dataset.power='low' which reduces petals to 8, disables garland swing and the 3rd parallax group, but keeps all remaining animations on.
5. Verify IntersectionObserver pauses: hero zoom, route dash, sparkles, countdown, icons.
6. Write README section "Optimise photos" with a command or tool (e.g. squoosh or cwebp) to resize to max 1080px WebP at quality 80, and update config paths accordingly.
7. Output a table: item, before, after.
```

### Verify
```
VERIFY PHASE 9. Run through this and report PASS/FAIL:
- No layout-triggering animation anywhere.
- No console warnings.
- Lighthouse mobile (Performance >= 85, Accessibility >= 90, Best Practices >= 90) - tell me what you would change if below target.
- Total page weight with 6 photos under 4 MB.
- Works at 320px, 360px, 390px, 430px, 768px, 1280px widths.
Fix FAILs.
```

### Gate
- [ ] Test on one low-end Android and one iPhone
- [ ] Enable battery saver and confirm still smooth
- [ ] Lighthouse mobile run done

---

## Phase 10: Themes, languages, reuse

### Implement
```
PHASE 10 ONLY. Make the invitation reusable.

1. THEMES: add INVITE.theme values "rose-wine" (default), "emerald-gold", "ivory-sage". Implement through [data-theme] on <html> overriding the CSS variables (--wine, --gold, --blush, --ivory, --ink, --green) plus book cover gradient and flower tint class. No JS colour logic beyond setting the attribute.
2. LANGUAGES: STRINGS for "en", "ur", "hi". For "ur" set dir="rtl" on <html> and mirror layout-sensitive CSS using logical properties (margin-inline, inset-inline). Typing effect works for RTL (do not split Arabic letters into separate spans; type by word for rtl languages).
3. EVENTS: honour enabled:false everywhere.
4. Create README.md: how to edit config.js, replace photos/music, switch theme and language, preview on a phone, and a checklist for each new couple.
```

### Verify
```
VERIFY PHASE 10. PASS/FAIL:
1. Changing only INVITE.theme changes the whole look, with no leftover hard-coded colours (search for hex codes outside :root and theme blocks).
2. Urdu mode: layout mirrors, no overlapping text, typing effect works by word.
3. Hindi and English unaffected.
4. README steps are accurate and complete.
Fix FAILs.
```

### Gate
- [ ] Switch each theme and language and scroll the full page
- [ ] No English text left in Urdu/Hindi modes except names

---

## Phase 11: Deploy and share

### Implement
```
PHASE 11 ONLY. Prepare deployment.

1. Confirm every path is relative (no leading slash) so the site works from any folder.
2. Add favicon (inline SVG crescent), meta description, Open Graph and Twitter tags (og:title, og:description, og:image = assets/og.jpg at 1200x630, og:url placeholder), and theme-color.
3. Add netlify.toml and vercel.json with simple static config and long cache headers for /assets.
4. README: deployment steps for Netlify Drop and Vercel (drag the folder containing index.html, rename project, share the link), plus how to create the ZIP.
5. Print a final pre-send checklist: names and parents spelled right, date/time correct, map opens venue, music plays on iPhone and Android, photos in correct order, WhatsApp preview shows image and title.
```

### Verify
```
VERIFY PHASE 11. PASS/FAIL:
1. No absolute asset paths anywhere (grep for src="/ and href="/).
2. OG image and tags present; image exists.
3. Folder deploys with index.html at the root.
Fix FAILs.
```

### Gate
- [ ] Deployed link opens on phone from mobile data (not only Wi-Fi)
- [ ] WhatsApp preview shows correctly
- [ ] Full flow from loader to closing works on live link

---

## Final audit (run after Phase 11)

```
FINAL AUDIT. Do not add features. Read every file and produce a report with PASS/FAIL for each:

CONTRACT: all files, ids, events, globals and CSS variables match the contract exactly.
FLOW: loader → tap book → open → typed names → tassel unroll → countdown → festivities → story → Walima → location → closing, all working in order.
DATA: nothing hard-coded outside config.js/STRINGS; no "undefined" or "NaN" possible if optional fields are empty.
PERFORMANCE: only transform/opacity animations; off-screen pause; no memory leaks (listeners, intervals, observers cleaned up).
ACCESSIBILITY: keyboard works for book, tassel, carousels, lightbox; alt text; contrast; focus visible.
CROSS-DEVICE: iOS Safari, Chrome Android, desktop Chrome/Firefox, 320px to 1280px.
RELIABILITY: missing photo, missing music, no network for fonts, past wedding date, very long names.

For each FAIL give file, line, cause, and fix, then apply the fixes and re-run only the failed checks.
```

---

## Fix prompt template (use when something is wrong)

```
BUG in Phase [N].
What I did: [steps]
What I expected: [expected]
What happened: [actual, include screenshots or the exact console error]
Device/browser: [e.g. iPhone 13, Safari 17]

Rules: fix only this bug, do not refactor unrelated code, do not rename anything in the CONTRACT. First explain the root cause in 2 lines, then show the minimal change, then tell me how to retest.
```

## Regression prompt (run before each commit from Phase 4 onward)

```
REGRESSION CHECK. Without changing code, list what in Phases 0 to [N] could have been broken by the last change (shared files, events, CSS selectors, global functions). Then give me a 10-step manual test script covering those risks.
```

---

## Tips for the highest accuracy

- Paste **one phase at a time** and never combine phases.
- Keep placeholders realistic (long names, 6 photos, all events) so problems show early.
- Test on a **real phone** after Phases 2, 4, 5 and 8.
- If Copilot drifts from the contract, paste the Session starter again and say "Re-read the CONTRACT, then continue".
- Commit after every passed gate.
