# Price Update Script

This script updates product prices in the Supabase database based on the provided price list.

## Prerequisites

1. Ensure you have your Supabase credentials set in your `.env` file:
   - `VITE_SUPABASE_URL` or `SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY` or `SUPABASE_ANON_KEY`

## Usage

Run the script using npm:

```bash
npm run update:prices
```

Or directly with node:

```bash
node scripts/updatePrices.js
```

## What the Script Does

1. **Fetches all products** from the Supabase database
2. **Matches products** with the provided price list using fuzzy matching
3. **Updates product prices** including:
   - Base product price
   - Individual size prices
   - Pack/promotional prices (if applicable)

## Price List

The script uses the following price updates:

| Product | Size | Price | Pack Price |
|---------|------|-------|------------|
| Rose Face Mist | 30ml | $14.00 | - |
| Rose Toning Lotion | 200ml | $40.00 | - |
| Hydra Radiance Facial Scrub | 50ml | $38.00 | - |
| Hydra Roller Glace Eye Serum | 15ml | $55.00 | - |
| Hydra Active Cream Serum | 40ml | $72.00 | - |
| Hydra Multiactive Day Cream | 50ml | $68.00 | - |
| Multiactive Regenerative Night Cream | 50ml | $70.00 | - |
| Beautiflying Night Face Oil | 30ml | $72.00 | - |
| Hydra Tissue Fiber Mask | Single | $7.50 | $35.00 (5 pack) |
| Anti Age Resurface Peel | 50ml | $45.00 | - |
| Anti Age Eye And Lip Contour | 15ml | $55.00 | - |
| Lift Action Youth Renewing Cream Serum | 40ml | $78.00 | - |
| Lift Performance Day Cream | 50ml | $76.00 | - |
| Revitalizing Night Face Oil | 30ml | $80.00 | - |
| Lift Shot Anti Age Fiber Mask | Single | $7.50 | $35.00 (5 pack) |
| Purifying Cleansing Foam | 150ml | $40.00 | - |

## Matching Logic

The script uses intelligent fuzzy matching to match products:
- Normalizes product names (removes special characters, lowercase)
- Checks for key word matches
- Uses category information as additional verification
- Handles variations in product names (e.g., "Resurfacing Peel" vs "Anti Age Resurface Peel")

## Output

The script will display:
- ✓ Successfully matched and updated products
- ⚠️ Products that couldn't be matched
- Summary of total updates

## Notes

- The script preserves existing product data (descriptions, images, etc.)
- Only price-related fields are updated
- If a product has multiple sizes, all matching sizes are updated
- Products not in the price list remain unchanged


