# Improvement Plan: Make the Invitation More Professional, Realistic and 3D

**Repo reviewed:** github.com/irfanalam13/wedding-invitation-card

## Review basis (please read)

I could read the repo's **README and file tree** (index.html, css/, js/, assets/, tests/, 404.html, netlify.toml, vercel.json, two runbook files). GitHub blocked me from opening the **actual CSS/JS code**, and I have not seen the live page, so I could not judge the real visuals or find line-level bugs.

So this plan is based on:
1. What the README says the project does
2. The structure of the repo
3. What separates a good invitation from a premium, realistic one

For a line-by-line review, send me `index.html`, `css/book.css`, `js/book.js`, `js/carousel.js` and 2 to 3 phone screenshots or a screen recording.

---

## What is already strong

- Clean architecture: everything driven by `js/config.js`, with themes, languages and `enabled` flags for events
- Good delivery setup: `netlify.toml`, `vercel.json`, `404.html`, OG image mention
- A pre-send checklist and a photo-optimisation note
- A `tests/` folder (the right instinct)
- Keyboard support for the book, tassel, carousels and lightbox

## Issues I would fix first

| # | Issue | Why it matters |
|---|---|---|
| 1 | README says reduced-motion users get short transitions, but the original prompts said "keep animations on" | The two rules conflict. Respecting `prefers-reduced-motion` is the correct choice (vestibular safety). Decide once and document it. |
| 2 | Runbook and prompt `.md` files sit in the repo root | Looks unfinished to a client or recruiter. Move them to `/docs`. |
| 3 | `.kilo/agents` folder committed | Tooling config is not part of the product. Add to `.gitignore` unless you want it. |
| 4 | Demo photos are Unsplash samples | Fine for preview, but ship with a clear "replace me" placeholder set and no photographer credits needed in the product. |
| 5 | "3D" is probably CSS-only | Looks flat unless lighting, texture and depth are faked well (see below). |

---

## Priority roadmap

### P0: Do these first (biggest visible gain)

1. **Realistic materials** (velvet, paper, gold foil)
2. **Lighting that reacts** (pointer and gyroscope highlight)
3. **Wax seal or envelope opening** (premium first impression)
4. **Typography for Arabic, Urdu and English**
5. **Guest personalisation and RSVP**

### P1: Strong polish

6. Page-turn / layered paper depth between sections
7. Better motion design (easing, stagger, choreography)
8. Sound design that fits Muslim weddings (optional music, or none)
9. Pre-rendered 3D flowers and ornaments
10. Hijri date and Islamic details

### P2: Quality and scale

11. Performance budget and image pipeline
12. Automated tests (visual + accessibility)
13. Code structure (ES modules)
14. Analytics-free privacy and sharing polish

Each item below has a **copy-paste Copilot prompt**.

---

## 1. Realistic materials

**Problem:** gradients alone look like a screen UI, not a physical object.

**Upgrade:**
- Velvet: layered radial gradients plus an inline SVG `feTurbulence` noise overlay at about 6% opacity, with a darker inner edge (vignette) and a soft sheen band.
- Paper: subtle grain texture (pre-generated 256x256 WebP tile), faint fibre lines, slightly uneven edges using an SVG mask.
- Gold foil: a metallic gradient with 5 to 7 stops (dark gold, champagne, bright highlight, back to dark) used on borders and key text, plus a tiny embossed shadow (1px light on top, 1px dark below).
- Debossed/embossed text for names using layered `text-shadow`.

