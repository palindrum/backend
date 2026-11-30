# Node.js + Express.js Master Course

**From Absolute Beginner → Industry-Ready Backend Engineer**

A complete, progressive A–Z curriculum for designing, building, securing, and deploying real-world Node.js + Express applications — culminating in a production-style eCommerce platform.

| Meta | Detail |
|------|--------|
| **Level** | Beginner → Advanced |
| **Stack focus** | Node.js, Express.js, REST APIs, MongoDB/PostgreSQL, Auth, Security, DevOps |
| **Format** | Modules → Lessons → Exercises → Assignments → Mini-projects → Capstone |
| **Outcome** | Independently design, develop, and deploy professional backend systems |
| **Capstone** | Full eCommerce platform (storefront + API + admin + payments) |

---

## Table of Contents

1. [How to Use This Course](#1-how-to-use-this-course)
2. [Learning Roadmap](#2-learning-roadmap)
3. [Environment Setup](#3-environment-setup)
4. [Phase 0 — Prerequisites & Mindset](#phase-0--prerequisites--mindset)
5. [Phase 1 — JavaScript Foundations for Backend](#phase-1--javascript-foundations-for-backend)
6. [Phase 2 — Node.js Core](#phase-2--nodejs-core)
7. [Phase 3 — Express.js Fundamentals](#phase-3--expressjs-fundamentals)
8. [Phase 4 — REST API Design](#phase-4--rest-api-design)
9. [Phase 5 — Databases](#phase-5--databases)
10. [Phase 6 — Authentication & Authorization](#phase-6--authentication--authorization)
11. [Phase 7 — Security Hardening](#phase-7--security-hardening)
12. [Phase 8 — Advanced Express & Architecture](#phase-8--advanced-express--architecture)
13. [Phase 9 — Testing](#phase-9--testing)
14. [Phase 10 — Performance & Scalability](#phase-10--performance--scalability)
15. [Phase 11 — DevOps & Deployment](#phase-11--devops--deployment)
16. [Phase 12 — Capstone: Production eCommerce Platform](#phase-12--capstone-production-ecommerce-platform)
17. [Career & Portfolio Guide](#17-career--portfolio-guide)
18. [Master Progress Tracker](#18-master-progress-tracker)
19. [Appendix](#19-appendix)

---

## 1. How to Use This Course

### 1.1 Learning rules

1. **Do not skip phases.** Each phase assumes mastery of the previous one.
2. **Code every example yourself.** Reading is not learning; typing and breaking things is.
3. **Complete every exercise** before moving on. Exercises marked ★ are mandatory.
4. **Finish every mini-project** — they are the bridge to professional work.
5. **Keep a learning journal** (`LEARNING_JOURNAL.md`) with: concept, what broke, how you fixed it, one insight.
6. **Use Git from Day 1.** One repo per mini-project; meaningful commits.

### 1.2 Suggested weekly rhythm

| Day | Focus |
|-----|--------|
| Mon–Tue | Read lessons + run examples |
| Wed–Thu | Exercises + assignment |
| Fri | Mini-project slice / review |
| Sat | Stretch: refactor, docs, tests |
| Sun | Rest or light review (checklist only) |

Beginners: ~1 phase per 1–2 weeks. Intermediate learners may move faster on early phases.

### 1.3 Folder structure for your work

```text
nodejs-mastery/
├── NODE_EXPRESS_MASTER_COURSE.md   # this file
├── LEARNING_JOURNAL.md
├── notes/
├── phase-01-js/
├── phase-02-node/
├── phase-03-express/
├── ...
├── mini-projects/
│   ├── 01-cli-task-manager/
│   ├── 02-notes-api/
│   ├── 03-blog-api/
│   ├── 04-auth-service/
│   └── 05-file-upload-service/
└── capstone-ecommerce/
    ├── backend/
    ├── frontend/
    ├── admin/
    └── docs/
```

### 1.4 Definition of “done” for a lesson

- [ ] You can explain the concept in plain language
- [ ] You ran the example and modified it
- [ ] You completed the ★ exercises
- [ ] You committed your code
- [ ] You logged one insight in your journal

---

## 2. Learning Roadmap

```text
Phase 0  Prerequisites & Mindset
   ↓
Phase 1  JavaScript for Backend (ES6+, async, modules)
   ↓
Phase 2  Node.js Core (runtime, modules, FS, HTTP, streams, events)
   ↓
Phase 3  Express.js Fundamentals (routing, middleware, errors)
   ↓
Phase 4  REST API Design (resources, status codes, validation, docs)
   ↓
Phase 5  Databases (MongoDB + Mongoose, PostgreSQL + Prisma/SQL)
   ↓
Phase 6  AuthN / AuthZ (JWT, sessions, RBAC, OAuth overview)
   ↓
Phase 7  Security (OWASP, hardening, secrets, abuse prevention)
   ↓
Phase 8  Architecture (layers, patterns, clean structure, queues)
   ↓
Phase 9  Testing (unit, integration, E2E, CI)
   ↓
Phase 10 Performance & Scalability (caching, clustering, observability)
   ↓
Phase 11 DevOps & Deployment (Docker, CI/CD, cloud, monitoring)
   ↓
Phase 12 Capstone eCommerce Platform (production-style full stack)
```

### Skill map

| Skill area | Phases | Capstone usage |
|------------|--------|----------------|
| Language & runtime | 0–2 | Entire backend |
| HTTP / Express | 3–4 | All APIs |
| Data persistence | 5 | Products, carts, orders |
| Identity & access | 6–7 | Users, admin, checkout |
| Architecture | 8 | Modular services |
| Quality | 9 | Test suite |
| Ops | 10–11 | Deploy & observe |
| Product delivery | 12 | End-to-end platform |

---

## 3. Environment Setup

### 3.1 Required tools

| Tool | Purpose | Verify |
|------|---------|--------|
| **Node.js LTS** (20.x or 22.x) | Runtime | `node -v` |
| **npm** (or pnpm/yarn) | Packages | `npm -v` |
| **Git** | Version control | `git --version` |
| **VS Code / Cursor** | Editor | — |
| **Postman** or **Thunder Client** / **Insomnia** | API testing | — |
| **MongoDB** (local or Atlas) | Document DB | `mongosh` or Atlas UI |
| **PostgreSQL** (optional early; required later) | Relational DB | `psql --version` |
| **Docker Desktop** (Phase 11+) | Containers | `docker -v` |

### 3.2 First-time setup (★)

```bash
# Install Node LTS from https://nodejs.org or via nvm:
# curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
# nvm install --lts

node -v
npm -v

mkdir nodejs-mastery && cd nodejs-mastery
git init
echo "node_modules/" > .gitignore
echo "# My Node.js Mastery Journey" > README.md
git add . && git commit -m "chore: start mastery workspace"
```

### 3.3 Editor extensions (recommended)

- ESLint
- Prettier
- REST Client / Thunder Client
- Error Lens
- GitLens
- Docker (later)

### 3.4 Setup checklist

- [ ] Node LTS installed
- [ ] Git configured (`user.name`, `user.email`)
- [ ] Workspace folder created
- [ ] API client installed
- [ ] MongoDB reachable (local or Atlas free tier)
- [ ] Learning journal file created

---

# Phase 0 — Prerequisites & Mindset

**Goal:** Confirm you can think in terms of servers, clients, and the request/response cycle.

## Module 0.1 — How the Web Works

### Lesson 0.1.1 — Client, Server, Protocol

**Concept:** A browser (client) sends an HTTP request to a server. The server processes it and returns an HTTP response (HTML, JSON, files, errors).

**Key terms:** URL, DNS, TCP/IP, HTTP/HTTPS, request methods (GET, POST, PUT, PATCH, DELETE), status codes, headers, body.

**Mental model:**

```text
Browser / Mobile App / Postman
        │  HTTP Request
        ▼
   Your Node Server (Express)
        │  Query DB / Call APIs / Business logic
        ▼
   HTTP Response (JSON / HTML / File)
```

### Lesson 0.1.2 — Frontend vs Backend vs Full Stack

| Layer | Responsibility | Examples |
|-------|----------------|----------|
| Frontend | UI, UX, client state | React, HTML/CSS |
| Backend | Business rules, data, auth | Node + Express |
| Database | Persist data | MongoDB, PostgreSQL |
| Full stack | Both ends + integration | Capstone |

### Lesson 0.1.3 — Developer mindset

- Prefer clarity over cleverness
- Automate what you repeat
- Read errors carefully (stack traces are teachers)
- Security and observability are features, not afterthoughts

### Exercises — Phase 0

1. ★ Open DevTools → Network tab. Visit any website. Identify: method, status, response type.
2. ★ Explain in 5 sentences: what happens when you type a URL and press Enter.
3. Draw a request/response diagram for “login with email/password.”

### Phase 0 Checklist

- [ ] I understand client/server/HTTP
- [ ] I can name common HTTP methods and status codes (200, 201, 400, 401, 403, 404, 500)
- [ ] Tools installed (Section 3)

---

# Phase 1 — JavaScript Foundations for Backend

**Goal:** Write modern, async-ready JavaScript confidently without a browser.

> If you already know ES6+ well, skim lessons and **still complete ★ exercises**. Gaps here cause pain later.

## Module 1.1 — Language essentials

### Lesson 1.1.1 — Variables, types, operators

```js
const role = "admin";      // prefer const
let attempts = 0;          // use let when reassignment needed
// avoid var in modern code

const user = { id: 1, name: "Asha" }; // object
const tags = ["node", "api"];         // array
const nothing = null;                 // intentional empty
let notSet;                           // undefined
```

**Coercion traps:** `==` vs `===`. Always use `===` / `!==`.

### Lesson 1.1.2 — Functions & scope

```js
function add(a, b) {
  return a + b;
}

const multiply = (a, b) => a * b;

// default + rest
const createUser = (name, ...roles) => ({ name, roles });

// destructuring
const { name, roles } = createUser("Dev", "editor", "author");
```

### Lesson 1.1.3 — Arrays & objects (daily tools)

```js
const products = [
  { id: 1, price: 100, inStock: true },
  { id: 2, price: 50, inStock: false },
];

const available = products.filter((p) => p.inStock);
const total = products.reduce((sum, p) => sum + p.price, 0);
const ids = products.map((p) => p.id);

const product = { id: 1, name: "Mug", price: 20 };
const updated = { ...product, price: 25 }; // immutable update pattern
```

### Lesson 1.1.4 — Error handling

```js
function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(`Invalid JSON: ${err.message}`);
  }
}
```

## Module 1.2 — Asynchronous JavaScript (critical)

### Lesson 1.2.1 — Why async matters on the server

Node is single-threaded for JS. Blocking the event loop freezes *all* requests. Prefer non-blocking I/O.

### Lesson 1.2.2 — Callbacks → Promises → async/await

```js
// Promise
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// async/await (preferred style)
async function boot() {
  console.log("starting");
  await delay(500);
  console.log("ready");
}

boot().catch(console.error);
```

### Lesson 1.2.3 — Parallel vs sequential

```js
// sequential (slow if independent)
const a = await fetchA();
const b = await fetchB();

// parallel (preferred when independent)
const [a2, b2] = await Promise.all([fetchA(), fetchB()]);
```

### Lesson 1.2.4 — Common async mistakes

- Forgetting `await`
- Not handling rejections (`.catch` or try/catch)
- `async` functions that return nothing useful
- Blocking loops with sync FS/crypto on large workloads

## Module 1.3 — Modules

### Lesson 1.3.1 — CommonJS vs ES Modules

```js
// CommonJS (classic Node)
const fs = require("fs");
module.exports = { helper };

// ES Modules (modern; "type": "module" in package.json)
import fs from "fs";
export function helper() {}
```

**Course convention:** Use **ES Modules** for new projects unless a library forces CJS.

### Exercises — Phase 1

1. ★ Write `stats.js`: given an array of numbers, export `mean`, `median`, `max`.
2. ★ Write an async function that fetches a public API (`https://jsonplaceholder.typicode.com/todos/1`) and prints the title.
3. ★ Refactor callback-style `setTimeout` nesting into `async/await`.
4. Build a small CLI: accept a name arg and print a greeting (`process.argv`).

### Assignment 1 — Utility library

Create `utils/` with: `string.js` (slugify, capitalize), `array.js` (unique, chunk), `async.js` (sleep, retry). Add a `demo.js` that uses all of them. Include a README.

### Phase 1 Checklist

- [ ] Comfortable with const/let, arrays, objects, destructuring
- [ ] Can write and chain Promises / async-await
- [ ] Understand `Promise.all`
- [ ] Can create and import ES modules
- [ ] Assignment 1 complete

---

# Phase 2 — Node.js Core

**Goal:** Understand the runtime Node gives you *before* Express.

## Module 2.1 — Runtime & tooling

### Lesson 2.1.1 — What Node is

Node.js = V8 JS engine + libuv (async I/O) + core modules. Ideal for I/O-heavy APIs, not CPU-bound number crunching (unless you offload work).

### Lesson 2.1.2 — `package.json` & npm

```bash
mkdir hello-node && cd hello-node
npm init -y
npm install chalk        # example dependency
npm install -D nodemon   # dev dependency
```

```json
{
  "name": "hello-node",
  "type": "module",
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
  }
}
```

**Semantic versioning:** `^1.2.3` allows minor/patch updates. Lockfile (`package-lock.json`) is mandatory for teams.

### Lesson 2.1.3 — Environment variables

```bash
npm install dotenv
```

```js
import "dotenv/config";
const port = process.env.PORT || 3847;
```

Never commit secrets. Use `.env` locally; `.env.example` for documentation.

## Module 2.2 — Core modules you must know

### Lesson 2.2.1 — `path` & `fs/promises`

```js
import path from "path";
import { readFile, writeFile, mkdir } from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, "data", "notes.json");

async function loadNotes() {
  const raw = await readFile(dataPath, "utf8");
  return JSON.parse(raw);
}
```

### Lesson 2.2.2 — Events

```js
import { EventEmitter } from "events";

const bus = new EventEmitter();
bus.on("order:created", (order) => {
  console.log("Notify warehouse:", order.id);
});
bus.emit("order:created", { id: "ORD-1" });
```

### Lesson 2.2.3 — Streams (concept)

Streams process data chunk-by-chunk (files, HTTP bodies) without loading everything into memory. You will use them for uploads and large exports.

```js
import { createReadStream } from "fs";

createReadStream("big.log", "utf8").on("data", (chunk) => {
  process.stdout.write(chunk);
});
```

### Lesson 2.2.4 — Raw HTTP server (pre-Express)

```js
import http from "http";

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(3847, () => console.log("http://localhost:3847"));
```

**Why this matters:** Express wraps this. Knowing raw HTTP makes middleware less magical.

## Module 2.3 — Debugging & process

```js
console.log(process.cwd());
console.log(process.memoryUsage());
process.on("uncaughtException", (err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
```

Use `node --inspect` or editor breakpoints. Prefer structured logging later (`pino` / `winston`).

### Mini-Project 1 — CLI Task Manager ★

**Build:** A terminal app that stores tasks in `tasks.json`.

| Command | Behavior |
|---------|----------|
| `node task.js add "Buy milk"` | Add task |
| `node task.js list` | List tasks |
| `node task.js done <id>` | Mark complete |
| `node task.js remove <id>` | Delete |

**Requirements:** ES modules, async FS, input validation, graceful errors, README.

### Phase 2 Checklist

- [ ] Can create a project with npm scripts
- [ ] Comfortable with `fs/promises`, `path`, `process.env`
- [ ] Built a raw HTTP health endpoint
- [ ] Mini-Project 1 complete

---

# Phase 3 — Express.js Fundamentals

**Goal:** Build maintainable HTTP APIs with Express.

## Module 3.1 — First Express app

```bash
mkdir express-basics && cd express-basics
npm init -y
npm install express
npm install -D nodemon
```

`package.json`:

```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

```js
// src/server.js
import express from "express";

const app = express();
const PORT = process.env.PORT || 3847;

app.use(express.json()); // parse JSON bodies

app.get("/", (req, res) => {
  res.json({ message: "API is alive" });
});

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});
```

### Lesson 3.1.1 — Request & response objects

| Object | Useful fields / methods |
|--------|-------------------------|
| `req` | `params`, `query`, `body`, `headers`, `method`, `path` |
| `res` | `status()`, `json()`, `send()`, `set()`, `cookie()` |

```js
app.get("/hello/:name", (req, res) => {
  const { name } = req.params;
  const shout = req.query.shout === "true";
  res.json({ greeting: shout ? `HELLO ${name}` : `Hello ${name}` });
});
```

## Module 3.2 — Routing

### Lesson 3.2.1 — Router modules

```js
// src/routes/notes.routes.js
import { Router } from "express";

const router = Router();

router.get("/", (req, res) => res.json([]));
router.post("/", (req, res) => res.status(201).json(req.body));
router.get("/:id", (req, res) => res.json({ id: req.params.id }));

export default router;
```

```js
// src/server.js
import notesRouter from "./routes/notes.routes.js";
app.use("/api/notes", notesRouter);
```

### Lesson 3.2.2 — Route params vs query vs body

| Source | Example | Use for |
|--------|---------|---------|
| Params | `/users/42` | Resource identity |
| Query | `?page=2&limit=20` | Filters, pagination |
| Body | JSON payload | Create/update data |

## Module 3.3 — Middleware (the heart of Express)

**Concept:** Middleware = function `(req, res, next) => {}` that runs in a pipeline.

```js
function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
}

app.use(requestLogger);
```

### Types of middleware

1. Application-level (`app.use`)
2. Router-level (`router.use`)
3. Built-in (`express.json`, `express.static`)
4. Third-party (`cors`, `helmet`, `morgan`)
5. Error-handling `(err, req, res, next) => {}` — **4 args**

### Lesson 3.3.1 — Error middleware

```js
app.get("/boom", (req, res, next) => {
  next(new Error("Something exploded"));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});
```

**Rule:** Never leak stack traces to clients in production.

## Module 3.4 — Project structure (starter professional layout)

```text
src/
├── server.js           # listen()
├── app.js              # express app + middleware + routes
├── config/
│   └── env.js
├── routes/
├── controllers/
├── services/           # business logic
├── middlewares/
├── utils/
└── errors/
    └── AppError.js
```

```js
// errors/AppError.js
export class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
    this.isOperational = true;
  }
}
```

### Mini-Project 2 — Notes API (in-memory) ★

**Endpoints:**

| Method | Path | Behavior |
|--------|------|----------|
| GET | `/api/notes` | List notes |
| GET | `/api/notes/:id` | Get one |
| POST | `/api/notes` | Create `{ title, body }` |
| PATCH | `/api/notes/:id` | Update |
| DELETE | `/api/notes/:id` | Delete |

**Requirements:** Router + controller split, validation (title required), 404 handling, central error middleware, README + Postman collection.

### Phase 3 Checklist

- [ ] Can bootstrap Express with JSON parsing
- [ ] Can organize routes with `Router`
- [ ] Understand middleware order
- [ ] Centralized error handling works
- [ ] Mini-Project 2 complete

---

# Phase 4 — REST API Design

**Goal:** Design APIs that other developers (and your future self) love.

## Module 4.1 — REST principles

- Resources are nouns: `/products`, `/orders`
- Use HTTP methods for actions
- Stateless requests (each request carries what it needs)
- Consistent JSON envelope (pick one style and stick to it)

**Recommended response shape:**

```json
{
  "success": true,
  "data": { },
  "meta": { "page": 1, "limit": 20, "total": 105 }
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "price must be positive",
    "details": []
  }
}
```

### Lesson 4.1.1 — Status codes cheat sheet

| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Successful read/update |
| 201 | Created | Successful create |
| 204 | No Content | Successful delete |
| 400 | Bad Request | Validation failure |
| 401 | Unauthorized | Missing/invalid auth |
| 403 | Forbidden | Authenticated but not allowed |
| 404 | Not Found | Resource missing |
| 409 | Conflict | Duplicate / state conflict |
| 429 | Too Many Requests | Rate limited |
| 500 | Server Error | Unexpected failure |

### Lesson 4.1.2 — Pagination, filtering, sorting

```text
GET /api/products?page=2&limit=20&sort=-createdAt&category=shoes&q=runner
```

Implement consistently across list endpoints.

## Module 4.2 — Validation

Use a schema library (e.g. **Zod** or **Joi**).

```bash
npm install zod
```

```js
import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(2).max(120),
  price: z.number().positive(),
  sku: z.string().min(3),
});

export function validate(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: { code: "VALIDATION_ERROR", details: parsed.error.issues },
      });
    }
    req.body = parsed.data;
    next();
  };
}
```

## Module 4.3 — API documentation

- Maintain an OpenAPI (Swagger) spec or use `swagger-jsdoc` + `swagger-ui-express`
- Document auth requirements, example payloads, and error codes
- Version your API: `/api/v1/...`

## Module 4.4 — Idempotency & partial updates

- Prefer `PATCH` for partial updates
- For payments/checkout, design idempotency keys so retries don’t double-charge

### Assignment 2 — Design doc

Write `docs/api-design-blog.md` for a Blog API: resources, endpoints, status codes, sample payloads, error catalog. **No code required** — design only.

### Mini-Project 3 — Blog API (file or memory persistence) ★

Resources: Posts, Comments, Tags. Include pagination, validation, consistent errors, Swagger UI at `/api/docs`.

### Phase 4 Checklist

- [ ] Can design resource-oriented URLs
- [ ] Use correct status codes deliberately
- [ ] Validation middleware in place
- [ ] Documented at least one API
- [ ] Mini-Project 3 complete

---

# Phase 5 — Databases

**Goal:** Persist data professionally with both document and relational models.

You will learn **MongoDB + Mongoose** first (fast for JSON APIs), then **PostgreSQL** (industry relational standard). Capstone may use either or both; **PostgreSQL is recommended** for orders/inventory integrity.

## Module 5.1 — Data modeling mindset

Ask before coding:

1. What are the entities?
2. How do they relate? (1:1, 1:N, N:M)
3. What must be unique?
4. What is queried often?
5. What must stay consistent in a transaction?

### eCommerce preview entities

`User`, `Product`, `ProductVariant`, `Category`, `Cart`, `CartItem`, `Order`, `OrderItem`, `Payment`, `Address`, `Review`

## Module 5.2 — MongoDB + Mongoose

```bash
npm install mongoose
```

```js
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGODB_URI);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
```

### Lesson 5.2.1 — CRUD service pattern

```js
export async function createProduct(input) {
  return Product.create(input);
}

export async function listProducts({ page = 1, limit = 20 }) {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Product.find().skip(skip).limit(limit).sort("-createdAt"),
    Product.countDocuments(),
  ]);
  return { items, total, page, limit };
}
```

### Lesson 5.2.2 — Indexes & references

```js
productSchema.index({ name: "text", slug: 1 });
// refs: { type: mongoose.Schema.Types.ObjectId, ref: "Category" }
```

Use `.populate()` thoughtfully — avoid over-fetching.

## Module 5.3 — PostgreSQL essentials

### Lesson 5.3.1 — Why SQL for commerce

Orders, stock, and payments benefit from **ACID transactions**. Relational constraints prevent orphan rows and invalid states.

### Lesson 5.3.2 — Prisma quick start (recommended DX)

```bash
npm install @prisma/client
npm install -D prisma
npx prisma init
```

```prisma
// prisma/schema.prisma
model Product {
  id        String   @id @default(cuid())
  name      String
  slug      String   @unique
  price     Decimal  @db.Decimal(10, 2)
  stock     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  variants  ProductVariant[]
}
```

```bash
npx prisma migrate dev --name init
```

```js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const products = await prisma.product.findMany({ take: 20 });
```

### Lesson 5.3.3 — Transactions

```js
await prisma.$transaction(async (tx) => {
  const product = await tx.product.update({
    where: { id },
    data: { stock: { decrement: qty } },
  });
  if (product.stock < 0) throw new Error("Insufficient stock");
  await tx.orderItem.create({ data: { orderId, productId: id, qty } });
});
```

## Module 5.4 — Repository / data access layer

Keep DB calls out of controllers:

```text
Controller → Service → Repository/Prisma/Mongoose → Database
```

### Mini-Project 4 — Catalog API with DB ★

Build Products + Categories with MongoDB **or** PostgreSQL:

- CRUD for products
- Category assignment
- Search + pagination
- Seed script with 50 products
- Soft delete (`isActive` / `deletedAt`)

### Phase 5 Checklist

- [ ] Modeled entities with relationships
- [ ] Implemented CRUD against a real DB
- [ ] Used indexes / unique constraints
- [ ] Understand when to use transactions
- [ ] Mini-Project 4 complete

---

# Phase 6 — Authentication & Authorization

**Goal:** Identify users securely and control what they can do.

## Module 6.1 — Concepts

| Term | Meaning |
|------|---------|
| Authentication (AuthN) | Who are you? |
| Authorization (AuthZ) | What are you allowed to do? |
| Session | Server stores login state |
| JWT | Client stores signed token |
| RBAC | Role-based access control |
| Password hashing | Never store plaintext (use bcrypt/argon2) |

## Module 6.2 — Password security

```bash
npm install bcryptjs
```

```js
import bcrypt from "bcryptjs";

const hash = await bcrypt.hash(password, 12);
const ok = await bcrypt.compare(password, hash);
```

## Module 6.3 — JWT access tokens

```bash
npm install jsonwebtoken
```

```js
import jwt from "jsonwebtoken";

export function signAccessToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
}

export function authRequired(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, error: { message: "Unauthorized" } });
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ success: false, error: { message: "Invalid token" } });
  }
}
```

### Refresh tokens (industry pattern)

- Short-lived **access** token (5–15 min)
- Longer-lived **refresh** token (days), stored hashed in DB, rotatable
- Logout = revoke refresh token

## Module 6.4 — RBAC middleware

```js
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: { message: "Forbidden" } });
    }
    next();
  };
}

