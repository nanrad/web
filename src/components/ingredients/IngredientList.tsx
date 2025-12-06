import { useState } from 'react';
import type { RecipeIngredient, IngredientCategory } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { CategorySelector } from './CategorySelector';
import { CATEGORY_LABELS } from '../../constants/targets';
import { calculateNutrients, calculateCookedWeight } from '../../utils/nutritionCalculations';

interface IngredientListProps {
  ingredients: RecipeIngredient[];
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<RecipeIngredient>) => void;
}

// Category emoji map
const categoryEmoji: Record<IngredientCategory, string> = {
  meat: '🥩',
  fish: '🐟',
  poultry: '🍗',
  grains: '🍚',
  legumes: '🫘',
  vegetables: '🥦',
  mushrooms: '🍄',
  leafyGreens: '🥬',
  dairy: '🧀',
  eggs: '🥚',
  nuts: '🥜',
  oils: '🫒',
  other: '🍽️'
};

export function IngredientList({ ingredients, onRemove, onUpdate }: IngredientListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editWeight, setEditWeight] = useState<string>('');
  const [editCategory, setEditCategory] = useState<IngredientCategory>('other');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleEditClick = (ingredient: RecipeIngredient) => {
    setEditingId(ingredient.id);
    setEditWeight(ingredient.rawWeightGrams.toString());
    setEditCategory(ingredient.category);
  };

  const handleSaveEdit = (ingredient: RecipeIngredient) => {
    const rawWeightNum = parseFloat(editWeight) || 0;
    if (rawWeightNum <= 0) return;

    const newCookedWeight = calculateCookedWeight(rawWeightNum, editCategory);
    const newNutrients = calculateNutrients(ingredient.nutrientsPer100g, rawWeightNum);

    onUpdate(ingredient.id, {
      rawWeightGrams: rawWeightNum,
      category: editCategory,
      cookedWeightGrams: newCookedWeight,
      calculatedNutrients: newNutrients
    });

    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditWeight('');
    setEditCategory('other');
  };

  const handleDeleteConfirm = (id: string) => {
    onRemove(id);
    setDeleteConfirmId(null);
  };

  if (ingredients.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">
        <p className="text-lg mb-2">No ingredients added yet</p>
        <p className="text-sm">Click "Add Ingredient" to start building your recipe</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {ingredients.map((ingredient) => (
          <Card key={ingredient.id} padding="sm">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{categoryEmoji[ingredient.category]}</span>
                  <h4 className="font-medium text-gray-900 line-clamp-1">
                    {ingredient.name}
                  </h4>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    {CATEGORY_LABELS[ingredient.category]}
                  </span>
                </div>

                <div className="mt-1 text-sm text-gray-600">
                  {ingredient.rawWeightGrams}g raw → {ingredient.cookedWeightGrams}g cooked
                </div>

                <div className="mt-1 text-sm text-gray-500">
                  {Math.round(ingredient.calculatedNutrients.calories)} cal |{' '}
                  {ingredient.calculatedNutrients.protein.toFixed(1)}g P |{' '}
                  {ingredient.calculatedNutrients.carbs.toFixed(1)}g C |{' '}
                  {ingredient.calculatedNutrients.fat.toFixed(1)}g F
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditClick(ingredient)}
                  aria-label="Edit ingredient"
                >
                  ✏️
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDeleteConfirmId(ingredient.id)}
                  aria-label="Delete ingredient"
                >
                  🗑️
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={editingId !== null}
        onClose={handleCancelEdit}
        title="Edit Ingredient"
        size="sm"
      >
        {editingId && (() => {
          const ingredient = ingredients.find(i => i.id === editingId);
          if (!ingredient) return null;

          return (
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">{ingredient.name}</h4>

              <CategorySelector
                value={editCategory}
                onChange={setEditCategory}
              />

              <Input
                label="Raw weight (g)"
                type="number"
                value={editWeight}
                onChange={(e) => setEditWeight(e.target.value)}
                min="1"
                step="1"
              />

              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={handleCancelEdit}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleSaveEdit(ingredient)}
                  disabled={parseFloat(editWeight) <= 0}
                  className="flex-1"
                >
                  Save
                </Button>
              </div>
            </div>
          );
        })()}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Ingredient"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to remove this ingredient from the recipe?
          </p>

          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setDeleteConfirmId(null)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => deleteConfirmId && handleDeleteConfirm(deleteConfirmId)}
              className="flex-1"
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
