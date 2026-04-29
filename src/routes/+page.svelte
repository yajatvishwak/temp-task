<script lang="ts">
  import { matrixStore } from '$lib/stores/matrix.svelte';
  import { calculateWeightedScore, formatScore } from '$lib/utils';
</script>

<div class="p-6">
  <h1 class="text-2xl font-bold mb-4">{matrixStore.title}</h1>
  
  <table class="w-full border-collapse">
    <thead>
      <tr>
        <th class="border p-2">Option</th>
        {#each matrixStore.criteria as criterion}
          <th class="border p-2">{criterion.label} (w: {criterion.weight})</th>
        {/each}
        <th class="border p-2 bg-gray-50">Total Score</th>
      </tr>
    </thead>
    <tbody>
      {#each matrixStore.options as option}
        <tr>
          <td class="border p-2 font-medium">{option.name}</td>
          {#each matrixStore.criteria as criterion}
            <td class="border p-2">
              <input 
                type="number" 
                min="1" max="10"
                value={option.ratings[criterion.id]}
                oninput={(e) => matrixStore.updateRating(option.id, criterion.id, +e.currentTarget.value)}
                class="w-16 p-1 border rounded"
              />
            </td>
          {/each}
          <td class="border p-2 bg-gray-50 font-bold">
            {formatScore(calculateWeightedScore(option, matrixStore.criteria))}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>

  <div class="mt-4 flex gap-2">
    <button 
      onclick={() => matrixStore.addOption('New Option')}
      class="px-4 py-2 bg-blue-600 text-white rounded"
    >
      Add Option
    </button>
    <button 
      onclick={() => matrixStore.exportMatrix()}
      class="px-4 py-2 border border-gray-300 rounded"
    >
      Export JSON
    </button>
  </div>
</div>
