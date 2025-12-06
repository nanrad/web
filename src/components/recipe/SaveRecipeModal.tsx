import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useRecipeContext } from '../../context/RecipeContext';
import { calculateRecipeTotals, calculatePerPortion } from '../../utils/nutritionCalculations';
import { RECIPE_TARGETS } from '../../constants/targets';

interface SaveRecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SaveRecipeModal({ isOpen, onClose }: SaveRecipeModalProps) {
  const [title, setTitle] = useState('');
  const [instructions, setInstructions] = useState('');
  const { currentRecipe, saveRecipe } = useRecipeContext();

  const totals = calculateRecipeTotals(currentRecipe);
  const perPortion = calculatePerPortion(totals);
  const portionCount = RECIPE_TARGETS.portionCount;

  const handleSave = () => {
    if (!title.trim() || !instructions.trim()) return;
    saveRecipe(title.trim(), instructions.trim());
    setTitle('');
    setInstructions('');
    onClose();
  };

  const handleClose = () => {
    setTitle('');
    setInstructions('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Save Recipe"
      size="lg"
    >
      <div className="space-y-4">
        {/* Title input */}
        <Input
          label="Recipe Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., High Protein Chicken & Rice Bowl"
          autoFocus
        />

        {/* Instructions textarea */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Instructions *
          </label>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="1. Cook rice according to package directions&#10;2. Season and cook chicken..."
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Recipe Summary */}
        <Card className="bg-gray-50">
          <h4 className="font-semibold text-gray-700 mb-3">RECIPE SUMMARY</h4>

          <div className="space-y-3 text-sm">
            {/* Total section */}
            <div>
              <h5 className="font-medium text-gray-900">
                Total ({portionCount} portions):
              </h5>
              <ul className="mt-1 space-y-1 text-gray-600">
                <li>• {Math.round(totals.calories)} calories</li>
                <li>• {Math.round(totals.cookedWeight)}g cooked weight</li>
                <li>
                  • Macros: {Math.round(totals.protein)}g P ({perPortion.macroPercentages.protein}%) |{' '}
                  {Math.round(totals.carbs)}g C ({perPortion.macroPercentages.carbs}%) |{' '}
                  {Math.round(totals.fat)}g F ({perPortion.macroPercentages.fat}%)
                </li>
              </ul>
            </div>

            {/* Per portion section */}
            <div>
              <h5 className="font-medium text-gray-900">Per Portion:</h5>
              <ul className="mt-1 space-y-1 text-gray-600">
                <li>• {perPortion.calories} calories</li>
                <li>• {perPortion.cookedWeight}g cooked weight</li>
                <li>
                  • Macros: {perPortion.protein}g P | {perPortion.carbs}g C | {perPortion.fat}g F
                </li>
              </ul>
            </div>

            {/* Ingredients list */}
            <div>
              <h5 className="font-medium text-gray-900">Ingredients:</h5>
              <ul className="mt-1 space-y-1 text-gray-600">
                {currentRecipe.map((ing) => (
                  <li key={ing.id}>• {ing.name}: {ing.rawWeightGrams}g raw</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        {/* Action buttons */}
        <div className="flex gap-3 pt-2">
          <Button
            variant="secondary"
            onClick={handleClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!title.trim() || !instructions.trim()}
            className="flex-1"
          >
            Save Recipe
          </Button>
        </div>
      </div>
    </Modal>
  );
}