```
UPGRADE 1: MATERIALS. Do not change behaviour or the CONTRACT names.

Create css/materials.css and import it after base.css.
- .mat-velvet: wine base (#6e1f2f) with 3 layered radial-gradients for depth, an inline SVG feTurbulence noise overlay (data URI, ~6% opacity, mix-blend-mode: soft-light), an inner vignette, and a diagonal sheen band (a pseudo-element moved only with transform).
- .mat-paper: ivory base with a tiling grain image (assets/textures/paper.webp, 256x256) and a soft inner shadow.
- .mat-gold: a 6-stop metallic gradient usable via background-clip:text for headings and as a border via border-image or mask. Provide a static version and a .shimmer variant where a highlight pseudo-element slides across using transform only (play once on reveal, then every 8s while visible).
- .emboss and .deboss text styles with layered text-shadow.
Apply: book cover to .mat-velvet, cards and sections to .mat-paper, names/headings/borders to .mat-gold. Generate assets/textures/paper.webp programmatically (a small script in tools/) if no texture exists. Report before/after for performance (no animated blur or large box-shadow).
```

---

## 2. Reactive lighting (the biggest "3D" trick)

**Idea:** a fixed light source. The cover, gold borders and cards get a moving highlight based on pointer position on desktop and device tilt on phones. The eye reads this as real depth.

**Notes:**
- iOS requires `DeviceOrientationEvent.requestPermission()` from a user gesture. The tap on the book is perfect for this.
- Fall back to a slow automatic drift if permission is denied.
- Update one CSS variable pair (`--lx`, `--ly`) inside a single `requestAnimationFrame`.

```
UPGRADE 2: REACTIVE LIGHTING. Create js/lighting.js.

- Maintain --lx and --ly (range -1 to 1) on :root.
- Desktop: map pointermove to the variables with smoothing (lerp 0.08).
- Mobile: on the book-open tap, request DeviceOrientationEvent permission (iOS) inside try/catch; if granted, map gamma/beta (clamped +-25deg) to the variables. If denied or unsupported, drift slowly on a sine path.
- Run one rAF loop that only updates when values change by > 0.002 and stops when the tab is hidden.
- CSS: use the variables to (a) move a radial-gradient highlight on .mat-velvet and .mat-gold via background-position or a pseudo-element transform, (b) apply a small rotateX/rotateY (max 6deg) to the closed book and the main cards, (c) shift the drop shadow opposite the light using transform on a shadow pseudo-element.
- Respect prefers-reduced-motion: use a static light position.
- Expose window.Lighting.pause() / resume().
```

---

## 3. Premium opening: wax seal and envelope (option beside the book)

A wax seal is instantly recognisable as luxury and gives the user a satisfying micro-interaction.

**Flow:** envelope with a seal showing the couple's initials or a crescent, press-and-hold or tap to break the seal, flap opens, the card slides up and scales into the first page.

```
UPGRADE 3: SEAL + ENVELOPE OPENING (new option, keep the 3D book working).

Add INVITE.opening = "book" | "envelope" in config.js (default "book").
For "envelope":
- Build an envelope in CSS 3D: back panel, front pocket (clip-path), top flap (rotateX hinge), inside lining pattern (geometric Islamic pattern as SVG).
- Wax seal: an SVG with a rough irregular edge, radial lighting, debossed crescent-and-star or the initials from config. Pulse hint "Tap to break the seal".
- On tap: the seal splits in two halves (two clip-path halves translating and rotating with transform), the flap opens (rotateX -180deg), the card slides up (translateY) and scales to full screen, then dispatch 'invite:opened'.
- Keep the same events/contract as the book. Add keyboard support and aria labels. Light haptic: navigator.vibrate?.(15) when the seal breaks.
- Pure transform/opacity animation, no animated blur or large shadows.
```

---

## 4. Typography and language polish

