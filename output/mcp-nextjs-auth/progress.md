# Progress: MCP with Next.js and authentication
Level at start: knows Next.js App Router well; has used MCP servers as a user; new to building servers and to OAuth. Started: 2026-12-13. Sources last refreshed: 2026-12-13 (MCP spec 2026-07-28, mcp-handler 2.x)

## Concepts
| # | Concept | Needs | Status | Score | Lesson | Last reviewed | Next review |
|---|---|---|---|---|---|---|---|
| 1 | What MCP is: host, client, server, tools | - | in-progress | - | 0001-what-mcp-is.html | - | - |
| 2 | On the wire: JSON-RPC, stdio vs Streamable HTTP, stateless 2026 core | 1 | not-started | - | 0002-on-the-wire.html | - | - |
| 3 | Build it in Next.js with mcp-handler | 2 | not-started | - | 0003-build-in-nextjs.html | - | - |
| 4 | OAuth 2.1 in plain words: who's who, tokens, scopes | 1 | not-started | - | 0004-oauth-plain-words.html | - | - |
| 5 | The discovery dance: 401 → metadata → which login server | 3, 4 | not-started | - | 0005-discovery-dance.html | - | - |
| 6 | Getting the token: registration (CIMD), PKCE, resource, iss | 5 | not-started | - | 0006-getting-the-token.html | - | - |
| 7 | Handling auth in Next.js: withMcpAuth, verifyToken, scopes | 3, 6 | not-started | - | 0007-auth-in-nextjs.html | - | - |
| 8 | Security traps: token passthrough, confused deputy, Origin, SSRF | 7 | not-started | - | 0008-security-traps.html | - | - |
| 9 | Ship it + where MCP stands now (Dec 2026) | 7, 8 | not-started | - | 0009-ship-it.html | - | - |

Status: not-started | in-progress | mastered | skipped (already known)
Review intervals: 1, 3, 7, 16, 35 days. Correct recall → next interval. Miss → back to 1 day.

## Misconceptions
| Concept | Belief | Root cause | Status | Counter-example used |
|---|---|---|---|---|

## Log
- 2026-12-13 Course planned. Mission set: ship a remote MCP server + understand deeply.
- 2026-12-13 Lesson 1 built (0001-what-mcp-is.html). Learner asked for a lesson sidebar: added via shared course.js; also added to the teach template.
- 2026-12-13 Learner chose to build all lessons at once. Lessons 2–9 built (parallel builders), each independently reviewed against primary sources and fixed; browser-tested. Cheat sheet covers all 9. Lesson 3 uses app/api/mcp; lessons 7–9 use app/mcp (note added in lesson 3).
