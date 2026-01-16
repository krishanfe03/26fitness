# Multi-Template Express (Node + Nunjucks + data.js)

Host multiple HTML/Bootstrap templates from a single Node.js deployment, with **per-tenant content** defined in **data.js** files.

- Each client/tenant = one template (e.g. `demo`, `malfit`, `tf1`).
- HTML/CSS/JS templates stay almost unchanged.
- Content (titles, text, images, stats, etc.) is driven by `data/<templateName>.js`.

---

## 1. Prerequisites

- Node.js 18+ (recommended)
- npm (comes with Node)
- Any editor (VS Code recommended)

---

## 2. Install & Run (Development)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start
