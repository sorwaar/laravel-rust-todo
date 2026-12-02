# Todo App — Laravel for Rust

A small full-stack todo app built to try out [Laravel for Rust](https://laravel.com/rust), the Rust web framework the Laravel team released in beta on December 1, 2026. It's an Axum + Inertia + React + TypeScript stack with a Laravel-flavored API (models, migrations, validation, auth, policies).

## Features

- Registration, login, logout (session-based auth)
- A per-user todos dashboard: create, edit, mark complete, delete
- Authorization via a `TodoPolicy` so you can only touch your own todos
- Paginated listing (25 per page) so it stays fast at any scale — load-tested at 10,000 rows

## Stack

- [Laravel for Rust](https://laravel.com/rust/docs) (beta) — routing, ORM, auth, validation
- SQLite for storage
- Inertia + React + TypeScript + Tailwind for the frontend

## Getting started

Install prerequisites (Rust 1.99+, Node.js LTS, Git), then the Laravel CLI:

```sh
curl -fsSL https://laravel.com/install.sh | sh
```

Clone this repo, then:

```sh
cp .env.example .env
# generate a fresh key for your own .env, e.g.:
#   APP_KEY=base64:$(openssl rand -base64 32)
laravel migrate
laravel dev
```

Visit `http://127.0.0.1:8000`.

## Project layout

- `src/app.rs` — app configuration: routing, auth guard, migrations, middleware
- `src/routes/web.rs` — route definitions
- `src/http/handlers/` — `auth` (register/login/logout) and `todos` (CRUD) handlers
- `src/models/` — `User` and `Todo` models, with `Todo`'s ownership policy alongside it
- `database/migrations/` — schema
- `database/seeders/stress.rs` — bulk-inserts 10,000 todos for load testing (`laravel db:seed stress`)
- `resources/js/pages/` — Inertia React pages (`Welcome`, `auth/Login`, `auth/Register`, `Todos/Index`)

## License

MIT — see [LICENSE.md](LICENSE.md).
