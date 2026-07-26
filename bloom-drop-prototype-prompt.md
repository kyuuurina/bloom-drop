# Bloom Drop — Digital Bouquet Experience (Prototype Brief for Claude Code)

## What this is

Build a front-end prototype of a cinematic, animation-driven web experience called **Bloom Drop**, for **Simpulan Jiwa**, a Malaysian flower/bouquet business. A customer answers a short quiz about who they're sending flowers to, watches a generated bouquet "reveal" inside an illustrated garden/gazebo scene, can tweak it, then sends it as a digital gift — complete with an envelope-opening animation on the recipient's end.

This is a **visual/interaction prototype**, not a production app. Focus entirely on the experience, transitions, and feel. The actual flower-matching logic is intentionally trivial (see Non-Goals below) — the point of this build is to nail the motion design and emotional pacing, not the recommendation algorithm.

## Visual identity

- Primary palette: deep maroon/burgundy background (matches Simpulan Jiwa's brand color) with gold accents.
- Opening screen uses ornate, classical gold frame/border animations — think engraved invitation card aesthetics, not flat modern UI. Subtle shimmer or draw-on animation for the frame is welcome.
- The garden and gazebo scenes should feel illustrated (painterly or flat-illustrated botanical style), not photographic — lush, romantic, slightly whimsical.
- Overall pacing should feel unhurried and cinematic: zooms, pans, and fades rather than instant cuts or standard page navigation.

## Screen-by-screen flow (sender side)

### 1. Landing screen
- Full-bleed maroon background.
- Centered text: "Bloom Drop — Send a Bouquet" (or "Bloom Drop by Simpulan Jiwa" — pick whichever reads better once the monogram-style frame is in place).
- Animated gold classical frame elements enter/build around the text (e.g., corners drawing in, a subtle glow or shimmer loop).
- A single clear call-to-action to begin (click/tap anywhere or a styled button).

### 2. Garden entry
- On click, the scene transitions into an illustrated garden.
- Camera performs a **zoom-in** move into the garden — the sense of being pulled into the scene, not a page swap.
- Garden serves as the backdrop for the quiz that follows (quiz UI overlays on top of or beside the garden scene).

### 3. The quiz (4 questions, overlaid on the garden)
Order and interaction type matter:

1. **Question 1 — multiple choice, clickable options.** (e.g., "Who are you buying this for?")
2. **Question 2 — multiple choice, clickable options.** (e.g., "What's the occasion?")
3. **Question 3 — free text input, ~50–100 words.** Include a microphone icon/button next to the text field that triggers speech-to-text transcription (use the Web Speech API for the prototype) so the user can speak their answer instead of typing.
4. **Question 4 — free text input, ~50–100 words**, same microphone/transcription behavior as Question 3.

Each question should transition smoothly to the next (garden stays as a constant backdrop; only the question card/panel changes). Keep the questions from Simpulan Jiwa's real bouquet quiz structure as placeholder copy (who it's for, the occasion, what this person means to you, describe who they are) — exact wording can be refined later.

### 4. Gazebo reveal
- After the last question, the camera pulls back from the question overlay and **pans/zooms from the garden into a gazebo**, still within the same illustrated garden environment (the gazebo is a structure within the garden, not a scene swap).
- Camera comes to rest on a table in the center of the gazebo, on which sits a vase with an arranged bouquet already in it — this is the "generated" result.

### 5. Meaning card
- Immediately after the camera settles, a card animates in over the bouquet, explaining the arrangement — e.g., "This is why we chose these flowers for you," listing the flowers and their meaning/symbolism in relation to the quiz answers.
- Card has a close (X) control.

### 6. Edit / customize screen
- Closing the meaning card reveals the full arrangement clearly.
- User can now:
  - Swap out individual flowers if they don't like the generated selection.
  - Choose a different **color palette** from the three standard options (e.g., Sweet Pink and White, Thumbelina, Strawberry Matcha) — selecting a palette should visibly re-skin the bouquet's color scheme.
- A persistent "Send Bouquet" call-to-action is available once they're happy.

### 7. Send sequence
- On clicking Send Bouquet, the camera **zooms out** from the gazebo scene.
- Then a distinct wrapping animation plays:
  - A handwritten-style wish/note card animates to sit on top of the bouquet.
  - The bouquet (below the card) and the card together appear to be laid onto a sheet of A4-style paper.
  - The paper folds/closes into an envelope (fold animation, not just a cut/swap).
- After the envelope seals, the scene transitions back to (or zooms back out to) the main landing screen, signaling the send is complete.

## Recipient-side flow (separate page/link)

- The recipient opens a unique link and sees a closed **envelope** on screen (matching the maroon/gold aesthetic).
- Clicking/tapping the envelope triggers an opening animation, revealing the bouquet and the handwritten note inside — mirroring the sender's final "send" animation but in reverse, as a reveal.

## Non-goals (explicitly out of scope for this prototype)

