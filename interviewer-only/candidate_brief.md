# Decidr Take-Home Exercise

Welcome! You are tasked with improving **Decidr**, a decision-matrix tool built with **Svelte 5** and **SvelteKit**. The application allows users to compare options against weighted criteria, but several core features are buggy or missing.

## Objectives

Your goal is to complete the following tasks:

1.  **Fix Scoring Logic**: The function `calculateWeightedScore` in `src/lib/utils.ts` currently ignores the weights assigned to criteria. Update it so that the total score is the sum of `rating * weight` for each criterion.
2.  **API Validation**: The AI Debate API (`src/routes/api/debate/+server.ts`) crashes or behaves unexpectedly when an empty option name is provided. Implement validation to return a `400 Bad Request` if the input is invalid.
3.  **Implement Data Export**: Users need to save their work. Implement the `exportMatrix` function in `src/lib/stores/matrix.svelte.ts`. This should trigger a browser download of a JSON file containing the current `title`, `criteria`, and `options`.
4.  **Verify with Tests**: Ensure all tests in the `tests/` directory pass.

## Setup Instructions

1.  Install dependencies: `npm install`
2.  Start the development server: `npm run dev`
3.  Run the test suite: `npm run test`

## Constraints

-   Maintain the existing **Svelte 5 Runes** architecture (`$state`, etc.).
-   Ensure TypeScript types are respected and updated if necessary.
-   Do not add heavy external dependencies for the export functionality; standard Web APIs (Blob, URL.createObjectURL) are preferred.

## Definition of Done

-   `npm run test` passes all 4+ tests.
-   The "Total Score" column in the UI correctly reflects weighted values.
-   Clicking "Export" (once wired to the UI) downloads a valid `.json` file.
-   The API returns a clean error message for empty strings.
