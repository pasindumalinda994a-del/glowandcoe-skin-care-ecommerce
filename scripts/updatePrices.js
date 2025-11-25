import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY =
  process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error(
    'Missing Supabase credentials. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (or SUPABASE_URL / SUPABASE_ANON_KEY) before running this script.'
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const PRODUCTS_TABLE = 'products';

// Price list provided by user (with multiple name variations for matching)
const priceUpdates = [
  { 
    names: ['Face Mist', 'Rose Face Mist'], 
    size: '30ml', 
    price: '$14.00', 
    basePrice: '$14.00',
    category: 'Hydra'
  },
  { 
    names: ['Rose Toning Lotion', 'Hydra Rose Toning Lotion'], 
    size: '200ml', 
    price: '$40.00', 
    basePrice: '$40.00',
    category: 'Hydra'
  },
  { 
    names: ['Radiance Facial Scrub', 'Hydra Radiance Facial Scrub'], 
    size: '50ml', 
    price: '$38.00', 
    basePrice: '$38.00',
    category: 'Hydra'
  },
  { 
    names: ['Roller Glacé Eye Contour', 'Roller Glace Eye Contour', 'Hydra Roller Glace Eye Serum'], 
    size: '15ml', 
    price: '$55.00', 
    basePrice: '$55.00',
    category: 'Hydra'
  },
  { 
    names: ['Hydractive Cream Serum', 'Hydra Active Cream Serum'], 
    size: '40ml', 
    price: '$72.00', 
    basePrice: '$72.00',
    category: 'Hydra'
  },
  { 
    names: ['Multiactive Moisturizing Day Cream', 'Multiactive Day Cream', 'Hydra Multiactive Day Cream'], 
    size: '50ml', 
    price: '$68.00', 
    basePrice: '$68.00',
    category: 'Hydra'
  },
  { 
    names: ['Multiactive Regenerative Night Cream', 'Multiactive Regenerative Night Cream'], 
    size: '50ml', 
    price: '$70.00', 
    basePrice: '$70.00',
    category: 'Hydra'
  },
  { 
    names: ['Beautiflying Face Oil with Rose and Macadamia', 'Beautiflying Night Face Oil with Rose and Macadamia'], 
    size: '30ml', 
    price: '$72.00', 
    basePrice: '$72.00',
    category: 'Hydra'
  },
  { 
    names: ['Moisturizing Fiber Mask', 'Hydra Tissue Fiber Mask'], 
    size: 'Single Mask', 
    price: '$7.50', 
    basePrice: '$7.50', 
    packPrice: '$35.00',
    category: 'Hydra'
  },
  { 
    names: ['Resurfacing Peel', 'Anti Age Resurface Peel', 'Anti Age Resurfacing Peel'], 
    size: '50ml', 
    price: '$45.00', 
    basePrice: '$45.00',
    category: 'Anti Age'
  },
  { 
    names: ['Plumping Eye and Lip Contour Treatment', 'Anti Age Eye And Lip Contour', 'Eye and Lip Contour'], 
    size: '15ml', 
    price: '$55.00', 
    basePrice: '$55.00',
    category: 'Anti Age'
  },
  { 
    names: ['Lift Action Youth Renewing Cream Serum', 'Lift Action Youth Renewing Cream Serum'], 
    size: '40ml', 
    price: '$78.00', 
    basePrice: '$78.00',
    category: 'Anti Age'
  },
  { 
    names: ['Lift Performance Day Cream', 'Life Performance Day Cream'], 
    size: '50ml', 
    price: '$76.00', 
    basePrice: '$76.00',
    category: 'Anti Age'
  },
  { 
    names: ['Revitalizing Night Face Oil with Rose and Argan', 'Revitalizing Night Face Oil'], 
    size: '30ml', 
    price: '$80.00', 
    basePrice: '$80.00',
    category: 'Anti Age'
  },
  { 
    names: ['Anti Aging Fiber Mask (Lift Shot)', 'Lift Shot', 'Lift Shot Anti Age Fiber Mask'], 
    size: 'Single Mask', 
    price: '$7.50', 
    basePrice: '$7.50', 
    packPrice: '$35.00',
    category: 'Anti Age'
  },
  { 
    names: ['Purifying Cleansing Foam', 'Purifing Cleansing Form'], 
    size: '150ml', 
    price: '$40.00', 
    basePrice: '$40.00',
    category: 'Hydra'
  },
];

// Helper function to normalize strings for matching
const normalize = (str) => {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

// Helper function to check if two strings are similar (fuzzy match)
const isSimilar = (str1, str2, threshold = 0.7) => {
  const norm1 = normalize(str1);
  const norm2 = normalize(str2);
  
  // Exact match
  if (norm1 === norm2) return true;
  
  // Check if one contains the other
  if (norm1.includes(norm2) || norm2.includes(norm1)) return true;
  
  // Check key words match
  const words1 = norm1.split(' ');
  const words2 = norm2.split(' ');
  const matchingWords = words1.filter(w => w.length > 3 && words2.includes(w));
  const similarity = matchingWords.length / Math.max(words1.length, words2.length);
  
  return similarity >= threshold;
};

// Match product name with price update
const findMatchingPriceUpdate = (productTitle, productCategory = null) => {
  for (const update of priceUpdates) {
    // Check all name variations
    for (const name of update.names) {
      if (isSimilar(productTitle, name)) {
        // If category is provided, use it as additional check
        if (productCategory && update.category) {
          const normalizedCategory = normalize(productCategory);
          const normalizedUpdateCategory = normalize(update.category);
          // Check if categories match or are compatible
          if (normalizedCategory.includes(normalizedUpdateCategory) || 
              normalizedUpdateCategory.includes(normalizedCategory) ||
              normalizedCategory === normalizedUpdateCategory) {
            return update;
          }
          // If name matches but category doesn't, continue searching
          continue;
        } else {
          // No category check, return match
          return update;
        }
      }
    }
  }
  return null;
};

// Format price to consistent format
const formatPrice = (price) => {
  if (!price) return null;
  // Remove AUD, USD, etc. and ensure proper formatting
  let formatted = price.toString().trim();
  // If it's just a number, add $ and .00
  if (/^\d+$/.test(formatted)) {
    return `$${formatted}.00`;
  }
  // If it starts with $, ensure .00 at end if needed
  if (formatted.startsWith('$')) {
    formatted = formatted.replace(/\s*(AUD|USD|€|EUR)\s*/gi, '').trim();
    // Ensure .00 format - check if there's already a decimal
    if (!formatted.match(/\.\d{2}$/)) {
      if (!formatted.includes('.')) {
        formatted = formatted + '.00';
      } else {
        // Has decimal but not 2 places
        const parts = formatted.split('.');
        if (parts[1].length === 1) {
          formatted = formatted + '0';
        }
      }
    }
    return formatted;
  }
  // If it doesn't start with $, add it
  if (/^\d/.test(formatted)) {
    if (!formatted.includes('.')) {
      return `$${formatted}.00`;
    }
    return `$${formatted}`;
  }
  return price;
};

// Update product prices
const updateProductPrices = async () => {
  console.log('Fetching all products from database...\n');
  
  // Fetch all products
  const { data: products, error: fetchError } = await supabase
    .from(PRODUCTS_TABLE)
    .select('*');
  
  if (fetchError) {
    console.error('Error fetching products:', fetchError);
    process.exit(1);
  }
  
  if (!products || products.length === 0) {
    console.log('No products found in database.');
    process.exit(0);
  }
  
  console.log(`Found ${products.length} products in database.\n`);
  console.log('Matching and updating prices...\n');
  
  let updatedCount = 0;
  let notFoundCount = 0;
  const notFoundProducts = [];
  
  // Process each product
  for (const product of products) {
    const priceUpdate = findMatchingPriceUpdate(product.title, product.category);
    
    if (!priceUpdate) {
      notFoundCount++;
      notFoundProducts.push(product.title);
      console.log(`⚠️  No match found for: "${product.title}" (Category: ${product.category || 'N/A'})`);
      continue;
    }
    
    console.log(`\n✓ Found match: "${product.title}" -> "${priceUpdate.names[0]}"`);
    
    // Update base price
    const newBasePrice = formatPrice(priceUpdate.basePrice);
    const updates = {
      price: newBasePrice,
    };
    
    // Update sizes array if it exists
    if (product.sizes && Array.isArray(product.sizes)) {
      const updatedSizes = product.sizes.map(sizeObj => {
        const size = sizeObj.size || sizeObj.size_name || '';
        const normalizedSize = normalize(size);
        const targetSize = normalize(priceUpdate.size);
        
        // Check if this size matches (exact or similar)
        if (isSimilar(normalizedSize, targetSize) || normalizedSize === targetSize) {
          console.log(`  → Updating size "${size}" price to ${formatPrice(priceUpdate.price)}`);
          return {
            ...sizeObj,
            price: formatPrice(priceUpdate.price),
          };
        }
        
        // Check for pack pricing (5 pack, 5 mask set, etc.)
        if (priceUpdate.packPrice && 
            (normalizedSize.includes('5') || normalizedSize.includes('pack') || 
             normalizedSize.includes('set') || normalizedSize.includes('mask set'))) {
          console.log(`  → Updating pack size "${size}" price to ${formatPrice(priceUpdate.packPrice)}`);
          return {
            ...sizeObj,
            price: formatPrice(priceUpdate.packPrice),
          };
        }
        
        return sizeObj;
      });
      
      // If no sizes were updated but sizes exist, try to update the first one
      const sizesChanged = JSON.stringify(updatedSizes) !== JSON.stringify(product.sizes);
      if (!sizesChanged && updatedSizes.length > 0) {
        updatedSizes[0].price = formatPrice(priceUpdate.price);
        console.log(`  → Updating first size "${updatedSizes[0].size}" price to ${formatPrice(priceUpdate.price)}`);
      }
      
      updates.sizes = updatedSizes;
    } else {
      // If no sizes array, create one
      updates.sizes = [
        {
          size: priceUpdate.size,
          price: formatPrice(priceUpdate.price),
          stock: 10,
        },
      ];
      console.log(`  → Creating new size "${priceUpdate.size}" with price ${formatPrice(priceUpdate.price)}`);
      
      // If pack price exists, add it
      if (priceUpdate.packPrice) {
        updates.sizes.push({
          size: '5 Pack Set',
          price: formatPrice(priceUpdate.packPrice),
          stock: 10,
        });
      }
    }
    
    // Update product in database
    const { error: updateError } = await supabase
      .from(PRODUCTS_TABLE)
      .update(updates)
      .eq('id', product.id);
    
    if (updateError) {
      console.error(`  ✗ Error updating product "${product.title}":`, updateError);
    } else {
      console.log(`  ✓ Successfully updated product "${product.title}"`);
      updatedCount++;
    }
  }
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('UPDATE SUMMARY');
  console.log('='.repeat(60));
  console.log(`Total products in database: ${products.length}`);
  console.log(`Successfully updated: ${updatedCount}`);
  console.log(`Not matched: ${notFoundCount}`);
  
  if (notFoundProducts.length > 0) {
    console.log('\nProducts not matched (no price update available):');
    notFoundProducts.forEach(name => console.log(`  - ${name}`));
  }
  
  console.log('\n✓ Price update complete!');
};

// Run the update
updateProductPrices()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error updating prices:', error.message);
    console.error(error);
    process.exit(1);
  });

