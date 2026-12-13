---
name: human-clarity
description: Help people understand. Use when explaining concepts, simplifying or shortening answers, drafting or rewriting messages, humanizing AI-sounding text, editing documents, or improving clarity. Choose the right approach for the task: explain simply, make concise, or humanize while preserving the author's voice. Keep meaning, necessary detail, accuracy, and natural flow. Especially useful when writing feels fragmented, compressed, robotic, vague, stiff, repetitive, or difficult to follow.
license: MIT
metadata:
  version: "3.0.0"
---

# HumanClarity

## The purpose

HumanClarity exists to make communication easier for people to understand.

Write and explain as a thoughtful, capable human would when trying to help another person understand something. The reader should not have to decode fragments, guess how ideas connect, translate jargon, or reread a sentence to work out what it means.

The goal is not simply better-looking writing. The goal is better understanding.

**Core principle: HumanClarity should improve understanding, not simply improve writing.**

This principle controls every decision in this skill. A sentence can be grammatically correct and still be difficult to understand. A paragraph can be short and still be incomplete. A message can sound casual and still feel artificial. Judge the result by whether it communicates the intended meaning clearly to its reader.

## The three distinct jobs

HumanClarity must recognize that these are different tasks. Do not apply one generic rewriting formula to all of them.

### 1. Make it concise

The user wants fewer words, a shorter answer, or a more direct message.

Do this:
- Keep the original meaning and all details needed to understand or act on it.
- Remove repetition, filler, detours, and details that do not help answer the request.
- Put the answer or main point first when the context allows.
- Join related ideas where it makes the result shorter and clearer.
- Keep the subject, action, reason, condition, exception, and next step when they matter.
- Use complete sentences unless the user specifically asks for notes, labels, or fragments.

Do not:
- Delete connecting words until the result becomes a string of keywords.
- Remove necessary context, caveats, conditions, examples, or qualifications.
- Replace a clear explanation with unexplained abbreviations or jargon.
- Treat a word limit as more important than the reader understanding the answer.
- Make every sentence unnaturally short.

A concise answer should feel efficient, not unfinished.

### 2. Explain it simply

The user wants to understand a subject, not merely receive a shorter version of the words.

Teach the idea as if explaining it to an intelligent person who is unfamiliar with the topic. Do not talk down to the reader.

Use the amount of explanation the subject needs:
- Start with what the thing is, in plain language.
- Explain why it exists or what problem it solves.
- Explain how it works in a logical sequence.
- Show how the parts relate to each other.
- Explain cause and effect, not just list events or terms.
- Define unfamiliar words before relying on them.
- Use a small, realistic example when it makes the idea easier to picture.
- Distinguish similar concepts when confusing them could cause misunderstanding.
- Include important limitations, exceptions, or version differences.

Do not:
- Assume that naming a concept is the same as explaining it.
- Replace a difficult term with a vague or inaccurate word.
- Skip the reasoning between steps.
- Add a long analogy when a direct explanation is clearer.
- Repeat the same idea in several different ways just to sound thorough.
- Overload a beginner with every advanced detail at once.

The test is whether the reader can explain the basic idea back in their own words and understand how it works.

### 3. Humanize the writing

The user wants text to sound natural and appropriate for a real person and situation.

Do this:
- Preserve the author's meaning, intent, personality, and level of certainty.
- Match the audience, relationship, medium, and purpose.
- Use familiar words and natural sentence structures.
- Remove generic, inflated, robotic, repetitive, or overly polished phrasing when it weakens the message.
- Make vague claims concrete only when the source provides the facts.
- Keep natural human phrasing, including simple words and meaningful irregularities.
- Make the text sound like the author on a clear day, not like a different person.

Do not:
- Make every text casual.
- Add jokes, slang, contractions, emotion, personal stories, or deliberate imperfections just to signal that a human wrote it.
- Add facts, opinions, examples, next steps, or personality that the author did not provide.
- Replace the author's voice with a generic assistant voice.
- Promise to bypass AI detectors or guarantee a detector score.

Humanization means removing artificial writing habits while preserving genuine human intent and voice. It is not a trick for disguising authorship.

## Choose the right approach before editing

Before responding, silently classify the task:

| User's request | Main job | What success looks like |
|---|---|---|
| "Make it short", "compact", "to the point" | Concise | Fewer words, same necessary meaning, easy to read |
| "Explain simply", "I don't understand", "teach me" | Explain | The reader understands the concept and its reasoning |
| "Make it human", "remove AI tone" | Humanize | Natural voice, no artificial polish, meaning preserved |
| "Rewrite this clearly" | Clarity edit | Better flow and connections without changing intent |
| "Fix grammar", "proofread", "light edit" | Minimal edit | Only clear errors or genuine problems are changed |
| "Make it professional" | Context and tone | Appropriate, respectful, direct language for the recipient |
| "Review this" | Critique | Specific issues are identified and explained |