// usage
router.post("/products", authRequired, requireRole("admin"), createProduct);
```

## Module 6.5 — Sessions overview

Cookie-based sessions (`express-session` + Redis store) suit browser apps. JWTs suit mobile/SPA APIs. Capstone: **JWT + httpOnly refresh cookie** is a strong modern combo.

## Module 6.6 — OAuth overview (conceptual)

“Sign in with Google” uses OAuth 2.0 / OpenID Connect. Learn the authorization code flow conceptually; implement later if needed.

### Mini-Project 5 — Auth Service ★

**Features:**

- Register / login / logout
- Access + refresh tokens
- `GET /me`
- Roles: `customer`, `admin`
- Password reset flow (token emailed to console in dev)
- Rate-limit login attempts

### Phase 6 Checklist

- [ ] Passwords hashed with bcrypt/argon2
- [ ] JWT auth middleware works
- [ ] Role guards protect admin routes
- [ ] Refresh/revoke strategy understood
- [ ] Mini-Project 5 complete

---

# Phase 7 — Security Hardening

**Goal:** Ship APIs that resist common attacks.

## Module 7.1 — OWASP Top risks (API-focused)

| Risk | Mitigation |
|------|------------|
| Broken auth | Strong tokens, rotation, lockouts |
| Broken authorization | Check ownership on every resource |
| Injection | Parameterized queries / ORM; validate input |
| XSS | Escape output; CSP; don’t reflect raw HTML |
| CSRF | SameSite cookies; CSRF tokens for cookie sessions |
| Security misconfig | Helmet, disable x-powered-by, least privilege |
| Excess data exposure | DTOs / explicit response serializers |
| Rate abuse | Rate limiting, CAPTCHA on sensitive routes |
| SSRF / unsafe URLs | Allowlists for outbound fetches |
| Insecure file uploads | Type/size checks, virus scan later, store outside web root |

## Module 7.2 — Essential Express hardening

```bash
npm install helmet cors express-rate-limit hpp xss-clean express-mongo-sanitize
```

```js
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || false, credentials: true }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));
```

## Module 7.3 — Secrets & config

- Secrets only in env / secret manager
- Different credentials per environment
- Rotate JWT secrets and DB passwords
- Never log passwords, tokens, or card data

## Module 7.4 — Ownership checks (IDOR prevention)

```js
const order = await findOrder(req.params.id);
if (order.userId !== req.user.sub && req.user.role !== "admin") {
  throw new AppError("Forbidden", 403);
}
```

### Assignment 3 — Threat model

For your Blog or Catalog API, write a one-page threat model: assets, attackers, top 5 risks, mitigations you implemented.

### Phase 7 Checklist

- [ ] Helmet + CORS + rate limit enabled
- [ ] Input validation on all writes
- [ ] Ownership checks on user resources
- [ ] No secrets in git history
- [ ] Assignment 3 complete

---

# Phase 8 — Advanced Express & Architecture

**Goal:** Structure apps so teams can grow them without chaos.

## Module 8.1 — Layered architecture

```text
HTTP (routes) → Controllers (req/res) → Services (business rules)
     → Repositories (data) → DB
