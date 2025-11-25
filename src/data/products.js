// Shared product data for all components
import bestpro1 from '../assets/bestpro1.webp';
import bestpro2 from '../assets/bestpro2.webp';
import bestpro3 from '../assets/bestpro3.webp';
import bestproH1 from '../assets/bestproH1.webp';
import bestproH2 from '../assets/bestproH2.webp';
import bestproH3 from '../assets/bestproH3.webp';

// Default products - 18 luxury skincare products across 6 categories
export const defaultProducts = [
  // SERUMS CATEGORY (3 products)
  {
    id: 100,
    title: 'Radiant Glow Vitamin C Serum',
    subtitle: 'Brighten + Illuminate',
    price: '$68.00 AUD',
    category: 'Serums',
    description: `Transform your skin with our luxurious Radiant Glow Vitamin C Serum. This powerful formula combines pure vitamin C with botanical extracts to brighten, even skin tone, and boost radiance.

Infused with hyaluronic acid and natural antioxidants, it helps reduce the appearance of dark spots while protecting against environmental stressors. The lightweight, fast-absorbing texture delivers visible results, revealing a luminous, youthful complexion.`,
    discount: '15% OFF',
    skinTypes: ['All Skin Types', 'Dull Skin', 'Uneven Tone'],
    keyBenefits: [
      'Brightens and evens skin tone',
      'Reduces appearance of dark spots and hyperpigmentation',
      'Boosts natural radiance and luminosity',
      'Protects against environmental damage'
    ],
    activeIngredients: [
      {
        name: 'Vitamin C',
        description: 'Powerful antioxidant that brightens and protects skin from free radical damage.'
      },
      {
        name: 'Hyaluronic Acid',
        description: 'Deeply hydrates and plumps for a smoother, supple texture.'
      },
      {
        name: 'Ferulic Acid',
        description: 'Enhances vitamin C stability and provides additional antioxidant protection.'
      }
    ],
    directions: 'Apply 3-4 drops to cleansed face and neck every morning. Gently massage until fully absorbed. Follow with moisturizer and SPF.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '30ml', price: '$68.00 AUD', stock: 25 },
      { size: '50ml', price: '$96.00 AUD', stock: 15 }
    ],
    tags: ['Serum', 'Brightening', 'Anti-Aging', 'Vitamin C']
  },
  {
    id: 101,
    title: 'Niacinamide Pore Refining Serum',
    subtitle: 'Minimize + Perfect',
    price: '$72.00 AUD',
    category: 'Serums',
    description: `Achieve flawless, poreless-looking skin with our Niacinamide Pore Refining Serum. This advanced formula combines 10% niacinamide with zinc to visibly minimize pores, control oil, and improve skin texture.

Perfect for combination and oily skin types, this lightweight serum helps balance sebum production while strengthening the skin barrier. Experience smoother, more refined skin with continued use.`,
    skinTypes: ['Oily Skin', 'Combination Skin', 'Large Pores'],
    keyBenefits: [
      'Minimizes the appearance of pores',
      'Controls excess oil and shine',
      'Improves overall skin texture',
      'Strengthens skin barrier function'
    ],
    activeIngredients: [
      {
        name: 'Niacinamide 10%',
        description: 'Regulates oil production and minimizes pore appearance.'
      },
      {
        name: 'Zinc PCA',
        description: 'Controls sebum and reduces inflammation.'
      },
      {
        name: 'Witch Hazel',
        description: 'Natural astringent that tightens and refines pores.'
      }
    ],
    directions: 'Apply 2-3 drops to cleansed skin morning and evening. Allow to absorb before applying moisturizer.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '30ml', price: '$72.00 AUD', stock: 20 }
    ],
    tags: ['Serum', 'Pore Care', 'Oil Control']
  },
  {
    id: 102,
    title: 'Hyaluronic Acid Hydration Booster',
    subtitle: 'Plump + Hydrate',
    price: '$65.00 AUD',
    category: 'Serums',
    description: `Drench your skin in moisture with our Hyaluronic Acid Hydration Booster. This ultra-hydrating serum features multi-weight hyaluronic acid molecules that penetrate multiple skin layers for deep, lasting hydration.

The gel-like texture absorbs instantly, leaving skin plump, dewy, and supple. Perfect for all skin types, especially dehydrated and mature skin seeking intense moisture.`,
    skinTypes: ['All Skin Types', 'Dehydrated Skin', 'Mature Skin'],
    keyBenefits: [
      'Provides intense, multi-layer hydration',
      'Plumps and smooths fine lines',
      'Improves skin elasticity and bounce',
      'Creates a dewy, radiant complexion'
    ],
    activeIngredients: [
      {
        name: 'Multi-Weight Hyaluronic Acid',
        description: 'Hydrates at multiple skin depths for comprehensive moisture.'
      },
      {
        name: 'Glycerin',
        description: 'Draws moisture to skin and locks it in.'
      },
      {
        name: 'Panthenol',
        description: 'Soothes and strengthens skin barrier.'
      }
    ],
    directions: 'Apply to damp skin after cleansing. Press gently into face and neck. Follow with moisturizer to seal in hydration.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '30ml', price: '$65.00 AUD', stock: 30 },
      { size: '50ml', price: '$88.00 AUD', stock: 18 }
    ],
    tags: ['Serum', 'Hydration', 'Plumping']
  },

  // MOISTURIZERS CATEGORY (3 products)
  {
    id: 200,
    title: 'Hydra-Boost Moisture Cream',
    subtitle: 'Deep Hydration + Nourishment',
    price: '$85.00 AUD',
    category: 'Moisturizers',
    description: `Experience ultimate hydration with our Hydra-Boost Moisture Cream. This rich, luxurious formula provides intense moisture that lasts all day, leaving skin soft, supple, and beautifully radiant.

Enriched with ceramides, peptides, and botanical oils, it strengthens the skin barrier while delivering deep nourishment. The velvety texture melts into skin, providing comfort and protection against environmental stressors.`,
    skinTypes: ['Dry Skin', 'Normal Skin', 'Dehydrated Skin'],
    keyBenefits: [
      'Provides intense, long-lasting hydration',
      'Strengthens skin barrier function',
      'Smooths and softens skin texture',
      'Reduces visible signs of dryness and flaking'
    ],
    activeIngredients: [
      {
        name: 'Ceramide Complex',
        description: 'Restores and strengthens the skin barrier for optimal moisture retention.'
      },
      {
        name: 'Peptides',
        description: 'Supports collagen production and improves skin firmness.'
      },
      {
        name: 'Shea Butter',
        description: 'Deeply nourishes and softens skin with essential fatty acids.'
      }
    ],
    directions: 'Apply to cleansed face and neck morning and evening. Warm between palms and gently press into skin.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '50ml', price: '$85.00 AUD', stock: 30 },
      { size: '100ml', price: '$120.00 AUD', stock: 12 }
    ],
    tags: ['Moisturizer', 'Hydration', 'Nourishing']
  },
  {
    id: 201,
    title: 'Lightweight Daily Gel Cream',
    subtitle: 'Oil-Free Hydration',
    price: '$58.00 AUD',
    category: 'Moisturizers',
    description: `Perfect for oily and combination skin, our Lightweight Daily Gel Cream delivers essential hydration without heaviness. This oil-free, water-based formula absorbs instantly, leaving skin refreshed and balanced.

Infused with green tea and aloe vera, it soothes and mattifies while providing all-day moisture. The perfect base for makeup or standalone hydration.`,
    skinTypes: ['Oily Skin', 'Combination Skin', 'Acne-Prone'],
    keyBenefits: [
      'Oil-free, non-comedogenic hydration',
      'Mattifies and controls shine',
      'Soothes and calms irritation',
      'Lightweight, fast-absorbing texture'
    ],
    activeIngredients: [
      {
        name: 'Green Tea Extract',
        description: 'Antioxidant-rich ingredient that soothes and protects.'
      },
      {
        name: 'Aloe Vera',
        description: 'Calms inflammation and provides lightweight moisture.'
      },
      {
        name: 'Niacinamide',
        description: 'Balances oil production and refines pores.'
      }
    ],
    directions: 'Apply to clean skin morning and/or evening. Perfect under makeup or as a standalone moisturizer.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '50ml', price: '$58.00 AUD', stock: 35 }
    ],
    tags: ['Moisturizer', 'Oil-Free', 'Lightweight']
  },
  {
    id: 202,
    title: 'Rich Repair Night Cream',
    subtitle: 'Overnight Recovery',
    price: '$92.00 AUD',
    category: 'Moisturizers',
    description: `Wake up to transformed skin with our Rich Repair Night Cream. This intensive overnight treatment works while you sleep to repair, nourish, and rejuvenate tired, stressed skin.

Packed with restorative oils, vitamins, and antioxidants, it supports skin's natural nighttime renewal process. Morning reveals softer, smoother, more radiant skin.`,
    skinTypes: ['Dry Skin', 'Mature Skin', 'Normal Skin'],
    keyBenefits: [
      'Intensive overnight repair and nourishment',
      'Supports natural skin renewal',
      'Reduces signs of fatigue and stress',
      'Awakens skin looking refreshed and radiant'
    ],
    activeIngredients: [
      {
        name: 'Rosehip Oil',
        description: 'Rich in vitamins A and C for skin regeneration.'
      },
      {
        name: 'Vitamin E',
        description: 'Powerful antioxidant that protects and repairs.'
      },
      {
        name: 'Jojoba Oil',
        description: 'Mimics skin\'s natural oils for deep nourishment.'
      }
    ],
    directions: 'Apply generously to cleansed face and neck before bed. Massage in upward motions. Use nightly for best results.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '50ml', price: '$92.00 AUD', stock: 22 }
    ],
    tags: ['Moisturizer', 'Night Care', 'Repair']
  },

  // NIGHT CARE CATEGORY (2 products)
  {
    id: 300,
    title: 'Age-Defying Retinol Night Treatment',
    subtitle: 'Renew + Restore',
    price: '$95.00 AUD',
    category: 'Night Care',
    description: `Unlock your skin's renewal potential with our Age-Defying Retinol Night Treatment. This advanced formula works overnight to reduce fine lines, improve texture, and reveal smoother, more youthful-looking skin.

Combining time-released retinol with soothing botanicals, it delivers powerful anti-aging benefits while minimizing irritation. Wake up to visibly refined, radiant skin that looks refreshed and rejuvenated.`,
    skinTypes: ['Mature Skin', 'Normal Skin', 'Combination Skin'],
    keyBenefits: [
      'Reduces appearance of fine lines and wrinkles',
      'Improves skin texture and tone',
      'Promotes cellular renewal overnight',
      'Minimizes pores and refines skin surface'
    ],
    activeIngredients: [
      {
        name: 'Time-Released Retinol',
        description: 'Gentle yet effective retinol that works throughout the night to renew skin.'
      },
      {
        name: 'Niacinamide',
        description: 'Calms skin and enhances barrier function while reducing redness.'
      },
      {
        name: 'Bakuchiol',
        description: 'Natural retinol alternative that provides anti-aging benefits.'
      }
    ],
    directions: 'Apply to cleansed face 2-3 times per week initially, gradually increasing to nightly use. Avoid eye area. Always use SPF during the day.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '30ml', price: '$95.00 AUD', stock: 20 }
    ],
    tags: ['Night Care', 'Anti-Aging', 'Retinol', 'Treatment']
  },
  {
    id: 301,
    title: 'Overnight Renewal Sleep Mask',
    subtitle: 'Wake Up Radiant',
    price: '$78.00 AUD',
    category: 'Night Care',
    description: `Transform your skin while you sleep with our Overnight Renewal Sleep Mask. This leave-on treatment delivers intensive hydration and active ingredients throughout the night for maximum results.

The silky, breathable formula locks in moisture and actives, working in harmony with skin's natural repair cycle. Morning reveals plump, glowing, beautifully rested skin.`,
    skinTypes: ['All Skin Types', 'Dehydrated Skin'],
    keyBenefits: [
      'Intensive overnight hydration and repair',
      'Locks in active ingredients for maximum efficacy',
      'Supports skin\'s natural renewal process',
      'Reveals radiant, rested skin by morning'
    ],
    activeIngredients: [
      {
        name: 'Sleeping Complex',
        description: 'Time-release technology delivers actives throughout the night.'
      },
      {
        name: 'Hyaluronic Acid',
        description: 'Provides deep, lasting hydration.'
      },
      {
        name: 'Lavender Extract',
        description: 'Calms and soothes while promoting restful sleep.'
      }
    ],
    directions: 'Apply as the last step of your evening routine. Leave on overnight, no need to rinse. Use 2-3 times weekly or as needed.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '50ml', price: '$78.00 AUD', stock: 25 }
    ],
    tags: ['Night Care', 'Sleep Mask', 'Hydration']
  },

  // CLEANSERS CATEGORY (3 products)
  {
    id: 400,
    title: 'Gentle Cleansing Milk',
    subtitle: 'Purify + Soothe',
    price: '$48.00 AUD',
    category: 'Cleansers',
    description: `Cleanse and comfort your skin with our Gentle Cleansing Milk. This creamy, non-stripping formula removes makeup, impurities, and daily buildup while maintaining skin's natural moisture balance.

Enriched with nourishing oils and calming botanicals, it leaves skin feeling soft, clean, and refreshed—never tight or dry. Perfect for sensitive skin and daily use.`,
    skinTypes: ['All Skin Types', 'Sensitive Skin', 'Dry Skin'],
    keyBenefits: [
      'Gently removes makeup and impurities',
      'Maintains skin\'s natural moisture barrier',
      'Soothes and calms sensitive skin',
      'Leaves skin soft and comfortable'
    ],
    activeIngredients: [
      {
        name: 'Almond Oil',
        description: 'Gently cleanses while nourishing and softening skin.'
      },
      {
        name: 'Chamomile Extract',
        description: 'Calms and soothes irritation and redness.'
      },
      {
        name: 'Glycerin',
        description: 'Attracts moisture to keep skin hydrated during cleansing.'
      }
    ],
    directions: 'Massage onto dry or damp skin to dissolve makeup and impurities. Rinse with warm water or remove with a soft cloth. Use morning and evening.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '150ml', price: '$48.00 AUD', stock: 35 }
    ],
    tags: ['Cleanser', 'Gentle', 'Makeup Remover']
  },
  {
    id: 401,
    title: 'Purifying Foam Cleanser',
    subtitle: 'Deep Clean + Refresh',
    price: '$52.00 AUD',
    category: 'Cleansers',
    description: `Experience a deep, refreshing cleanse with our Purifying Foam Cleanser. This gentle foaming formula effectively removes dirt, oil, and impurities without stripping skin's natural moisture.

Infused with tea tree and salicylic acid, it helps prevent breakouts while maintaining skin's pH balance. Perfect for oily and combination skin types.`,
    skinTypes: ['Oily Skin', 'Combination Skin', 'Acne-Prone'],
    keyBenefits: [
      'Deep cleanses without over-drying',
      'Helps prevent breakouts and blemishes',
      'Balances skin\'s natural pH',
      'Leaves skin fresh and clarified'
    ],
    activeIngredients: [
      {
        name: 'Tea Tree Oil',
        description: 'Natural antibacterial that fights acne-causing bacteria.'
      },
      {
        name: 'Salicylic Acid',
        description: 'Exfoliates and unclogs pores.'
      },
      {
        name: 'Aloe Vera',
        description: 'Soothes and hydrates to prevent dryness.'
      }
    ],
    directions: 'Wet face, pump foam into hands, and massage gently over skin. Rinse thoroughly with lukewarm water. Use morning and evening.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '150ml', price: '$52.00 AUD', stock: 28 }
    ],
    tags: ['Cleanser', 'Purifying', 'Acne Care']
  },
  {
    id: 402,
    title: 'Micellar Cleansing Water',
    subtitle: 'No-Rinse Purity',
    price: '$42.00 AUD',
    category: 'Cleansers',
    description: `Effortlessly cleanse and refresh with our Micellar Cleansing Water. This innovative no-rinse formula uses micellar technology to gently lift away makeup, dirt, and oil without harsh rubbing.

Perfect for all skin types, especially sensitive skin. Use morning, evening, or on-the-go for quick, effective cleansing that leaves skin clean and balanced.`,
    skinTypes: ['All Skin Types', 'Sensitive Skin'],
    keyBenefits: [
      'Removes makeup and impurities in one step',
      'No-rinse, gentle formula',
      'Balances and refreshes skin',
      'Perfect for sensitive skin and travel'
    ],
    activeIngredients: [
      {
        name: 'Micelles',
        description: 'Tiny cleansing molecules that attract and lift away impurities.'
      },
      {
        name: 'Rose Water',
        description: 'Tones and soothes skin.'
      },
      {
        name: 'Glycerin',
        description: 'Maintains skin hydration during cleansing.'
      }
    ],
    directions: 'Saturate cotton pad and gently wipe over face, eyes, and lips. No rinsing needed. Use morning and evening or as needed.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '200ml', price: '$42.00 AUD', stock: 40 },
      { size: '400ml', price: '$68.00 AUD', stock: 20 }
    ],
    tags: ['Cleanser', 'Micellar', 'No-Rinse']
  },

  // EYE CARE CATEGORY (2 products)
  {
    id: 500,
    title: 'Luminous Eye Cream',
    subtitle: 'Brighten + Firm',
    price: '$72.00 AUD',
    category: 'Eye Care',
    description: `Revitalize the delicate eye area with our Luminous Eye Cream. This targeted treatment addresses dark circles, puffiness, and fine lines, revealing brighter, more youthful-looking eyes.

The lightweight, fast-absorbing formula combines powerful peptides with illuminating ingredients to reduce visible signs of fatigue and aging. Eyes appear refreshed, lifted, and radiant.`,
    skinTypes: ['All Skin Types', 'Tired Eyes', 'Mature Skin'],
    keyBenefits: [
      'Reduces appearance of dark circles',
      'Diminishes puffiness and under-eye bags',
      'Smooths fine lines and crow\'s feet',
      'Brightens and illuminates eye area'
    ],
    activeIngredients: [
      {
        name: 'Caffeine',
        description: 'Reduces puffiness and improves circulation for brighter eyes.'
      },
      {
        name: 'Peptide Complex',
        description: 'Firms and strengthens delicate eye area skin.'
      },
      {
        name: 'Vitamin K',
        description: 'Helps reduce the appearance of dark circles.'
      }
    ],
    directions: 'Gently pat a small amount around the eye area using your ring finger, morning and evening. Avoid direct contact with eyes.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '15ml', price: '$72.00 AUD', stock: 28 }
    ],
    tags: ['Eye Care', 'Anti-Aging', 'Brightening']
  },
  {
    id: 501,
    title: 'Cooling Eye Gel',
    subtitle: 'Depuff + Refresh',
    price: '$58.00 AUD',
    category: 'Eye Care',
    description: `Instantly refresh tired eyes with our Cooling Eye Gel. This lightweight, water-based formula provides immediate cooling relief while reducing puffiness and soothing the delicate eye area.

Perfect for morning use or midday refresh, it absorbs quickly without leaving residue. Ideal for all skin types, especially those with puffy or tired-looking eyes.`,
    skinTypes: ['All Skin Types', 'Puffy Eyes'],
    keyBenefits: [
      'Instantly cools and refreshes',
      'Reduces puffiness and swelling',
      'Lightweight, fast-absorbing formula',
      'Perfect for morning or on-the-go use'
    ],
    activeIngredients: [
      {
        name: 'Cucumber Extract',
        description: 'Naturally cooling and soothing for tired eyes.'
      },
      {
        name: 'Caffeine',
        description: 'Reduces puffiness and dark circles.'
      },
      {
        name: 'Aloe Vera',
        description: 'Hydrates and calms sensitive skin.'
      }
    ],
    directions: 'Gently pat around eye area morning and evening. Can be refrigerated for extra cooling effect. Perfect before makeup application.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '15ml', price: '$58.00 AUD', stock: 32 }
    ],
    tags: ['Eye Care', 'Cooling', 'Depuffing']
  },

  // MASKS CATEGORY (3 products)
  {
    id: 600,
    title: 'Exfoliating Enzyme Mask',
    subtitle: 'Renew + Refine',
    price: '$58.00 AUD',
    category: 'Masks',
    description: `Reveal smoother, more radiant skin with our Exfoliating Enzyme Mask. This gentle yet effective treatment uses natural fruit enzymes to dissolve dead skin cells and refine texture without harsh scrubbing.

Enriched with soothing botanicals and antioxidants, it leaves skin feeling soft, smooth, and glowing. Perfect for weekly use to maintain a fresh, luminous complexion.`,
    skinTypes: ['All Skin Types', 'Dull Skin', 'Uneven Texture'],
    keyBenefits: [
      'Gently exfoliates without irritation',
      'Refines skin texture and smooths surface',
      'Brightens and evens skin tone',
      'Unclogs pores and prevents breakouts'
    ],
    activeIngredients: [
      {
        name: 'Papaya Enzyme',
        description: 'Natural exfoliant that gently dissolves dead skin cells.'
      },
      {
        name: 'Pineapple Enzyme',
        description: 'Brightens and refines skin texture naturally.'
      },
      {
        name: 'Kaolin Clay',
        description: 'Absorbs excess oil and purifies pores.'
      }
    ],
    directions: 'Apply an even layer to cleansed face, avoiding eye area. Leave on for 10-15 minutes. Rinse thoroughly with warm water. Use 1-2 times per week.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '75ml', price: '$58.00 AUD', stock: 22 }
    ],
    tags: ['Mask', 'Exfoliating', 'Brightening', 'Treatment']
  },
  {
    id: 601,
    title: 'Hydrating Sheet Mask',
    subtitle: 'Instant Moisture Boost',
    price: '$28.00 AUD',
    category: 'Masks',
    description: `Give your skin an instant hydration boost with our Hydrating Sheet Mask. Infused with hyaluronic acid and botanical extracts, this bio-cellulose mask delivers concentrated moisture deep into skin.

In just 15 minutes, skin feels plump, refreshed, and deeply hydrated. Perfect for weekly pampering or before special events.`,
    skinTypes: ['All Skin Types', 'Dehydrated Skin'],
    keyBenefits: [
      'Instant hydration and plumping',
      'Soothes and refreshes tired skin',
      'Improves skin texture and radiance',
      'Perfect for pre-event glow'
    ],
    activeIngredients: [
      {
        name: 'Hyaluronic Acid',
        description: 'Deeply hydrates and plumps skin.'
      },
      {
        name: 'Rose Extract',
        description: 'Soothes and tones for radiant skin.'
      },
      {
        name: 'Vitamin E',
        description: 'Antioxidant protection and nourishment.'
      }
    ],
    directions: 'Apply to cleansed face. Leave on for 15-20 minutes. Remove and gently pat remaining essence into skin. Use 2-3 times weekly.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: 'Single Mask', price: '$28.00 AUD', stock: 50 },
      { size: '5 Pack', price: '$120.00 AUD', stock: 20 }
    ],
    tags: ['Mask', 'Sheet Mask', 'Hydration']
  },
  {
    id: 602,
    title: 'Detoxifying Charcoal Mask',
    subtitle: 'Purify + Clarify',
    price: '$55.00 AUD',
    category: 'Masks',
    description: `Deep clean and detoxify with our Charcoal Mask. Activated charcoal draws out impurities, excess oil, and toxins from deep within pores, leaving skin purified and clarified.

Enhanced with tea tree and clay, this powerful treatment helps prevent breakouts while refining skin texture. Perfect for oily and congested skin types.`,
    skinTypes: ['Oily Skin', 'Combination Skin', 'Acne-Prone'],
    keyBenefits: [
      'Deep cleanses and detoxifies pores',
      'Removes excess oil and impurities',
      'Helps prevent breakouts',
      'Refines and mattifies skin'
    ],
    activeIngredients: [
      {
        name: 'Activated Charcoal',
        description: 'Draws out impurities and toxins from pores.'
      },
      {
        name: 'Bentonite Clay',
        description: 'Absorbs excess oil and purifies skin.'
      },
      {
        name: 'Tea Tree Oil',
        description: 'Antibacterial properties help prevent breakouts.'
      }
    ],
    directions: 'Apply a thin, even layer to cleansed face. Leave on for 10-15 minutes until dry. Rinse with warm water. Use 1-2 times weekly.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '75ml', price: '$55.00 AUD', stock: 26 }
    ],
    tags: ['Mask', 'Detoxifying', 'Charcoal', 'Purifying']
  }
];

// Main function to get products (local only)
export const getProducts = async () => {
  return Promise.resolve(defaultProducts);
};

// Helper function to get product by ID
export const getProductById = async (id) => {
  const product = defaultProducts.find(p => p.id === parseInt(id));
  return Promise.resolve(product || null);
};

export default defaultProducts;
