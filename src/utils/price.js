// Price parsing/formatting and discount computation utilities

export const parsePriceToNumber = (value) => {
  if (typeof value === 'number') return value;
  if (!value) return 0;
  const normalized = String(value).replace(',', '.').replace(/[^0-9.]/g, '');
  const num = parseFloat(normalized);
  return Number.isFinite(num) ? num : 0;
};

export const formatPrice = (num) => {
  const n = Number(num || 0);
  // Main formatted with en-AU so symbol appears as $
  const formatted = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(n);
  return `${formatted} AUD`;
};

// discountText can be like "25%", "25% OFF", or numeric 25
export const parseDiscountPercent = (discountText) => {
  if (discountText == null || discountText === '') return 0;
  if (typeof discountText === 'number') return discountText;
  const match = String(discountText).match(/(\d+(?:[.,]\d+)?)\s*%/);
  if (!match) return 0;
  const value = parseFloat(match[1].replace(',', '.'));
  return Number.isFinite(value) ? value : 0;
};

// Returns { finalNumber, finalText, hasDiscount, baseNumber, baseText }
export const computeDisplayPrice = (priceText, discountText) => {
  const baseNumber = parsePriceToNumber(priceText);
  const percent = parseDiscountPercent(discountText);
  const hasDiscount = percent > 0;
  const finalNumber = hasDiscount ? Math.max(0, baseNumber * (1 - percent / 100)) : baseNumber;
  return {
    finalNumber,
    finalText: formatPrice(finalNumber),
    hasDiscount,
    baseNumber,
    baseText: formatPrice(baseNumber),
  };
};


