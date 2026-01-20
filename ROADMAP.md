# Roadmap

## Current State (v0.6.0)

MVP is live. We are in a growth phase with limited bandwidth. User demand for new features is high; codebase maintainability and test coverage are lagging.

---

## Why We Need a Roadmap Now

This project works, but **organic growth has created divergent patterns** and overlapping work. Contributors are making reasonable but **uncoordinated decisions** about state management (Pinia vs composables), file organization (utils vs lib vs helpers), language (TypeScript vs JavaScript), and architecture (data persistence strategy).

**Without a roadmap:**
- Contributors unknowingly build on unstable foundations (e.g., dashboard export depends on an undefined storage model)
- Parallel work conflicts or duplicates effort (e.g., two date utility files, mixed state patterns)
- Feature requests compete with technical foundation work, with no clear sequencing
- New contributors receive inconsistent guidance on patterns to follow

**A milestone-based roadmap provides:**
- **Sequencing clarity**: what must be decided first before dependent work begins
- **Parallel work boundaries**: where teams can work independently vs where they must coordinate
- **Shared vocabulary**: agreed patterns that reduce review cycles and rework
- **Explicit deferral**: what we're intentionally not doing, so contributors stop proposing it

This is a **coordination tool**, not a contract. It will evolve as we learn, but it provides the alignment we currently lack.

---

## Milestone Structure: 3 Phases

### **Phase 1: Architectural Foundations** (8-10 weeks)
**Purpose:** Resolve the core architectural uncertainties blocking dependent work and creating contributor friction.

**Outcome:** A stable foundation where contributors can build features without fighting inconsistent patterns or waiting on unresolved decisions.

#### Key Decisions to Resolve:
1. **State management convention** – Decide and document when to use Pinia stores vs composables. This is currently inconsistent (`user.js` uses Pinia, `useDashboard.js` uses composables), causing confusion for new code.
   
2. **Data persistence strategy** – Decide whether dashboard data is client-side (localStorage), backend-persisted, or hybrid. This blocks dashboard export/import work and any multi-device sync features.

3. **Module organization** – Consolidate `utils/`, `lib/`, `helpers/` into one structure with clear purpose. Currently we have duplicate `formatDate()` functions in two locations with TODO comments pointing to each other.

4. **TypeScript migration path** – Establish whether we're committing fully to TypeScript or maintaining a mixed codebase, and document the migration sequence (e.g., "new files only" vs "migrate by module").

#### Success Criteria:
- **RFC or decision log** published for each of the above, even if simple
- **Contributing guide updated** with clear patterns for new code
- **At least one example migration** completed (e.g., consolidate date utilities, or migrate one store to established pattern)

#### Why This Comes First:
Nearly all feature work touches these areas. Without resolution:
- Dashboard export PRs will be blocked or rework storage twice
- New contributors receive conflicting feedback on PRs ("use Pinia" vs "use composables")
- TypeScript migration continues ad-hoc, creating more mixed code
- Test coverage remains low because patterns are unstable

---

### **Phase 2: Stabilization & Developer Experience** (6-8 weeks)
**Purpose:** Improve reliability, testing, and contributor confidence so that feature velocity can increase sustainably.

**Outcome:** A codebase where contributors can ship features faster because they trust the CI, have test examples to follow, and errors are surfaced clearly.

#### Focus Areas:
1. **Test infrastructure** – Achieve >40% coverage for stores and composables. Not aiming for 100%, but enough to catch regressions and provide patterns for new code.

2. **Error handling consistency** – Implement a standard pattern for API errors (currently "inconsistent; some views swallow errors"). This affects user trust and debuggability.

3. **CI reliability** – Fix flaky builds. Currently "build is flaky", which slows PR velocity and reduces confidence in test results.

4. **Authentication pattern** – Migrate from `AuthGuard` component to router-level guards (already flagged as "deprecated pattern"). This is a single-direction change that affects security assumptions.