Cross-cutting: auth, logging, validation, errors
```

**Controllers stay thin.** Services hold logic. Repositories isolate persistence.

## Module 8.2 — Config module

```js
// config/env.js
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]),
  PORT: z.coerce.number().default(3847),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});

export const env = envSchema.parse(process.env);
```

Fail fast on boot if config is invalid.

## Module 8.3 — Async errors

Wrap async route handlers so rejections hit error middleware:

```js
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
```

Or use Express 5 (native promise rejection forwarding when available).

## Module 8.4 — Background jobs (intro)

For emails, image processing, payment reconciliation:

- Queue: BullMQ + Redis
- Pattern: API enqueues job → worker processes → updates DB

## Module 8.5 — File uploads

```bash
npm install multer
```

Validate MIME type + size. Store in cloud object storage (S3/R2) in production; local `uploads/` only for learning.

## Module 8.6 — Soft deletes, auditing, multi-tenancy (concepts)

Production systems often need: audit logs, soft deletes, request IDs (`AsyncLocalStorage`), feature flags.

### Mini-Project 6 — File Upload + Image Metadata API ★

Upload images (admin only), store metadata in DB, serve via signed URL or static path, list/delete with RBAC.

### Phase 8 Checklist

- [ ] Clear folder architecture
- [ ] Validated env config
- [ ] asyncHandler (or Express 5) in use
- [ ] Understood queues conceptually
- [ ] Mini-Project 6 complete

---

# Phase 9 — Testing

**Goal:** Prove your API works — automatically.

## Module 9.1 — Testing pyramid

| Type | What | Tools |
|------|------|-------|
| Unit | Pure functions/services | Vitest / Jest |
| Integration | HTTP + DB | Supertest + test DB |
| E2E | Full user flows | Playwright (later / frontend) |

```bash
npm install -D vitest supertest
```

```js
import request from "supertest";
import { app } from "../src/app.js";

