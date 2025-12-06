import type {
  NutrientInfo,
  RecipeIngredient,
  RecipeTotals,
  PerPortionData,
  ScoreboardData,
  IngredientCategory
} from '../types';
import {
  COOKING_YIELD_MULTIPLIERS,
  CALORIES_PER_GRAM,
  RECIPE_TARGETS
} from '../constants/targets';

/**
 * Calculate nutrients for a given raw weight based on per-100g values
 */
export function calculateNutrients(
  nutrientsPer100g: NutrientInfo,
  rawWeightGrams: number
): NutrientInfo {
  const multiplier = rawWeightGrams / 100;
  return {
    calories: Math.round(nutrientsPer100g.calories * multiplier * 10) / 10,
    protein: Math.round(nutrientsPer100g.protein * multiplier * 10) / 10,
    carbs: Math.round(nutrientsPer100g.carbs * multiplier * 10) / 10,
    fat: Math.round(nutrientsPer100g.fat * multiplier * 10) / 10,
    fiber: nutrientsPer100g.fiber
      ? Math.round(nutrientsPer100g.fiber * multiplier * 10) / 10
      : undefined
  };
}

/**
 * Calculate cooked weight from raw weight based on ingredient category
 */
export function calculateCookedWeight(
  rawWeightGrams: number,
  category: IngredientCategory
): number {
  const multiplier = COOKING_YIELD_MULTIPLIERS[category] ?? 1;
  return Math.round(rawWeightGrams * multiplier);
}

/**
 * Calculate totals for all ingredients in a recipe
 */
export function calculateRecipeTotals(
  ingredients: RecipeIngredient[]
): RecipeTotals {
  const initial: RecipeTotals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    rawWeight: 0,
    cookedWeight: 0
  };

  return ingredients.reduce((acc, ingredient) => {
    return {
      calories: acc.calories + ingredient.calculatedNutrients.calories,
      protein: acc.protein + ingredient.calculatedNutrients.protein,
      carbs: acc.carbs + ingredient.calculatedNutrients.carbs,
      fat: acc.fat + ingredient.calculatedNutrients.fat,
      fiber: (acc.fiber || 0) + (ingredient.calculatedNutrients.fiber || 0),
      rawWeight: acc.rawWeight + ingredient.rawWeightGrams,
      cookedWeight: acc.cookedWeight + ingredient.cookedWeightGrams
    };
  }, initial);
}

/**
 * Calculate per-portion data from recipe totals
 */
export function calculatePerPortion(
  totals: RecipeTotals,
  portionCount: number = RECIPE_TARGETS.portionCount
): PerPortionData {
  const perPortion = {
    calories: Math.round(totals.calories / portionCount),
    protein: Math.round((totals.protein / portionCount) * 10) / 10,
    carbs: Math.round((totals.carbs / portionCount) * 10) / 10,
    fat: Math.round((totals.fat / portionCount) * 10) / 10,
    cookedWeight: Math.round(totals.cookedWeight / portionCount)
  };

  // Calculate macro percentages based on calories
  const proteinCalories = perPortion.protein * CALORIES_PER_GRAM.protein;
  const carbCalories = perPortion.carbs * CALORIES_PER_GRAM.carbs;
  const fatCalories = perPortion.fat * CALORIES_PER_GRAM.fat;
  const totalMacroCalories = proteinCalories + carbCalories + fatCalories;

  const macroPercentages = totalMacroCalories > 0 ? {
    protein: Math.round((proteinCalories / totalMacroCalories) * 100),
    carbs: Math.round((carbCalories / totalMacroCalories) * 100),
    fat: Math.round((fatCalories / totalMacroCalories) * 100)
  } : { protein: 0, carbs: 0, fat: 0 };

  return {
    ...perPortion,
    macroPercentages,
    macroGramsDisplay: {
      protein: `${perPortion.protein}g`,
      carbs: `${perPortion.carbs}g`,
      fat: `${perPortion.fat}g`
    }
  };
}

/**
 * Calculate scoreboard data for display
 */
export function calculateScoreboardData(
  ingredients: RecipeIngredient[]
): ScoreboardData {
  const current = calculateRecipeTotals(ingredients);

  const targets = {
    calories: RECIPE_TARGETS.totalCalories,
    cookedWeight: RECIPE_TARGETS.cookedPortionSizeGrams * RECIPE_TARGETS.portionCount,
    protein: RECIPE_TARGETS.macros.protein.totalGrams,
    carbs: RECIPE_TARGETS.macros.carbs.totalGrams,
    fat: RECIPE_TARGETS.macros.fat.totalGrams
  };

  const percentOfTarget = {
    calories: targets.calories > 0 ? Math.round((current.calories / targets.calories) * 100) : 0,
    cookedWeight: targets.cookedWeight > 0 ? Math.round((current.cookedWeight / targets.cookedWeight) * 100) : 0,
    protein: targets.protein > 0 ? Math.round((current.protein / targets.protein) * 100) : 0,
    carbs: targets.carbs > 0 ? Math.round((current.carbs / targets.carbs) * 100) : 0,
    fat: targets.fat > 0 ? Math.round((current.fat / targets.fat) * 100) : 0
  };

  // Calculate current macro split as percentages
  const totalMacroCalories =
    (current.protein * CALORIES_PER_GRAM.protein) +
    (current.carbs * CALORIES_PER_GRAM.carbs) +
    (current.fat * CALORIES_PER_GRAM.fat);

  const currentMacroSplit = totalMacroCalories > 0 ? {
    protein: Math.round((current.protein * CALORIES_PER_GRAM.protein / totalMacroCalories) * 100),
    carbs: Math.round((current.carbs * CALORIES_PER_GRAM.carbs / totalMacroCalories) * 100),
    fat: Math.round((current.fat * CALORIES_PER_GRAM.fat / totalMacroCalories) * 100)
  } : { protein: 0, carbs: 0, fat: 0 };

  return {
    current,
    targets,
    percentOfTarget,
    currentMacroSplit
  };
}

/**
 * Determine progress bar color based on percentage of target
 */
export function getProgressColor(percentage: number): string {
  if (percentage >= 95 && percentage <= 105) return 'bg-green-500';
  if (percentage >= 85 && percentage <= 115) return 'bg-yellow-500';
  if (percentage > 115) return 'bg-red-500';
  return 'bg-blue-500';
}

/**
 * Check if a macro split is within acceptable range of target
 */
export function isMacroOnTarget(
  current: number,
  target: number,
  tolerance: number = 5
): boolean {
  return Math.abs(current - target) <= tolerance;
}
