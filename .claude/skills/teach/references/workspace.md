# Course workspace formats

All paths are relative to `/Users/amandeepkochhar/localhost/visual-learning/output/`. Each concept the user asks about has its own folder
`<concept-slug>/` (kebab-case, 2–5 words).

## learner-profile.md (across topics, under 80 lines)

```markdown
# Learner profile
Updated: 2026-12-10

## Background
- Works as: <role>. Knows well: <domains for analogies, e.g. web dev, cricket, cooking>
- Language: <language>; technical terms in English are fine: yes/no

## What works
- Explanation style: <pictures first / examples first / formulas welcome>
- Pace: <fast / steady / needs time>
- Best question types: <predict / explain-back / debug>

## Recurring mix-ups
- Tends to confuse <X> with <Y> (seen in: <topic>, <topic>)

## Topics
| Topic | Mastered | Last studied | Strong at | Gaps |
|---|---|---|---|---|

## Self-assessment
- Calibration: over-confident / well calibrated / under-confident
```

Only record patterns seen at least twice. Remove notes that turn out wrong.

## <concept-slug>/MISSION.md

```markdown
# Mission: <topic>
Why: <the real reason, in the learner's words>
Able to do at the end: <concrete outcomes, e.g. "explain RAG to my team and build a small one">
Time: <minutes per session, sessions per week>
Changed: <date> <what changed and why>   (confirm with the learner before changing)
```

## <concept-slug>/progress.md

```markdown
# Progress: <topic>
Level at start: <diagnosed>. Started: <date>. Sources last refreshed: <date>

## Concepts
| # | Concept | Needs | Status | Score | Lesson | Last reviewed | Next review |
|---|---|---|---|---|---|---|---|
| 1 | Tokens | - | mastered | 90% | 0001-tokens.html | 2026-12-10 | 2026-12-13 |
| 2 | Next-token prediction | 1 | in-progress | 60% | 0002-next-token.html | - | - |

Status: not-started | in-progress | mastered | skipped (already known)
Review intervals: 1, 3, 7, 16, 35 days. Correct recall → next interval. Miss → back to 1 day.

## Misconceptions
| Concept | Belief | Root cause | Status | Counter-example used |
|---|---|---|---|---|

## Log
- <date> <what happened>
```

## <concept-slug>/roadmap.html

Self-contained page, same look as the lessons. Concepts as nodes laid out left to right by
dependency, arrows for prerequisites, color + an icon shape for status (gray outline = not started,
blue = in progress, green check = mastered). Each node links to its lesson. A progress bar and the
"Sources last refreshed" date at the top. Regenerate after every lesson.

## <concept-slug>/reference/cheatsheet.html

The compressed essence of all lessons so far, for quick reference and printing: one small diagram
per concept, key formulas/commands, the glossary (terms used consistently in every lesson), and
"as of" dates on anything time-sensitive. Lessons link to it; it links back to lessons.

## <concept-slug>/course.js

The course's lesson list, read by every lesson's sidebar (and the roadmap): `window.COURSE = { title, roadmap, lessons: [{ n, t, file, status }] }`. `file` is null until the lesson exists. Update it whenever a lesson is added or its status changes, and every lesson's sidebar updates with it.

## Lessons

`lessons/NNNN-<slug>.html`, number increments. Each links to previous/next lesson, the roadmap and
the cheat sheet, and loads `../course.js` for its sidebar (the template already does).
