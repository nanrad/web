import type { IngredientCategory } from '../../types';
import { ALL_CATEGORIES, CATEGORY_LABELS, COOKING_YIELD_MULTIPLIERS } from '../../constants/targets';

interface CategorySelectorProps {
  value: IngredientCategory;
  onChange: (category: IngredientCategory) => void;
}

export function CategorySelector({ value, onChange }: CategorySelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Category
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as IngredientCategory)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {ALL_CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {CATEGORY_LABELS[category]} (x{COOKING_YIELD_MULTIPLIERS[category]})
          </option>
        ))}
      </select>
      <p className="mt-1 text-xs text-gray-500">
        Cooking yield: raw weight x {COOKING_YIELD_MULTIPLIERS[value]}
      </p>
    </div>
  );
}
