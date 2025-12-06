import { useState, useMemo } from 'react';
import type { USDAFood, NutrientInfo, IngredientCategory, RecipeIngredient } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { CategorySelector } from './CategorySelector';
import { calculateNutrients, calculateCookedWeight } from '../../utils/nutritionCalculations';
import { PREVIEW_PORTION_GRAMS, COOKING_YIELD_MULTIPLIERS, CATEGORY_LABELS } from '../../constants/targets';

interface IngredientPreviewProps {
  food: USDAFood;
  nutrients: NutrientInfo;
  onAdd: (ingredient: RecipeIngredient) => void;
  onCancel: () => void;
}

export function IngredientPreview({
  food,
  nutrients,
  onAdd,
  onCancel
}: IngredientPreviewProps) {
  const [category, setCategory] = useState<IngredientCategory>('other');
  const [rawWeight, setRawWeight] = useState<string>('200');

  const rawWeightNum = parseFloat(rawWeight) || 0;

  // Preview calculation (always 50g)
  const previewNutrients = useMemo(
    () => calculateNutrients(nutrients, PREVIEW_PORTION_GRAMS),
    [nutrients]
  );
  const previewCookedWeight = calculateCookedWeight(PREVIEW_PORTION_GRAMS, category);

  // What will be added calculation
  const addNutrients = useMemo(
    () => calculateNutrients(nutrients, rawWeightNum),
    [nutrients, rawWeightNum]
  );
  const addCookedWeight = calculateCookedWeight(rawWeightNum, category);

  const handleAdd = () => {
    if (rawWeightNum <= 0) return;

    const ingredient: RecipeIngredient = {
      id: crypto.randomUUID(),
      fdcId: food.fdcId,
      name: food.description,
      brandOwner: food.brandOwner,
      category,
      nutrientsPer100g: nutrients,
      rawWeightGrams: rawWeightNum,
      cookedWeightGrams: addCookedWeight,
      calculatedNutrients: addNutrients
    };

    onAdd(ingredient);
  };

  return (
    <div className="space-y-4">
      {/* Food name */}
      <h3 className="text-lg font-semibold text-gray-900">
        {food.description}
      </h3>

      {/* Category selector */}
      <CategorySelector value={category} onChange={setCategory} />

      {/* Preview section (50g) */}
      <Card className="bg-gray-50">
        <h4 className="text-sm font-semibold text-gray-700 text-center mb-3">
          PREVIEW ({PREVIEW_PORTION_GRAMS}g raw)
        </h4>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Raw weight:</span>
            <span className="ml-2 font-medium">{PREVIEW_PORTION_GRAMS}g</span>
          </div>
          <div>
            <span className="text-gray-600">Cooked weight:</span>
            <span className="ml-2 font-medium">{previewCookedWeight}g</span>
            <span className="ml-1 text-xs text-gray-500">
              (x{COOKING_YIELD_MULTIPLIERS[category]} for {CATEGORY_LABELS[category].toLowerCase()})
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          <div className="bg-white p-2 rounded-lg">
            <div className="text-xs text-gray-500">Calories</div>
            <div className="font-semibold">{Math.round(previewNutrients.calories)}</div>
          </div>
          <div className="bg-white p-2 rounded-lg">
            <div className="text-xs text-gray-500">Protein</div>
            <div className="font-semibold">{previewNutrients.protein.toFixed(1)}g</div>
          </div>
          <div className="bg-white p-2 rounded-lg">
            <div className="text-xs text-gray-500">Carbs</div>
            <div className="font-semibold">{previewNutrients.carbs.toFixed(1)}g</div>
          </div>
          <div className="bg-white p-2 rounded-lg">
            <div className="text-xs text-gray-500">Fat</div>
            <div className="font-semibold">{previewNutrients.fat.toFixed(1)}g</div>
          </div>
        </div>
      </Card>

      {/* Add to recipe section */}
      <Card>
        <h4 className="text-sm font-semibold text-gray-700 text-center mb-3">
          ADD TO RECIPE
        </h4>

        <Input
          label="Raw weight (g)"
          type="number"
          value={rawWeight}
          onChange={(e) => setRawWeight(e.target.value)}
          min="1"
          step="1"
        />

        {rawWeightNum > 0 && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm">
            <div className="font-medium text-blue-900 mb-2">Will add:</div>
            <ul className="space-y-1 text-blue-800">
              <li>• {addCookedWeight}g cooked weight</li>
              <li>• {Math.round(addNutrients.calories)} calories</li>
              <li>
                • {addNutrients.protein.toFixed(1)}g protein,{' '}
                {addNutrients.carbs.toFixed(1)}g carbs,{' '}
                {addNutrients.fat.toFixed(1)}g fat
              </li>
            </ul>
          </div>
        )}
      </Card>

      {/* Action buttons */}
      <div className="flex gap-3">
        <Button variant="secondary" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button
          onClick={handleAdd}
          disabled={rawWeightNum <= 0}
          className="flex-1"
        >
          Add to Recipe
        </Button>
      </div>
    </div>
  );
}
