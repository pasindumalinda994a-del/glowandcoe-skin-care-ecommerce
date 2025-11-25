// Shared product data for all components
import bestpro1 from '../assets/bestpro1.webp';
import bestpro2 from '../assets/bestpro2.webp';
import bestpro3 from '../assets/bestpro3.webp';
import bestproH1 from '../assets/bestproH1.webp';
import bestproH2 from '../assets/bestproH2.webp';
import bestproH3 from '../assets/bestproH3.webp';
import { 
  getProducts as getFirebaseProducts,
  addProduct as addFirebaseProduct,
  updateProduct as updateFirebaseProduct,
  deleteProduct as deleteFirebaseProduct,
  isFirebaseConfigured
} from '../services/productService';

// Default products
export const defaultProducts = [
  {
    id: 100,
    title: 'Resurfacing Peel',
    subtitle: 'Resurface + Glowing',
    price: '$68.00 AUD',
    category: 'Anti Age',
    description: `To achieve flawless skin texture, LUMI PERFORMANCE Resurfacing Peel is your expert skincare step.

Its gentle, melting texture is enriched with natural exfoliating acids that provide effective keratolytic action, sweeping away dead skin cells, impurities, and traces of pollution. Infused with Damascena water and sweet almond oil, it helps keep the skin soft and nourished. Rose’s refining properties further diminish the appearance of fine lines while oxygenating the complexion, revealing a radiant, luminous glow.`,
    discount: '10% OFF',
    skinTypes: ['Combination', 'Dry', 'Normal', 'Oily', 'All except delicate skin'],
    keyBenefits: [
      'Resurfaces skin for a smoother texture',
      'Illuminates the complexion and enhances radiance',
      'Removes dead skin cells, impurities, and traces of pollution'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Soothes, nourishes, and regenerates the skin for a radiant, healthy glow.'
      },
      {
        name: 'AHA (Apple & Lemon Acid)',
        description: 'Gently exfoliates to reveal smoother, brighter skin.'
      },
      {
        name: 'AHA Enzyme Derivatives (from Grape & Wheat)',
        description: 'Naturally refines texture with enzyme-powered exfoliation.'
      },
      {
        name: 'Sweet Almond Oil',
        description: 'Deeply replenishes and nourishes for soft, supple skin.'
      }
    ],
    directions: 'Pamper your skin once or twice a week. Apply a moderate layer to cleansed face and neck, avoiding the eye contour area. Leave on for 5–10 minutes, then rinse thoroughly with water. Skin feels renewed, refined, and radiant.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '50ml', price: '$68.00 AUD', stock: 20 },
      { size: '100ml', price: '$96.00 AUD', stock: 10 }
    ],
    tags: ['Peel', 'Anti Age', 'Cleansers + Scrub + Toners + Mist']
  },
  {
    id: 101,
    title: 'Lift Action Youth Renewing Cream Serum',
    subtitle: 'Natural “Botox” Formula',
    price: '$120.00 AUD',
    category: 'Anti Age',
    description: `Combining the power of a serum with the protection of a moisturizer, LIFT ACTION Cream-Serum is your ultimate anti-aging ally.

Its ultra-light formula is enriched with peptides that mimic the effects of Botox to relax facial muscles and reduce fine lines, Rose Damascena Oil for anti-aging benefits, and a UV filter for daily protection. This powerful combination helps fight the signs of aging, leaving skin looking smoother, more relaxed, and youthful.`,
    skinTypes: ['Mature Skin'],
    keyBenefits: [
      'Smooths fine lines and wrinkles with Botox-like effects',
      'Firms and relaxes facial features',
      'Hydrates and nourishes the skin',
      'Enhances radiance and youthful appearance'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Calms, tones, and revitalizes the skin for a fresh, radiant feel.'
      },
      {
        name: 'Rose Damascena Oil',
        description: 'Deeply nourishes, regenerates, and promotes healthy, youthful-looking skin.'
      },
      {
        name: 'Peptides',
        description: 'Relax facial muscles to smooth fine lines and restore a lifted appearance.'
      },
      {
        name: 'Vitamin E & Q10',
        description: 'Antioxidant-rich duo that protects and rejuvenates the skin.'
      },
      {
        name: 'Jojoba Oil',
        description: 'Softens and nourishes, leaving skin supple and smooth.'
      },
      {
        name: 'Sun Filters',
        description: 'Shield against UVA and UVB rays while firming and protecting the complexion.'
      }
    ],
    directions: 'Apply in the morning and/or evening to a cleansed face and neck. Can be used alone or layered under a cream, as a daily treatment or targeted anti-aging step.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '30ml', price: '$120.00 AUD', stock: 15 },
      { size: '50ml', price: '$150.00 AUD', stock: 8 }
    ],
    tags: ['Serum', 'Anti Age']
  },
  {
    id: 102,
    title: 'Lift Performance Day Cream',
    subtitle: 'Smooth. Firm. Glow.',
    price: '$110.00 AUD',
    category: 'Anti Age',
    description: `Lift Performance Day Cream is a powerful anti-aging concentrate that diminishes fine lines, boosts tissue elasticity, and supports the skin’s natural repair processes. Enriched with Rose Damascena Water, Macadamia Oil, and Creatine, it helps keep skin firm, nourished, and stimulates collagen for a smooth, youthful complexion. With daily use, skin looks smoother, more luminous, and radiant with youthful vitality.`,
    skinTypes: ['Mature Skin'],
    keyBenefits: [
      'Visibly diminishes fine lines and wrinkles',
      'Boosts tissue elasticity',
      'Regenerates and leaves skin glowing with youthful radiance'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Calms, tones, and revitalizes the skin for a refreshed, radiant feel.'
      },
      {
        name: 'Hyaluronic Acid',
        description: 'Deeply hydrates and plumps for a smoother, supple texture.'
      },
      {
        name: 'Macadamia Oil',
        description: 'Nourishes and repairs, leaving skin soft and silky.'
      },
      {
        name: 'Creatine',
        description: 'Energizes the skin while stimulating collagen and ceramide production for firmness and youthfulness.'
      }
    ],
    directions: 'Warm a small amount of Lift Performance Day Cream between your palms and gently massage onto cleansed face and neck. Use every morning after your serum to reveal soft, nourished, and radiant skin.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '50ml', price: '$110.00 AUD', stock: 18 }
    ],
    tags: ['Cream', 'Anti Age']
  },
  {
    id: 103,
    title: 'Revitalizing Night Face Oil with Rose and Argan',
    subtitle: 'Combat Premature Aging',
    price: '$98.00 AUD',
    category: 'Anti Age',
    description: `Revitalizing Night Face Oil helps fight visible signs of aging with a delicate blend of natural oils. Enriched with regenerating Argan and energizing Rose Damascena oils, it combats sagging, revitalizes, and tones the skin—leaving it plumper, firmer, and more youthful-looking.`,
    skinTypes: ['Mature Skin'],
    keyBenefits: [
      'Helps combat premature skin aging and sagging',
      'Tones and firms the skin',
      'Revitalizes and energizes skin tissues',
      'Boosts radiance and restores glow',
      'Lightweight, non-greasy texture',
      '99.5% natural-origin ingredients'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Oil',
        description: 'Tones, heals, and rejuvenates the skin.'
      },
      {
        name: 'Argan Oil',
        description: 'Rich in antioxidants, it deeply nourishes, energizes, repairs, and helps combat sagging.'
      },
      {
        name: 'Sweet Almond Oil',
        description: 'Softens, comforts, and enhances skin suppleness.'
      }
    ],
    directions: 'Warm a few drops of oil in your palms and apply over the face and neck. Gently massage onto cleansed skin at bedtime, allowing the oils to restore, nourish, and renew overnight.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '30ml', price: '$98.00 AUD', stock: 22 }
    ],
    tags: ['Oil', 'Night Care', 'Anti Age']
  },
  {
    id: 104,
    title: 'Anti Aging Fiber Mask (Lift Shot)',
    subtitle: 'Sculpt & Restore Youth',
    price: '$25.00 AUD',
    category: 'Anti Age',
    description: `Elevate your skincare ritual with the LIFT SHOT Fiber Mask, a luxurious anti-aging treatment infused with Grape Extract, Hyaluronic Acid, and Collagen. It combats skin sagging, smooths and firms, and restores plumpness—revealing supple, glowing, and beautifully rejuvenated skin.`,
    skinTypes: ['Mature Skin'],
    keyBenefits: [
      'Reduces the appearance of aging signs',
      'Smooths and firms the skin',
      'Revives skin’s natural radiance',
      'Crafted from 100% bamboo mask fabric for a gentle, eco-friendly touch'
    ],
    activeIngredients: [
      {
        name: 'Grape Juice Extract',
        description: 'Powerful antioxidant that helps protect and rejuvenate the skin.'
      },
      {
        name: 'Hyaluronic Acid',
        description: 'Plumps and deeply hydrates for supple, smooth skin.'
      },
      {
        name: 'Collagen',
        description: 'Moisturizes, firms, and protects for a youthful-looking complexion.'
      }
    ],
    directions: 'Apply to cleansed skin, leave on for 15 minutes, then gently remove. Avoid contact with eyes. Use once or twice weekly for optimal results in combating the signs of aging.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: 'Single Mask', price: '$25.00 AUD', stock: 40 },
      { size: '5 Mask Set', price: '$110.00 AUD', stock: 16 }
    ],
    tags: ['Mask', 'Anti Age', 'Cleansers + Scrub + Toners + Mist']
  },
  {
    id: 105,
    title: 'Plumping Eye and Lip Contour Treatment',
    subtitle: 'Dual-Action Eye & Lip',
    price: '$85.00 AUD',
    category: 'Anti Age',
    description: `This targeted treatment precisely addresses the delicate, age-revealing areas around the eyes and lips. It helps reduce dark circles, smooth fine lines and wrinkles, and diminish puffiness. Eyes appear brighter and more youthful, while the lip contours look smoother and revitalized.`,
    skinTypes: ['Mature Skin'],
    keyBenefits: [
      'Reduces dark circles',
      'Smooths fine lines and wrinkles',
      'Diminishes puffiness and targets deep wrinkles',
      'Dual-action care for eyes and lips',
      'Revitalizes and refreshes the eye area'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Soothes, tones, and stimulates the skin.'
      },
      {
        name: 'Rose Damascena Oil',
        description: 'Nourishes, regenerates, and heals.'
      },
      {
        name: 'Silk Tree Extract',
        description: 'Lifts, diminishes dark circles, and reduces puffiness.'
      },
      {
        name: 'Jojoba Oil',
        description: 'Firms and protects for a youthful appearance.'
      }
    ],
    directions: 'Gently roll the cream onto the delicate skin around the eyes and lips. Using the tip of your ring finger, tap it in to aid absorption. Apply morning and night as the final step of your skincare routine.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '15ml', price: '$85.00 AUD', stock: 25 }
    ],
    tags: ['Contour', 'Anti Age', 'Eye Care']
  },
  {
    id: 200,
    title: 'Radiance Facial Scrub',
    subtitle: 'Refine & Smooth',
    price: '$75.00 AUD',
    category: 'Hydra',
    description: `Radiance Facial Scrub is the expert solution for like-new skin, providing complete yet ultra-gentle exfoliation. Exfoliating Jojoba spheres and Rice Powder, combined with nourishing Shea Butter, cleanse effectively while respecting the skin’s delicate balance. Enriched with Olive and Coconut oils, it leaves skin comfortable, smooth, and glowing with renewed vitality.`,
    skinTypes: ['All Skin Types'],
    keyBenefits: [
      'Gently exfoliates without irritation',
      'Refines and smooths skin texture for a radiant finish',
      'Removes impurities and cell buildup for renewed clarity',
      'Gentle formula perfectly suited to delicate skin',
      'Fine grains deliver precise, effective exfoliation, revealing luminous skin'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Oil',
        description: 'Nourishes, regenerates, and promotes healing.'
      },
      {
        name: 'Ricin & Olive Oils',
        description: 'Softens, nourishes, and leaves skin supple.'
      },
      {
        name: 'Provitamin B5',
        description: 'Repairs, soothes, and deeply moisturizes.'
      },
      {
        name: 'Microcrystalline Wax Spheres',
        description: 'Gentle natural exfoliants that refine skin texture.'
      },
      {
        name: 'Plant Polymer Particles',
        description: 'Deliver precise exfoliation while respecting the skin.'
      }
    ],
    directions: 'Apply to damp face and neck one to three times weekly, avoiding the eye area. Massage gently in circular motions, then rinse thoroughly with water.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '75ml', price: '$75.00 AUD', stock: 30 }
    ],
    tags: ['Scrub', 'Hydra', 'Cleansers + Scrub + Toners + Mist']
  },
  {
    id: 201,
    title: 'Hydractive Cream Serum',
    subtitle: 'Plumping + Hydrating + Brightening',
    price: '$105.00 AUD',
    category: 'Hydra',
    description: `HYDRACTIVE Cream-Serum is a dual-action partner that unites the benefits of a moisturizing serum with the protection of a preventative cream. This expert formula helps fight the free radicals responsible for skin aging while deeply hydrating and restoring vitality. Skin is left soft, hydrated, plump, and smooth, with preventative care against the first signs of aging.`,
    skinTypes: ['Normal', 'Dehydrated'],
    keyBenefits: [
      'Leaves skin supple, deeply moisturized, and visibly plumper',
      'Helps prevent the appearance of the first signs of aging',
      'Versatile formula – can be used alone or layered under a cream',
      'Perfect as an intensive treatment or for daily use'
    ],
    activeIngredients: [
      {
        name: 'Vitamin E & Co-Enzyme Q10',
        description: 'Potent antioxidants that protect against premature aging.'
      },
      {
        name: 'Hyaluronic Acid',
        description: 'Deeply hydrates and plumps for a smoother, supple texture.'
      },
      {
        name: 'Rose Damascena Water & Oil',
        description: 'Soothes, tones, nourishes, and regenerates.'
      },
      {
        name: 'Jojoba Oil',
        description: 'Firms and protects the skin barrier.'
      },
      {
        name: 'Sun Filters',
        description: 'Provide essential daily protection from UVA and UVB rays.'
      }
    ],
    directions: 'Apply morning and evening to cleansed face and neck. Use alone or layered under a cream, either as a daily ritual or as a targeted treatment for dehydrated skin and premature aging.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '30ml', price: '$105.00 AUD', stock: 18 },
      { size: '50ml', price: '$135.00 AUD', stock: 10 }
    ],
    tags: ['Serum', 'Hydra']
  },
  {
    id: 202,
    title: 'Multiactive Moisturizing Day Cream',
    subtitle: 'Hydrate & Shield',
    price: '$95.00 AUD',
    category: 'Hydra',
    description: `MULTI ACTIVE Moisturizing Day Cream is a powerful multi-tasking ally for the skin, enriched with a precious blend of botanical oils, hydrating vitamins, and protective UV filters. Its silky, melting texture absorbs seamlessly, delivering deep hydration while fortifying the skin’s natural defenses and leaving it supple, smooth, and radiant.`,
    skinTypes: ['Normal', 'Dehydrated'],
    keyBenefits: [
      'Deeply moisturizes and softens the skin',
      'Shields from external aggressors and environmental stress',
      'Silky, melting emulsion absorbs effortlessly',
      'Enriched with UV filters for daily protection',
      'Creates a smooth, perfect base for makeup'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Nourishes, regenerates, and promotes healing.'
      },
      {
        name: 'Olive Oil',
        description: 'Softens and deeply nourishes the skin.'
      },
      {
        name: 'Vitamin E',
        description: 'Provides powerful antioxidant protection.'
      },
      {
        name: 'Provitamin B5',
        description: 'Repairs, soothes, and moisturizes.'
      },
      {
        name: 'Sun Filters',
        description: 'Deliver UVA and UVB protection for daily defense.'
      }
    ],
    directions: 'Warm a small amount between your palms and gently massage onto cleansed face and neck. Use every morning after your serum to reveal soft, deeply nourished, and radiant skin.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '50ml', price: '$95.00 AUD', stock: 20 }
    ],
    tags: ['Day Cream', 'Hydra']
  },
  {
    id: 203,
    title: 'Multiactive Regenerative Night Cream',
    subtitle: 'Hydrate & Revitalize',
    price: '$99.00 AUD',
    category: 'Hydra',
    description: `MULTI ACTIVE RÉGÉNÉRANTE Night Cream works in harmony with your skin’s natural nighttime renewal cycle. Enriched with a blend of nourishing botanical oils — Chamomile, Jojoba, and Rose Damascena — it deeply regenerates, replenishes, and restores vitality while you sleep. Awaken to a smoother, radiant, and beautifully rested complexion.`,
    skinTypes: ['Normal', 'Dry'],
    keyBenefits: [
      'Comforts and deeply nourishes the skin',
      'Intensely hydrates and regenerates overnight',
      'Respects the skin’s natural chronobiological rhythm',
      'Supports optimal cellular renewal while you sleep',
      'Awakens the complexion plump, radiant, and revitalized'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Nourishes, regenerates, and promotes healing.'
      },
      {
        name: 'Ricin & Olive Oils',
        description: 'Softens, nourishes, and leaves the skin supple.'
      },
      {
        name: 'Vitamin E',
        description: 'Helps protect against premature aging with antioxidant power.'
      },
      {
        name: 'Chamomile Extract',
        description: 'Calms, soothes, and comforts the skin.'
      }
    ],
    directions: 'Gently smooth over cleansed face and neck before bedtime to awaken to revitalized, radiant skin.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '50ml', price: '$99.00 AUD', stock: 18 }
    ],
    tags: ['Night Cream', 'Hydra']
  },
  {
    id: 204,
    title: 'Beautiflying Face Oil with Rose and Macadamia',
    subtitle: 'Nourish & Radiance',
    price: '$92.00 AUD',
    category: 'Hydra',
    description: `Beautiflying Face Oil is the secret to radiant, glowing skin. This precious blend of botanical oils enhances the skin’s appearance with an ultra-delicate texture that melts effortlessly into the skin. Enriched with antioxidant-rich Macadamia Oil, Rose Damascena Oil, and Sweet Almond Oil, it leaves the complexion refreshed, luminous, and beautifully radiant.`,
    skinTypes: ['Normal', 'Dehydrated'],
    keyBenefits: [
      'Improves the skin’s overall appearance',
      'Nourishes and revitalizes',
      'Leaves the complexion radiant and beautiful',
      'Delivers an instant boost of radiance',
      'Ultra-delicate, non-greasy texture',
      'Formulated with 98% ingredients of natural origin'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Oil',
        description: 'Deeply nourishes, regenerates, and promotes healthy, radiant skin.'
      },
      {
        name: 'Macadamia Oil',
        description: 'Soothes and nourishes for soft, supple skin.'
      },
      {
        name: 'Sweet Almond Oil',
        description: 'Softens and smooths, leaving the complexion silky and luminous.'
      }
    ],
    directions: 'Apply a few drops of face oil to cleansed face and neck at bedtime. Let the delicate oils work overnight, leaving skin nourished, radiant, and revitalized. Avoid contact with the eyes. (Not suitable for use during pregnancy or breastfeeding.)',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '30ml', price: '$92.00 AUD', stock: 24 }
    ],
    tags: ['Oil', 'Hydra']
  },
  {
    id: 205,
    title: 'Moisturizing Fiber Mask',
    subtitle: 'Instant Hydration & Comfort',
    price: '$24.00 AUD',
    category: 'Hydra',
    description: `Moisturizing Fiber Mask delivers an instant boost of hydration, infusing the skin with a surge of moisture. Enriched with Rose Damascena, Apple Extracts, and Hyaluronic Acid, it soothes and revitalizes dryness and irritation. The skin feels soft, smooth, and deeply hydrated in minutes.`,
    skinTypes: ['Normal', 'Dehydrated'],
    keyBenefits: [
      'Replenishes the skin’s moisture reserves',
      'Soothes irritation and discomfort',
      'Refreshes and softens the complexion',
      'Delivers an instant boost of hydration',
      'Made with 100% bamboo fiber for a gentle, eco-friendly touch'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Soothes, tones, and revitalizes the skin for a refreshed, radiant feel.'
      },
      {
        name: 'Hyaluronic Acid',
        description: 'Deeply hydrates and plumps, restoring smoothness and suppleness.'
      },
      {
        name: 'Apple Extract',
        description: 'Rich in antioxidants to hydrate, protect, and regenerate the skin.'
      },
      {
        name: 'Provitamin B5',
        description: 'Repairs, soothes, and provides lasting moisture for a healthy glow.'
      }
    ],
    directions: 'Apply to a cleansed face and leave on for 15 minutes to let the skin soak in its hydrating benefits. Gently remove the mask and massage any excess serum into the skin. Use 1–2 times per week for instantly refreshed, deeply hydrated skin. Avoid contact with the eyes.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: 'Single Mask', price: '$24.00 AUD', stock: 38 },
      { size: '5 Mask Set', price: '$108.00 AUD', stock: 14 }
    ],
    tags: ['Mask', 'Hydra', 'Cleansers + Scrub + Toners + Mist']
  },
  {
    id: 206,
    title: 'Roller Glacé Eye Contour',
    subtitle: 'Diminish Puffiness + Fade Dark Circles',
    price: '$78.00 AUD',
    category: 'Hydra',
    description: `ROLLER GLACÉ ACTIF targets the delicate eye area with expert care. Its ergonomic metallic roller delivers an icy-cool sensation that helps depuff and refresh, while actively working to brighten and illuminate dark circles. This age-defying formula supports youthful renewal, leaving eyes looking energized, revitalized, and radiant.`,
    skinTypes: ['Tired Eyes'],
    keyBenefits: [
      'Depuffs and refreshes tired eyes',
      'Brightens and illuminates',
      'Smooths signs of aging',
      'Ergonomic metallic ball for easy application',
      'Icy-cool sensation',
      'Travel-friendly design'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Soothes, calms, and decongests the delicate eye contour area.'
      },
      {
        name: 'Hyaluronic Acid',
        description: 'Plumps and hydrates to smooth fine lines and dryness.'
      },
      {
        name: 'Oligopeptides',
        description: 'Firms and strengthens skin for a lifted, youthful look.'
      },
      {
        name: 'Macadamia Oil',
        description: 'Nourishes and soothes for comfort and softness.'
      },
      {
        name: 'Creatine',
        description: 'Energizes and supports collagen and ceramide production to reduce signs of fatigue.'
      }
    ],
    directions: 'Roll the serum gently over the under-eye area morning and evening on cleansed skin. The ergonomic applicator delivers a soothing, cooling sensation while evenly distributing the product, helping to refresh, depuff, and smooth delicate skin.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '10ml', price: '$78.00 AUD', stock: 28 }
    ],
    tags: ['Eye Care', 'Treatment']
  },
  {
    id: 207,
    title: 'Face Mist',
    subtitle: 'Refresh & Awaken Radiance',
    price: '$52.00 AUD',
    category: 'Hydra',
    description: `Enriched with hydrosol from Rose Damascena, this refreshing mist helps fade signs of fatigue, awakens the skin’s radiance, and instantly refreshes for a revitalized, glowing complexion.`,
    skinTypes: ['Dry', 'Delicate'],
    keyBenefits: [
      'Fades signs of fatigue',
      'Awakens the skin’s radiance',
      'Refreshes instantly'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Calms and tones the skin while gently stimulating for a refreshed, radiant complexion.'
      }
    ],
    directions: 'Mist over your face to set makeup or refresh your skin, giving an instant boost of radiance and a dewy, revitalized glow anytime during the day.',
    image: bestpro2,
    hoverImage: bestproH2,
    images: [bestpro2, bestproH2],
    sizes: [
      { size: '100ml', price: '$52.00 AUD', stock: 35 }
    ],
    tags: ['Mist', 'Hydra', 'Cleansers + Scrub + Toners + Mist']
  },
  {
    id: 208,
    title: 'Rose Toning Lotion',
    subtitle: 'Energize & Refresh',
    price: '$60.00 AUD',
    category: 'Hydra',
    description: `Hydra Rose Toning Lotion energizes, softens, and refreshes the skin while helping to fade signs of fatigue and restore a healthy glow. Enriched with Rose Damascena Water distilled from freshly picked petals, it counteracts the drying effects of water, leaving the skin radiant, revitalized, and beautifully luminous.`,
    skinTypes: ['Dry', 'Delicate'],
    keyBenefits: [
      'Energizes, softens, and refreshes the skin',
      'Helps fade signs of fatigue, revealing a healthy glow',
      'Counters the drying effects of water for lasting comfort'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Gently soothes, calms, and decongests the skin for a refreshed, balanced feel.'
      }
    ],
    directions: 'After cleansing, apply the toner to the face and neck using a cotton pad or your fingertips. Gently pat until fully absorbed before applying serum or moisturizer.',
    image: bestpro3,
    hoverImage: bestproH3,
    images: [bestpro3, bestproH3],
    sizes: [
      { size: '150ml', price: '$60.00 AUD', stock: 26 }
    ],
    tags: ['Toner', 'Hydra', 'Cleansers + Scrub + Toners + Mist']
  },
  {
    id: 209,
    title: 'Purifying Cleansing Foam',
    subtitle: 'Cleanse, Refresh & Glow',
    price: '$58.00 AUD',
    category: 'Hydra',
    description: `Purifying Cleansing Foam gently cleanses and refreshes normal to oily skin. Its light, creamy texture provides an invigorating sensation, while a blend of Rose Damascena and Witch Hazel revitalizes and tones. Enriched with Salicylic Acid to help diminish imperfections, it leaves the skin feeling clean, fresh, and delicately scented.`,
    skinTypes: ['Normal', 'Oily'],
    keyBenefits: [
      'Gently purifies the skin with a refreshing wave of purity',
      'Helps refine texture and diminish imperfections for a clearer complexion',
      'Revitalizes and awakens the skin, leaving it soft, fresh, and radiant'
    ],
    activeIngredients: [
      {
        name: 'Rose Damascena Water',
        description: 'Gently nourishes, regenerates, and soothes the skin.'
      },
      {
        name: 'Witch Hazel Hydrosol',
        description: 'Purifies and tones for a refreshed feel.'
      },
      {
        name: 'Salicylic Acid',
        description: 'Helps cleanse and reduce blemishes for clearer skin.'
      }
    ],
    directions: 'Dispense 2–3 pumps of the cleanser into your hands and gently massage over the face and neck. Rinse thoroughly with water. Avoid contact with eyes.',
    image: bestpro1,
    hoverImage: bestproH1,
    images: [bestpro1, bestproH1],
    sizes: [
      { size: '150ml', price: '$58.00 AUD', stock: 32 }
    ],
    tags: ['Cleanser', 'Hydra', 'Cleansers + Scrub + Toners + Mist']
  }
];