#### Dependency Example:
- **Test coverage work** should wait until Phase 1's state management patterns are stable, otherwise we'll write tests for patterns we're about to change.
- **Error handling** can begin in parallel once API/storage decisions from Phase 1 are clear, but not before.

#### Success Criteria:
- CI runs green consistently (>95% pass rate over 2 weeks)
- New PRs include tests following documented patterns
- Contributors can debug API failures locally without reading source code

#### Why This Comes Second:
Phase 1 decisions unlock this work. We can't write stable tests or error patterns if the underlying architecture is in flux. Once foundations are clear, this work can proceed in parallel across different modules.

---

### **Phase 3: Expand Capabilities** (10+ weeks, ongoing)
**Purpose:** Deliver high-value user-facing features on top of stable foundations.

**Outcome:** Users get requested features (dark mode, dashboard export, mobile) delivered reliably without introducing new technical debt.

#### Now Unblocked:
1. **Dark mode** – Design and implement. Blocked until Phase 1 decides if we're introducing a theming system (affects store/composable decision). Frequently requested, but rushing it without a pattern decision would create rework.

2. **Dashboard export/import** – Implement based on Phase 1's storage architecture decision. Can't proceed meaningfully until that's resolved.

3. **Mobile responsive pass** – Requires design coordination, but can proceed in parallel with other work once Phase 2's error handling ensures we catch mobile-specific bugs.

4. **Additional user-requested features** – Prioritize based on impact, now that we can deliver them without fighting the codebase.

#### Parallel Work Strategy:
- **Dark mode** and **mobile responsive work** can proceed in parallel if they touch different components
- **Dashboard export** work must follow Phase 1's storage decision sequentially
- **New features** can be distributed across contributors as long as they follow Phase 1's patterns and include Phase 2's tests

#### Success Criteria:
- Ship at least 2 of the top 3 user-requested features
- New features ship with tests and documented patterns
- Technical debt does not accumulate faster than it's being addressed

---

## Key Uncertainties and Impact of Inaction

### **1. Storage Architecture (Phase 1, Highest Impact)**
**Decision:** Where is dashboard data persisted?

**Impact if not resolved:**
- Dashboard export/import work stalls indefinitely or gets built twice
- Multi-device sync requests cannot be evaluated
- Contributors make local decisions that conflict (e.g., one PR uses localStorage, another assumes backend)

**Resolution by:** End of Phase 1 (Week 8-10)

---

### **2. State Management Pattern (Phase 1, High Friction)**
**Decision:** When to use Pinia vs composables?

**Impact if not resolved:**
- Every PR with state triggers debate, slowing reviews
- New contributors copy inconsistent patterns, creating more inconsistency
- Refactoring becomes riskier as mixed patterns grow

**Resolution by:** End of Phase 1 (Week 6)

---

### **3. TypeScript Commitment (Phase 1, Medium Priority)**
**Decision:** Are we fully migrating or maintaining a mixed codebase?

**Impact if not resolved:**
- Migration continues ad-hoc, creating more mixed code without end state
- Type safety benefits diluted by mixed usage
- Contributors uncertain whether to write new files in TS or JS

**Resolution by:** End of Phase 1 (Week 8)

**Note:** We can defer full migration to Phase 3+ if we decide "new files only", but the **decision itself** must happen in Phase 1.

---

### **4. CI Flakiness (Phase 2, Velocity Impact)**
**Issue:** Flaky builds slow PR merges and reduce trust.

**Impact if not resolved:**
- Contributors re-run CI multiple times, wasting time
- False negatives cause good PRs to be delayed
- False positives allow regressions to slip through

**Resolution by:** End of Phase 2 (Week 16-18)

---

## Intentionally Out of Scope (For Now)

### **Deferred to Future Phases:**

**1. Advanced Analytics / Reporting**
- **Why deferred:** Requires stable storage and export foundation first. Attempting now would block on Phase 1 decisions.
- **When to revisit:** After Phase 3's export/import work proves the data model is stable.