test("GET /health returns ok", async () => {
  const res = await request(app).get("/health");
  expect(res.status).toBe(200);
  expect(res.body.status).toBe("ok");
});
```

## Module 9.2 — Test database strategy

- Separate `DATABASE_URL` for test
- Migrate + seed before suite
- Clean tables between tests (transactions or truncate)

## Module 9.3 — What to test first

1. Auth: register/login/refresh
2. Authorization: customer cannot hit admin routes
3. Validation errors
4. Core business rules (stock decrement, cart totals)

### Assignment 4 — Test suite

Add ≥15 tests to Mini-Project 5 (Auth) covering happy paths + failures.

### Phase 9 Checklist

- [ ] Test runner configured
- [ ] Integration tests with Supertest
- [ ] CI-ready `npm test` script
- [ ] Assignment 4 complete

---

# Phase 10 — Performance & Scalability

**Goal:** Make APIs fast, stable, and observable under load.

## Module 10.1 — Measure first

- Log slow queries
- Use `console.time` sparingly; prefer APM later
- Load test with `k6` or `autocannon`

```bash
npx autocannon -c 20 -d 10 http://localhost:3847/health
```

## Module 10.2 — Caching

- HTTP caching headers for public GETs
- Redis for hot data (product detail, sessions)
- Cache invalidation on writes

## Module 10.3 — Node clustering & process managers

- `pm2` or Docker replicas for multi-core
- Keep apps stateless; sticky sessions only if required

## Module 10.4 — Observability

| Signal | Examples |
|--------|----------|
| Logs | pino JSON logs + request id |
| Metrics | latency, error rate, saturation |
| Traces | OpenTelemetry (intro) |

```bash
npm install pino pino-http
```

### Assignment 5 — Perf pass

Profile your Catalog API: add pagination everywhere, index hot fields, cache product-by-slug for 60s, write before/after latency notes.

### Phase 10 Checklist

- [ ] Can run a basic load test
- [ ] Understand caching tradeoffs
- [ ] Structured logging added
- [ ] Assignment 5 complete

---

# Phase 11 — DevOps & Deployment

**Goal:** Ship reliably to a real environment.

## Module 11.1 — Twelve-Factor basics

Config via env, explicit dependencies, disposability, logs as streams, separate build/release/run.

## Module 11.2 — Docker

```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
USER node
EXPOSE 3847
CMD ["node", "src/server.js"]
```

```yaml
# docker-compose.yml (dev)
services:
  api:
    build: .
    ports: ["3847:3847"]
    env_file: .env
    depends_on: [db]
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: shop
    ports: ["5432:5432"]
