// Single source of truth for the course: the lesson sidebar and roadmap.html both read this.
// status: not-started | in-progress | mastered     file: null until the lesson exists
window.COURSE = {
  title: "MCP with Next.js and authentication",
  roadmap: "roadmap.html",
  cheatsheet: "reference/cheatsheet.html",
  home: "../../index.html",
  lessons: [
    { n: 1, t: "What MCP is", file: "0001-what-mcp-is.html", status: "in-progress" },
    { n: 2, t: "On the wire", file: "0002-on-the-wire.html", status: "not-started" },
    { n: 3, t: "Build it in Next.js", file: "0003-build-in-nextjs.html", status: "not-started" },
    { n: 4, t: "OAuth 2.1 in plain words", file: "0004-oauth-plain-words.html", status: "not-started" },
    { n: 5, t: "The discovery dance", file: "0005-discovery-dance.html", status: "not-started" },
    { n: 6, t: "Getting the token", file: "0006-getting-the-token.html", status: "not-started" },
    { n: 7, t: "Handling auth in Next.js", file: "0007-auth-in-nextjs.html", status: "not-started" },
    { n: 8, t: "Security traps", file: "0008-security-traps.html", status: "not-started" },
    { n: 9, t: "Ship it + state of MCP", file: "0009-ship-it.html", status: "not-started" }
  ]
};
