import { type MatrixData, type Option, type Criterion } from './types';

export function createMatrixStore() {
  let title = $state('New Decision');
  let criteria = $state<Criterion[]>([
    { id: '1', label: 'Cost', weight: 0.5 },
    { id: '2', label: 'Quality', weight: 0.5 }
  ]);
  let options = $state<Option[]>([
    { id: '1', name: 'Option A', ratings: { '1': 5, '2': 5 } }
  ]);

  return {
    get title() { return title; },
    set title(v) { title = v; },
    get criteria() { return criteria; },
    get options() { return options; },

    addOption(name: string) {
      const id = Math.random().toString(36).slice(2);
      const ratings: Record<string, number> = {};
      criteria.forEach(c => ratings[c.id] = 5);
      options.push({ id, name, ratings });
    },

    removeOption(id: string) {
      const index = options.findIndex(o => o.id === id);
      if (index !== -1) options.splice(index, 1);
    },

    updateRating(optionId: string, criterionId: string, value: number) {
      const option = options.find(o => o.id === optionId);
      if (option) option.ratings[criterionId] = value;
    },

    exportMatrix() {
      // TODO: Implement persistence_layer_export
      console.log('Export not implemented');
    }
  };
}

export const matrixStore = createMatrixStore();
