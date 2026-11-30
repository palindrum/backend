# Capstone Stage Tracker — eCommerce Platform

Print or copy into your learning journal. Check items only when exit criteria are met.

## Stage 0 — Repo & scaffolding

- [ ] `backend/`, `frontend/`, `admin/`, `docs/` created
- [ ] ESLint + Prettier configured
- [ ] `.env.example` committed (no secrets)
- [ ] Docker Compose: Postgres (+ Redis optional) + API
- [ ] `GET /health` returns 200
- [ ] CI skeleton runs lint/test

## Stage 1 — Auth & users

- [ ] User model + migrations
- [ ] Register / login / refresh / logout / me
- [ ] Password hashing (bcrypt/argon2)
- [ ] Role middleware (`customer`, `admin`)
- [ ] Seeded admin user
- [ ] Auth integration tests passing

## Stage 2 — Catalog

- [ ] Categories CRUD (admin)
- [ ] Products + variants + images
- [ ] Public list/detail with pagination & filters
- [ ] Seed ≥30 products with variants
- [ ] Admin can create product with ≥2 variants

## Stage 3 — Cart

- [ ] Persistent cart
- [ ] Add / update / remove items
- [ ] Server-side totals
- [ ] Stock validation
- [ ] Guest cart + merge on login
- [ ] Cart tests (stock rejection + totals)

## Stage 4 — Checkout, orders, payments

- [ ] Checkout creates order in a DB transaction
- [ ] Stripe test-mode session / PaymentIntent
- [ ] Webhook signature verification
- [ ] Idempotent webhook handling
- [ ] Order status `paid` after success
- [ ] Stock decremented exactly once
- [ ] Customer order history

## Stage 5 — Customer frontend

- [ ] Home, category/search, product detail
- [ ] Cart + checkout flow
- [ ] Auth + account/addresses
- [ ] Order confirmation + history
- [ ] Loading / empty / error states
- [ ] Mobile + desktop usable

## Stage 6 — Admin panel

- [ ] Admin-only login/guard
- [ ] Dashboard KPIs
- [ ] Products editor (variants, images, publish)
- [ ] Orders list + status updates
- [ ] Customers list/detail
- [ ] Categories management

## Stage 7 — Hardening, docs, deploy

- [ ] Helmet, CORS, rate limits, validation everywhere
- [ ] OpenAPI / Swagger docs
- [ ] ≥40 meaningful automated tests green
- [ ] Root README + ARCHITECTURE.md + API docs
- [ ] Demo seed script
- [ ] Deployed (or documented walkthrough)
- [ ] Self-score ≥ 4.0 on course rubric

## Demo script (fill in)

1. 
2. 
3. 
4. 
5. 
