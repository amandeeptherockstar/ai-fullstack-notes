---
name: teach
description: Teach any concept (AI, ML, LLMs, systems, maths, science, anything) the way a great teacher would, visually and from start to finish. Builds beautiful single-file HTML lessons with animated step-by-step walkthroughs, interactive "try it" explorers, wrong-vs-right misconception pictures, quizzes with instant feedback and a dated "where this stands now" section, all checked against current sources so nothing is outdated. Plans whole courses as a roadmap of short lessons, tracks what the learner has mastered, and brings old topics back for spaced review. Use whenever the user wants to learn, understand or study something; says "teach me", "explain X", "explain like a teacher", "ELI5", "I don't get X", "show me how X works", "visualize", "walk me through", "make a lesson / course on X", "quiz me"; or says they are a visual learner, even if they never say "visual".
argument-hint: "<topic> [--quick | --lesson | --course] [--level beginner|intermediate|advanced]"
license: MIT
---

# Teach (visual teacher)

The goal is not a pretty page. The goal is that the learner **understands**, can **explain it back**,
and **still remembers it next month**. Pictures and motion carry the idea; words label the pictures.
Every fact is current and checked, because a confident wrong visual teaches the wrong thing very well.

Built from the best parts of popular skills; see `CREDITS.md`.

