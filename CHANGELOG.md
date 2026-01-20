# Changelog

## [0.6.0] - 2024-01-15

### Added

- Dashboard view with basic widgets
- User preferences store (Pinia)
- `useDashboard` composable for local widget state

### Changed

- Upgraded Vue Router to 4.x
- Migrated `UserStore` to Pinia (replaced legacy Vuex-style helper)

### Fixed

- Router guard not firing on first load (workaround in `router/index.js`)

---

## [0.5.0] - 2023-12-01

### Added

- Settings page
- `formatDate` in `utils/date.js`

### Fixed

- Build failing when `NODE_ENV=production` due to undefined `import.meta.env`

---

## [0.4.0] - 2023-10-20

### Added

- Initial dashboard layout
- `AuthGuard` component (deprecated pattern, see TODO in component)

### Known Issues

- Dashboard does not persist across reloads
- No export/import for dashboards

---

## [0.3.0] - 2023-09-10

### Added

- Login and profile views
- Basic routing

---

## [0.2.0] - 2023-08-01

### Added

- First Vite + Vue 3 setup
- `App.vue` and placeholder home view

---

## [0.1.0] - 2023-07-01

### Added

- Project bootstrap
- MVP scope: home, about, and a single demo component
