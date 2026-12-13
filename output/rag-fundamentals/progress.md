# Progress: RAG fundamentals
Level at start: has called LLM APIs, used a vector database, heard of embeddings; knows Next.js App Router well. Started: 2026-12-13. Sources last refreshed: 2026-12-13 (pgvector 1.0.0, AI SDK 7.1, Voyage 4, Claude 5.5 family)

## Concepts
| # | Concept | Needs | Status | Score | Lesson | Last reviewed | Next review |
|---|---|---|---|---|---|---|---|
| 1 | What RAG is: retrieve, augment, generate; vs fine-tuning and long context | - | in-progress | - | 0001-what-rag-is.html | - | - |
| 2 | Tokens: tokenizers, context windows, cost | 1 | not-started | - | 0002-tokens.html | - | - |
| 3 | Embeddings: vectors, cosine similarity, models | 2 | not-started | - | 0003-embeddings.html | - | - |
| 4 | Chunking: size, overlap, structure, contextual retrieval | 2, 3 | not-started | - | 0004-chunking.html | - | - |
| 5 | Indexing: ingestion pipeline, ANN, HNSW, IVF, pgvector | 3, 4 | not-started | - | 0005-indexing.html | - | - |
| 6 | Retrieval: top-k, BM25, hybrid + RRF, filters, query rewriting | 5 | not-started | - | 0006-retrieval.html | - | - |
| 7 | Reranking and building the prompt | 6 | not-started | - | 0007-reranking-and-prompt.html | - | - |
| 8 | Evaluating RAG: retrieval and answer metrics | 7 | not-started | - | 0008-evaluating-rag.html | - | - |
| 9 | Build RAG in Next.js (AI SDK 7, pgvector, Voyage, Claude) | 6, 7, 8 | not-started | - | 0009-build-in-nextjs.html | - | - |
| 10 | Where RAG stands now (Dec 2026) | 8, 9 | not-started | - | 0010-where-rag-stands.html | - | - |

Status: not-started | in-progress | mastered | skipped (already known)
Review intervals: 1, 3, 7, 16, 35 days. Correct recall → next interval. Miss → back to 1 day.

## Misconceptions
| Concept | Belief | Root cause | Status | Counter-example used |
|---|---|---|---|---|

## Log
- 2026-12-13 Course planned (10 concepts). Mission: build a RAG app, understand it deeply, talk about it at work. Learner chose Voyage AI embeddings for the build lesson and to build all lessons at once.
- 2026-12-13 All 10 lessons built (5 parallel builders), independently reviewed against primary sources (71 findings: 69 fixed, 2 kept with evidence), human-clarity text pass, browser-checked at 1290/420px, light+dark contrast pass. Cheat sheet and roadmap done. Lesson 9 uses Voyage REST (ai.mongodb.com) + pgvector 1.0 + AI SDK 7 + claude-sonnet-5-5.
