# Research and freshness: never teach outdated or made-up facts

A learner cannot tell a confident animation from a correct one. AI moves monthly; your training data
is already old. So research every lesson, and date everything.

## Before you write anything

1. Get today's date from the environment. Put it in searches for fast-moving topics
   ("<topic> <current year>", "<topic> latest", "<topic> <current year> survey").
2. Search with the web tools available (WebSearch, a web-fetch agent, docs MCP servers). If no web
   tool is available, say so, and ask the user to paste sources or accept a lesson clearly labeled
   "From training knowledge, not checked against current sources".
3. Open and read each source you will cite. A search snippet is not a source.

## Source ladder (best first)

| Rank | Kind | AI / ML examples |
|---|---|---|
| 1 | Primary: the paper, spec, official docs, model card, release notes | arXiv paper that introduced it; official docs and model cards from the lab or framework (Anthropic, OpenAI, Google DeepMind, Meta, Mistral, PyTorch, Hugging Face) |
| 2 | Recognized expert explainers and courses | Hugging Face course and blog, lab research blogs, Andrej Karpathy, 3Blue1Brown, Lilian Weng, Jay Alammar, Sebastian Raschka, Chip Huyen, Stanford/MIT course notes |
| 3 | Data trackers and annual reports | Stanford AI Index, Epoch AI, public leaderboards (say which and when) |
| 4 | Reputable press and well-known engineering blogs | For news and dates only, not for mechanisms |
| 5 | Forums, random blogs, AI content farms, vendor marketing | Avoid. If nothing better exists, say so on the page. |

Note: a classic source is fine for **fundamentals** that do not change (how softmax works, what
attention computes). For **current state** (best models, context sizes, prices, benchmark scores,
which method is standard now), use sources from the last 6–12 months and show their date.

## Freshness rules

- **Date stamp.** Every lesson header: "Accurate as of <Month YYYY>". Every source: its publish or
  last-updated date.
- **Split timeless from time-sensitive.** Teach the mechanism as timeless. Put model names,
  numbers, rankings and "the standard way today" in the **Where this stands now** section, each with
  a date and source, so the lesson ages gracefully.
- **Versions matter.** Name the version a fact applies to (API version, library version, model
  generation). If behavior changed between versions, say from when.
- **Search for "what changed".** Before finalizing, run one more search for recent changes,
  deprecations or newer methods on the topic. Old tutorials often teach replaced practice.
- **The future is labeled.** Anything about next year (e.g. 2027) is a forecast. Present it as
  "<who> expects <what> (source, date)" in a box labeled "Outlook, not fact". Never state a forecast
  as fact. Give more than one view when experts disagree.
- **Disagreement is content.** When good sources disagree, show both and say why.

## Only cite what you read

- List a source only if you opened it in this session and it supports the claim.
- Never invent or guess a URL. No link is better than a fake link.
- If you believe something but cannot find a source, say so before building:
  "I couldn't find a primary source for X. From general knowledge I believe Y." Then let the user
  decide: include with a "Not verified" tag, research more, or leave it out.
- Tooltips and captions are claims too. Unverified ones end with "Not verified in a source."

## Fact-check gate (before delivery)

List every checkable claim (numbers, dates, names, versions, "X causes Y", "X is faster than Y",
quotes). Give each a verdict:

| Verdict | Meaning | Ship? |
|---|---|---|
| supported | A source passage you read backs it | Yes |
| needs-source | Plausible, no source yet | No: find one, soften, or cut |
| unsupported | No source backs it | No: cut or rewrite |
| contradicted | A source says otherwise | No: correct it |

Analogies, labeled simplifications and clearly marked opinions are not checkable claims.

Red flags that mean "go check": "I'm fairly sure…", "if I recall…", "roughly…" attached to a
specific number, a statistic without its source open, a URL you have not opened.

## Research notes in the outline

In the outline you show the user, include `Sources checked` (claim → source, date) and `Could not
verify`. This is what lets the user trust the lesson before it is built.
