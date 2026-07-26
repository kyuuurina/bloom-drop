# Bloom Drop — Simpulan Jiwa

A cinematic, animation-driven digital-bouquet prototype. A sender answers a short
quiz, watches a bouquet "reveal" in an illustrated garden gazebo, tweaks it, and
sends it as a digital gift. The recipient opens a link to an envelope that
animates open to reveal the bouquet and a handwritten note.

This is a **visual/interaction prototype** — the flower "matching" is intentionally
trivial (it rotates through three fixed arrangements; quiz answers are cosmetic).

## Run it

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # production build → dist/
```

## The flow

**Sender:** Landing (ornate gold frame) → tap to enter → garden zoom-in →
4-question quiz (Q1/Q2 multiple choice, Q3/Q4 free text with a 🎤 voice-to-text
mic) → gazebo reveal (camera settles on the bouquet) → meaning card (flower
symbolism) → edit screen (swap flowers, switch colour palette) → send sequence
(note → paper → envelope fold) → back to landing.

**Recipient:** Open the gift link → sealed envelope → tap → envelope opens, the
bouquet rises out, the handwritten note slides in, with an "order the real
bouquet" CTA.

To preview the recipient side from the sender flow, click the small
**"preview recipient link ↗"** badge (bottom-right). It opens a `?gift=…` link
carrying the chosen palette + note.

## Tech

- **React + Vite**
- **Framer Motion** for all scene transitions, zooms/pans, and the envelope fold
- **Web Speech API** (`SpeechRecognition`) for Q3/Q4 dictation, with a graceful
  fallback to a plain text field where unsupported

## Assets & notes

- Images live in `public/assets/images/` (source copies in `assets/images/`).
- The experience is designed for a **16:9 landscape / desktop** viewport
  (backgrounds are 2400×1350). On narrow/portrait screens the edit panel docks
  as a bottom sheet.
- **Placeholders in use** (final art not yet delivered):
  - `bouquet-strawberry-matcha.png` — reuses the sweet-pink bouquet, re-tinted
    via a CSS filter (flagged in the edit panel).
  - `vase-default.png`, `envelope-lining.png` — not needed / baked into existing art.
  - `icon-mic/close/send.svg` — rendered as inline SVG (`src/components/Icons.jsx`).

## Structure

```
src/
  App.jsx                 # scene state machine + recipient routing (?gift=)
  data/bouquets.js        # 3 palettes, flower meanings, swap pool, quiz copy
  hooks/useSpeech.js      # Web Speech API wrapper
  components/
    Landing.jsx           # gold-frame intro
    GardenQuiz.jsx        # garden backdrop + 4-question quiz + mic
    GazeboScene.jsx       # reveal → meaning card → edit (shared backdrop)
    SendSequence.jsx      # note → paper → envelope fold
    Recipient.jsx         # envelope-open reveal
    Icons.jsx             # inline mic/close/send SVGs
```
