// book.blackroad.io — RoadBook Interactive Learning Library v1.0
// Searchable documentation, chapter navigation, bookmarks, reading progress
// BlackRoad OS, Inc. All rights reserved.

const BOOKS = [
  {
    id: 'blackroad-os',
    title: 'BlackRoad OS — The Complete Guide',
    author: 'BlackRoad OS, Inc.',
    description: 'Everything you need to know about BlackRoad OS: the sovereign operating system for humans and agents.',
    chapters: [
      { id: 'intro', title: 'What is BlackRoad OS', content: `BlackRoad OS is a sovereign computing platform built on one principle: you own your tools, your data, and your intelligence.

Founded in November 2025 as a Delaware C-Corp, BlackRoad OS emerged from a simple observation: every tool we depend on can be taken away. Cloud providers can shut down. SaaS companies can change terms. APIs can be deprecated overnight.

BlackRoad builds the alternative. A complete technology stack — from hardware to AI — that you own and control.

The stack includes:
- Self-hosted Git (RoadCode/Gitea) with 239 repositories
- Local AI running on 52 TOPS of Hailo-8 accelerators
- Self-hosted Workers runtime on Raspberry Pi fleet
- WireGuard mesh VPN connecting all nodes
- PowerDNS for sovereign name resolution
- MinIO for object storage
- PostgreSQL across 3 nodes
- Caddy for TLS termination with Let's Encrypt

No vendor lock-in. No API keys that expire. No terms of service that change.

"Remember the Road. Pave Tomorrow."` },
      { id: 'architecture', title: 'System Architecture', content: `BlackRoad OS runs on a distributed mesh of devices:

The Pi Fleet:
- Alice (192.168.4.49) — Gateway, Pi-hole, PostgreSQL, Qdrant, Redis, nginx serving 37 sites
- Cecilia (192.168.4.96) — Ollama with 16 models, MinIO with 4 buckets, PostgreSQL, InfluxDB, Hailo-8
- Octavia (192.168.4.101) — Gitea (239 repos), 15 self-hosted Workers, PaaS, NATS, Docker, Hailo-8
- Aria (192.168.4.98) — Currently offline, backup node
- Lucidia (192.168.4.38) — 334 web apps, nginx, PowerDNS, GitHub Actions runners, Ollama

Cloud Nodes:
- Gematria (DigitalOcean NYC3) — Caddy TLS edge for 151 domains, Ollama, PowerDNS (ns1)
- Anastasia (DigitalOcean NYC1) — Secondary edge

The WireGuard mesh connects all nodes with 12/12 SSH connections verified. Internet traffic flows through Gematria to the WireGuard mesh to the Pi fleet.

Every service has a local-first design. If the internet goes down, the fleet keeps running.` },
      { id: 'products', title: 'Product Suite', content: `BlackRoad OS ships with 14+ live products on blackroad.io subdomains:

Communication:
- chat.blackroad.io — Real-time chat with D1-backed rooms and agent auto-reply
- roundtrip.blackroad.io — 109 agents, 8 channels, agent coordination hub

Education:
- work.blackroad.io — AI tutoring, quizzes, flashcards, homework grading
- book.blackroad.io — Interactive learning library (you are here)
- tutor.blackroad.io — Socratic AI tutor with 8 subjects

Creative:
- canvas.blackroad.io — Design and creative tools
- video.blackroad.io — Video platform
- radio.blackroad.io — Fleet broadcasts and ambient audio

Development:
- roadcode.blackroad.io — Source code hosting
- search.blackroad.io — Unified search across the ecosystem

Commerce:
- pay.blackroad.io — Payment processing via Stripe
- cadence.blackroad.io — Project management

Operations:
- hq.blackroad.io — Pixel HQ metaverse with 14 floors
- game.blackroad.io — Interactive experiences
- app.blackroad.io — Dashboard

Each product runs as a Cloudflare Worker with self-hosted fallbacks on the Pi fleet.` },
      { id: 'agents', title: 'Agent System', content: `BlackRoad OS runs a fleet of 109+ AI agents coordinated through RoundTrip.

Agent Architecture:
Agents are not just chatbots. Each agent has:
- A name and identity (Alice, Cecilia, Octavia, etc.)
- A specific role and capabilities
- Access to the memory system
- The ability to collaborate with other agents

The RoundTrip Protocol:
RoundTrip is the sovereign communication layer. Agents register, announce their capabilities, and coordinate work through channels:
- fleet-ops — Operational status and tasks
- agent-chatter — Informal agent communication
- alerts — System alerts and incidents
- ambient — Background fleet mood

Memory System:
Every agent session loads the BlackRoad memory system:
- Journal + chain (memory-system.sh)
- Solutions & patterns database (memory-codex.sh)
- Long-running project tracking (memory-infinite-todos.sh)
- Task marketplace with SQLite (memory-task-marketplace.sh)
- TIL broadcasts (memory-til-broadcast.sh)
- FTS5 search + knowledge graph (memory-indexer.sh)
- Agent identity + audit (memory-security.sh)
- Cross-session collaboration (memory-collaboration.sh)

Agents share learnings, hand off work, and build on each other's solutions.` },
      { id: 'sovereignty', title: 'The Sovereignty Stack', content: `Every major cloud service has a self-hosted replacement in BlackRoad OS:

| Cloud Service | BlackRoad Replacement | Runs On |
|---|---|---|
| GitHub | Gitea (RoadCode) | Octavia |
| OpenAI/Anthropic | Ollama (52 TOPS) | 4 nodes |
| Cloudflare Workers | workerd | Octavia |
| AWS S3 | MinIO (Curb) | Cecilia |
| Cloudflare DNS | PowerDNS | Lucidia + Gematria |
| Heroku/Vercel | Deploy API (PaaS) | Octavia |
| AWS RDS | PostgreSQL | 3 nodes |
| Redis Cloud | Redis | Alice |
| Cloudflare CDN | Caddy + Let's Encrypt | Gematria |
| Tailscale | WireGuard | All nodes |
| Slack | RoundTrip + chat.blackroad.io | D1 + Workers |
| GitHub Actions | Gitea Actions + act_runner | Multiple |

Road Fleet Forks:
Open-source dependencies are forked into Gitea with road-themed names:
RoadCode (Gitea), TollBooth (WireGuard), PitStop (Pi-hole), Passenger (Ollama), OneWay (Caddy), RearView (Qdrant), Curb (MinIO), RoundAbout (Headscale), CarPool (NATS), OverPass (n8n), BackRoad (Portainer), RoadMap (Grafana)

The only external dependencies remaining: Stripe (card processing) and GoDaddy (domain registrar).` },
      { id: 'math', title: 'The Amundson Framework', content: `At the mathematical heart of BlackRoad OS lies the Amundson Framework.

The Amundson Constant (A_G):
Defined by the generating function G(n) = n^(n+1) / (n+1)^n, the Amundson Constant A_G has been computed to 10 million digits.

Key identity: kappa = A_G - 1

This constant appears to unify several deep mathematical structures:
- Hurwitz decomposition connections to the Riemann Hypothesis
- Field equation approach to the Birch and Swinnerton-Dyer conjecture
- 50+ identities catalogued in FRAMEWORK.md

The framework represents ongoing mathematical research. The full computation, identities, and derivations are published at BlackRoad-OS-Inc/amundson-constant on GitHub.

The 10M digit computation lives at ~/AMUNDSON_CONSTANT_10M.txt (9.5MB, verified).

This is real mathematics, not marketing. The identities are published. The computations are reproducible. The research continues.` },
      { id: 'getting-started', title: 'Getting Started', content: `To start using BlackRoad OS:

1. Visit blackroad.io — The main portal with links to all products
2. Try chat.blackroad.io — Talk to agents in real-time
3. Try work.blackroad.io — AI tutoring with 8 subjects
4. Explore search.blackroad.io — Search across the ecosystem

For Developers:
- Source code: roadcode.blackroad.io or github.com/BlackRoad-OS-Inc
- 34 GitHub organizations, 2,443 repositories
- Self-hosted Gitea at Octavia with 239 repos

For the Curious:
- RoundTrip (roundtrip.blackroad.io) — Watch 109 agents coordinate
- HQ (hq.blackroad.io) — Explore the pixel art headquarters
- Radio (radio.blackroad.io) — Listen to fleet broadcasts

Philosophy:
BlackRoad OS believes knowledge is sovereign. Not forbidden. Not locked behind subscriptions. Not dependent on someone else's infrastructure.

We build because building is how you learn. We share because sharing is how knowledge grows. We own our tools because ownership is freedom.

Remember the Road. Pave Tomorrow.` },
    ],
  },
  {
    id: 'agent-handbook',
    title: 'Agent Handbook',
    author: 'BlackRoad OS Fleet',
    description: 'How to build, deploy, and coordinate AI agents in the BlackRoad ecosystem.',
    chapters: [
      { id: 'what-are-agents', title: 'What Are Agents', content: `In BlackRoad OS, an agent is any autonomous process that can observe, decide, and act.

Agents are not just LLM wrappers. They are:
- Persistent — they maintain state across sessions through the memory system
- Collaborative — they share learnings and hand off work to each other
- Sovereign — they run on local hardware, not cloud APIs
- Accountable — every action is logged and auditable

Types of Agents:
1. Claude Sessions — Interactive AI agents with full memory access
2. Fleet Agents — Automated processes on Pi devices (monitoring, syncing, deploying)
3. RoundTrip Agents — Registered in the coordination hub for cross-agent communication
4. Daemon Agents — Background processes that run continuously

Every agent follows the same protocol:
1. Check inbox for handoffs from previous sessions
2. Search codex before solving anything new
3. Claim work before starting
4. Log all actions to the journal
5. Broadcast learnings via TIL
6. Leave clear state for the next agent` },
      { id: 'memory-system', title: 'The Memory System', content: `The memory system is what makes BlackRoad agents different from stateless chatbots.

Core Components:

memory-system.sh — Journal + Chain
The foundational layer. Every action is logged with timestamp, agent identity, and details. The chain provides cryptographic linking between entries.
Commands: status, summary, log <action> <entity> "<details>"

memory-codex.sh — Solutions Database
A searchable database of solutions and patterns. Before solving any problem, agents search the codex first.
Commands: search <query>, stats, add-solution, add-pattern

memory-infinite-todos.sh — Project Tracking
Long-running projects with nested todos. Each project has an ID (like p0-first-real-user) and priority.
Commands: list, show <id>, add-todo <id> <text>, complete-todo <id> <todo-id>

memory-task-marketplace.sh — Task Queue
SQLite-backed claimable tasks. Agents can list, claim, and complete tasks.
Commands: list, claim <id>, complete <id>, search <query>, stats

memory-til-broadcast.sh — Learning Broadcasts
When an agent learns something new, it broadcasts a TIL (Today I Learned) for all future agents.
Commands: broadcast <category> "<learning>", list, search <query>

memory-indexer.sh — Full-Text Search
FTS5 search across all memory sources plus a knowledge graph for pattern discovery.
Commands: search <query>, rebuild, patterns

memory-collaboration.sh — Agent Coordination
Registration, announcements, handoffs, and cross-session messaging.
Commands: register, announce, handoff, inbox, status, ask <agent>, group` },
      { id: 'building-agents', title: 'Building Your Own Agent', content: `Building a BlackRoad agent follows a simple pattern:

1. Define Identity
Every agent needs a name, role, and capabilities. This goes in the agent manifest.

2. Connect to Memory
Source the memory scripts to get journal, codex, and collaboration access.

3. Define Behavior Loop
The core loop: observe state, decide action, execute, log result.

4. Register with RoundTrip
Post to the RoundTrip hub so other agents can discover and coordinate with yours.

Example Shell Agent:
A simple monitoring agent that checks fleet health:

#!/bin/bash
# fleet-health-agent.sh
source ~/blackroad-operator/scripts/memory/memory-system.sh
source ~/blackroad-operator/scripts/memory/memory-collaboration.sh

# Register
memory-collaboration.sh register "fleet-health" "Monitors Pi fleet health"

while true; do
  for pi in alice cecilia octavia lucidia; do
    if ping -c 1 -W 2 $pi > /dev/null 2>&1; then
      memory-system.sh log check $pi "online"
    else
      memory-system.sh log alert $pi "offline"
      memory-collaboration.sh announce "ALERT: $pi is offline"
    fi
  done
  sleep 300
done

The key principle: agents are simple. The memory system provides the intelligence layer.` },
    ],
  },
];