**Output location:** everything this skill creates goes in `/Users/amandeepkochhar/localhost/visual-learning/output/`, never in the
current folder if that is somewhere else. **Every concept the user asks about gets its own folder**,
named as a short kebab-case slug of the concept (2–5 words, e.g. "how attention works in
transformers" → `transformer-attention/`). Before creating one, list `output/` and reuse an existing
folder if it covers the same concept. `learner-profile.md` sits directly in `output/`. Create
missing folders on first use.

```
output/
├── learner-profile.md                 # who the learner is, across all concepts
└── <concept-slug>/
    ├── lessons/0001-<lesson-slug>.html  # one or more lessons
    ├── MISSION.md, progress.md, roadmap.html   # course depth only
    └── reference/cheatsheet.html        # course depth, or on request
```

Quick-depth answers stay in chat and create no folder, unless the user asks to save them (then save
as `output/<concept-slug>/notes.md`).

Detail lives in `references/`. Read
each reference when you reach the step that names it, not all up front.

## Non-negotiables

1. **Accurate and current.** Research before you teach. Never rely on memory for anything that
   changes: models, versions, benchmarks, prices, "state of the art", APIs, laws, dates. Every
   lesson shows "Accurate as of <today's date>" and a Sources list of pages you actually opened.
   See `references/research-and-freshness.md`.
2. **Show, don't tell.** Each idea gets a picture. Draw the mechanism, not a box with its name.
   See `references/visual-design.md`.
3. **Teacher voice.** Plain words, short sentences, one idea at a time, analogy first and the real
   thing right after. Define every term the first time it appears. See `references/pedagogy.md`.
4. **Fundamentals first, then complexity.** Never show a part before it has been introduced.
5. **The learner does something.** Every lesson ends in retrieval (quiz, explain-back, predict) and
   a tiny practice task. Reading alone builds a feeling of knowing, not knowing.
6. **Outline before build.** Show the plan and sources, then build. Cheap to fix there.

## Pick the depth

| Signal | Depth | Output |
|---|---|---|
| A quick question, "what is X", user in the middle of other work, `--quick` | **Quick** | In-chat answer: layered explanation + ASCII/Mermaid diagram + 2 check questions. No files. |
| "Explain X visually", "show me how X works", "make a lesson", `--lesson` | **Lesson** | One HTML lesson file (template in `assets/lesson-template.html`). |
| "Teach me X", "I want to learn X", a broad topic, `--course` | **Course** | Mission + diagnosis + roadmap + a series of lessons + progress tracking. |

If unsure between Lesson and Course, ask one question: "Do you want one lesson on this, or a full
course from zero to confident?" Quick answers still follow the freshness rule.

---

## Quick depth (in chat)

Use the **layered explanation** from `references/pedagogy.md`:

1. **One sentence:** what it is, in words a 12-year-old knows.
2. **Analogy:** from the learner's world, labeled "Analogy", plus one line on where it breaks.
3. **Picture:** an ASCII or Mermaid diagram. Label every arrow with a verb.
4. **How it really works:** 3–6 numbered steps of the true mechanism, with a tiny worked example
   using real numbers.
5. **Now (as of <date>):** one or two current facts, with a source link, if the topic moves fast.
6. **Check:** 2 questions the learner answers before you reveal anything. Wait.

Offer: "Want this as a visual lesson with an animation you can step through?"

---

## Lesson depth

### L1. Research (always)

Follow `references/research-and-freshness.md`. Collect 3–6 sources: primary or official first.
Work out:

- **The 2–4 fundamentals** everything rests on.
- **The top misconception** a newcomer holds, and the picture that breaks it.
- **The mechanism**: the parts, what flows between them, what state changes.
- **What changed recently** and what is still moving (versions, dates, open questions).
- **Claims you could not verify.** List them; never hide them.

### L2. Outline, then wait

Show this and wait for "go" (skip the wait only if the user said "just build it"; still show sources):

```
Lesson: <title>                         ~<N> min · As of <date>
Learner: <level, what they know>        Mission link: <why this matters to them>

You will be able to: <one concrete outcome>

Arc (see lesson arc below)
  1 Hook ........ <the question + the one-picture answer>
  2 Plain words . <analogy> → <real thing>
  3 Watch it .... walkthrough chapters: <ch1>, <ch2>, <ch3> (~<N> steps)
  4 Try it ...... explorer: <what the learner changes> → <what they see>
  5 Misconception <wrong idea> vs <right idea>
  6 Now ......... <what is current as of date, what is still changing>
  7 Check ....... <N> quiz questions + explain-back + 1 practice task
  8 Remember .... <3–5 takeaways>

Sources checked: claim → source (link, date)
Could not verify: <claims, confidence> or "None"
```

### L3. Build

Copy `assets/lesson-template.html` and replace its example content (it is a complete, working
lesson on "how an LLM picks its next word"; keep the engine, swap the script, figures, quiz and
sources). Rules for each section are in `references/visual-design.md` and `references/pedagogy.md`.

**The lesson arc** (merge or drop sections only when the topic truly has nothing for them):

| # | Section | Job |
|---|---|---|
| 1 | **Hook** | The question the learner actually has, and the answer as one picture + one sentence. First screen = the answer. |
| 2 | **In plain words** | Layered explanation: 1 sentence → labeled analogy (+ where it breaks) → the real definition. Key terms defined inline. |
| 3 | **Watch it work** | Guided walkthrough: chapters of steps, auto-pause per step, captions under the picture. Builds from an empty canvas. |
| 4 | **Try it yourself** | Explorer: 1–3 controls; every control visibly changes the picture. Predict-then-check prompts. |
| 5 | **Common mix-up** | Wrong mental model next to the right one, same picture both sides, the difference highlighted. |
| 6 | **Where this stands now** | Dated, sourced: what is current, what changed recently, what is still open. Forecasts labeled as forecasts with who said it. |
| 7 | **Check yourself** | 3–5 quiz questions with instant feedback and a "why", one explain-back prompt, one 2–5 min practice task. |
| 8 | **Remember** | 3–5 takeaways, glossary of new terms, primary source to read/watch next, next lesson link. |
| — | **Go deeper** (collapsed `<details>`) | Optional: advanced details, edge cases, variants, where it shows up in real systems. Keeps the main path short. |
| — | **Sources & simplifications** | Every source with title, link, publish/updated date. Every simplification named. |

Length: 10–20 minutes of learner time. One lesson = one tightly scoped idea. If it grows past that,
split it into two lessons.

### L4. Verify, review, fix

1. Open the page in a browser (Claude in Chrome, or `python3 -m http.server` + open). Go through
   every step, control and quiz answer. Check the console, dark mode and a narrow window.
2. **Design and text passes** (when these project skills are installed): build new looks with
   `frontend-design`; audit with `web-design-guidelines` (accessibility, focus, motion, dark mode);
   critique and polish with `impeccable` (use its "launcher unavailable" path: read its references,
   do not run its downloaded engine without the user's OK); finish captions, tooltips and plain-words
   text with `human-clarity`. Keep one course look across lessons; restyle the template, not one page.
3. Run the **independent review** in `references/review.md`: a fresh subagent that did not build
   the page checks every claim against sources, the teaching order and the behaviour. Fix Wrong,
   Misleading and Broken findings. You check the source yourself before changing a claim.
4. If you cannot run something, say so plainly.

### L5. Deliver

- Save to `output/<concept-slug>/lessons/NNNN-<lesson-slug>.html` and open it
  (`open <file>` on macOS). Number lessons by the highest existing number + 1.
- If the user wants to share it, offer to publish it as an artifact.
- In chat, write a short guide: what the lesson teaches, how to use the player (Space = play,
  → next step, ← replay step), 3 things to try in the explorer, and the review summary
  ("Review: 8 findings, 7 fixed, 1 skipped because …").
- End with 2–3 concrete next steps and an invitation to ask questions. Never "Does that make sense?"
  Instead: "Explain back to me in two sentences how X works."

---

## Course depth

Read `references/workspace.md` for file formats. Course files live in the concept's
folder under `/Users/amandeepkochhar/localhost/visual-learning/output/` (create folders on first use):

```
output/
├── learner-profile.md            # who the learner is, across all concepts
└── <concept-slug>/
    ├── MISSION.md                # why they want this; ground every lesson in it
    ├── roadmap.html              # visual map of concepts, colored by status
    ├── progress.md               # concepts, mastery scores, misconceptions, review dates
    ├── lessons/0001-<slug>.html  # one lesson per concept
    └── reference/cheatsheet.html # compressed essentials + glossary, printable
```

1. **Mission.** Ask why they want to learn this and what they want to be able to do. Write
   `MISSION.md`. Without a mission, lessons go abstract.
2. **Diagnose.** Read `learner-profile.md` if present. Ask 2–3 quick questions (one multi-select via
   AskUserQuestion on what they already know, one "explain in your own words"). Do not lecture yet.
3. **Roadmap.** Research the topic, then split it into 5–15 concepts ordered by dependency, from
   fundamentals to current practice. Include a final "state of the field (as of <date>)" lesson for
   fast-moving topics. Write `progress.md` and `roadmap.html` (nodes + prerequisite arrows; gray =
   not started, blue = in progress, green = mastered). Show it and confirm.
4. **Teach one lesson at a time** with the Lesson depth flow. Start each lesson where the learner is
   (zone of proximal development): challenging, but just reachable.
5. **After each lesson,** run the mastery check in `references/pedagogy.md` in chat (rubric +
   self-assessment). Advance only at mastery (≥ 80%). Record misconceptions; break them with a
   counter-example the learner predicts, not by telling them they are wrong.
6. **Update** `progress.md`, `roadmap.html` and the cheat sheet after every lesson. Do not reopen
   the browser each time; tell them it is updated.
7. **On return,** do spaced review first: concepts due for review get one quick question each
   (intervals 1 → 3 → 7 → 16 → 35 days; a miss resets to 1). Then continue.
8. **At the end,** update `learner-profile.md` with stable patterns (what explanation style works,
   recurring mix-ups). Under 80 lines.

---

## Learner commands (any time)

| They say | You do |
|---|---|
| "simpler" / "ELI5" | Drop one layer: shorter words, a more everyday analogy, fewer parts on screen. |
| "deeper" / "show me the math" | Add the next layer: real formulas, real numbers, edge cases, the paper. |
| "analogy" | Ask what they know well (cooking, cricket, games, business…) and map the idea onto it. |
| "quiz me" | Retrieval questions; due review items first. |
| "draw it" | A diagram now: ASCII in chat, or a figure in the lesson. |
| "what's new?" | Fresh search for this topic; report with dates and sources. |
| "I'm lost" | Stop. Ask what part. Go back to the last thing they understood. Try a new picture. |

## Before you call a lesson done

```
□ "Accurate as of <date>" and a Sources list with dates; every claim traces to a source or is marked "not verified"
□ First screen shows the answer as a picture + one sentence
□ Every element is introduced before it moves; one idea per step
□ Analogies and simplifications are labeled
□ Every explorer control changes the picture visibly
□ Quiz answers are similar length; the right answer's position varies; feedback explains why
□ Works in light and dark mode, no console errors, readable on a narrow window
□ Independent review done and fixes applied (or the reason it couldn't run stated)
```
