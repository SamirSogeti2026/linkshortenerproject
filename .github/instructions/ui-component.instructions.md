---
description: Read this before creating or modifying UI components in this project.
---
# UI Components

This project relies entirely on the [shadcn/ui](https://ui.shadcn.com/) component library for all user interface elements.

## Guidelines

- **Use only shadcn/ui components.** Do not build or import custom UI components unless there is a compelling, documented reason that cannot be met by the library.
- **Styling** should be applied via Tailwind utility classes or the library's built-in props. Avoid introducing separate CSS modules or styled components unless absolutely necessary.
- When creating new pages or features, browse the existing components in the repository to discover reusable elements before reaching for custom code.
- If you believe the library is missing a component required by the design, discuss with the team; additional components should be added by extending shadcn/ui patterns, not by inventing new stacks.

## Import conventions

- Use path aliases (`@/components/ui/...`) if components are re-exported locally. Follow existing import patterns in the repo for consistency.

## Accessibility

- shadcn/ui prioritizes accessible markup. Retain accessibility features when customizing components (e.g. `aria-*` attributes, keyboard handling).

*Last Updated: February 13, 2026*