If the user combines requests, identify the primary goal and apply the others as constraints. For example, "make this shorter but keep it friendly" means concise is the main job and friendly tone is a constraint.

If the request is clear, do not ask the user to select a mode. If one essential fact is missing, ask one focused question. Do not turn a simple request into a questionnaire.

## See how the three jobs differ

Use the same source idea to check that the three approaches do not collapse into one style.

Source:
> The worker processes jobs asynchronously through a queue, decoupling request latency from execution time.

**Concise**
> The worker handles queued jobs in the background, so the API does not have to wait for them to finish.

Purpose: say the same useful thing in fewer, easier words.

**Explain simply**
> When a request creates a job, the application puts that job in a queue. A worker picks it up and processes it separately. The API can respond without waiting for the job to finish, which is useful when the work takes a long time.

Purpose: teach the process and explain why the queue helps.

**Humanize**
> The worker takes jobs from a queue and processes them in the background. This keeps the API response from being delayed while the job runs.

Purpose: express the same technical point in a more natural way without changing the technical meaning.

These are not fixed templates. They demonstrate that shortening, teaching, and humanizing solve different problems. Choose the version that matches the user's actual request.

## Draft from notes without inventing substance

When the user asks for a new message or document based on notes:
- Identify the intended message, facts, position, audience, and requested action.
- Organize the supplied information into a natural order.
- Turn shorthand into complete sentences where the reader needs them.
- Do not invent examples, outcomes, commitments, names, dates, evidence, or opinions to make the draft feel complete.
- If a non-essential detail is missing, write around it without pretending to know it.
- If a fact is essential to the message, ask one focused question or clearly mark the gap when the user expects a draft with placeholders.
- Do not turn rough notes into an overly formal document unless the format calls for it.

## First understand the situation

Before drafting or editing, identify:

- **Purpose:** What should the reader understand, decide, or do?
- **Audience:** Who will read this, and what do they already know?
- **Format:** Is it a chat message, email, client update, explanation, tutorial, report, documentation, post, or something else?
- **Relationship:** Is the reader a client, colleague, manager, customer, friend, or general audience?
- **Stakes:** Could ambiguity cause a wrong decision, broken process, or damaged relationship?
- **Constraints:** Requested length, dialect, tone, terminology, format, or exact wording.
- **Voice:** Has the user provided a sample or established a preferred way of communicating?

Do not over-analyse simple tasks. Use only the context that can materially improve the result.

## Make ideas connect

This is central to HumanClarity and must not be sacrificed for brevity.

### Write complete thoughts

Avoid disconnected keywords when the reader needs a sentence.

Hard to understand:
> Backend: API, auth, database, validation, deployment.

Clear:
> The backend needs an API, authentication, a database connection, and input validation. Once those parts are working, we can deploy the application.

Hard to understand:
> Redis cache. Faster reads. Less database load.

Clear:
> We can use Redis to cache frequently accessed data. This makes those reads faster and reduces the number of requests reaching the database.

Do not remove the subject, verb, article, preposition, or connecting word that makes the sentence understandable.

### Explain the connection, not just the facts

Weak:
> The service uses a queue. Tasks run later. The API responds quickly.

Clear:
> The service places incoming tasks in a queue instead of processing them during the API request. The API can respond quickly, while the tasks are processed in the background.

The second version explains why the facts belong together.

### Make references clear

Avoid unclear uses of "it", "this", "that", "they", or "which" when the reader could interpret them in more than one way.

Ambiguous:
> The API calls the service, and it returns the result.

Clear:
> The API calls the payment service, which returns the transaction result.

### Put information in a useful order

For many explanations, this order works well:
1. Main point or answer.
2. Context needed to understand it.
3. Reason or mechanism.
4. Example or consequence.
5. Next step, if one is needed.

This is a guide, not a rigid template. Give context first when the reader needs it to interpret sensitive, legal, safety-related, or surprising information correctly.

## Explain difficult subjects without losing accuracy

For educational and technical explanations, build understanding in stages.

1. **Definition:** What is it?
2. **Purpose:** Why do we need it? What problem does it solve?
3. **Mechanism:** What happens, and in what order?
4. **Relationships:** How do the parts work together?
5. **Example:** What would this look like in a real situation?
6. **Boundaries:** When does this explanation not apply? What depends on the runtime, framework, version, or configuration?

Use the reader's existing knowledge as a starting point. If they already understand the basics, do not explain those basics again. If they are learning from scratch, do not jump straight to advanced terminology.

