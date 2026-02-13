---
description : Read this before implementing or modifying authentication in the project.
---
# Authentication

This document covers all authentication-related conventions for the Link Shortener project.

## Primary Provider

- **Clerk** is the *sole* authentication mechanism used throughout the app.
- Do **not** introduce any other auth libraries, home‑grown code, or custom JWT logic.

## Protected Routes

- The `/dashboard` page is a **protected** route.
- Any attempt to access `/dashboard` must verify that the user is authenticated via Clerk.
  - Use Clerk's `auth()` utilities or `<SignedIn>`/`<SignedOut>` components in server and client code.
  - If the user is not logged in, they should be redirected to the public landing page or shown a sign‑in modal.

## Redirects

- If an authenticated user visits the public home page (`/`), they should be automatically redirected to `/dashboard`.
- Handle this logic on the server (middleware or page loader) to avoid flashing content.

## Sign‑in / Sign‑up UX

- All sign‑in and sign‑up flows must launch as **Clerk modals**.
- Never navigate the user to a separate page for authentication unless explicitly required by Clerk.
- Modals should be triggered from buttons or links in the UI (e.g. "Sign in" / "Create account").

## Notes for Developers

- When writing new components or pages that require authentication, reference this document and existing examples in the repo.
- Always keep environment variables (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`) up to date.
- Avoid copying authentication logic between files; use shared helpers or the official Clerk React/Next integration.

*Last Updated: February 13, 2026*