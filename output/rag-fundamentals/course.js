// Single source of truth for the course sidebar and roadmap. Update status as lessons are mastered.
window.COURSE = {
  title: "RAG fundamentals",
  roadmap: "roadmap.html",
  cheatsheet: "reference/cheatsheet.html",
  home: "../../index.html",
  lessons: [
    { n: 1,  t: "What RAG is",            file: "0001-what-rag-is.html",          status: "in-progress" },
    { n: 2,  t: "Tokens",                 file: "0002-tokens.html",               status: "not-started" },
    { n: 3,  t: "Embeddings",             file: "0003-embeddings.html",           status: "not-started" },
    { n: 4,  t: "Chunking",               file: "0004-chunking.html",             status: "not-started" },
    { n: 5,  t: "Indexing",               file: "0005-indexing.html",             status: "not-started" },
    { n: 6,  t: "Retrieval",              file: "0006-retrieval.html",            status: "not-started" },
    { n: 7,  t: "Reranking + the prompt", file: "0007-reranking-and-prompt.html", status: "not-started" },
    { n: 8,  t: "Evaluating RAG",         file: "0008-evaluating-rag.html",       status: "not-started" },
    { n: 9,  t: "Build it in Next.js",    file: "0009-build-in-nextjs.html",      status: "not-started" },
    { n: 10, t: "Where RAG stands now",   file: "0010-where-rag-stands.html",     status: "not-started" }
  ]
};
