import { useState, useCallback } from 'react';
import type { USDAFood, NutrientInfo } from '../types';

const API_KEY = import.meta.env.VITE_USDA_API_KEY;
const BASE_URL = import.meta.env.VITE_USDA_BASE_URL || 'https://api.nal.usda.gov/fdc/v1';

// USDA Nutrient IDs
const NUTRIENT_IDS = {
  ENERGY: 1008,
  PROTEIN: 1003,
  CARBS: 1005,
  FAT: 1004,
  FIBER: 1079
} as const;

interface UseUSDAApiReturn {
  searchFoods: (query: string) => Promise<USDAFood[]>;
  getFoodDetails: (fdcId: number) => Promise<USDAFood | null>;
  extractNutrients: (food: USDAFood) => NutrientInfo;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

export function useUSDAApi(): UseUSDAApiReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const searchFoods = useCallback(async (query: string): Promise<USDAFood[]> => {
    if (!query.trim()) return [];

    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        api_key: API_KEY,
        query: query.trim(),
        pageSize: '25',
        dataType: 'SR Legacy,Foundation,Branded'
      });

      const response = await fetch(`${BASE_URL}/foods/search?${params}`);

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.foods || [];
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to search foods';
      setError(message);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getFoodDetails = useCallback(async (fdcId: number): Promise<USDAFood | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${BASE_URL}/food/${fdcId}?api_key=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to get food details';
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const extractNutrients = useCallback((food: USDAFood): NutrientInfo => {
    const nutrients = food.foodNutrients || [];

    const findNutrient = (id: number): number => {
      const nutrient = nutrients.find((n) => {
        // Handle both search results and detailed food responses
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const nutrientId = (n as any).nutrientId || (n as any).nutrient?.id;
        return nutrientId === id;
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return nutrient?.value || (nutrient as any)?.amount || 0;
    };

    return {
      calories: findNutrient(NUTRIENT_IDS.ENERGY),
      protein: findNutrient(NUTRIENT_IDS.PROTEIN),
      carbs: findNutrient(NUTRIENT_IDS.CARBS),
      fat: findNutrient(NUTRIENT_IDS.FAT),
      fiber: findNutrient(NUTRIENT_IDS.FIBER)
    };
  }, []);

  return {
    searchFoods,
    getFoodDetails,
    extractNutrients,
    isLoading,
    error,
    clearError
  };
}
