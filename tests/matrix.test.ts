import { describe, it, expect } from 'vitest';
import { calculateWeightedScore } from '../src/lib/utils';
import type { Option, Criterion } from '../src/lib/types';

describe('Scoring Logic', () => {
  const criteria: Criterion[] = [
    { id: 'c1', label: 'Price', weight: 0.8 },
    { id: 'c2', label: 'Speed', weight: 0.2 }
  ];

  const option: Option = {
    id: 'o1',
    name: 'Test',
    ratings: { 'c1': 10, 'c2': 0 }
  };

  it('should calculate weighted score correctly', () => {
    // 10 * 0.8 + 0 * 0.2 = 8
    const score = calculateWeightedScore(option, criteria);
    expect(score).toBe(8);
  });

  it('should handle zero weights', () => {
    const zeroCriteria = criteria.map(c => ({ ...c, weight: 0 }));
    expect(calculateWeightedScore(option, zeroCriteria)).toBe(0);
  });
});