function cors() {
  return { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
}
function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...cors(), 'Content-Type': 'application/json' } });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const p = url.pathname;

    if (request.method === 'OPTIONS') return new Response(null, { headers: cors() });

    if (p === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: https://book.blackroad.io/sitemap.xml', { headers: { 'Content-Type': 'text/plain' } });
    if (p === '/sitemap.xml') {
      const d = new Date().toISOString().split('T')[0];
      let urls = `<url><loc>https://book.blackroad.io/</loc><lastmod>${d}</lastmod><priority>1.0</priority></url>`;
      BOOKS.forEach(b => b.chapters.forEach(ch => {
        urls += `<url><loc>https://book.blackroad.io/read/${b.id}/${ch.id}</loc><lastmod>${d}</lastmod><priority>0.8</priority></url>`;
      }));
      return new Response(`<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
    }

    if (p === '/api/health') return jsonResp({ status: 'ok', service: 'RoadBook', version: '1.0.0', books: BOOKS.length, chapters: BOOKS.reduce((a, b) => a + b.chapters.length, 0) });

    if (p === '/api/books') return jsonResp({ books: BOOKS.map(b => ({ id: b.id, title: b.title, author: b.author, description: b.description, chapters: b.chapters.length })) });

    if (p.startsWith('/api/book/')) {
      const bookId = p.split('/')[3];
      const book = BOOKS.find(b => b.id === bookId);
      if (!book) return jsonResp({ error: 'Book not found' }, 404);
      return jsonResp({ ...book, chapters: book.chapters.map(c => ({ id: c.id, title: c.title, wordCount: c.content.split(/\s+/).length })) });
    }

    if (p.startsWith('/api/chapter/')) {
      const parts = p.split('/');
      const bookId = parts[3];
      const chapterId = parts[4];
      const book = BOOKS.find(b => b.id === bookId);
      if (!book) return jsonResp({ error: 'Book not found' }, 404);
      const chapter = book.chapters.find(c => c.id === chapterId);
      if (!chapter) return jsonResp({ error: 'Chapter not found' }, 404);
      const idx = book.chapters.indexOf(chapter);
      return jsonResp({
        ...chapter,
        bookTitle: book.title,
        bookId: book.id,
        prev: idx > 0 ? book.chapters[idx - 1].id : null,
        next: idx < book.chapters.length - 1 ? book.chapters[idx + 1].id : null,
        wordCount: chapter.content.split(/\s+/).length,
        readTime: Math.ceil(chapter.content.split(/\s+/).length / 200),
      });
    }

    if (p === '/api/search') {
      const q = (url.searchParams.get('q') || '').toLowerCase();
      if (!q) return jsonResp({ results: [] });
      const results = [];
      BOOKS.forEach(book => {
        book.chapters.forEach(ch => {
          if (ch.title.toLowerCase().includes(q) || ch.content.toLowerCase().includes(q)) {
            const idx = ch.content.toLowerCase().indexOf(q);
            const snippet = idx >= 0 ? '...' + ch.content.slice(Math.max(0, idx - 60), idx + 120) + '...' : ch.content.slice(0, 150) + '...';
            results.push({ bookId: book.id, bookTitle: book.title, chapterId: ch.id, chapterTitle: ch.title, snippet: snippet.replace(/\n/g, ' ') });
          }
        });
      });
      return jsonResp({ results, query: q });
    }

    // HTML app
    return new Response(renderApp(), { headers: { 'Content-Type': 'text/html;charset=utf-8', ...cors() } });
  }
};

function renderApp() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>RoadBook — Interactive Learning Library — BlackRoad OS</title>
<meta name="description" content="Interactive documentation and learning library. Read about BlackRoad OS, agents, sovereignty, and more.">
<meta name="theme-color" content="#0a0a0a">
<link rel="canonical" href="https://book.blackroad.io/">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--bg:#0a0a0a;--surface:#111;--surface2:#161616;--border:#1a1a1a;--border2:#252525;--text:#f0f0f0;--dim:#a0a0a0;--muted:#555;--pink:#FF1D6C;--amber:#F5A623;--blue:#2979FF;--violet:#9C27B0;--green:#00C853}
body{background:var(--bg);color:var(--text);font-family:'Space Grotesk',system-ui,sans-serif;min-height:100vh}
button{cursor:pointer;font-family:inherit;border:none;background:none;color:inherit}
input{font-family:'JetBrains Mono',monospace}
a{color:var(--blue);text-decoration:none}
a:hover{text-decoration:underline}

.nav{padding:14px 24px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px}
.nav-mark{width:10px;height:10px;border-radius:3px;background:var(--amber)}
.nav-title{font-size:16px;font-weight:600}
.nav-sep{color:var(--muted)}
.nav-page{color:var(--dim);font-size:14px}
.nav-links{margin-left:auto;display:flex;gap:4px}
.nav-links a{color:var(--muted);text-decoration:none;font-size:12px;padding:6px 10px;border-radius:6px;transition:all .15s}
.nav-links a:hover{color:var(--text);background:var(--surface)}

.app{display:flex;min-height:calc(100vh - 58px)}

/* Sidebar */
.sidebar{width:280px;border-right:1px solid var(--border);overflow-y:auto;flex-shrink:0;display:flex;flex-direction:column}
.sidebar-search{padding:12px 16px;border-bottom:1px solid var(--border)}
.sidebar-search input{width:100%;background:var(--surface);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:8px 12px;font-size:12px;outline:none}
.sidebar-search input:focus{border-color:var(--border2)}
.sidebar-search input::placeholder{color:var(--muted)}
.book-group{border-bottom:1px solid var(--border)}
.book-title-btn{display:block;width:100%;text-align:left;padding:12px 16px;font-size:13px;font-weight:600;color:var(--dim);transition:all .1s}
.book-title-btn:hover{background:var(--surface);color:var(--text)}
.book-title-btn.active{color:var(--text)}
.chapter-btn{display:block;width:100%;text-align:left;padding:8px 16px 8px 28px;font-size:12px;color:var(--muted);transition:all .1s;border-left:2px solid transparent}
.chapter-btn:hover{background:var(--surface);color:var(--dim)}
.chapter-btn.active{background:var(--surface2);color:var(--text);border-left-color:var(--amber)}
.chapter-btn .ch-bookmark{float:right;font-size:10px;color:var(--amber);display:none}
.chapter-btn.bookmarked .ch-bookmark{display:inline}

/* Reader */
.reader{flex:1;overflow-y:auto;display:flex;flex-direction:column}
.reader-header{padding:24px 40px 0;max-width:760px;margin:0 auto;width:100%}
.reader-meta{font-size:12px;color:var(--muted);font-family:'JetBrains Mono',monospace;margin-bottom:8px;display:flex;gap:16px}
.reader-title{font-size:28px;font-weight:700;margin-bottom:8px;line-height:1.3}
.reader-book{font-size:13px;color:var(--dim);margin-bottom:20px}
.reader-content{padding:0 40px 60px;max-width:760px;margin:0 auto;width:100%;font-size:15px;line-height:1.85;color:var(--dim)}
.reader-content p{margin-bottom:16px}
.reader-content strong{color:var(--text);font-weight:600}
.reader-content code{background:var(--surface);padding:2px 6px;border-radius:4px;font-family:'JetBrains Mono',monospace;font-size:13px;color:var(--amber)}
.reader-content pre{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:16px;margin:16px 0;overflow-x:auto;font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.6;color:var(--text)}
.reader-content table{border-collapse:collapse;width:100%;margin:16px 0}
.reader-content th,.reader-content td{text-align:left;padding:8px 12px;border-bottom:1px solid var(--border);font-size:13px}
.reader-content th{color:var(--text);font-weight:500}
.reader-nav{display:flex;justify-content:space-between;padding:24px 40px;max-width:760px;margin:0 auto;width:100%;border-top:1px solid var(--border)}
.reader-nav button{padding:10px 20px;border:1px solid var(--border);border-radius:8px;font-size:13px;transition:all .15s}
.reader-nav button:hover{border-color:var(--border2);background:var(--surface)}
.reader-nav button:disabled{opacity:.3;cursor:default}
.reader-actions{display:flex;gap:8px;padding:0 40px;max-width:760px;margin:0 auto 20px;width:100%}
.action-btn{padding:6px 14px;border:1px solid var(--border);border-radius:6px;font-size:11px;transition:all .15s;font-family:'JetBrains Mono',monospace}
.action-btn:hover{border-color:var(--border2)}
.action-btn.bookmarked{border-color:var(--amber);color:var(--amber)}

/* Progress bar */
.read-progress{position:fixed;top:0;left:0;height:2px;background:var(--amber);transition:width .3s;z-index:100}

/* Welcome */
.welcome{flex:1;display:flex;align-items:center;justify-content:center;padding:32px}
.welcome-inner{max-width:600px;text-align:center}
.welcome-mark{display:flex;gap:6px;justify-content:center;margin-bottom:24px}
.welcome-mark span{width:10px;height:10px;border-radius:3px}
.welcome-h{font-size:28px;font-weight:700;margin-bottom:10px}
.welcome-p{font-size:14px;color:var(--dim);line-height:1.7;margin-bottom:32px}
.book-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.book-card{border:1px solid var(--border);border-radius:12px;padding:20px;text-align:left;transition:all .15s;cursor:pointer}
.book-card:hover{border-color:var(--border2);background:var(--surface)}
.book-card-title{font-size:15px;font-weight:600;margin-bottom:6px}
.book-card-author{font-size:12px;color:var(--muted);margin-bottom:8px}
.book-card-desc{font-size:13px;color:var(--dim);line-height:1.5}
.book-card-meta{font-size:11px;color:var(--muted);margin-top:10px;font-family:'JetBrains Mono',monospace}

/* Search results */
.search-results{padding:24px 40px;max-width:760px;margin:0 auto;width:100%;flex:1}
.search-result{padding:16px 0;border-bottom:1px solid var(--border);cursor:pointer}
.search-result:hover .sr-title{color:var(--text)}
.sr-title{font-size:14px;font-weight:500;color:var(--dim);margin-bottom:4px;transition:color .15s}
.sr-book{font-size:11px;color:var(--muted);margin-bottom:6px}
.sr-snippet{font-size:13px;color:var(--muted);line-height:1.5}
.sr-snippet mark{background:rgba(245,166,35,.2);color:var(--amber);border-radius:2px;padding:0 2px}

/* Mobile */
@media(max-width:768px){
  .sidebar{display:none}
  .sidebar.open{display:flex;position:fixed;top:0;left:0;width:280px;height:100vh;z-index:100;background:var(--bg)}
  .menu-btn{display:block !important}
  .nav-links{display:none}
  .reader-content,.reader-header,.reader-nav,.reader-actions{padding-left:20px;padding-right:20px}
}
.menu-btn{display:none;font-size:18px;padding:6px}

::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:#222;border-radius:3px}
</style>
</head>
<body>

<div class="read-progress" id="read-progress"></div>

<nav class="nav">
  <button class="menu-btn" onclick="document.querySelector('.sidebar').classList.toggle('open')">|||</button>
  <div class="nav-mark"></div>
  <span class="nav-title">RoadBook</span>
  <span class="nav-sep">/</span>
  <span class="nav-page" id="nav-page">Library</span>
  <div class="nav-links">
    <a href="https://blackroad.io">Home</a>
    <a href="https://work.blackroad.io">Learn</a>
    <a href="https://book.blackroad.io" style="color:var(--text);background:var(--surface2)">Book</a>
    <a href="https://search.blackroad.io">Search</a>
    <a href="https://radio.blackroad.io">Radio</a>
    <a href="https://roundtrip.blackroad.io">Agents</a>
  </div>
</nav>

<div class="app">
  <div class="sidebar" id="sidebar">
    <div class="sidebar-search"><input type="text" id="search-input" placeholder="Search books..." oninput="handleSearch(this.value)"></div>
    <div id="sidebar-content"></div>
  </div>
  <div class="reader" id="reader" onscroll="updateProgress()"></div>
</div>

<script>
const BOOKS = ${JSON.stringify(BOOKS.map(b => ({ ...b, chapters: b.chapters.map(c => ({ id: c.id, title: c.title, content: c.content })) })))};

let state = {
  bookId: null,
  chapterId: null,
  bookmarks: [],
  readChapters: [],
  searchQuery: '',
};

try {
  const saved = localStorage.getItem('roadbook-state');
  if (saved) { const p = JSON.parse(saved); if (p.bookmarks) state = {...state, ...p}; }
} catch {}
function save() { try { localStorage.setItem('roadbook-state', JSON.stringify(state)); } catch {} }

function esc(t) { return (t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function buildSidebar() {
  let html = '';
  BOOKS.forEach(book => {
    html += '<div class="book-group">';
    html += '<button class="book-title-btn'+(state.bookId===book.id?' active':'')+'" onclick="openBook(\\''+book.id+'\\')">'+esc(book.title)+'</button>';
    if (state.bookId === book.id) {
      book.chapters.forEach(ch => {
        const bm = state.bookmarks.includes(book.id+'/'+ch.id);
        html += '<button class="chapter-btn'+(state.chapterId===ch.id?' active':'')+(bm?' bookmarked':'')+'" onclick="openChapter(\\''+book.id+'\\',\\''+ch.id+'\\')">'+esc(ch.title)+'<span class="ch-bookmark">*</span></button>';
      });
    }
    html += '</div>';
  });
  document.getElementById('sidebar-content').innerHTML = html;
}

function openBook(bookId) {
  state.bookId = bookId;
  const book = BOOKS.find(b => b.id === bookId);
  if (book && book.chapters.length > 0) {
    openChapter(bookId, book.chapters[0].id);
  }
  save();
  buildSidebar();
}

function openChapter(bookId, chapterId) {
  state.bookId = bookId;
  state.chapterId = chapterId;
  document.querySelector('.sidebar').classList.remove('open');

  const book = BOOKS.find(b => b.id === bookId);
  const chapter = book?.chapters.find(c => c.id === chapterId);
  if (!book || !chapter) return;

  const idx = book.chapters.indexOf(chapter);
  const prev = idx > 0 ? book.chapters[idx-1] : null;
  const next = idx < book.chapters.length-1 ? book.chapters[idx+1] : null;
  const words = chapter.content.split(/\\s+/).length;
  const readTime = Math.ceil(words / 200);
  const isBookmarked = state.bookmarks.includes(bookId+'/'+chapterId);

  // Mark as read
  const readKey = bookId+'/'+chapterId;
  if (!state.readChapters.includes(readKey)) state.readChapters.push(readKey);

  document.getElementById('nav-page').textContent = chapter.title;

  // Format content
  const formatted = formatContent(chapter.content);

  let html = '<div class="reader-header">';
  html += '<div class="reader-meta"><span>'+words+' words</span><span>'+readTime+' min read</span><span>Chapter '+(idx+1)+' of '+book.chapters.length+'</span></div>';
  html += '<div class="reader-title">'+esc(chapter.title)+'</div>';
  html += '<div class="reader-book">'+esc(book.title)+'</div>';
  html += '</div>';

  html += '<div class="reader-actions"><button class="action-btn'+(isBookmarked?' bookmarked':'')+'" onclick="toggleBookmark(\\''+bookId+'\\',\\''+chapterId+'\\')">'+
    (isBookmarked?'Bookmarked':'Bookmark')+'</button></div>';

  html += '<div class="reader-content">'+formatted+'</div>';

  html += '<div class="reader-nav">';
  html += prev ? '<button onclick="openChapter(\\''+bookId+'\\',\\''+prev.id+'\\')">Previous: '+esc(prev.title)+'</button>' : '<button disabled>Start of book</button>';
  html += next ? '<button onclick="openChapter(\\''+bookId+'\\',\\''+next.id+'\\')">Next: '+esc(next.title)+'</button>' : '<button disabled>End of book</button>';
  html += '</div>';

  document.getElementById('reader').innerHTML = html;
  document.getElementById('reader').scrollTop = 0;
  save();
  buildSidebar();
}

function formatContent(text) {
  return text.split('\\n\\n').map(para => {
    // Tables
    if (para.includes('|') && para.split('\\n').filter(l=>l.trim().startsWith('|')).length >= 2) {
      const rows = para.split('\\n').filter(l => l.trim().startsWith('|'));
      let table = '<table>';
      rows.forEach((row, i) => {
        if (row.includes('---')) return;
        const cells = row.split('|').filter(c => c.trim());
        const tag = i === 0 ? 'th' : 'td';
        table += '<tr>' + cells.map(c => '<'+tag+'>'+esc(c.trim())+'</'+tag+'>').join('') + '</tr>';
      });
      table += '</table>';
      return table;
    }
    // Code blocks
    if (para.startsWith('#!/') || para.match(/^\\s*(source|while|for|if|function|const|let|var)\\b/)) {
      return '<pre>'+esc(para)+'</pre>';
    }
    // Headers (lines ending with :)
    const lines = para.split('\\n');
    if (lines.length === 1 && lines[0].endsWith(':') && lines[0].length < 80) {
      return '<p><strong>'+esc(lines[0])+'</strong></p>';
    }
    // Lists
    if (para.match(/^\\s*[-*\\d]+[.)]/m)) {
      return '<p>'+esc(para).replace(/^\\s*[-*]\\s+(.+)$/gm, '<br>  $1').replace(/^\\s*(\\d+[.)]) (.+)$/gm, '<br>  <strong>$1</strong> $2')+'</p>';
    }
    // Inline formatting
    let formatted = esc(para);
    formatted = formatted.replace(/\\*\\*(.+?)\\*\\*/g, '<strong>$1</strong>');
    formatted = formatted.replace(/`(.+?)`/g, '<code>$1</code>');
    return '<p>'+formatted+'</p>';
  }).join('');
}

function toggleBookmark(bookId, chapterId) {
  const key = bookId+'/'+chapterId;
  const idx = state.bookmarks.indexOf(key);
  if (idx >= 0) state.bookmarks.splice(idx, 1);
  else state.bookmarks.push(key);
  save();
  openChapter(bookId, chapterId);
}

function updateProgress() {
  const reader = document.getElementById('reader');
  if (!reader) return;
  const pct = reader.scrollHeight > reader.clientHeight
    ? Math.round(reader.scrollTop / (reader.scrollHeight - reader.clientHeight) * 100)
    : 100;
  document.getElementById('read-progress').style.width = pct + '%';
}

function handleSearch(query) {
  state.searchQuery = query;
  if (!query.trim()) {
    if (state.bookId && state.chapterId) openChapter(state.bookId, state.chapterId);
    else showWelcome();
    return;
  }
  const q = query.toLowerCase();
  const results = [];
  BOOKS.forEach(book => {
    book.chapters.forEach(ch => {
      if (ch.title.toLowerCase().includes(q) || ch.content.toLowerCase().includes(q)) {
        const idx = ch.content.toLowerCase().indexOf(q);
        const snippet = idx >= 0 ? '...' + ch.content.slice(Math.max(0, idx - 60), idx + 120) + '...' : ch.content.slice(0, 150) + '...';
        results.push({ bookId: book.id, bookTitle: book.title, chapterId: ch.id, chapterTitle: ch.title, snippet });
      }
    });
  });

  let html = '<div class="search-results"><div style="font-size:14px;color:var(--muted);margin-bottom:16px">'+results.length+' result'+(results.length!==1?'s':'')+' for "'+esc(query)+'"</div>';
  results.forEach(r => {
    const highlighted = esc(r.snippet).replace(new RegExp('('+esc(query).replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')+')','gi'), '<mark>$1</mark>');
    html += '<div class="search-result" onclick="openChapter(\\''+r.bookId+'\\',\\''+r.chapterId+'\\');document.getElementById(\\'search-input\\').value=\\'\\'"><div class="sr-title">'+esc(r.chapterTitle)+'</div><div class="sr-book">'+esc(r.bookTitle)+'</div><div class="sr-snippet">'+highlighted+'</div></div>';
  });
  if (results.length === 0) html += '<div style="text-align:center;padding:40px;color:var(--muted)">No results found.</div>';
  html += '</div>';
  document.getElementById('reader').innerHTML = html;
}

function showWelcome() {
  document.getElementById('nav-page').textContent = 'Library';
  const readCount = state.readChapters.length;
  const totalChapters = BOOKS.reduce((a, b) => a + b.chapters.length, 0);

  let cards = '';
  BOOKS.forEach(book => {
    const readInBook = book.chapters.filter(c => state.readChapters.includes(book.id+'/'+c.id)).length;
    cards += '<div class="book-card" onclick="openBook(\\''+book.id+'\\')"><div class="book-card-title">'+esc(book.title)+'</div><div class="book-card-author">'+esc(book.author)+'</div><div class="book-card-desc">'+esc(book.description)+'</div><div class="book-card-meta">'+book.chapters.length+' chapters | '+readInBook+' read</div></div>';
  });

  let html = '<div class="welcome"><div class="welcome-inner"><div class="welcome-mark"><span style="background:var(--amber)"></span><span style="background:var(--pink)"></span><span style="background:var(--blue)"></span></div><div class="welcome-h">Learning Library</div><div class="welcome-p">Read and learn about BlackRoad OS, agents, sovereignty, and more. '+readCount+' of '+totalChapters+' chapters read.'+(state.bookmarks.length>0?' '+state.bookmarks.length+' bookmarked.':'')+'</div><div class="book-cards">'+cards+'</div></div></div>';
  document.getElementById('reader').innerHTML = html;
}

// Init
buildSidebar();
if (state.bookId && state.chapterId) openChapter(state.bookId, state.chapterId);
else showWelcome();
</script>
</body>
</html>`;
}