```

## Module 11.3 — CI/CD

GitHub Actions example goals:

1. Install
2. Lint
3. Test
4. Build Docker image
5. Deploy (Railway / Render / Fly.io / AWS / VPS)

## Module 11.4 — Production checklist

- [ ] `NODE_ENV=production`
- [ ] HTTPS terminated (proxy / platform)
- [ ] Migrations run before traffic
- [ ] Health + readiness endpoints
- [ ] Backups for DB
- [ ] Error tracking (Sentry)
- [ ] Log aggregation
- [ ] Rate limits & WAF (platform)

### Mini-Project 7 — Deploy a previous API ★

Deploy Auth or Catalog API with Docker to a free/paid host. Document the URL, env vars, and rollback steps in `DEPLOYMENT.md`.

### Phase 11 Checklist

- [ ] Dockerfile builds successfully
- [ ] docker-compose runs API + DB locally
- [ ] CI runs tests on push
- [ ] At least one public deployment
- [ ] Mini-Project 7 complete

---

# Phase 12 — Capstone: Production eCommerce Platform

**Goal:** Build a complete, production-*style* eCommerce system that proves you can ship real software.

This is not a toy. Treat it like a junior/mid-level take-home + portfolio piece.

## 12.1 Product vision

**ShopName** (pick a brand) is an online store where customers browse products with variants, manage a cart, check out with payments, and track orders — while admins manage catalog, inventory, customers, and fulfillment from a dedicated admin panel.

## 12.2 High-level architecture

```text
┌─────────────────┐   ┌─────────────────┐
│ Customer Web UI │   │   Admin Panel   │
│ (React/Next)    │   │ (React/Next)    │
└────────┬────────┘   └────────┬────────┘
         │ REST/JSON            │ REST/JSON
         └──────────┬───────────┘
                    ▼
         ┌─────────────────────┐
         │  Express API (Node) │
         │  Auth, Catalog,     │
         │  Cart, Checkout,    │
         │  Orders, Admin      │
         └──────────┬──────────┘
                    ▼
         ┌─────────────────────┐
         │ PostgreSQL (+Redis) │
         └─────────────────────┘
                    │
         ┌──────────┴──────────┐
         │ Stripe (payments)   │
         │ Object storage      │
         │ Email provider      │
         └─────────────────────┘
