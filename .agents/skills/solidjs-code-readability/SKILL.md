---
name: solidjs-code-readability
description: Improve or review the readability of TypeScript and TSX in the SolidJS template when naming, control flow, component responsibilities, or data flow is hard to follow.
---

# SolidJS code readability

Read the surrounding component and its callers first. Follow nearby naming and formatting conventions. For SolidJS 2.0 API or reactivity questions, use [solidjs-v2](../solidjs-v2/SKILL.md). Use [solidjs-v2-reviewer](../solidjs-v2-reviewer/SKILL.md) for a SolidJS 2.0 correctness review.

## Make the behavior visible at the call site

- Name values for what they mean where they are used. Use `canSubmitOrder` for a business decision and `handleSubmit` for the event handler that acts on it. Preserve the distinction between an accessor and the value it returns.
- Keep the component's primary render path easy to find. Prefer named handlers for multi-step JSX callbacks and named predicates for nested business conditions. Keep short expressions inline when their meaning is clear.
- Put the business rule in a plain TypeScript function when it can take values and return a result. Keep the reactive reads at the existing tracked call site. For example, pass `quantity()` from the JSX expression or derived computation that already reads it. Reading it once during component setup could freeze the result.
- Keep local prop, state, and payload types near their owner. Make the contract clear at module boundaries and let TypeScript infer local expressions with obvious types. Model distinct UI states with a discriminated union when independent flags allow impossible combinations.
- Extract a component when its name and props let the reader understand a distinct region without reading its implementation. Extract a helper when naming a rule reduces the information a caller must hold in mind. Keep closely coupled code together. Explain business constraints and reactive timing in comments where the code alone cannot convey them.

For a readability-only change, preserve public props, behavior, and the timing of reactive reads, effects, and cleanup. In a review, point to the precise expression or call site that is difficult to follow and suggest the smallest change that clarifies it. For module placement or cross-module dependencies, use [solidjs-project-structure](../solidjs-project-structure/SKILL.md).
