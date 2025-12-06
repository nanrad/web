import type { IngredientCategory } from '../types';

// Nutritional targets for the full recipe (5 portions)
export const RECIPE_TARGETS = {
  totalCalories: 2500,
  portionCount: 5,
  caloriesPerPortion: 500,
  cookedPortionSizeGrams: 500,
  cookedPortionSizeRange: { min: 450, max: 600 },
  macros: {
    carbs: {
      percentage: 40,
      totalCalories: 1000,
      totalGrams: 250,
      gramsPerPortion: 50
    },
    protein: {
      percentage: 30,
      totalCalories: 750,
      totalGrams: 188,
      gramsPerPortion: 37.6
    },
    fat: {
      percentage: 30,
      totalCalories: 750,
      totalGrams: 83,
      gramsPerPortion: 16.6
    }
  }
} as const;

// Calorie multipliers per gram of macronutrient
export const CALORIES_PER_GRAM = {
  fat: 9,
  carbs: 4,
  protein: 4
} as const;

// Cooking yield multipliers (raw weight -> cooked weight)
// Multiply RAW weight by these values to get COOKED weight
export const COOKING_YIELD_MULTIPLIERS: Record<IngredientCategory, number> = {
  meat: 0.75,        // lose 25% - most meats
  fish: 0.75,        // lose 25% - most fish
  poultry: 0.75,     // lose 25% - chicken, turkey
  grains: 3.0,       // triple in weight - rice, pasta, quinoa
  legumes: 2.5,      // gain 150% - dried beans, lentils
  vegetables: 0.85,  // lose 15% - most vegetables
  mushrooms: 0.55,   // lose 45% - all mushrooms
  leafyGreens: 0.80, // lose 20% - spinach, kale, etc.
  dairy: 1.0,        // no change - cheese, yogurt
  eggs: 0.90,        // lose 10% - cooked eggs
  nuts: 1.0,         // no change - nuts and seeds
  oils: 1.0,         // no change - cooking oils
  other: 1.0         // default - no change
} as const;

// Preview portion size for ingredient cards
export const PREVIEW_PORTION_GRAMS = 50;

// Category display names
export const CATEGORY_LABELS: Record<IngredientCategory, string> = {
  meat: 'Meat',
  fish: 'Fish',
  poultry: 'Poultry',
  grains: 'Grains',
  legumes: 'Legumes',
  vegetables: 'Vegetables',
  mushrooms: 'Mushrooms',
  leafyGreens: 'Leafy Greens',
  dairy: 'Dairy',
  eggs: 'Eggs',
  nuts: 'Nuts & Seeds',
  oils: 'Oils & Fats',
  other: 'Other'
} as const;

// All categories in display order
export const ALL_CATEGORIES: IngredientCategory[] = [
  'poultry',
  'meat',
  'fish',
  'grains',
  'legumes',
  'vegetables',
  'leafyGreens',
  'mushrooms',
  'dairy',
  'eggs',
  'nuts',
  'oils',
  'other'
];
