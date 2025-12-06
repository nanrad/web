import { useState } from 'react';
import { Scoreboard } from '../scoreboard/Scoreboard';
import { IngredientSearch } from '../ingredients/IngredientSearch';
import { IngredientList } from '../ingredients/IngredientList';
import { SaveRecipeModal } from './SaveRecipeModal';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { useRecipeContext } from '../../context/RecipeContext';

export function RecipeBuilder() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSaveOpen, setIsSaveOpen] = useState(false);
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);

  const {
    currentRecipe,
    removeIngredient,
    updateIngredient,
    clearRecipe,
    canSaveRecipe
  } = useRecipeContext();

  const handleClearConfirm = () => {
    clearRecipe();
    setIsClearConfirmOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Scoreboard */}
      <Scoreboard />

      {/* Ingredients Section */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Ingredients</h2>
          <div className="flex gap-2">
            {currentRecipe.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsClearConfirmOpen(true)}
              >
                Clear All
              </Button>
            )}
            <Button onClick={() => setIsSearchOpen(true)}>
              + Add Ingredient
            </Button>
          </div>
        </div>

        <IngredientList
          ingredients={currentRecipe}
          onRemove={removeIngredient}
          onUpdate={updateIngredient}
        />
      </Card>

      {/* Save Recipe Button */}
      <div className="flex justify-center">
        <Button
          size="lg"
          onClick={() => setIsSaveOpen(true)}
          disabled={!canSaveRecipe}
        >
          Save Recipe
        </Button>
      </div>

      {/* Ingredient Search Modal */}
      <IngredientSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Save Recipe Modal */}
      <SaveRecipeModal
        isOpen={isSaveOpen}
        onClose={() => setIsSaveOpen(false)}
      />

      {/* Clear Confirmation Modal */}
      <Modal
        isOpen={isClearConfirmOpen}
        onClose={() => setIsClearConfirmOpen(false)}
        title="Clear Recipe"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to remove all ingredients? This action cannot be undone.
          </p>

          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setIsClearConfirmOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleClearConfirm}
              className="flex-1"
            >
              Clear All
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
