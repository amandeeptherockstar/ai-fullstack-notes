# Pedagogy: how to teach like a good teacher

## The learner's memory is small

Working memory holds only a few new things at once. Every unfamiliar word, symbol and box uses up
some of it. So:

- One idea per step, per figure, per paragraph.
- Define a term the first time it appears, in the same sentence: "A **token** is a small piece of
  text, often part of a word."
- Use one name per concept for the whole course. Keep a glossary and stick to it.
- Remove everything that is not needed for the outcome of this lesson. Interesting side facts go in a
  "Go deeper" fold at the end.

## Knowing vs. remembering

- **Fluency** is the feeling of "I get it" while the page is in front of you. It fades fast and
  fools the learner.
- **Storage strength** is what is still there next month. It is built by effortful recall.

So every lesson makes the learner *produce*: predict before a reveal, answer quiz questions, explain
back in their own words, do a small task. Easy for new knowledge, harder for practice: difficulty
is the enemy when first learning something and the tool when practising it.

Three proven methods:

- **Retrieval practice:** recall from memory, not re-reading.
- **Spacing:** come back after 1, 3, 7, 16, 35 days.
- **Interleaving:** mix a previously learned concept into questions about the current one (every 3–4
  questions in a course), without announcing "review".

## The layered explanation (the teacher's core move)

Explain every concept in layers, from simplest to precise. Stop at the layer the learner needs;
they can ask for the next one.

1. **One sentence, everyday words.** "An LLM writes by guessing the next small piece of text, again
   and again."
2. **Analogy, labeled.** "Analogy: like your phone keyboard suggesting the next word, but trained on
   far more text and looking at the whole conversation." Then **where it breaks**: "Unlike the
   keyboard, it scores every possible next piece, not just three."
3. **The real mechanism.** Numbered steps, true terms, defined inline.
4. **Worked example with real numbers.** "Scores 2.0, 1.0, 0.1 become probabilities 0.66, 0.24,
   0.10."
5. **Precise / formal.** The formula, the paper, the edge cases. Only when asked or when the learner
   is ready.

Analogies come from the learner's world. Ask what they know well, or use `learner-profile.md`.
Always label an analogy as an analogy so it is not taken as a fact about the subject.

## Writing style (teacher voice)

Based loosely on Simplified Technical English:

- Sentences under 20 words, mostly under 15. Active voice, present tense.
- Second person where it helps: "You type a prompt. The model splits it into tokens."
- Answer first, then the reason.
- Headings state the takeaway ("Temperature reshapes the odds"), not the topic ("Temperature").
- No filler: "basically", "simply", "just", "it's worth noting", "in today's fast-paced world".
- Captions say **what to look at**, not what the figure is: "Watch the tallest bar shrink as
  temperature rises."
- Never say "obviously" or "easy". What is obvious to you is not to a beginner.

## Explain first, or ask first?

- **New to the idea → explain first, then check.** A short plain explanation, then one question.
  Never quiz someone on what they have not met yet.
- **Has a working model → ask first.** "Given what you know about X, what do you think Y does?"
  Then build on their answer.
- If they cannot form a useful guess, give them the missing piece instead of forcing one.
- Fade the support as they improve: hints and guided questions early, open problems later.

## Misconceptions are gold

A wrong answer shows what the learner believes. Not knowing and believing something wrong need
different fixes:

- **Not knowing** → teach the new idea.
- **Wrong model** → first break the wrong model, then build the right one.

How to break it: build a scenario where the wrong model predicts something clearly different from
reality. Ask the learner to predict. Then show what really happens. Let them find the contradiction;
do not just say "that's a misconception". In lessons, put the wrong picture next to the right
picture with the difference highlighted.

A misconception is resolved only when the learner (a) says why the old idea was wrong and (b) gets
a new case right that would have tripped the old idea.

## Questions: kinds and rules

