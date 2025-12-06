import { getProgressColor } from '../../utils/nutritionCalculations';

interface ProgressBarProps {
  percentage: number;
  showLabel?: boolean;
  height?: 'sm' | 'md' | 'lg';
}

export function ProgressBar({
  percentage,
  showLabel = true,
  height = 'md'
}: ProgressBarProps) {
  const colorClass = getProgressColor(percentage);
  const cappedPercentage = Math.min(percentage, 100);

  const heightStyles = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-200 rounded-full ${heightStyles[height]} overflow-hidden`}>
        <div
          className={`${colorClass} ${heightStyles[height]} rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${cappedPercentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-sm text-gray-600 text-center">
          {percentage}%
        </div>
      )}
    </div>
  );
}
