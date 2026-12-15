# Changelog

## 1.6.1 — 2026-12-15

- Added a one-off Docker setup image for schema synchronization and optional non-production demo seeding.
- Updated the Compose installation guide with the bundled replica-set URL and first owner registration at `/register`.

## 1.6.0 — 2026-11-30

- Open the sample workspace directly from the public landing page.
- Follow a client handoff in the landing preview and scan a more compact dashboard.
- Updated the shared workspace and sign-in styling and marketplace gallery.

## 1.5.9 — 2026-11-24

- Standardized primary actions and CSV controls, widened task search, and improved Kanban card layout across viewport sizes.
- Gave the landing hero a larger product preview and added a four-screen workflow tour with sample data.
- Updated support guidance, branded the not-found page, and refreshed the marketplace gallery from the release build.

## 1.5.8 — 2026-11-24

- Redesigned the public landing page, authentication screens and CRM workspace for Vibe96 round 4.
- Put the pipeline and project lists before create forms, refreshed status feedback and corrected project filter overflow on tablet.
- Added a 1920 × 1080 product cover and screenshots, plus a 1080 × 1080 landing image.
- Updated Next.js to 16.4.6 and pinned the patched Effect 3.22.1 release in Prisma’s configuration dependency chain.

## 1.5.7 — 2026-11-16

- Reduced oversized headings and vertical spacing across the landing page, login flow, dashboard, CRM, projects, tasks, analytics and workspace settings.
- Preserved a consistent navy, cyan and white visual system while improving information density on desktop, tablet and mobile.
- Rebuilt the Vibe96 media set at the uploader-recommended 1920×1080 resolution, with a separate 1080×1080 square listing image.
- Documented Vibe96 Support's clarification that the earlier 400×225 reviewer instruction was incorrect.

## 1.5.6 — 2026-11-10

- Reworked the authentication screen into a responsive premium split layout.
- Added server-validated one-click Owner, Admin, and Member demo sessions without shipping a shared demo password to the browser.
- Unified the dashboard and admin shell with a dark navigation system, frosted header, consistent spacing, focus states, and responsive navigation.
- Added a reviewer-specific 16:9 marketplace media workflow plus a separate square list image.
- Refreshed release documentation and verification evidence for the second Vibe96 review request.

## 1.5.5 — 2026-11-09

- Added verified one-click public demo access for `OWNER`, `ADMIN`, and `MEMBER`, all scoped to the server-marked read-only demo workspace.
- Rebuilt the public landing page with a premium product-focused hero, real application imagery, feature and benefit sections, and prominent live-demo calls to action.
- Added a repeatable 1920×1920 Vibe96 media builder and a new cover image without contact details, website addresses, or social links.
- Added a browser regression covering all three demo roles and landing/login responsive overflow.

## 1.5.4 — 2026-11-04

- Responded to Vibe96 audit run 1853 with environment-supplied demo seeding, production seed refusal, a unit-level authorization policy regression, and additional MongoDB relation indexes.
- Added explicit fixed-status pipeline documentation, transactional deletion rationale, clean-install/dependency evidence, expanded VPS/Compose instructions, and a Prisma ERD.
- Confirmed `npm audit` and production audit report zero known vulnerabilities; retained tested dependency overrides and documented the future Auth.js major migration boundary.

## 1.5.3 — 2026-11-04

- Aligned the marketplace archive with Vibe96 submission requirements: explicit single-app architecture, buyer license note, database seed/index documentation, and first-owner/branding setup.
- Added an expanded AI architecture guide, Docker Compose MongoDB replica-set template, CSV unit regression, and route/server-action reference.
- Preserved the Vibe96 Standard License restriction against source-code resale despite conflicting generated requirement wording.

## 1.5.2 — 2026-11-04

- Fixed task status and overdue filters so dashboard results and CSV exports intersect every selected condition instead of overwriting status.
- Added a filter-aware empty task state and focused task-filter regression coverage.
- Added a dedicated server-only `PASSWORD_RESET_ORIGIN`; production reset delivery now fails closed before account lookup or token issuance when the origin is missing or unsafe.
- Updated the marketplace listing, release evidence and owner checklist for eleven screenshots and the remaining email/support/legal owner configuration.

## 1.5.1 — 2026-11-03

- Resolved the newly published development-tooling `minimatch` denial-of-service advisory through a Node 20-compatible lockfile override.
- Revalidated the Vibe96 release package and marketplace requirements against the current November 2026 guidance.

## 1.5.0 — 2026-10-27

- Added self-service email password reset through Resend with neutral request responses, MongoDB-backed per-IP/per-account rate limits, hashed 20-minute tokens, atomic single use, invalidation of outstanding links and prior JWT sessions, and password-change notifications.
- Added responsive forgot/reset/success/error screens, private-route indexing/referrer/cache protections, reset regression coverage, configuration documentation and owner release gates.

## 1.4.1 — 2026-10-27

