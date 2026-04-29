### Technical Deep Dive
1. **Scoring Logic**: How did you handle cases where an option might be missing a rating for a specific criterion?
2. **Svelte 5 Runes**: In `matrix.svelte.ts`, we use `$state`. If we wanted the `totalScore` to be automatically available on every `Option` object without calling a utility function in the template, how would you use `$derived` to achieve that?
3. **API Design**: Why is it important to validate the `optionName` on the server even if the client-side UI prevents empty submissions?
4. **Persistence**: For the `exportMatrix` implementation, how would you handle very large matrices to ensure the browser doesn't hang during the JSON stringification or download process?

### Architecture & Patterns
1. The store is currently a global singleton. What are the pros and cons of this approach in a SvelteKit application, particularly regarding Server-Side Rendering (SSR)?
2. How would you extend the `MatrixData` interface if we needed to support categories of criteria?