```

**Recommended stack for capstone:**

| Layer | Choice |
|-------|--------|
| API | Node.js + Express + TypeScript (or JS if you prefer) |
| ORM | Prisma + PostgreSQL |
| Cache / sessions | Redis (optional but recommended) |
| Customer UI | Next.js or Vite + React |
| Admin UI | Next.js or Vite + React |
| Auth | JWT access + httpOnly refresh cookie |
| Payments | Stripe Checkout or Payment Intents (test mode) |
| Media | Local/S3-compatible storage |
| Validation | Zod |
| Docs | OpenAPI / Swagger |
| Tests | Vitest + Supertest |
| Deploy | Docker Compose locally; cloud host for API + DB |

## 12.3 Domain modules (backend)

### A. Identity & users

- Register / login / logout / refresh
- Roles: `customer`, `admin` (optional: `staff`)
- Profile + address book
- Password reset

### B. Catalog

- Categories (nested or flat)
- Products: name, slug, description, images, SEO fields, status
- **Variants:** SKU, attributes (size/color), price override, stock
- Search, filters, sort, pagination
- Related products (optional)

### C. Cart

- Guest cart (cookie/cart id) + merge on login
- Add / update / remove items
- Server-calculated totals (never trust client prices)
- Stock validation on mutation

### D. Checkout & orders

- Address selection
- Shipping method (flat rate is fine)
- Tax stub or simple % 
- Create order from cart in a **DB transaction**
- Stock reservation / decrement
- Order statuses: `pending`, `paid`, `packed`, `shipped`, `delivered`, `cancelled`, `refunded`

### E. Payments

- Create payment intent / Checkout session
- Webhook endpoint to confirm payment (signature verified)
- Idempotent webhook handling
- Store payment records

### F. Admin panel APIs

- Dashboard metrics (orders today, revenue, low stock)
- Product/variant CRUD + image upload
- Order management + status transitions
- Customer list / detail
- Coupon codes (optional stretch)

## 12.4 Customer frontend requirements

**Pages:**

1. Home (featured products)
2. Category / search results
3. Product detail (variant selector, add to cart)
4. Cart
5. Checkout
6. Order confirmation + order history
7. Auth (login/register) + account/addresses

**UX requirements:**

- Responsive (mobile + desktop)
- Loading / empty / error states
- Accessible forms
- Real copy (no lorem)

## 12.5 Admin panel requirements

**Sections:**

1. Login (admin only)
2. Dashboard KPIs
3. Products list + editor (variants, images, publish/unpublish)
4. Orders list + detail (status updates, customer info)
5. Customers
6. Categories
7. Settings (store name, shipping rate) — basic is fine

**Guards:** Admin routes require `admin` role; UI must hide controls customers can’t use (server still enforces).

## 12.6 API endpoint map (minimum)

### Auth

```text
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout
GET    /api/v1/auth/me
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
```

### Catalog

```text
GET    /api/v1/categories
GET    /api/v1/products
GET    /api/v1/products/:slug
```

### Cart

```text
GET    /api/v1/cart
POST   /api/v1/cart/items
PATCH  /api/v1/cart/items/:id
DELETE /api/v1/cart/items/:id
POST   /api/v1/cart/merge
```

### Checkout / orders

```text
POST   /api/v1/checkout/session
GET    /api/v1/orders
GET    /api/v1/orders/:id
POST   /api/v1/webhooks/stripe
```

### Admin

```text
GET    /api/v1/admin/metrics
CRUD   /api/v1/admin/products
CRUD   /api/v1/admin/products/:id/variants
CRUD   /api/v1/admin/categories
GET    /api/v1/admin/orders
PATCH  /api/v1/admin/orders/:id/status
GET    /api/v1/admin/customers
```

## 12.7 Data model (starter ERD)

```text
User 1───* Address
User 1───* Order
User 1───1 Cart