// Helper function to get products from localStorage
const getLocalProducts = () => {
  const savedProducts = localStorage.getItem('valcenaProducts');
  return savedProducts ? JSON.parse(savedProducts) : defaultProducts;
};

// Helper function to save products to localStorage
export const saveProducts = (products) => {
  localStorage.setItem('valcenaProducts', JSON.stringify(products));
};

// Main function to get products (Firebase or localStorage)
export const getProducts = async () => {
  if (isFirebaseConfigured()) {
    try {
      return await getFirebaseProducts();
    } catch (error) {
      console.error('Error loading products from Firebase:', error);
      // Fallback to localStorage
      const savedProducts = localStorage.getItem('valcenaProducts');
      return savedProducts ? JSON.parse(savedProducts) : defaultProducts;
    }
  } else {
    // Development mode - use localStorage
    const savedProducts = localStorage.getItem('valcenaProducts');
    if (savedProducts) {
      return JSON.parse(savedProducts);
    }
    return defaultProducts;
  }
};

// Helper function to add a product
export const addProduct = async (product) => {
  if (isFirebaseConfigured()) {
    try {
      const newProduct = {
        ...product,
        images: product.images || [bestpro1, bestproH1],
        hoverImage: product.hoverImage || bestproH1
      };
      return await addFirebaseProduct(newProduct);
    } catch (error) {
      console.error('Error adding product to Firebase:', error);
      throw error;
    }
  } else {
    // Development mode - use localStorage
    const products = getLocalProducts();
    const newProduct = {
      ...product,
      id: Date.now(),
      images: product.images || [bestpro1, bestproH1],
      hoverImage: product.hoverImage || bestproH1
    };
    products.push(newProduct);
    saveProducts(products);
    return newProduct;
  }
};

// Helper function to update a product
export const updateProduct = async (productId, updatedProduct) => {
  if (!productId) {
    throw new Error('Product ID is required for update');
  }

  if (isFirebaseConfigured()) {
    try {
      return await updateFirebaseProduct(String(productId), {
        ...updatedProduct,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating product in Firebase:', error);
      throw error;
    }
  } else {
    // Development mode - use localStorage
    const products = getLocalProducts();
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
      products[index] = { ...products[index], ...updatedProduct };
      saveProducts(products);
      return products[index];
    }
    return null;
  }
};

// Helper function to delete a product
export const deleteProduct = async (productId) => {
  if (!productId) {
    throw new Error('Product ID is required for deletion');
  }

  if (isFirebaseConfigured()) {
    try {
      const id = String(productId);
      await deleteFirebaseProduct(id);
      return true;
    } catch (error) {
      console.error('Error deleting product from Firebase:', error);
      throw error;
    }
  } else {
    // Development mode - use localStorage
    const products = getLocalProducts();
    const filteredProducts = products.filter(p => p.id !== productId);
    saveProducts(filteredProducts);
    return filteredProducts;
  }
};