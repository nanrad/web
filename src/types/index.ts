export type IngredientCategory =
  | 'meat'
  | 'fish'
  | 'poultry'
  | 'grains'
  | 'legumes'
  | 'vegetables'
  | 'mushrooms'
  | 'leafyGreens'
  | 'dairy'
  | 'eggs'
  | 'nuts'
  | 'oils'
  | 'other';

export interface NutrientInfo {
  calories: number;
  protein: number;  // grams
  carbs: number;    // grams
  fat: number;      // grams
  fiber?: number;   // grams (optional)
}

export interface USDAFood {
  fdcId: number;
  description: string;
  brandOwner?: string;
  dataType: string;
  foodNutrients: USDANutrient[];
}

export interface USDANutrient {
  nutrientId: number;
  nutrientName: string;
  unitName: string;
  value: number;
}

export interface Ingredient {
  fdcId: number;
  name: string;
  brandOwner?: string;
  category: IngredientCategory;
  nutrientsPer100g: NutrientInfo;
}

export interface RecipeIngredient extends Ingredient {
  id: string;                    // unique instance ID (use crypto.randomUUID())
  rawWeightGrams: number;        // user-entered raw weight
  cookedWeightGrams: number;     // calculated cooked weight
  calculatedNutrients: NutrientInfo; // nutrients for this amount
}

export interface RecipeTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  rawWeight: number;
  cookedWeight: number;
}

export interface PerPortionData {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  cookedWeight: number;
  macroPercentages: {
    protein: number;
    carbs: number;
    fat: number;
  };
  macroGramsDisplay: {
    protein: string;
    carbs: string;
    fat: string;
  };
}

export interface Recipe {
  id: string;
  title: string;
  instructions: string;
  ingredients: RecipeIngredient[];
  createdAt: string;
  updatedAt: string;
  totals: RecipeTotals;
  perPortion: PerPortionData;
  portionCount: number;
}

export interface ScoreboardData {
  current: RecipeTotals;
  targets: {
    calories: number;
    cookedWeight: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  percentOfTarget: {
    calories: number;
    cookedWeight: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  currentMacroSplit: {
    protein: number;
    carbs: number;
    fat: number;
  };
}

// Context types
export interface RecipeContextState {
  currentRecipe: RecipeIngredient[];
  savedRecipes: Recipe[];
  isLoading: boolean;
  error: string | null;
}

export type RecipeAction =
  | { type: 'ADD_INGREDIENT'; payload: RecipeIngredient }
  | { type: 'REMOVE_INGREDIENT'; payload: string }
  | { type: 'UPDATE_INGREDIENT'; payload: { id: string; updates: Partial<RecipeIngredient> } }
  | { type: 'CLEAR_RECIPE' }
  | { type: 'SAVE_RECIPE'; payload: Recipe }
  | { type: 'DELETE_RECIPE'; payload: string }
  | { type: 'LOAD_RECIPE_TO_BUILDER'; payload: RecipeIngredient[] }
  | { type: 'LOAD_SAVED_RECIPES'; payload: Recipe[] }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' };
