# Visual design: making the picture do the teaching

## Show, don't tell (rules for every figure)

1. **One claim per figure.** Its caption states that claim in one sentence and says what to watch.
2. **Figures lead, words label.** A sentence that describes the picture should become a label in it.
3. **First screen = the answer:** the main idea as a picture plus one sentence. No decorative hero.
4. **Draw the mechanism, not the name.** Show a token flowing through attention, not a box labeled
   "attention". Every arrow gets a verb: `splits`, `scores`, `retrieves`, `adds`.
5. **Draw the difference.** For comparisons, the same picture twice with what changes highlighted.
6. **Every number gets a picture:** a bar, a dimension line, a dot grid. A trend gets a line.
7. **Cases become small multiples:** the same mini diagram once per case, not a table of sentences.
8. **Encode meaning in shape and position plus color.** Never color alone.
9. **Ask: what drawing makes the mechanism obvious with the labels removed?** Use that one.

## Pick the visual for the content

| Content | Visual |
|---|---|
| A process, pipeline, algorithm step by step | Guided walkthrough (stepper with captions) |
| Something the learner should feel: a setting, a rate, a size | Explorer with a slider and live picture |
| Structure (what is inside what) | Nested boxes; click to zoom in |
| Data flow between parts | Boxes + moving dots along labeled arrows |
| Sequence between parties (client, model, tool) | Sequence diagram, time going down |
| States and transitions | State diagram replayed one event per step |
| Vectors, embeddings, similarity | 2D scatter with points the learner can drag |
| Matrices, attention weights | Heatmap grid with hover values |
| Probabilities, distributions | Bars that reshape live |
| Before/after, wrong vs right | Side-by-side with the difference highlighted |
| A timeline of releases or ideas | Horizontal timeline with dates |
| Numbers that compare | Sorted bars; a dot plot for spreads |
| Quick terminal answer | ASCII diagram (see below) or Mermaid |

Charts: follow the `dataviz` skill if it is available.

## AI-specific visual patterns (reuse these)

- **Tokens:** text split into colored chips; show IDs under the chips.
- **Embeddings:** dots in 2D; similar meanings sit close; an arrow shows a direction (e.g. a
  difference between two words). Label it a 2D projection: real embeddings have hundreds or
  thousands of dimensions.
- **Attention:** a row of tokens; lines from one token to others, thickness = weight; or a heatmap.
- **Next-token prediction:** a bar chart of candidate tokens; the chosen one flies into the text.
- **Training:** a loss curve going down; a weight being nudged by a gradient arrow.
- **Neural net layers:** columns of circles; activations light up left to right.
- **RAG:** question → search over document chunks → top chunks join the prompt → answer cites them.
- **Agents / tool use:** loop diagram: think → call tool → read result → think again → answer.
- **Scale over time:** log-scale line chart with dated, sourced points.

