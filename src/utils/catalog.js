const CATEGORY_SYNONYMS = {
  'Anti Age': [
    'anti age',
    'anti-age',
    'anti-age range',
    'ever youth',
    'ever-youth',
    'anti aging',
    'anti-aging',
    'night care',
    'retinol',
    'anti-wrinkle'
  ],
  Hydra: [
    'hydra',
    'hydra range',
    'serums',
    'moisturizers',
    'hydration'
  ],
  Purite: [
    'purite',
    'purité',
    'cleansers & toners',
    'cleansers and toners',
    'cleansers',
    'masks',
    'exfoliating'
  ],
  Nutri: [
    'nutri',
    'eye care',
    'nourishing'
  ],
};

export const getCanonicalCategory = (category = '') => {
  const normalized = category.trim().toLowerCase();
  if (!normalized) return '';

  for (const [canonical, synonyms] of Object.entries(CATEGORY_SYNONYMS)) {
    if (synonyms.includes(normalized)) {
      return canonical;
    }
  }

  // Default: return original value with original casing
  return category;
};

export const categoryMatches = (productCategory = '', requiredCategories = []) => {
  if (!requiredCategories || requiredCategories.length === 0) {
    return true;
  }

  const canonicalProductCategory = getCanonicalCategory(productCategory);
  return requiredCategories.some((required) => {
    const canonicalRequired = getCanonicalCategory(required);
    return canonicalProductCategory === canonicalRequired;
  });
};

export const TAG_FALLBACK_TITLES = {
  'Eye Care': [
    'roller glacé eye contour',
    'plumping eye and lip contour treatment',
    'roller glace eye contour',
    'roller glacé actif',
    'roller glace actif',
    'plumping eye & lip contour treatment'
  ],
  'Cleansers + Scrub + Toners + Mist': [
    'purifying cleansing foam',
    'resurfacing peel',
    'radiance facial scrub',
    'rose toning lotion',
    'face mist',
    'rose face mist',
    'moriturizing fiber mask'
  ]
};

const normalizeTitle = (title = '') => String(title || '').trim().toLowerCase();

export const tagsMatch = (product = {}, activeTags = [], fallbackTitles = []) => {
  if (!activeTags || activeTags.length === 0) return true;

  const rawTags = product.tags;
  const productTags = Array.isArray(rawTags)
    ? rawTags
    : typeof rawTags === 'string'
      ? rawTags.split(',').map((tag) => tag.trim()).filter(Boolean)
      : [];

  const matchesProductTags = activeTags.some((tag) => productTags.includes(tag));
  if (matchesProductTags) return true;

  const normalizedTitle = normalizeTitle(product.title);
  if (fallbackTitles.includes(normalizedTitle)) return true;

  return activeTags.some((tag) => {
    const fallbackList = TAG_FALLBACK_TITLES[tag];
    return Array.isArray(fallbackList) && fallbackList.includes(normalizedTitle);
  });
};



