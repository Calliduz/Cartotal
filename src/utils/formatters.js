/**
 * Currency Symbols Map
 */
export const CURRENCY_SYMBOLS = {
  PHP: '₱',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

/**
 * Format raw number to currency string with proper locale formatting
 * Default: PHP (₱)
 */
export const formatCurrency = (amount, currencyCode = 'PHP') => {
  const num = Number(amount) || 0;
  const symbol = CURRENCY_SYMBOLS[currencyCode] || '₱';

  const formattedNumber = new Intl.NumberFormat('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);

  return `${symbol}${formattedNumber}`;
};

/**
 * Clean numeric string input for keypad
 */
export const parsePriceInput = (str) => {
  if (!str) return 0;
  const cleaned = str.replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    return parseFloat(`${parts[0]}.${parts.slice(1).join('')}`) || 0;
  }
  return parseFloat(cleaned) || 0;
};