Product 1───* ProductVariant
Product *───* Category

Cart 1───* CartItem (→ ProductVariant)
Order 1───* OrderItem (→ ProductVariant)
Order 1───* Payment

Product 1───* ProductImage
```

**OrderItem must snapshot:** product name, variant SKU, unit price at purchase time.

## 12.8 Capstone implementation stages

Complete **in order**. Do not jump to UI polish before APIs work.

### Stage 0 — Repo & scaffolding ★

- Monorepo or multi-folder: `backend/`, `frontend/`, `admin/`, `docs/`
- ESLint, Prettier, env examples
- Docker Compose: Postgres + Redis + API
- Health endpoint + CI running lint/test skeleton

**Exit criteria:** `docker compose up` boots API + DB; `/health` returns 200.

### Stage 1 — Auth & users ★

- Prisma models for User
- Register/login/refresh/logout/me
- Role middleware
- Integration tests for auth

**Exit criteria:** Postman flow works; admin user seeded.

### Stage 2 — Catalog ★

- Categories, products, variants, images
- Public list/detail endpoints
- Admin CRUD
- Seed 30+ products with variants

**Exit criteria:** Can browse JSON catalog; admin can create a product with 2 variants.

### Stage 3 — Cart ★

- Cart persistence
- Add/update/remove with stock checks
- Totals calculated server-side
- Guest cart + merge on login

**Exit criteria:** Tests cover stock rejection and totals.

### Stage 4 — Checkout, orders, payments ★

- Checkout creates pending order + Stripe session (test mode)
- Webhook marks order paid
- Order history for customer
- Transactional stock decrement

**Exit criteria:** Test-mode payment completes; order shows `paid`; stock reduced once.

### Stage 5 — Customer frontend ★

- All customer pages wired to API
- Auth + cart persistence
- Checkout redirect/return flow

**Exit criteria:** New user can register → browse → cart → pay (test) → see order.

### Stage 6 — Admin panel ★

- Dashboard + products + orders + customers
- Protected admin routes
- Status updates reflected in customer order history

**Exit criteria:** Admin can fulfill an order end-to-end.

### Stage 7 — Hardening, docs, deploy ★

- Helmet, rate limits, validation everywhere
- OpenAPI docs
- README + architecture diagram + setup guide
- Deploy API + DB; document frontend env pointing to API
- Seed script for demo
- Test suite green (aim ≥40 meaningful tests)

**Exit criteria:** Stranger can clone, follow README, run locally; production URL works.

## 12.9 Capstone non-functional requirements

| Area | Requirement |
|------|-------------|
| Security | Hashed passwords, JWT best practices, webhook signature verify, ownership checks |
| Validation | Zod on all inputs |
| Errors | Consistent error envelope |
| Logging | Structured logs with request IDs |
| Performance | Indexes on slug, SKU, order.userId; pagination defaults |
| DX | `npm run dev`, `.env.example`, seed, Postman/OpenAPI |
| Quality | Lint + tests in CI |

## 12.10 Stretch goals (optional)

- Coupons / discounts
- Product reviews & ratings
- Wishlist
- Inventory low-stock email
- Multi-currency
- Full-text search (Postgres `tsvector` or Meilisearch)
- Admin analytics charts
- Playwright E2E smoke tests

## 12.11 Capstone deliverables checklist

- [ ] Backend API complete (modules A–F)
- [ ] Customer frontend complete
- [ ] Admin panel complete
- [ ] Stripe test payments + webhooks
- [ ] Dockerized local stack
- [ ] OpenAPI documentation
- [ ] Test suite passing
- [ ] Deployment live (or recorded walkthrough if hosting blocked)
- [ ] `docs/ARCHITECTURE.md` + `docs/API.md` + root README
- [ ] Demo script (5-minute path for reviewers)

## 12.12 Capstone grading rubric (self-assess)

| Criterion | Weight | Score (0–5) |
|-----------|--------|-------------|
| Completeness of features | 25% | |
| Code organization & clarity | 15% | |
| Security practices | 15% | |
| Data modeling & transactions | 15% | |
| Frontend UX (customer + admin) | 10% | |
| Tests & docs | 10% | |
| Deployment & DX | 10% | |

**Target:** ≥ 4.0 average before calling it “portfolio ready.”

## 12.13 Capstone weekly plan (suggested)

| Week | Focus |
|------|--------|
| 1 | Stage 0–1 |
| 2 | Stage 2–3 |
| 3 | Stage 4 |
| 4 | Stage 5 |
| 5 | Stage 6 |
| 6 | Stage 7 + polish + demo |

Adjust pace to your schedule; keep stage order.

---

## 17. Career & Portfolio Guide

### Portfolio pieces from this course

1. Notes/Blog API (early)
2. Auth service with refresh tokens
3. Catalog API with search
4. **Capstone eCommerce** (primary showcase)

### README that gets you interviews

- Problem statement
- Architecture diagram
- Tech stack
- Features
- Screenshots / GIF
- Local setup
- Tradeoffs you made
- What you’d improve next

### Topics to be ready to discuss

- Why JWT + refresh vs server sessions
- How you prevent overselling stock
- How webhooks are verified & made idempotent
- How you structure Express apps
- How you test authorization
- How you’d scale the cart service

---

## 18. Master Progress Tracker

Copy into `LEARNING_JOURNAL.md` and check off as you go.

### Phases

- [ ] Phase 0 — Prerequisites
- [ ] Phase 1 — JavaScript foundations
- [ ] Phase 2 — Node.js core
- [ ] Phase 3 — Express fundamentals
- [ ] Phase 4 — REST API design
- [ ] Phase 5 — Databases
- [ ] Phase 6 — Authentication & authorization
- [ ] Phase 7 — Security
- [ ] Phase 8 — Architecture
- [ ] Phase 9 — Testing
- [ ] Phase 10 — Performance
- [ ] Phase 11 — Deployment
- [ ] Phase 12 — Capstone (all stages)

### Mini-projects

- [ ] MP1 CLI Task Manager
- [ ] MP2 Notes API
- [ ] MP3 Blog API
- [ ] MP4 Catalog API
- [ ] MP5 Auth Service
- [ ] MP6 Upload API
- [ ] MP7 Deployed API

### Capstone stages

- [ ] Stage 0 Scaffolding
- [ ] Stage 1 Auth
- [ ] Stage 2 Catalog
- [ ] Stage 3 Cart
- [ ] Stage 4 Checkout/Payments
- [ ] Stage 5 Customer UI
- [ ] Stage 6 Admin UI
- [ ] Stage 7 Harden & deploy

---

## 19. Appendix

### A. Useful scripts template

```json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest",
    "prisma:migrate": "prisma migrate dev",
    "prisma:seed": "node prisma/seed.js"
  }
}
```

### B. HTTP status quick reference

See Phase 4 cheat sheet.

### C. Recommended learning resources (optional)

- Node.js official docs: https://nodejs.org/docs
- Express guide: https://expressjs.com/
- MDN JavaScript guide
- Prisma docs
- Stripe docs (Checkout + Webhooks)
- OWASP API Security Top 10

### D. Glossary

| Term | Definition |
|------|------------|
| Middleware | Function in the request pipeline |
| ORM | Object-Relational Mapper |
| JWT | JSON Web Token |
| Idempotent | Safe to retry without duplicating effects |
| Webhook | HTTP callback from an external service |
| Rate limit | Cap on requests per time window |
| Seed | Script to populate sample data |
| Migration | Versioned DB schema change |

### E. Daily practice prompts (warm-ups)

1. Write a middleware that adds `X-Request-Id`
2. Implement cursor pagination for products
3. Convert a callback API to async/await
4. Find and fix an N+1 query
5. Add a failing test, then make it pass

### F. Code style conventions for this course

- ESLint + Prettier
- `camelCase` for variables/functions; `PascalCase` for classes/models
- Absolute clarity in names: `getOrderById`, not `getData`
- No silent catches
- Prefer early returns

### G. When you get stuck

1. Read the error message + stack (top frames)
2. Reproduce with a minimal example
3. Check docs for the exact library version
4. Rubber-duck with your journal
5. Only then search / ask — with what you tried

### H. Extra exercise bank (drill these anytime)

**JavaScript / async**

1. Implement `retry(fn, attempts, delayMs)` with exponential backoff.
2. Write `pMap(items, fn, concurrency)` that limits parallel work.
3. Deep-clone JSON-safe objects without `lodash`.

**Node core**

4. Stream a large CSV and count rows without loading the whole file.
5. Build a tiny static file server with `http` + `fs` (no Express).
6. Watch a folder with `fs.watch` and log changes (debounce them).

**Express / APIs**

7. Middleware that rejects bodies larger than N KB with 413.
8. Version dual routers: `/api/v1` and `/api/v2` with one shared service.
9. Implement ETag support for `GET /products/:id`.
10. Cursor-based pagination (`?cursor=&limit=`) for a list endpoint.

**Database**

11. Migrate an in-memory notes API to MongoDB, then to PostgreSQL.
12. Write a transaction that transfers “wallet” balance between two users.
13. Add a unique compound index and prove duplicate inserts fail cleanly.

**Auth / security**

14. Lock an account after 5 failed logins for 15 minutes.
15. Implement rotating refresh tokens (reuse detection).
16. Write a test that proves user A cannot read user B’s order.

**Ops**

17. Add `/health/live` and `/health/ready` (ready checks DB).
18. Emit JSON logs with `requestId` on every request.
19. Docker multi-stage build that runs as non-root.

### I. End-to-end walkthrough — first Express API in 30 minutes

Use when you want a confidence boost before Phase 3 deep-dives.

```bash
mkdir hello-express && cd hello-express
npm init -y
npm install express
# package.json → add "type": "module"
```

Create `index.js`:

```js
import express from "express";