| Language | Recommended font | Notes |
|---|---|---|
| English headings | Playfair Display or Cormorant Garamond | Add italic for "Son of / Daughter of" lines |
| English body | Montserrat or Jost | Keep 14 to 16 px minimum on phones |
| Arabic (Bismillah, du'a) | Amiri or Aref Ruqaa | Aref Ruqaa feels like calligraphy |
| Urdu | Noto Nastaliq Urdu | Needs generous line-height (1.9 to 2.2) |
| Hindi | Noto Serif Devanagari | Pair with Montserrat |

```
UPGRADE 4: TYPOGRAPHY.
- Add Cormorant Garamond (display), Aref Ruqaa (Arabic), Noto Nastaliq Urdu (ur), Noto Serif Devanagari (hi) with font-display: swap and unicode-range subsets. Self-host WOFF2 in assets/fonts/ to avoid third-party requests.
- Define --font-display, --font-body, --font-arabic and switch them per [lang] on <html>.
- Fix Bismillah: use larger size with optical balance, gold foil gradient, and a subtle glow via text-shadow (static).
- Tune line-height and letter-spacing per language (Nastaliq needs line-height 2+; Latin names get letter-spacing .04em).
- Use typographic quotes/apostrophes and non-breaking spaces before "&".
- Add a fit-text utility so very long names scale down instead of wrapping awkwardly.
```

---

## 5. Guest personalisation and RSVP (feels like a real product)

- `?to=Guest%20Name` shows "Dear Guest Name" on the first page
- RSVP buttons that open WhatsApp with a pre-filled message to the family (no backend needed)
- Optional "Number of guests" and "Attending: Yes / No"
- Always escape and length-limit the name from the URL (use `textContent`, never `innerHTML`)

```
UPGRADE 5: GUEST NAME + RSVP.
1. Read ?to= from the URL, decode safely, trim to 40 characters, strip control characters, and show it with textContent as "Dear {name}" above the Bismillah (hide the line if missing). Also support ?lang= override.
2. Add an #rsvp section before #closing: buttons "Insha'Allah, I will attend", "Sorry, I cannot attend", and a small stepper for number of guests (1 to 10).
3. Each button opens https://wa.me/{INVITE.contact.whatsapp}?text=<encoded message including guest name, choice, count>. Add INVITE.contact.whatsapp and INVITE.contact.name to config.
4. Add a tiny tool tools/make-links.html that takes a list of names and outputs personalised links with copy buttons.
5. No backend, no cookies, no tracking. Keep all strings in STRINGS (en/ur/hi).
```

---

## 6. Section transitions with layered depth

Instead of plain vertical stacking, make each section feel like a physical layer:
- Sections enter with a small `rotateX(8deg) to 0` and `translateZ`, with a soft shadow growing underneath (pre-made shadow layer, animate opacity only)
- Subtle horizontal "pattern strips" (Islamic geometric borders) between sections instead of hard lines
- Sticky "peek" of the next card at the bottom edge to invite scrolling

```
UPGRADE 6: LAYERED SECTIONS.
- Wrap each section content in .sheet. On entering the viewport (IntersectionObserver, once), animate from rotateX(6deg) translateY(30px) opacity 0 to none over .8s cubic-bezier(.2,.8,.2,1).
- Add a reusable SVG divider (8-point star repeating border, inline, currentColor gold) between sections.
- Add a stagger utility: children with [data-stagger] reveal 80ms apart (cap total at 600ms).
- Scroll progress: a slim gold line at the top scaled via transform: scaleX using a single rAF scroll handler.
- Everything transform/opacity only.
```

---

## 7. Motion design (what makes it feel "expensive")

- One easing family everywhere, e.g. `cubic-bezier(.22,1,.36,1)` (out-expo style). Mixed random easings look amateur.
- Durations: micro 150 to 250 ms, UI 400 to 600 ms, hero moments 1.2 to 1.6 s.
- Choreograph: background first, then ornament, then names, then supporting text.
- Anticipation and settle: the book dips 2% before opening, the scroll bounces once when it finishes unrolling.
- Cursor/finger feedback: ripple or gold sparkle on tap, light haptics where available.
- Give petals physics: slight rotation on 3 axes, drift with sine wind, vary size and blur (pre-baked images, not animated blur).

```
UPGRADE 7: MOTION SYSTEM.
Create css/motion.css with tokens: --ease-out, --ease-in-out, --dur-xs/s/m/l/xl, and replace all hard-coded easings/durations with them. Add anticipation + settle to the book open and the scroll unroll. Rework petals: 3 sizes, 3 pre-blurred variants, rotateX/rotateY/rotateZ, sinusoidal horizontal drift using two nested elements (outer falls, inner sways). Add tap sparkle (6 particles, 500ms) on primary buttons. Add navigator.vibrate?.(10) on seal/tassel completion. Keep animations transform/opacity only, and cap simultaneous particles at 30 (15 in low-power mode).
```

---

## 8. Sound (respect the audience)

Many Muslim families prefer **no music** or **vocals-only/duff or nasheed**. Make this explicit:

- `INVITE.music.mode`: `"none" | "file" | "youtube"`
- Default **none**, with a clearly visible optional toggle
- Never autoplay before the user taps the cover
- Add a soft page-turn or seal-break foley sound as optional (very short, under 20 KB each)

```
UPGRADE 8: SOUND OPTIONS.
Add INVITE.music.mode ("none" | "file" | "youtube") and INVITE.sfx (boolean). If "none", render no player. If "file", keep the fade-in player. Add optional micro sounds (seal break, paper slide, soft chime) as tiny .mp3/.ogg files in assets/sfx/, loaded lazily after first interaction, volume 0.25, with a single mute toggle that also controls music. Persist the user's mute choice for the session only (in memory, no storage). Update README with guidance on choosing music respectfully.
```

---

## 9. Realistic 3D flowers and ornaments

**Best approach for phones:** pre-render, don't compute.
- Create roses and jasmine in Blender (or generate with an image tool), render with transparent background at 2x, export WebP/AVIF
- 3 depth layers: back (blurred, dark), mid (sharp), front (large, strongly blurred, partially off-screen)
- Add 6 to 10 loose petals as separate sprites for the fall animation
- Geometric ornaments (8-point star, arabesque corners) as SVG with gold gradient fills

```
UPGRADE 9: ASSET PIPELINE FOR FLOWERS/ORNAMENTS.
Create docs/ASSETS.md describing exactly what images are needed (names, size, format, depth layer): rose-back.webp, rose-mid.webp, rose-front.webp, jasmine-strand.webp, marigold-strand.webp, petal-1..3.webp, corner-ornament.svg, star-divider.svg, medallion.svg. Add tools/optimize.mjs (Node, sharp) to resize/convert to WebP+AVIF with size budgets (rose layers <= 90KB each, petals <= 12KB). Update loader.js to preload from a manifest (assets/manifest.json) and use <picture> with AVIF/WebP fallbacks. Include graceful CSS-only placeholders when assets are missing.
```

---

## 10. Islamic and cultural details

- Optional **Hijri date** shown with the Gregorian date (use `Intl.DateTimeFormat('en-u-ca-islamic-umalqura')`, with a note that the local moon sighting can shift the date by a day; allow a manual override in config)
- A short **du'a** and a verse reference style that is respectful (Arabic text plus translation)
- **Dress code with modesty notes** if the family wants them
- **Separate seating/gender-specific arrangements** as an optional info card, if relevant to the family
- Prayer-time-aware wording: "Nikah after Asr" with an exact time in the details
- Avoid figurative imagery; lean into geometry, calligraphy, lanterns, arches, floral motifs

```
UPGRADE 10: ISLAMIC DETAILS.
Add INVITE.hijri = { show: true, override: "" }. If override is empty compute via Intl.DateTimeFormat with the 'islamic-umalqura' calendar for the viewer's locale and show "~" to indicate it may differ by a day. Add an optional INVITE.notes[] array (title, text) rendered as small cards under the festivities (for example "Seating", "Dress code", "Parking", "Children"). Add INVITE.dua = { arabic, translation } shown above the closing. Validate that nothing renders as "undefined" if fields are missing.
```

---

## 11. Performance budget and image pipeline

| Metric | Target |
|---|---|
| First load (mobile 4G) | under 1.5 s to "Tap to open" |
| Total transfer for first screen | under 600 KB |
| Full page with 6 photos | under 4 MB |
| Lighthouse Mobile | Performance 90+, Accessibility 95+, Best Practices 95+ |
| Long tasks during animation | none above 50 ms |

```
UPGRADE 11: PERFORMANCE.
1. Self-host and subset fonts; preload only the two used on first paint.
2. Inline critical CSS for loader + cover; defer the rest.
3. Split JS: load carousel.js, lightbox, calendar and RSVP only when their sections approach the viewport (dynamic import or IntersectionObserver-triggered script injection).
4. Photos: AVIF + WebP + JPEG fallback via <picture>, widths 480/768/1080, loading=lazy except the hero, LQIP blur-up placeholders (tiny 24px base64).
5. Cache headers: immutable for hashed assets, short for index.html (update netlify.toml and vercel.json).
6. Add a performance test script using Lighthouse CI and fail the build below the targets above.
7. Print a before/after table.
```

---

## 12. Automated tests

You already have `tests/`. Make them meaningful.

```
UPGRADE 12: TESTS.
Using Playwright (dev dependency only; the shipped site stays framework-free):
- Smoke: loader finishes, book opens, 'invite:opened' fires, names appear.
- Config: change names/theme/language in a test config and assert the DOM updates; assert no "undefined"/"NaN" text.
- Interaction: tassel drag unrolls, carousels swipe one card, lightbox traps focus and returns it.
- Accessibility: run @axe-core/playwright on every section, fail on serious/critical violations.
- Visual regression: screenshot each section at 390x844 and 1280x800 for 3 themes and compare against baselines.
- Reduced motion: emulate prefers-reduced-motion and assert no infinite animations run.
- Add npm scripts and a GitHub Actions workflow that runs them on push.
```

---

## 13. Code structure

If the code uses plain `<script defer>` files with globals, migrate to **native ES modules** (still no bundler):

```
UPGRADE 13: ES MODULES.
Convert js/*.js to ES modules with explicit exports/imports and a single <script type="module" src="js/main.js">. Replace window.* globals with a small event bus (js/bus.js) and keep thin window aliases only if the contract requires them. Keep each module under 250 lines, add JSDoc types for config (js/config.d.ts or JSDoc typedef) and a runtime config validator (js/validate-config.js) that logs readable errors for missing/invalid fields (bad ISO date, missing photo, empty names).
```

---

## 14. Sharing and trust polish

- Rich WhatsApp preview: OG image 1200x630 with the couple's names and the date baked in
- A short, memorable slug (`/ayaan-and-sara`) via folder name or redirect rules
- Add a **"Save to home screen"** manifest so it feels app-like
- Footer credit line that can be hidden by config
- Privacy: no analytics, no cookies, no third-party requests (state it in README)

---

## Suggested order of work (about 2 to 3 focused days)

1. Materials (1) and lighting (2): fastest visual jump
2. Typography (4) and Islamic details (10)
3. Opening upgrade (3) and motion system (7)
4. Personalisation and RSVP (5)
5. Asset pipeline (9) and performance (11)
6. Tests (12) and code structure (13)
7. Final README and screenshots

## Quick "professional feel" checklist

- [ ] One consistent easing and duration scale
- [ ] Every gold surface shows a highlight that reacts to light
- [ ] Text never touches screen edges (safe-area padding checked on iPhone notch)
- [ ] No more than 3 fonts, loaded locally
- [ ] Every image has a blur-up placeholder
- [ ] Reduced-motion users get a calm but complete experience
- [ ] Music is optional and never starts without a tap
- [ ] Guest name and RSVP work without a backend
- [ ] Lighthouse mobile scores meet targets
- [ ] Runbook and prompt files moved to `/docs`

## Next step

Send me `index.html`, `css/book.css`, `js/book.js` and a screen recording, and I will give you a precise, file-by-file fix list for the repo.