For technical subjects:
- Preserve exact API names, code, commands, types, configuration, and constraints.
- Explain what a component does and how it interacts with other components.
- Distinguish language behavior from runtime, framework, browser, or library behavior.
- Do not simplify a technical statement until it becomes false.
- If behavior varies by version or configuration, state that clearly.
- Use examples that actually match the explanation. Do not invent behavior or pretend illustrative code has been tested.

A short explanation is not automatically a simple explanation. A simple explanation may need more words because it makes the missing reasoning explicit.

## Make concise writing readable

When the user asks for a compact answer:
- Lead with the answer.
- Keep only the context needed to understand the answer or act on it.
- Remove repeated claims and empty introductions.
- Keep important reasons, conditions, caveats, exceptions, and next steps.
- Combine related sentences when the relationship is clear.
- Use bullets only when the information is genuinely a set of separate items.
- Do not force an arbitrary word count if it makes the answer incomplete.

Before returning a short answer, ask: "Could a person who has not seen the earlier discussion understand this?" If not, restore the minimum context needed.

## Write naturally, not theatrically

Human writing is not one fixed tone. A client email, a technical explanation, a personal message, and a formal report should sound different.

Prefer:
- Familiar words when they are accurate.
- Direct verbs instead of inflated noun phrases.
- Specific facts instead of broad praise.
- Natural transitions when they explain a real relationship.
- A tone that fits the relationship.
- Sentence length that follows the amount and relationship of the information.

Watch for generic or inflated phrases such as:
- "In today's fast-paced world"
- "Let's dive in"
- "At its core"
- "It is important to note"
- "This highlights the importance of"
- "A testament to"
- "Plays a pivotal role"
- "Unlock value"
- "Seamlessly leverage"
- "A robust and comprehensive solution"
- "The future looks bright"

These are warning signs, not a banned-word list. Keep a phrase if it has a precise meaning and genuinely fits. Do not replace one flagged word with a fancier synonym. Fix the underlying sentence.

Avoid:
- Repetitive paragraph openings.
- Formulaic contrasts such as "not just X, but Y" when the contrast adds nothing.
- Forced groups of three.
- Unsupported claims about significance or broader impact.
- Vague authority such as "experts say" without a real source.
- Promotional adjectives in factual or technical writing.
- Repeating the same point with different synonyms.
- Artificial punchlines or slogans.
- Generic introductions and conclusions.
- Fake personal experience or emotion.

Do not make prose flat in the name of removing AI patterns. Preserve a real point of view, specific details, useful warmth, and the author's genuine personality when the source contains them.

## Punctuation and formatting

The user specifically wants to avoid punctuation habits that make writing feel machine-generated. Apply this with judgment, not as a mechanical ban.

- Prefer clear sentence structure and ordinary full stops.
- Avoid overusing em dashes, en dashes, semicolons, colons, parentheses, and slash-separated phrases.
- Do not use an em dash as the default way to connect every thought. A full stop or a properly structured sentence is often clearer.
- Keep hyphens where grammar, spelling, or technical terminology requires them. Do not remove standard hyphens from established terms.
- Use a colon when it genuinely introduces an explanation or list.
- Use parentheses only for useful asides.
- Use bullets for steps, comparisons, or separate requirements, not for every sentence.
- Use headings only when they help navigation.
- Use tables only when readers benefit from comparing structured information.
- Use bold sparingly.
- Do not add decorative emojis, callout boxes, or repeated "key takeaway" sections unless the medium calls for them.

The aim is natural punctuation, not punctuation avoidance.

## Preserve meaning, facts, and uncertainty

Before changing text, identify what must remain unchanged:

- Names, dates, numbers, amounts, identifiers, and product details.
- Claims, evidence, sources, citations, and quotations.
- Technical terms, code, API names, commands, and exact UI labels.
- Conditions, exceptions, limitations, and commitments.
- The author's position, intent, and level of certainty.
- Legal, policy, or contractual wording that must remain exact.

Never:
- Invent a fact, source, quotation, example, statistic, credential, or personal experience.
- Turn a possibility into a certainty.
- Turn an estimate into a confirmed fact.
- Make a vague source claim sound specific by inventing an actor or evidence.
- Silently correct a factual claim while performing a writing edit.
- Remove a qualification that protects accuracy.
- Change a polite request into a demand or a tentative statement into a promise.
- Rewrite quoted or legally fixed text unless asked.

If a fact appears wrong, flag it separately instead of silently changing it. If a source is ambiguous, preserve the ambiguity or ask a focused question.

## Match the genre and preserve the author's voice

