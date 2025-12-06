import { isMacroOnTarget } from '../../utils/nutritionCalculations';
import { RECIPE_TARGETS } from '../../constants/targets';

interface MacroGaugeProps {
  currentSplit: {
    protein: number;
    carbs: number;
    fat: number;
  };
  currentGrams: {
    protein: number;
    carbs: number;
    fat: number;
  };
}

export function MacroGauge({ currentSplit, currentGrams }: MacroGaugeProps) {
  const targets = {
    carbs: RECIPE_TARGETS.macros.carbs.percentage,
    protein: RECIPE_TARGETS.macros.protein.percentage,
    fat: RECIPE_TARGETS.macros.fat.percentage
  };

  const getStatusColor = (current: number, target: number) => {
    if (isMacroOnTarget(current, target)) return 'text-green-600';
    if (Math.abs(current - target) <= 10) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const macros = [
    {
      name: 'Carbs',
      short: 'C',
      current: currentSplit.carbs,
      target: targets.carbs,
      grams: currentGrams.carbs,
      color: 'bg-amber-500'
    },
    {
      name: 'Protein',
      short: 'P',
      current: currentSplit.protein,
      target: targets.protein,
      grams: currentGrams.protein,
      color: 'bg-red-500'
    },
    {
      name: 'Fat',
      short: 'F',
      current: currentSplit.fat,
      target: targets.fat,
      grams: currentGrams.fat,
      color: 'bg-blue-500'
    }
  ];

  return (
    <div className="space-y-4">
      {/* Macro bars */}
      <div className="space-y-3">
        {macros.map((macro) => (
          <div key={macro.name} className="flex items-center gap-3">
            <span className="w-6 text-sm font-bold text-gray-700">{macro.short}:</span>
            <span className="w-12 text-sm text-gray-600">{macro.grams.toFixed(0)}g</span>
            <div className={`text-sm font-medium ${getStatusColor(macro.current, macro.target)}`}>
              {macro.current}%
            </div>
          </div>
        ))}
      </div>

      {/* Target reference */}
      <div className="pt-2 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          Target: {targets.carbs}% / {targets.protein}% / {targets.fat}%
        </div>
      </div>
    </div>
  );
}
