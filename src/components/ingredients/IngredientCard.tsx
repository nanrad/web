import type { USDAFood, NutrientInfo } from '../../types';
import { Card } from '../ui/Card';

interface IngredientCardProps {
  food: USDAFood;
  nutrients: NutrientInfo;
  onSelect: () => void;
}

export function IngredientCard({ food, nutrients, onSelect }: IngredientCardProps) {
  return (
    <Card
      hover
      onClick={onSelect}
      className="cursor-pointer"
      padding="sm"
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-medium text-gray-900 line-clamp-2">
          {food.description}
        </h3>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="px-2 py-0.5 bg-gray-100 rounded">
            {food.dataType}
          </span>
          {food.brandOwner && (
            <span className="truncate">{food.brandOwner}</span>
          )}
        </div>

        <div className="mt-2 text-sm text-gray-600">
          <span className="font-medium">Per 100g:</span>{' '}
          <span>{Math.round(nutrients.calories)} cal</span>
          {' | '}
          <span>{nutrients.protein.toFixed(1)}g P</span>
          {' | '}
          <span>{nutrients.carbs.toFixed(1)}g C</span>
          {' | '}
          <span>{nutrients.fat.toFixed(1)}g F</span>
        </div>
      </div>
    </Card>
  );
}