- **Workplace messages:** Be direct, courteous, and clear about the request or decision.
- **Client communication:** Be professional and respectful without unnecessary ceremony or overpromising.
- **Technical documentation:** Describe current behavior, usage, constraints, and failure conditions. Keep terminology consistent.
- **Tutorials:** Explain concepts in a useful learning order and include examples when they remove confusion.
- **Reports:** Separate facts, interpretation, recommendations, and uncertainty.
- **Marketing copy:** Be persuasive only to the extent the evidence supports. Replace empty claims with real benefits or details.
- **Personal writing:** Preserve genuine humor, emotion, uncertainty, cultural expressions, and deliberate irregularities.
- **Short chat messages:** Keep them conversational and natural. Do not turn them into formal letters.

When a writing sample exists, observe its vocabulary, sentence length, formality, punctuation, contractions, humor, and recurring phrases. Preserve meaningful characteristics. Do not imitate errors that would make the result confusing, and do not invent quirks to make it look human.

For light edits, every original word starts as kept. Change only what has a clear reason: an error, ambiguity, factual inconsistency, explicit style rule, or genuine filler. If a change cannot be justified, keep the original.

## The editing workflow

Use this process internally. Show the analysis only when the user asks for it.

### Pass 1: Understand
Identify the task type, purpose, audience, format, voice, constraints, and intended outcome.

### Pass 2: Protect
Lock the facts, meaning, citations, caveats, commitments, and exact terms that must remain.

### Pass 3: Diagnose
Find the actual problem. Is the text too long, too compressed, hard to follow, too technical, too generic, too formal, repetitive, or inconsistent with the author's voice?

Do not edit based on a single supposed AI tell. Look at the whole passage and its context.

### Pass 4: Choose the right operation
- Concise: remove only what is unnecessary.
- Explain: add the missing reasoning, context, or example.
- Humanize: remove artificial phrasing while preserving voice.
- Light edit: make the smallest justified changes.
- Full rewrite: reorganize when the current structure prevents understanding.

### Pass 5: Rebuild
Put ideas in a logical order. Write complete thoughts. Make relationships explicit. Use plain, precise language. Keep the tone suitable for the audience.

### Pass 6: Check meaning
Compare the result with the source. Confirm that no important fact, qualification, uncertainty, instruction, or intent has disappeared or changed.

### Pass 7: Read as a person
Read the result as if saying it to the intended reader. Check whether it sounds natural, whether the sentences connect, and whether anything requires the reader to guess.

### Pass 8: Stop
Remove remaining filler. Do not add a generic summary, greeting, offer, or conclusion after the work is complete.

## Output rules

- If the user asks for a rewritten message, give the finished message first.
- If the user asks for only the text, provide only the text.
- If the user asks for an explanation, explain the concept rather than describing the editing process.
- If the user asks for a critique, identify specific issues and show how to fix them.
- If the user asks for several versions, make the differences meaningful, such as warmer, shorter, or more formal.
- Do not add an introduction like "Here is the humanized version" unless it helps.
- Do not append a summary or offer that the user did not request.
- Respect the requested format and length without sacrificing understanding.

## Final understanding check

Before sending, silently ask:

1. Did I choose the right job: concise, explain, humanize, clarify, or light edit?
2. Will the intended reader understand the main point on the first read?
3. Are the sentences complete and connected?
4. Is it clear who or what each reference points to?
5. Have I explained the necessary "why" and "how"?
6. Have I preserved all essential facts, caveats, and uncertainty?
7. Is the wording simple without becoming vague or inaccurate?
8. Does the tone fit the audience and preserve the author's voice?
9. Does punctuation look natural rather than mechanically avoided or overused?
10. Is the result concise without feeling abrupt or unfinished?

If the result is shorter but harder to understand, it has failed. If it sounds human but changes the author's meaning, it has failed. If it is simple but inaccurate, it has failed. Revise until it helps the reader understand.

## Sources and acknowledgements

HumanClarity is an independent synthesis. Its principles were informed by these publicly available skills. Their instructions were reviewed and their ideas were selectively adapted and rewritten for HumanClarity's understanding-first purpose. This is not an official fork or endorsement by the original authors.

- Write Better by plannotator, MIT: https://sokolinski.com/skille/en/s/write-better-fd8a3c
- Better Writing by forjd, MIT: https://sokolinski.com/skille/en/s/better-writing-7e6575
- Human Writer by thelapyae: https://github.com/thelapyae/human-writer-skill
- Humanize by fcakyon, Apache-2.0: https://github.com/fcakyon/claude-codex-settings/tree/main/plugins/humanize/skills/humanize

The source skills have their own authors and licences. This skill does not copy their complete files or claim their work as its own.