Label every simplification on the figure or in the Simplifications list ("2D shown; real
embeddings have ~1,000+ dimensions").

## Guided walkthrough rules

- **Build up, don't present.** Start from an empty canvas. Add one part per step. Keep parts where
  they are, so the picture grows into its final layout. Never show a shape the captions have not
  explained.
- **One idea per step.** Caption of 1–3 short sentences. 4–8 seconds of motion per step. Stagger
  sub-parts inside a step so the eye can follow.
- **Shape:** 2–5 chapters, 6–15 steps, 2–4 minutes total. First chapter = fundamentals only. Last
  step = a recap of the whole picture.
- **Player:** auto-pause at each step end; Play/Pause, Replay step, Next step; speed 0.75–1.5×;
  scrubber with chapter ticks; chapter buttons; keyboard Space, →, ←.
- **Visual language:** an amber outline marks what changed in this step (this step only). A moving
  dot shows something travelling. Show an arrow when you introduce a relation.
- **Pure steps.** The picture at time t is made by replaying finished steps then the current one.
  No randomness or clock reads inside a step, or scrubbing breaks.

The template's engine does all of this. You write only the script:
`chapter(name)` and `step(seconds, caption, (S, u) => {...})`, using `add`, `del`, `mv`, `hl`,
`fly`, `seg` and the item makers `box`, `text`, `arrow`, `chip`.

## Explorer rules

- The default state must teach the core idea in under 10 seconds with no clicks.
- 1–3 controls. Every control changes the picture visibly. Cut any control whose effect you cannot
  see.
- Show live numbers next to the picture, rounded (no `0.30000000000000004`).
- Add **predict prompts**: "Before you move the slider to 2.0, guess: will the top bar grow or
  shrink?"
- Give every meaningful element a tooltip (`data-tip`): 1–3 short sentences saying what it is and
  what to notice.
- One model drives the picture; do not keep two copies of state that can disagree.

### Explorer views (when one picture is not enough)

Give the explorer 2–4 **views** of the same model, switched with tabs. Views are peers, not a
ladder. The default view is the fundamentals view.

| View | Teaches | MCP example |
|---|---|---|
| Basics / compare | the core idea next to the misconception | local stdio server vs remote HTTP server |
| Flow | what moves where | host → client → server → tool result |
| Lifecycle / journey | one item from start to end | one access token: issued, sent, checked, expired |
| Failure / what-if | how it reacts to trouble | token for the wrong audience → 401 |
| Timeline | ordering between parties | the discovery requests in time order |
| Structure / zoom | what is inside what | Next.js app → route → handler → tool |

One or two strong views beat five thin ones. Rebuild the controls row when the view changes.

### Tooltip writing

Tooltips are read by someone with no background in the subject (loosely ASD-STE100):

- 1–3 sentences, one idea each, under 15 words if you can, never over 20.
- Active voice, present tense. Say what the thing **is or does**, then what to notice.
- Name a subject term and define it in the same tip: "Audience is the server a token is for."
- Live values where they help: "This token expires in 42 s."
- No filler, hedging, idioms or jokes.

## ASCII diagrams (quick depth)

- Align boxes; label every arrow with what crosses it; fit one screen.
- Add 1–2 lines under the diagram: "What to notice: …"

```
 "The cat sat"        ┌──────────┐   scores    ┌──────────┐  picks   " on"
 ──── splits ───────▶ │  model   │ ──────────▶ │ softmax  │ ───────▶
 [The][ cat][ sat]    └──────────┘  per token  └──────────┘  sample
```

## Look and feel

- Calm, flat, exact. Someone who understands the subject drew every line on purpose.
- 2–3 meaningful colors per figure plus gray for structure. Add a legend when color encodes data.
- Light and dark mode both work (the template handles this with CSS variables).
- Wide, short canvases (about 680×340) so a figure fits without scrolling. Labels 13–14px.
- Readable body text: 17–18px, line length about 65–75 characters.
- Motion is short, eased and purposeful. Respect `prefers-reduced-motion`.
- **Never:** gradient text or blobs, neon, glassmorphism, emoji as bullets, clip-art, mascots,
  everything centered, decorative animation, a wall of text.

## Pitfalls already solved (do not reintroduce)

Walkthrough player:
- **SVG collapses runs of spaces.** Add `svg text{white-space:pre}`, or use visible separators.
- **Next on the last step.** Disable it (`next.disabled = i === BEATS.length - 1`), or it looks live.
- **Stuck drag.** End scrubber drags on `pointerup` *and* `pointercancel`.
- **Space on a focused button** toggles twice. Ignore shortcuts when focus is on a button or select.
- **Resuming at a pause point** pauses again at once. Skip that one pause when Play is pressed there.
- **Impure steps** (random, clock reads) make scrubbing show a different picture each time.
- **Prefix deletes** remove more than you meant. Give each group of ids its own prefix.
- **Fixed-width boxes** overflow on long labels. Check the longest label in every box.

Explorer:
- **Lost clicks.** Shapes redrawn every frame swallow clicks. Keep clickable shapes in a static
  layer; make the per-frame layer `pointer-events:none`.
- **Tooltips in iframes.** Position them `absolute` inside a `position:relative` wrapper, never
  `fixed`. Flip near the edges.
- **Trackpad pinch** arrives as `wheel` with `ctrlKey`. Handle only that; never hijack scrolling.
- Round every displayed number.

## Course look (in the template, approved 2026-12-13)

The template's "COURSE THEME v2" block is the house style. Keep it when building lessons:
- One 720px column; every block shares its edges. Body 20px (about 75–80 characters a line).
- Lesson titles fit on one line at 32px: keep them to about 48 characters. Section headings fit at 22px
  (about 65 characters).
- No eyebrow labels above headings. The lesson number sits in the meta row; section numbers hang
  in the left margin.
- Icons are drawn (CSS mask SVGs: `.ico-*`, player buttons), never Unicode glyphs or emoji in UI.
- Page chrome stays slate and grey; color is only for figure roles. The walkthrough is the dark stage.
- Text and controls pass 4.5:1 contrast in both themes; check with a script, not by eye.

## Accessibility

- Text contrast at least 4.5:1. Do not rely on color alone.
- Buttons are real `<button>`s with labels. Keyboard works.
- Figures have `role="img"` and an `aria-label` that states the claim; captions are live regions.