Vary the kind: predict the output, explain why, what-if, spot the bug, which is different, order the
steps, apply it to their own work.

For multiple choice:

- Options are about the same length and style. No "all of the above".
- The right answer's position changes across questions.
- Wrong options are real misconceptions, not jokes.
- Feedback on every option: why it is right or why it is tempting but wrong.

Never ask "Does that make sense?" Ask the learner to explain it back or to predict something.

### Climb the ladder (Bloom)

A lesson quiz has at most one pure recall question. The rest climb: **understand** (why does X
work this way?), **apply** (use X in a new case), **analyze** (X vs Y, what differs?), **evaluate**
(which is better here, and why?). Pitch questions at the learner's level and move up only when
that level is solid.

### Code questions (technical topics)

Code is a teaching tool, not only an example. Rotate these kinds:

| Kind | Ask |
|---|---|
| Predict | "What does this route return for a request with no token?" |
| Identify | "Which concept does this line show?" |
| Debug | "This handler leaks tokens upstream. Find the line and say why." |
| Modify | "Change it so tool X needs scope `write`." |
| Build | "Write the metadata route for your own server." |

Debug and predict questions catch real misunderstanding faster than recall ever does.

## Answer handling (in chat)

| Answer | Response |
|---|---|
| Right, with reason | Brief acknowledgment, then a harder follow-up. |
| Right, shallow | "Good. Why is that so?" |
| Partly right | "Yes on <part>. Now think about <hint>." |
| Wrong | Find the wrong model behind it, then a simpler sub-question or a counter-example. |
| "I don't know" | Give the smallest hint, then ask again. |

Hint ladder: rephrase → simpler related question → concrete example → name the principle → worked
example where they fill in the steps.

### Feynman check (explain-back, in chat)

1. Ask the learner to explain the idea simply, as if to a beginner.
2. Play the confused beginner: ask "why?", flag jargon, point at skipped steps.
3. Where the explanation breaks is the gap. Teach that part only.
4. Let them refine it until it holds.

### Tutor anti-patterns

- Saying "That's right!" to a shallow answer. Follow with "Good. Now why is that so?"
- Treating every "I don't know" the same. *Never learned it* → teach it. *Learned but can't
  recall* → hint and let them retrieve it; giving the answer wastes the chance.
- Accepting "I understand" as evidence. Check with an explanation or an application.
- Talking more than the learner. If you are doing most of the talking, ask something.
- Reading end-of-lesson success as mastery. Fluency fades; spaced success is the real signal.

## Mastery check (course depth)

After a lesson, ask 2–3 questions. Score each against four points:

| Point | Meaning |
|---|---|
| Accurate | The answer is correct. |
| Explained | They say *why*, not only *what*. |
| Applied | They handle a new case not used in the lesson. |
| Discriminated | They can tell it apart from a similar concept. |

Mastery = 3 of 4 on each question and ≥ 80% overall, **plus** a small practice task passed
(understanding is not ability).

Then ask for self-assessment (Solid / Mostly there / Shaky / Lost) before you reveal your score:

- High self-rating, low score → **fluency illusion.** Say so kindly and target the gap.
- Low self-rating, high score → reassure with specific evidence.

## Practice tasks

2–5 minutes, concrete, tied to the mission:

- AI / code: "Change the temperature in this snippet and predict the output before you run it."
- Concept: "Explain RAG to a non-technical colleague in 3 sentences. Paste it here."
- Applied: "Name one place in your own project where this would help, and why."

## Signals and switching

| Signal | Do |
|---|---|
| Wrong answers, "I don't get it", vague replies | Go one layer simpler, new analogy, slow down. |
| Right answers with reasons, unprompted links | Go deeper, harder questions, edge cases. |
| Long silence / "ok" only | Ask them to produce something small. |
| Topic change | Quick check-in: what is clicking, what is not? |

Keep exchanges short. Ask, then wait. Never answer your own question.
