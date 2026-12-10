---
name: solidjs-project-structure
description: Organize and review source directories in the Rspack, SolidJS, and TypeScript template when placing modules, naming files and folders, identifying ownership, or moving code across import boundaries.
---

# SolidJS project structure

Find the application entry from the Rspack configuration, then follow imports to see how related code is currently organized. Use the nearest comparable feature as the placement and naming precedent. For a new project, start with the entry and the modules the application needs.

## Place code by ownership

- Keep the application entry, root composition, and registration of providers or routes easy to locate. Keep business logic next to the feature that owns it.
- Colocate a feature's private components, state, types, styles, and tests where that code is used. Name files after their responsibility, such as `OrderSummary.tsx` or `calculateOrderTotal.ts`. Apply the naming convention already used by adjacent modules.
- Add a folder when related files have a clear owner and grouping makes them easier to find. For example, when checkout gains several files, `features/checkout/CheckoutPage.tsx`, `features/checkout/OrderSummary.tsx`, and `features/checkout/calculateOrderTotal.ts` give each file a predictable home. Use the repository's existing directory names where they fit.
- Move a module to shared code when its contract is independent of the feature that introduced it and there is a concrete cross-feature use. Keep shared code independent of feature internals. When features need to interact, use an explicit public export or compose them at their nearest common owner.
- Prefer direct imports inside a feature. Use an explicit entry point such as a small `index.ts` when external callers need a stable API. Keep private files out of that entry point and avoid importing it from inside the feature.

## Verify structural changes

Trace references before moving a file. Update static imports, dynamic imports, test references, and stylesheet or asset paths that depend on the old location. Match import casing to filenames. When touching aliases, check resolution in Rspack and TypeScript as well as in any test runner that uses them. Use [rspack-best-practices](../rspack-best-practices/SKILL.md) if build configuration needs to change.

Run the available type-check and build commands for source moves, and exercise the affected entry point when a move changes how a lazy-loaded module resolves. In a directory review, connect each proposed move to a concrete lookup problem, unclear ownership, or dependency issue.
