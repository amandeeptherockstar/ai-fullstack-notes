# Verify and review before delivery

The builder misses the same things twice. So: check it yourself, then get an independent review,
then fix.

## 1. Your own check

Serve and open the page (Claude in Chrome if available; otherwise
`python3 -m http.server` in the folder and open `http://localhost:8000/<file>`). Then:

- Walk every walkthrough step with Play; each step pauses at its end; Play continues.
- Drag the scrubber end to end; chapter buttons, Replay step, Next step, speed all work.
- Move every explorer control to its extremes; the picture changes and numbers stay rounded.
- Click every quiz option; feedback shows and explains why.
- No console errors. No overlapping labels or text overflowing boxes.
- Dark mode readable. A narrow window (~420px) still usable.
- "Accurate as of" date present; every source has a date; simplifications listed.

If you cannot open a browser, at least parse-check the script (`node --check` on the extracted
script) and say plainly that you could not test it visually.

## 2. Independent review (lesson and course depth)

Start a **fresh subagent** that did not build the page. It reads and reports; it does not edit.
If no subagent is available, do a separate pass from a fresh read and tell the user it was not
independent.

Give the reviewer:

- the file path and how to serve it;
- the learner's level and what they already know;
- the outline the user approved;
- the Sources list and the "Could not verify" list.

Ask it to check:

1. **Claims.** Every caption, tooltip, label, number, date, version and quiz answer against the
   sources. It opens each source itself. It also searches for anything newer that changes the
   answer (this is the freshness check). Flag claims with no source or that the source does not
   support.
2. **Teaching.** Each element introduced before it moves; one idea per step; fundamentals before
   complexity; analogies and simplifications labeled; terms defined on first use; quiz answers
   similar in length with varied correct positions; no "does that make sense?".
3. **Behaviour.** The checklist in section 1, in a real browser if it can, including resetting
   during an animation and repeated clicks.
4. **Consistency.** Same terms, colors and glossary as earlier lessons in the course.

Ask for findings in this shape, plus a short list of what it checked and found correct:

```
Severity   Wrong | Misleading | Outdated | Broken | Polish
Where      section, chapter/step, or control
Problem    one or two sentences
Evidence   source quote + link (with date), or steps to reproduce
Fix        suggested change
```

## 3. Fix

- Always fix confirmed Wrong, Misleading, Outdated and Broken findings.
- Fix Polish when cheap.
- The reviewer can be wrong: open the source yourself before changing a claim. Note disagreements.
- Re-check each fix. If fixes changed many claims, get one more review of just the changes. Stop
  after two rounds and report anything still open.

## 4. Tell the user

"Review: 9 findings, 7 fixed, 2 skipped (reason)." Name any open finding.
