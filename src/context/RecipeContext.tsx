import { createContext, useContext, useReducer, useCallback, useMemo, useEffect } from 'react';
import type { ReactNode } from 'react';
import type {
  RecipeContextState,
  RecipeAction,
  RecipeIngredient,
  Recipe,
  ScoreboardData
} from '../types';
import {
  calculateRecipeTotals,
  calculatePerPortion,
  calculateScoreboardData
} from '../utils/nutritionCalculations';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { RECIPE_TARGETS } from '../constants/targets';

const STORAGE_KEY = 'meal-prep-recipes';

interface RecipeContextValue extends RecipeContextState {
  // Actions
  addIngredient: (ingredient: RecipeIngredient) => void;
  removeIngredient: (id: string) => void;
  updateIngredient: (id: string, updates: Partial<RecipeIngredient>) => void;
  clearRecipe: () => void;
  saveRecipe: (title: string, instructions: string) => void;
  deleteRecipe: (id: string) => void;
  loadRecipeToBuilder: (recipe: Recipe) => void;

  // Computed values
  scoreboard: ScoreboardData;
  canSaveRecipe: boolean;
}

const RecipeContext = createContext<RecipeContextValue | null>(null);

function recipeReducer(state: RecipeContextState, action: RecipeAction): RecipeContextState {
  switch (action.type) {
    case 'ADD_INGREDIENT':
      return {
        ...state,
        currentRecipe: [...state.currentRecipe, action.payload]
      };

    case 'REMOVE_INGREDIENT':
      return {
        ...state,
        currentRecipe: state.currentRecipe.filter(ing => ing.id !== action.payload)
      };

    case 'UPDATE_INGREDIENT':
      return {
        ...state,
        currentRecipe: state.currentRecipe.map(ing =>
          ing.id === action.payload.id
            ? { ...ing, ...action.payload.updates }
            : ing
        )
      };

    case 'CLEAR_RECIPE':
      return {
        ...state,
        currentRecipe: []
      };

    case 'SAVE_RECIPE':
      return {
        ...state,
        savedRecipes: [...state.savedRecipes, action.payload],
        currentRecipe: []
      };

    case 'DELETE_RECIPE':
      return {
        ...state,
        savedRecipes: state.savedRecipes.filter(r => r.id !== action.payload)
      };

    case 'LOAD_RECIPE_TO_BUILDER':
      return {
        ...state,
        currentRecipe: action.payload
      };

    case 'LOAD_SAVED_RECIPES':
      return {
        ...state,
        savedRecipes: action.payload
      };

    case 'SET_ERROR':
      return { ...state, error: action.payload };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    default:
      return state;
  }
}

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [savedRecipesStorage, setSavedRecipesStorage] = useLocalStorage<Recipe[]>(STORAGE_KEY, []);

  const [state, dispatch] = useReducer(recipeReducer, {
    currentRecipe: [],
    savedRecipes: savedRecipesStorage,
    isLoading: false,
    error: null
  });

  // Load saved recipes from localStorage on mount
  useEffect(() => {
    if (savedRecipesStorage.length > 0 && state.savedRecipes.length === 0) {
      dispatch({ type: 'LOAD_SAVED_RECIPES', payload: savedRecipesStorage });
    }
  }, [savedRecipesStorage, state.savedRecipes.length]);

  // Sync savedRecipes with localStorage
  useEffect(() => {
    setSavedRecipesStorage(state.savedRecipes);
  }, [state.savedRecipes, setSavedRecipesStorage]);

  const addIngredient = useCallback((ingredient: RecipeIngredient) => {
    dispatch({ type: 'ADD_INGREDIENT', payload: ingredient });
  }, []);

  const removeIngredient = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_INGREDIENT', payload: id });
  }, []);

  const updateIngredient = useCallback((id: string, updates: Partial<RecipeIngredient>) => {
    dispatch({ type: 'UPDATE_INGREDIENT', payload: { id, updates } });
  }, []);

  const clearRecipe = useCallback(() => {
    dispatch({ type: 'CLEAR_RECIPE' });
  }, []);

  const saveRecipe = useCallback((title: string, instructions: string) => {
    const totals = calculateRecipeTotals(state.currentRecipe);
    const perPortion = calculatePerPortion(totals);

    const recipe: Recipe = {
      id: crypto.randomUUID(),
      title,
      instructions,
      ingredients: state.currentRecipe,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      totals,
      perPortion,
      portionCount: RECIPE_TARGETS.portionCount
    };

    dispatch({ type: 'SAVE_RECIPE', payload: recipe });
  }, [state.currentRecipe]);

  const deleteRecipe = useCallback((id: string) => {
    dispatch({ type: 'DELETE_RECIPE', payload: id });
  }, []);

  const loadRecipeToBuilder = useCallback((recipe: Recipe) => {
    // Create new IDs for ingredients to avoid conflicts
    const ingredients = recipe.ingredients.map(ing => ({
      ...ing,
      id: crypto.randomUUID()
    }));
    dispatch({ type: 'LOAD_RECIPE_TO_BUILDER', payload: ingredients });
  }, []);

  const scoreboard = useMemo(
    () => calculateScoreboardData(state.currentRecipe),
    [state.currentRecipe]
  );

  const canSaveRecipe = state.currentRecipe.length > 0;

  const value: RecipeContextValue = {
    ...state,
    addIngredient,
    removeIngredient,
    updateIngredient,
    clearRecipe,
    saveRecipe,
    deleteRecipe,
    loadRecipeToBuilder,
    scoreboard,
    canSaveRecipe
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipeContext(): RecipeContextValue {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipeContext must be used within a RecipeProvider');
  }
  return context;
}
