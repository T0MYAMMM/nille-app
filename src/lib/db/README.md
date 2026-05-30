# Drizzle / SQLite

Schema-as-code with `drizzle-orm` running on `expo-sqlite`. Migrations are
generated from `schema.ts` and committed alongside it so app boots are
deterministic across machines.

## Workflow

```bash
# After changing schema.ts:
npm run db:generate    # writes ./migrations/{0000_xxx.sql, meta/, migrations.js}
```

Then commit the generated `migrations/` directory.

## Runtime

`useDbMigrations()` is consumed by the root layout to apply pending
migrations before the app renders. Repositories should never apply
migrations themselves; they assume the DB is at the latest version.

## Conventions

- Persistence shapes (`*Row`, `*Insert`) live in `schema.ts`.
- Domain types live in `@/types`.
- Repositories map between them — never expose `*Row` to the UI.
- Timestamps stored as unix millis (integer). ISO conversion happens in
  repositories.
- Cascading deletes rely on `PRAGMA foreign_keys = ON` (set in `client.ts`).
