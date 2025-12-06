import type { Recipe } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { formatDate } from '../../utils/formatters';
import { CATEGORY_LABELS } from '../../constants/targets';

interface RecipeDetailProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
  onUseTemplate: () => void;
}

export function RecipeDetail({
  recipe,
  isOpen,
  onClose,
  onUseTemplate
}: RecipeDetailProps) {
  if (!recipe) return null;

  const { totals, perPortion, portionCount, ingredients } = recipe;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={recipe.title}
      size="xl"
    >
      <div className="space-y-6">
        {/* Meta info */}
        <div className="text-sm text-gray-500">
          Created: {formatDate(recipe.createdAt)}
          {recipe.updatedAt !== recipe.createdAt && (
            <> • Updated: {formatDate(recipe.updatedAt)}</>
          )}
        </div>

        {/* Nutrition Summary */}
        <Card className="bg-gray-50">
          <h4 className="font-semibold text-gray-700 mb-3">NUTRITION SUMMARY</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {/* Total */}
            <div>
              <h5 className="font-medium text-gray-900 mb-2">
                Total ({portionCount} portions)
              </h5>
              <ul className="space-y-1 text-gray-600">
                <li>• {Math.round(totals.calories)} calories</li>
                <li>• {Math.round(totals.cookedWeight)}g cooked weight</li>
                <li>• {Math.round(totals.protein)}g protein</li>
                <li>• {Math.round(totals.carbs)}g carbs</li>
                <li>• {Math.round(totals.fat)}g fat</li>
              </ul>
            </div>

            {/* Per Portion */}
            <div>
              <h5 className="font-medium text-gray-900 mb-2">Per Portion</h5>
              <ul className="space-y-1 text-gray-600">
                <li>• {perPortion.calories} calories</li>
                <li>• {perPortion.cookedWeight}g cooked weight</li>
                <li>• {perPortion.protein}g protein ({perPortion.macroPercentages.protein}%)</li>
                <li>• {perPortion.carbs}g carbs ({perPortion.macroPercentages.carbs}%)</li>
                <li>• {perPortion.fat}g fat ({perPortion.macroPercentages.fat}%)</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Ingredients */}
        <div>
          <h4 className="font-semibold text-gray-700 mb-3">INGREDIENTS</h4>
          <div className="space-y-2">
            {ingredients.map((ing) => (
              <div
                key={ing.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <div className="font-medium text-gray-900">{ing.name}</div>
                  <div className="text-sm text-gray-500">
                    {CATEGORY_LABELS[ing.category]} • {ing.rawWeightGrams}g raw → {ing.cookedWeightGrams}g cooked
                  </div>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <div>{Math.round(ing.calculatedNutrients.calories)} cal</div>
                  <div>
                    {ing.calculatedNutrients.protein.toFixed(1)}P |{' '}
                    {ing.calculatedNutrients.carbs.toFixed(1)}C |{' '}
                    {ing.calculatedNutrients.fat.toFixed(1)}F
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div>
          <h4 className="font-semibold text-gray-700 mb-3">INSTRUCTIONS</h4>
          <div className="whitespace-pre-wrap text-gray-600 bg-gray-50 p-4 rounded-lg">
            {recipe.instructions}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Close
          </Button>
          <Button
            onClick={onUseTemplate}
            className="flex-1"
          >
            Use as Template
          </Button>
        </div>
      </div>
    </Modal>
  );
}
