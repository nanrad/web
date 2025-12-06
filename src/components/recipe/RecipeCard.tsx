import type { Recipe } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatDate } from '../../utils/formatters';

interface RecipeCardProps {
  recipe: Recipe;
  onView: () => void;
  onUseTemplate: () => void;
  onDelete: () => void;
}

export function RecipeCard({
  recipe,
  onView,
  onUseTemplate,
  onDelete
}: RecipeCardProps) {
  const { perPortion } = recipe;

  return (
    <Card className="h-full flex flex-col">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">
          {recipe.title}
        </h3>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="font-medium text-gray-900">
            {perPortion.calories} cal/portion
          </div>

          <div>
            {perPortion.macroPercentages.carbs}C / {perPortion.macroPercentages.protein}P / {perPortion.macroPercentages.fat}F
          </div>

          <div className="text-gray-500">
            Created: {formatDate(recipe.createdAt)}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={onView}>
          View
        </Button>
        <Button variant="secondary" size="sm" onClick={onUseTemplate}>
          Use Template
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          aria-label="Delete recipe"
        >
          🗑️
        </Button>
      </div>
    </Card>
  );
}