- **No real flower-matching logic.** Regardless of quiz answers, the prototype should simply rotate between **three fixed, pre-built bouquet arrangements** (one per color palette: Sweet Pink and White, Thumbelina, Strawberry Matcha). Do not build any scoring, keyword-matching, or recommendation system — quiz answers are cosmetic/for-show at this stage, and picking which of the 3 arrangements to show can be as simple as a round-robin or random choice.
- No backend, database, payment, or real order integration needed. A stubbed "buy the real bouquet" link (e.g., placeholder WhatsApp link) is fine if it comes up, but isn't the focus.
- No account system, saved history, or multi-user state — this is a single-session experience per link.

## Image assets

All images live in `/assets/images/`. Use these exact filenames so they can be referenced directly:

**Landing screen**
- `bg-landing-maroon.jpg` — maroon background
- `frame-gold-ornate.png` — gold classical frame graphic, transparent background, overlays on top of the maroon bg

**Garden scene**
- `bg-garden-wide.jpg` — full illustrated garden, used for the zoom-in entry and as the quiz backdrop

**Gazebo scene**
- `bg-gazebo-wide.jpg` — gazebo within the garden, establishing shot during the pan/zoom from garden to gazebo
- `bg-gazebo-table.jpg` — closer shot centered on the table where the vase sits; this is where the camera comes to rest

**Bouquet arrangements** (one per color palette, transparent-background PNGs so they layer cleanly over the table/vase scene)
- `bouquet-sweet-pink-white.png`
- `bouquet-thumbelina.png`
- `bouquet-strawberry-matcha.png`
- `vase-default.png` — only needed if the vase is a separate layer from the flowers rather than baked into each bouquet image

**Cards**
- `card-meaning.png` — background/texture for the "here's why we chose these flowers" explanation card
- `card-note.png` — blank note/wish card texture for the handwritten message (can reuse `card-meaning.png` for visual consistency if preferred)

**Send sequence**
- `paper-a4.png` — A4 paper texture the bouquet and card appear to be laid onto
- `envelope-closed.png` — closed envelope, front-facing (also the recipient's starting screen)
- `envelope-open.png` — envelope with the flap open, for the reveal animation
- `envelope-lining.png` — optional inner lining visible when the flap opens

**Icons** (simple SVGs)
- `icon-mic.svg` — microphone button for voice input
- `icon-close.svg` — X to dismiss the meaning card
- `icon-send.svg` — send button, only needed if not using a plain text button

If any of these files are missing at build time, use a simple colored placeholder (matching the maroon/gold palette) rather than blocking on final art — the goal is to validate motion and flow first, per the priority note above.

### Image dimensions

Backgrounds are sized larger than a standard screen deliberately — the camera zooms into them, so extra resolution margin prevents pixelation on zoom.

| Asset | Dimensions | Format | Notes |
|---|---|---|---|
| `bg-landing-maroon.jpg` | 2400 × 1350px (16:9) | JPG | |
| `frame-gold-ornate.png` | 2400 × 1350px (16:9) | PNG (transparent) | Must match landing bg exactly so it overlays in alignment |
| `bg-garden-wide.jpg` | 2400 × 1350px (16:9) | JPG | Keep same aspect ratio as all other backgrounds for smooth pan/zoom transitions |
| `bg-gazebo-wide.jpg` | 2400 × 1350px (16:9) | JPG | |
| `bg-gazebo-table.jpg` | 2400 × 1350px (16:9) | JPG | |
| `bouquet-sweet-pink-white.png` / `bouquet-thumbelina.png` / `bouquet-strawberry-matcha.png` | 1200 × 1600px (3:4 portrait) | PNG (transparent) | |
| `vase-default.png` | 800 × 900px | PNG (transparent) | Only if vase is a separate layer |
| `card-meaning.png` / `card-note.png` | 1000 × 1400px (portrait) | PNG or JPG | Transparent PNG if edges aren't a solid rectangle |
| `paper-a4.png` | 1240 × 1754px (true A4 ratio, 1:1.414) | PNG | |
| `envelope-closed.png` / `envelope-open.png` / `envelope-lining.png` | 1400 × 1000px (landscape) | PNG (transparent) | |
| `icon-mic.svg` / `icon-close.svg` / `icon-send.svg` | 256 × 256px equivalent | SVG preferred | SVG stays crisp at any size; use PNG only if SVG isn't available |

## Suggested technical approach

- React (or similar component framework) for structure.
- A dedicated animation library for the scene transitions, zooms, and envelope-fold sequence — Framer Motion or GSAP are both suitable; GSAP's timeline features may suit the multi-stage envelope-fold sequence particularly well.
- Web Speech API (`SpeechRecognition`) for the microphone-to-text transcription on Questions 3 and 4, with a graceful fallback (just show the text field) if the browser doesn't support it.
- Illustrations can start as placeholder flat SVG/vector art for the garden, gazebo, envelope, and flowers — polish/final art can come later once the motion and flow feel right.
- Keep scene state (which screen/step the user is on) simple and centralized so transitions between steps are easy to choreograph.

## What to build first

Prioritize getting the full click-through skeleton working end to end — landing → garden → quiz → gazebo reveal → meaning card → edit screen → send animation → envelope close — even with placeholder art and rough transitions, before polishing any single screen. The goal is to validate the *pacing and emotional arc* of the experience first.