**2. Multi-language Internationalization (i18n)**
- **Why deferred:** Small contributor bandwidth, and current user base is English-speaking. Would add complexity to every UI change.
- **When to revisit:** If user base grows internationally OR a dedicated contributor champions it post-Phase 3.

**3. Design System / Component Library Overhaul**
- **Why deferred:** Would touch every component, creating massive merge conflicts during active feature work. Current components are functional.
- **When to revisit:** After Phase 3 if component inconsistency becomes a measurable UX or maintenance burden.

**4. Backend Rewrite / Microservices Split**
- **Why deferred:** Out of scope for a frontend-focused project at this scale. Adds operational complexity we're not staffed for.
- **When to revisit:** Only if monolith becomes a bottleneck (not currently the case).

**5. Automated Visual Regression Testing**
- **Why deferred:** High setup cost, low return while we're still changing patterns frequently.
- **When to revisit:** After Phase 2's test infrastructure is mature and UI is more stable.

### **Why We Explicitly Defer:**
These are **reasonable ideas** that contributors will propose. By documenting why they're deferred, we:
- **Save review time** – can point to this doc instead of relitigating each time
- **Set expectations** – contributors know it's not about idea quality, but timing
- **Stay focused** – avoid scope creep during critical foundation work

---

## How This Roadmap Guides Coordination

### **For Contributors:**
- **Before proposing a PR:** Check which phase it fits. Phase 1 work gets priority review; Phase 3 work may be deferred.
- **For new features:** If they depend on an unresolved Phase 1 decision, start a discussion in Issues first rather than building on assumptions.
- **For refactoring:** Phase 2 is the window for cross-cutting improvements. Outside Phase 2, keep refactors localized.

### **For Maintainers:**
- **PR prioritization:** Phase 1 > Phase 2 > Phase 3, regardless of contributor excitement.
- **Decision deadlines:** Phase 1 decisions have target dates. If blocked, escalate rather than deferring.
- **Milestone progress:** Track in GitHub Projects. If a phase is taking 2x longer, reassess scope rather than rushing.

### **For Dependencies:**
- **Dashboard export** → Blocked until Phase 1's storage decision
- **Test coverage** → Should wait until Phase 1's patterns are stable
- **Dark mode** → Can start design in Phase 1, but implementation waits until theming pattern is decided
- **New feature work** → Can proceed in parallel if it follows Phase 1's patterns and doesn't conflict with Phase 2 refactors

### **Example: A Contributor Wants to Add Dashboard Sharing**
1. **Check dependencies:** Requires storage architecture (Phase 1) and possibly backend API (out of scope).
2. **Current guidance:** "Great idea! This depends on our storage decision (see Phase 1). Once that's resolved, let's discuss the sharing mechanism. For now, can you document the use case in an Issue?"
3. **Without roadmap:** Contributor builds full PR assuming localStorage, then discovers product wants backend sync, requiring complete rework.

---

## Roadmap Governance

**This is a living document**, not a contract:
- **Phases may overlap** if we have parallel capacity
- **Timelines are estimates** based on current contributor availability
- **Decisions may change** as we learn, but changes will be documented
- **New information** (e.g., major user feedback, contributor availability shifts) can trigger roadmap updates

**Updates reviewed:** Monthly in maintainer sync. Major changes announced in Issues.

**Feedback welcome:** Open an Issue tagged `roadmap` if you see gaps, dependencies, or better sequencing.

---

## Summary

**Phase 1** resolves architectural decisions blocking dependent work.
**Phase 2** stabilizes the codebase so features can ship reliably.
**Phase 3** delivers user-requested features on stable foundations.

Uncertainties around storage, state patterns, and TypeScript must be resolved first. Without this sequencing, contributors will build features that require rework when underlying decisions change.

We're intentionally deferring scope expansion (i18n, design systems, backend rewrites) until current work is stable and contributor bandwidth allows.

This roadmap prioritizes **coordination over velocity** in the short term, so we can increase **sustainable velocity** in the long term.
