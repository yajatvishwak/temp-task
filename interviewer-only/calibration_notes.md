### Calibration Overview
This exercise evaluates a candidate's proficiency with modern Svelte 5 (Runes), TypeScript, and basic API design. The scaffold is small but requires attention to detail in logic, state management, and edge-case handling.

### Scoring Guide

#### Level 0 (Below Bar)
- Fails to fix the basic math bug in `calculateWeightedScore`.
- API validation is missing or returns incorrect status codes (e.g., 500 instead of 400).
- Export functionality is broken or produces invalid JSON.
- Code ignores TypeScript types or uses `any` excessively.

#### Level 2 (Typical Hire)
- Fixes the scoring logic correctly using `rating * weight`.
- Implements basic `if (!optionName)` validation in the API.
- Implements `exportMatrix` using `JSON.stringify` and a basic Blob/URL download approach.
- All existing tests pass.

#### Level 4 (Strong Signal)
- **Robustness:** Handles edge cases in scoring (e.g., missing ratings in the map).
- **UX/DX:** The export functionality handles the filename gracefully (e.g., using the matrix title).
- **Svelte 5 Mastery:** Demonstrates clear understanding of `$state` and `$derived` if they choose to refactor the scoring to be reactive within the store.
- **Testing:** Adds a new test case for a scenario not covered by the scaffold (e.g., exporting an empty matrix).
