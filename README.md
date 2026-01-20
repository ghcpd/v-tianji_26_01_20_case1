# Roadmap Demo App

This project started as an MVP and is now entering its growth phase.

## Tech Stack

- Vue 3, Vite
- Pinia (partial), local state in composables
- Vue Router
- TypeScript migration in progress (src mixed .ts and .js)
- Vitest (tests exist, coverage low)

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

- `src/stores/` – Pinia stores (user, settings)
- `src/composables/` – local state and logic
- `src/components/` – UI components
- `src/views/` – route views
- `src/utils/` – shared utilities (see also `src/lib/`, `src/helpers/` for legacy)
- `tests/` – unit and integration tests

## Known Gaps

- No dark mode; users have requested it since v0.4.
- Export/import of dashboards not implemented; planned for post-MVP.
- Mobile layout works but is not fully responsive; needs design pass.
- API error handling is inconsistent; some views swallow errors.

## Contributing

See CONTRIBUTING.md for branch strategy and PR process. We use GitHub Issues for roadmap and milestones.
