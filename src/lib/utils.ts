import type { Option, Criterion } from './types';

/**
 * Calculates the weighted score for an option.
 * BUG: This currently just sums the ratings and ignores the weights.
 */
export function calculateWeightedScore(option: Option, criteria: Criterion[]): number {
  let total = 0;
  criteria.forEach(c => {
    const rating = option.ratings[c.id] || 0;
    // Intentional bug: should be (rating * c.weight)
    total += rating; 
  });
  return total;
}

export function formatScore(score: number): string {
  return score.toFixed(2);
}
