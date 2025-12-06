import { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { IngredientCard } from './IngredientCard';
import { IngredientPreview } from './IngredientPreview';
import { useUSDAApi } from '../../hooks/useUSDAApi';
import { useDebounce } from '../../hooks/useDebounce';
import { useRecipeContext } from '../../context/RecipeContext';
import type { USDAFood, NutrientInfo, RecipeIngredient } from '../../types';

interface IngredientSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IngredientSearch({ isOpen, onClose }: IngredientSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<USDAFood[]>([]);
  const [selectedFood, setSelectedFood] = useState<USDAFood | null>(null);
  const [selectedNutrients, setSelectedNutrients] = useState<NutrientInfo | null>(null);

  const debouncedQuery = useDebounce(searchQuery, 300);
  const { searchFoods, extractNutrients, isLoading, error } = useUSDAApi();
  const { addIngredient } = useRecipeContext();

  // Search when debounced query changes
  useEffect(() => {
    if (debouncedQuery.trim()) {
      searchFoods(debouncedQuery).then(setResults);
    } else {
      setResults([]);
    }
  }, [debouncedQuery, searchFoods]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
      setResults([]);
      setSelectedFood(null);
      setSelectedNutrients(null);
    }
  }, [isOpen]);

  const handleSelectFood = (food: USDAFood) => {
    const nutrients = extractNutrients(food);
    setSelectedFood(food);
    setSelectedNutrients(nutrients);
  };

  const handleAddIngredient = (ingredient: RecipeIngredient) => {
    addIngredient(ingredient);
    onClose();
  };

  const handleBack = () => {
    setSelectedFood(null);
    setSelectedNutrients(null);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={selectedFood ? 'Add Ingredient' : 'Search Ingredients'}
      size="lg"
    >
      {selectedFood && selectedNutrients ? (
        <IngredientPreview
          food={selectedFood}
          nutrients={selectedNutrients}
          onAdd={handleAddIngredient}
          onCancel={handleBack}
        />
      ) : (
        <div className="space-y-4">
          {/* Search input */}
          <Input
            type="text"
            placeholder="Search for ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />

          {/* Error message */}
          {error && (
            <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Loading state */}
          {isLoading && (
            <div className="py-8">
              <LoadingSpinner />
            </div>
          )}

          {/* Results */}
          {!isLoading && results.length > 0 && (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {results.map((food) => (
                <IngredientCard
                  key={food.fdcId}
                  food={food}
                  nutrients={extractNutrients(food)}
                  onSelect={() => handleSelectFood(food)}
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!isLoading && searchQuery && results.length === 0 && !error && (
            <div className="py-8 text-center text-gray-500">
              No results found for "{searchQuery}"
            </div>
          )}

          {/* Initial state */}
          {!isLoading && !searchQuery && (
            <div className="py-8 text-center text-gray-500">
              Start typing to search the USDA food database
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
