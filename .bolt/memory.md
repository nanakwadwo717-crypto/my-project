# Project memory

## Product intent & audience

- Novakora Edu: AI-powered EdTech ecosystem connecting teachers and students via intelligent teaching tools, interactive learning resources, and personalized academic support.
- Primary audience: Ghanaian basic-school teachers and students (KG through JHS / Basic 9). SHS is out of scope, flagged "coming soon."
- Curriculum follows Ghana's Common Core Programme levels: KG 1–2, Lower Primary (Basic 1–3), Upper Primary (Basic 4–6), Junior High (Basic 7–9, BECE prep).
- Student-facing flows are kid-friendly (big buttons, bright colours, minimal text), distinct from teacher-facing design.
- Teacher portal (new, `/teacher-portal`): add student accounts, post assignments with photos, view all scores — three tabs on one page, same database as student app.

## Brand personality & voice

- Playful, warm, and aspirational — "Happy Teachers. Excited Pupils."
- Education-forward but joyful; SHS framed as future expansion, not a limitation.

## Visual design & UX direction

- Beautiful, non-cookie-cutter, production-quality pages.
- Custom illustrated SVG scenes as "photo" cards while stock photos unavailable; real photos intended later.
- Signature interaction: floating cards (gentle up/down motion) with 3D flip reveal (auto-flip interval + hover). Front = illustrated scene, back = caption.
- Tabbed curriculum levels (KG / Lower Primary / Upper Primary / JHS); reusable animation utilities for flip + floating motion.
- Student dashboard: dark left side menu, distinct fully-working pages, large touch targets, celebration/feedback cards.
- Student login: big Name / Class Code picker / Password fields with large yellow Login button.
- Teacher portal: three-tab layout with side-by-side form + list pattern (form left, live list right) for Add Students and Post Assignments.

## Decisions, constraints & rationale

- Tech: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` alias to `src/`. No extra UI/icon packages unless necessary.
- Supabase via singleton client module (URL + publishable anon key in ignored env file; no secrets committed).
- Teacher auth: email/password sign-up/login with teacher/student role selection, shared auth context in its own module (Fast Refresh fix), protected dashboard rendering workspace by role.
- Student login: name + class_code + password checked against `students` table; password verification in-database (secure function) so passwords are never exposed. Routes: `/students-login`, `/student-dashboard`, `/teacher-portal`.
- Failure message exactly: "Wrong Name, Class Code or Password, try again".
- Class code mapping fixed: 001–009 → Basic 1–Basic 9.
- Tables: `students` (name, class_code, password), `assignments` (text + photo, filtered by class_code), `student_scores`. Sample logins: Gilbert/005/1234, Ama/003/1234, Kwame/008/1234.
- Student dashboard pages: Home, My Assignment (class-filtered), Score (assignment marks + puzzle points), Quiz Generator (5 MCQs per topic, immediate score), Fun (word puzzles, +10 points per correct answer).
- Teacher portal capabilities: create students (duplicate-name-in-class guard), post assignments with class, title, instructions, optional due date, photo upload (≤5 MB) to a private storage bucket with folder-scoped policies; students get secure temporary photo URLs. Scores tab shows totals plus per-result breakdown.
- Teacher portal is currently unprotected (no sign-in gate) — flagged; candidate for wiring behind teacher auth.
- Only basic-school subjects; JHS tab surfaces BECE prep; upper primary includes Integrated Science, RME, Computing, French.

## Open questions & assumptions

- Protect teacher portal behind teacher sign-in? User was offered this; awaiting confirmation.
- Quiz Generator question sourcing per topic (DB content vs. generation logic).
- Whether adding students/assignments via portal replaces direct Supabase edits or needs more admin tooling.
- Real photos: when/how to replace illustrated placeholders (availability, licensing).
- SHS content: genuinely planned or placeholder?
- Accessibility of auto-flipping/floating animations (prefers-reduced-motion handling unconfirmed).
- Localization: whether Ghanaian Language subjects need multi-language UI or are content-only.
- Supabase schema: RLS policies, teacher↔student linking, profiles table for teacher roles (role may live only in app state/metadata).
- Auth flows (email confirmation, password reset, OAuth) and student password handling/rotation policy unresolved.