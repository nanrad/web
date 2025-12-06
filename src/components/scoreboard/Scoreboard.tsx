import { Card } from '../ui/Card';
import { ProgressBar } from './ProgressBar';
import { MacroGauge } from './MacroGauge';
import { useRecipeContext } from '../../context/RecipeContext';
import { RECIPE_TARGETS } from '../../constants/targets';
import { calculatePerPortion } from '../../utils/nutritionCalculations';

export function Scoreboard() {
  const { scoreboard, currentRecipe } = useRecipeContext();
  const { current, targets, percentOfTarget, currentMacroSplit } = scoreboard;

  const perPortion = calculatePerPortion(
    current,
    RECIPE_TARGETS.portionCount
  );

  return (
    <Card className="mb-6">
      <h2 className="text-lg font-bold text-gray-900 text-center mb-4 pb-2 border-b border-gray-200">
        RECIPE SCOREBOARD
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Calories Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Calories
          </h3>

          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {Math.round(current.calories)}
              <span className="text-lg font-normal text-gray-500"> / {targets.calories}</span>
            </div>
          </div>

          <ProgressBar percentage={percentOfTarget.calories} />

          <div className="text-center text-sm text-gray-600">
            Per portion: <span className="font-medium">{perPortion.calories} cal</span>
          </div>
        </div>

        {/* Cooked Weight Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Cooked Weight
          </h3>

          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {Math.round(current.cookedWeight)}g
              <span className="text-lg font-normal text-gray-500"> / {targets.cookedWeight}g</span>
            </div>
          </div>

          <ProgressBar percentage={percentOfTarget.cookedWeight} />

          <div className="text-center text-sm text-gray-600">
            Per portion: <span className="font-medium">{perPortion.cookedWeight}g</span>
          </div>
        </div>

        {/* Macros Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Macros
          </h3>

          <MacroGauge
            currentSplit={currentMacroSplit}
            currentGrams={{
              protein: current.protein,
              carbs: current.carbs,
              fat: current.fat
            }}
          />
        </div>
      </div>

      {/* Empty state */}
      {currentRecipe.length === 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 text-center text-gray-500">
          Add ingredients to see nutrition breakdown
        </div>
      )}
    </Card>
  );
}
