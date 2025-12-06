import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Recipe } from '../../types';
import { RecipeCard } from './RecipeCard';
import { RecipeDetail } from './RecipeDetail';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { useRecipeContext } from '../../context/RecipeContext';

export function RecipeList() {
  const navigate = useNavigate();
  const { savedRecipes, deleteRecipe, loadRecipeToBuilder } = useRecipeContext();
  const [viewingRecipe, setViewingRecipe] = useState<Recipe | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleUseTemplate = (recipe: Recipe) => {
    loadRecipeToBuilder(recipe);
    navigate('/');
  };

  const handleDelete = (id: string) => {
    deleteRecipe(id);
    setDeleteConfirmId(null);
  };

  if (savedRecipes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No recipes yet
        </h3>
        <p className="text-gray-600 mb-6">
          Create your first recipe in the builder
        </p>
        <Button onClick={() => navigate('/')}>
          + New Recipe
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onView={() => setViewingRecipe(recipe)}
            onUseTemplate={() => handleUseTemplate(recipe)}
            onDelete={() => setDeleteConfirmId(recipe.id)}
          />
        ))}
      </div>

      {/* Recipe Detail Modal */}
      <RecipeDetail
        recipe={viewingRecipe}
        isOpen={viewingRecipe !== null}
        onClose={() => setViewingRecipe(null)}
        onUseTemplate={() => {
          if (viewingRecipe) {
            handleUseTemplate(viewingRecipe);
          }
        }}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Recipe"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete this recipe? This action cannot be undone.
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
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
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