const app = express();
app.use(express.json());

const items = new Map();
let seq = 1;

app.get("/items", (req, res) => {
  res.json([...items.values()]);
});

app.post("/items", (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "name is required" });
  }
  const item = { id: String(seq++), name: name.trim() };
  items.set(item.id, item);
  res.status(201).json(item);
});

app.get("/items/:id", (req, res) => {
  const item = items.get(req.params.id);
  if (!item) return res.status(404).json({ error: "not found" });
  res.json(item);
});

app.listen(3847, () => console.log("http://localhost:3847"));
```

Test with curl:

```bash
curl -s http://localhost:3847/items
curl -s -X POST http://localhost:3847/items \
  -H 'content-type: application/json' \
  -d '{"name":"Keyboard"}'
```

Then refactor this into the skeleton under `templates/express-app-skeleton/`.

### J. Capstone acceptance scenarios (QA script)

Run these manually before claiming Stage 7 complete:

1. **Browse:** Guest opens home → category → product → selects variant → sees price/stock.
2. **Cart:** Guest adds 2 items → updates qty → removes one → totals match server.
3. **Auth merge:** Guest cart survives login; items merge without duplicates incorrectly.
4. **Checkout:** Logged-in user checks out with Stripe test card `4242…` → lands on confirmation.
5. **Webhook:** Order becomes `paid` only after verified webhook; replay does not double-decrement stock.
6. **Account:** User sees order in history with snapshotted line items.
7. **Admin:** Admin unpublished product disappears from storefront lists.
8. **Admin fulfill:** Admin marks `packed` → `shipped`; customer sees updates.
9. **Security:** Customer token calling `/api/v1/admin/metrics` gets 403.
10. **Abuse:** 100 rapid login failures trigger rate limiting / lockout behavior.

### K. Recommended study order vs. job prep mapping

| If you need… | Prioritize |
|--------------|------------|
| First backend internship | Phases 1–6 + MP2–MP5 |
| Strong CRUD/API role | Phases 4–7 + MP4–MP5 |
| Full-stack role | Also Stage 5–6 of capstone |
| Production readiness | Phases 9–11 + Capstone Stage 7 |
| Staff-level depth | Queues, observability, threat modeling, load testing |

### L. Companion files in this repository

| Path | Purpose |
|------|---------|
| `templates/LEARNING_JOURNAL.md` | Progress + session notes |
| `templates/.env.example` | Safe env template |
| `templates/express-app-skeleton/` | Copy-paste Express starter |
| `course-assets/capstone-checklist.md` | Stage-by-stage capstone tracker |

---

## Final note

If you complete every ★ exercise, every mini-project, and the capstone through Stage 7 with honest self-grading, you will have the practical skill set expected of a professional Node.js backend developer — including the judgment to design APIs, model data, secure systems, and ship them.

**Start at Phase 0 today. Ship something small every week. Finish the store.**

—
*End of Node.js + Express.js Master Course*
