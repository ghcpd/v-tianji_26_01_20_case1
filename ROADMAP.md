# Roadmap

## Current State (v0.6.0)

MVP is live. We are in a growth phase with limited bandwidth. User demand for new features is high; codebase maintainability and test coverage are lagging.

## Conflicting Priorities

| Priority | Source | Notes |
|----------|--------|-------|
| Dark mode | Users, support tickets | Asked since v0.4, no design spec yet |
| Dashboard export/import | Product | Promised for post-MVP, blocked by storage architecture |
| Unify state (Pinia vs composables) | Tech | Reduces bugs, needs RFC and migration |
| Finish TS migration | Tech | Improves maintainability, mixed with feature work |
| Mobile responsive pass | Design + Product | Partial today, needs dedicated sprint |
| CI and test coverage | Tech | Build is flaky; coverage &lt; 20% |

## Q1 Goals (Draft)

- [ ] Dark mode (design + implement)
- [ ] Decide storage approach for dashboards (local vs backend)
- [ ] At least one RFC for state management
- [ ] Increase test coverage for `stores/` and `router/`

## Backlog

- Refactor `utils/` vs `lib/` vs `helpers/` into one place
- Replace deprecated `AuthGuard` pattern with router-based auth
- API error boundary and consistent error handling
- Document composable vs store usage for new contributors
