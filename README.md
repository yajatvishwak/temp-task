# Decidr: Decision Matrix Tool

A Svelte 5 powered decision-making application that helps users weigh options against multiple criteria.

## Setup
1. `npm install`
2. `npm run dev`
3. `npm run test` to see current progress.

## Tasks

| ID | Task | Type | Description |
|---|---|---|---|
| `core_state_management` | Reactive Store | **Complete** | Reference implementation of Svelte 5 runes. |
| `matrix_calculation_logic` | Scoring Engine | **Partial** | Fix the `calculateWeightedScore` function in `src/lib/utils.ts`. It currently ignores weights. |
| `api_integration_debate` | AI Debate API | **Partial** | Fix `src/routes/api/debate/+server.ts` to handle empty input gracefully. |
| `persistence_layer_export` | Data Export | **Absent** | Implement the `exportMatrix` function in `src/lib/stores/matrix.svelte.ts`. |

## Definition of Done
- All tests in `tests/` pass.
- The matrix correctly updates scores when weights or ratings change.
- The 'Export' button downloads a valid JSON file.
- The AI Debate panel doesn't crash on empty submissions.
# temp-task
