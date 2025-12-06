/**
 * Format a number to a fixed decimal places, removing trailing zeros
 */
export function formatNumber(value: number, decimals: number = 1): string {
  return parseFloat(value.toFixed(decimals)).toString();
}

/**
 * Format grams with unit
 */
export function formatGrams(value: number): string {
  return `${formatNumber(value)}g`;
}

/**
 * Format calories
 */
export function formatCalories(value: number): string {
  return `${Math.round(value)} cal`;
}

/**
 * Format percentage
 */
export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`;
}

/**
 * Format a date string for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}