- Added per-user JWT session-version validation; guarded operator password resets now invalidate every earlier session on its next protected request.
- Disabled shared-demo mutation controls in the UI while retaining server-side rejection against forged submissions.
- Added branded Home/Login navigation to public trust pages and a real configurable support CTA with an explicit unconfigured state.
- Migrated legacy money/priority browser-audit entry points to isolated temporary workspaces.
- Added an isolated two-session recovery regression and a visible version marker for release provenance.

## 1.4.0 — 2026-10-27

- Made CRM summary cards derive from the same filtered client dataset as the board and CSV export; added regression coverage for search, zero results, and reset.
- Enforced the persisted public-demo read-only policy across every dashboard mutation and added a browser check proving blocked writes leave data unchanged.
- Normalized FlowPilot CRM positioning and added honest included/not-included documentation.
- Added privacy, terms, configurable support/recovery guidance, canonical/Open Graph/Twitter metadata, a branded share image, robots rules, and a public-only sitemap.
- Added UTC year selection for won-value reporting using recorded `wonAt` timestamps and explicit all-time labels for open/lost values.
- Added an accessible inline task-status control to the workspace task board using the existing scoped mutation.
- Added deployment, marketplace, release-checklist, architecture, and implementation handoff documentation.

## 1.3.0 — 2026-10-26

- Added optional workspace-validated client links to project create/edit and linked-project context on client/project details.
- Added durable one-time Won-deal conversion backed by unique conversion records and MongoDB transactions.
- Added editable/clearable UTC date-only client follow-ups and task due dates with overdue, today, future, and completed states.
- Added timestamped plain-text client notes with author attribution and server-generated status/conversion activity.
- Added bounded workspace-scoped search and combined filters for clients, projects, and tasks.
- Added authorized filtered CSV exports with UTF-8, quoting/newline handling, a 5,000-row cap, and spreadsheet-formula safeguards.
- Added shared MongoDB-backed login and registration abuse limits with hashed identifiers.
- Added guarded end-to-end workflow, two-account isolation, rate-limit, date/CSV, responsive, and accessibility verification.
- Updated the synthetic demo seed, buyer documentation, marketplace listing, schema-sync instructions, and release evidence.

### Final audit corrections — 2026-10-20

- Fixed stale uncontrolled edit-form state after Server Action refreshes; task priority now remains synchronized after a save and an unchanged repeated save. Client, project, profile, and workspace edit forms use the same saved-value reset strategy.
- Added a guarded browser regression for `HIGH` to `URGENT` repeated saves across the project and workspace task boards.
- Recorded the earlier audit boundary that treated client-linked projects, won-deal conversion, dated activity, search/filter, CSV export, and due-date UI as roadmap scope; version 1.3 now ships those features.

## 1.2.0 — 2026-10-20

- Added exact two-decimal USD handling across client create/edit forms, cards, totals, analytics, and chart tooltips.
- Added optional MongoDB `Client.valueCents` storage using integer cents while preserving the legacy whole-dollar `value` field as a read fallback for existing records.
- Added server-side money validation for nonnegative amounts up to `$1,000,000,000.00`; exponent notation, non-finite values, and amounts with more than two decimal places are rejected.
- Labeled landing-page preview figures as illustrative sample data and replaced broad production-readiness claims with documented self-hosting prerequisites and limitations.
- Restricted project, task, and client deletion plus workspace identity changes to `OWNER` and `ADMIN`; regular `MEMBER` users retain authenticated create, edit, and status workflows.
- Made project deletion transactional and added scoped not-found checks to project, task, and client mutations.
- Hardened authentication failure recovery and made the destructive demo reset require the explicit `seed:demo` command against a persistently marked dedicated demo workspace.
- Locked the shared demo workspace identity, preserved safe legacy-demo upgrades, and added automated demo-safety tests.
- Added duplicate-submit pending states, a dashboard recovery boundary, and a standalone asset preparation step for reproducible local/VPS startup.
- Added route metadata, dashboard `noindex`, keyboard focus styles, form labels, mobile-dialog keyboard handling, an accessible chart summary, and an automated accessibility audit script.
- Pinned direct dependencies, patched the `deepmerge-ts` advisory through an override, and added security and third-party notice documentation.
- Documented the 1.2 schema upgrade, authorization scope, audit limitations, and marketplace disclosure requirements.

## 1.1.0 — 2026-10-18

- Replaced illustrative revenue data with workspace-scoped won-deal analytics.
- Defined Open Pipeline, Won Deal Value, and Lost Deal Value consistently in USD.
- Added client and task detail editing with scoped server validation.
- Improved populated CRM board layouts at desktop and tablet widths.
- Added singular/plural copy, status feedback, and destructive-action confirmations.
- Added six-viewport responsive auditing and focused CRM metric acceptance tests.

## 1.0.0 — 2026-10-18

- Initial commercial release.
- Workspace-scoped authentication and authorization.
- Project, task, Kanban, CRM pipeline, analytics, and settings modules.
- Vercel and Docker deployment paths.
- Validated Server Action inputs and workspace-scoped mutations.
- Security headers and reproducible setup documentation.
