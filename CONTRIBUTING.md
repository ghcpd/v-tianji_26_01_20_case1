# Contributing

## Branch Strategy

- `main` – stable, deployable
- `develop` – integration (sometimes out of sync, see #42)
- Feature branches: `feature/description` or `fix/description`

## PR Process

1. Open PR against `develop` (or `main` if hotfix).
2. One approval required. CI runs `npm run build` and `npm run test`.
3. Squash merge preferred; we have not fully agreed on this (see discussion in #38).

## Roadmap and Priorities

We track work in GitHub Issues with labels: `feature`, `tech-debt`, `architecture`, `collab`.

Current tension: users request dark mode and dashboard export (high impact, `feature`), while `main` has accumulated tech debt (stores + composables mix, TS migration) and the build/config needs cleanup. Team size is small; we prioritize shipping over refactors but technical issues are slowing feature work. See ROADMAP.md and project board for quarterly goals.

## Code Style

- Prefer TypeScript for new files; existing .js is being migrated gradually.
- Use Pinia for app-wide state; composables for view-local state. (We are not fully consistent yet.)
