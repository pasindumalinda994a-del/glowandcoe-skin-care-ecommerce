# Product Structure Guide for Admin Panel

## 📋 Required Fields (marked with *)

### 1. **Product Name** (title) *
- **Type**: Text
- **Example**: `"Resurfacing Peel"`

### 2. **Category** *
- **Type**: Dropdown
- **Options**: 
  - `"Ever Youth"`
  - `"Hydra"`
  - `"Purité"`
  - `"Nutri"`
- **Example**: `"Ever Youth"`

### 3. **Price** *
- **Type**: Text
- **Format**: Use European format with comma
- **Example**: `"45,00 €"` or `"19,50 €"`

### 4. **Description** *
- **Type**: Textarea
- **Example**: `"Gentle resurfacing peel that removes dead skin cells and reveals glowing, refined skin."`

### 5. **Sizes & Stock** *
- **Type**: Array of objects
- **Required**: At least ONE size with price
- **Structure**:
```javascript
sizes: [
  {
    size: "50ml",      // Size label (e.g., "50ml", "100ml", "1 Sheet")
    price: "45,00 €",  // Price for this size
    stock: 10          // Stock quantity (number)
  },
  {
    size: "100ml",
    price: "75,00 €",
    stock: 5
  }
]
```

---

## 📝 Optional Fields

### 6. **Discount Percentage**
- **Type**: Text
- **Format**: `"25% OFF"` or `"30%"`
- **Example**: `"25% OFF"`
- **Note**: Only percentage needed, discount price is calculated automatically

### 7. **Details**
- **Type**: Textarea
- **Example**: `"A gentle melting peel enriched with natural exfoliating acids and nourishing botanical ingredients."`

### 8. **Ingredients**
- **Type**: Array of strings
- **Example**:
```javascript
ingredients: [
  "Rose Damascena Water",
  "AHA (Apple & Lemon Acid)",
  "AHA Enzyme Derivatives (Grape & Wheat)",
  "Sweet Almond Oil"
]
```

### 9. **How to Use**
- **Type**: Array of strings (steps)
- **Example**:
```javascript
howToUse: [
  "Use once or twice a week",
  "Apply a moderate layer to cleansed face and neck",
  "Avoid eye contour",
  "Leave on 5–10 minutes",
  "Rinse thoroughly"
]
```

### 10. **Delivery and Return**
- **Type**: Textarea
- **Example**: `"Free delivery on orders over €50. 30-day return policy."`

### 11. **Product Images**
- **Type**: File upload (2 images recommended)
- **Format**: 
  - Image 1: Normal/Display image
  - Image 2: Hover image (if only 1 image, it's used for both)
- **Note**: Images are optional - you can add them later when updating the product

---

## 📦 Complete Product Structure Example

```javascript
{
  // Required fields
  title: "Resurfacing Peel",
  category: "Ever Youth",
  price: "45,00 €",
  description: "Gentle resurfacing peel that removes dead skin cells and reveals glowing, refined skin.",
  sizes: [
    {
      size: "50ml",
      price: "45,00 €",
      stock: 10
    },
    {
      size: "100ml",
      price: "75,00 €",
      stock: 5
    }
  ],
  
  // Optional fields
  discount: "25% OFF",
  details: "A gentle melting peel enriched with natural exfoliating acids and nourishing botanical ingredients.",
  ingredients: [
    "Rose Damascena Water",
    "AHA (Apple & Lemon Acid)",
    "AHA Enzyme Derivatives (Grape & Wheat)",
    "Sweet Almond Oil"
  ],
  howToUse: [
    "Use once or twice a week",
    "Apply a moderate layer to cleansed face and neck",
    "Avoid eye contour",
    "Leave on 5–10 minutes",
    "Rinse thoroughly"
  ],
  deliveryAndReturn: "Free delivery on orders over €50. 30-day return policy.",
  
  // Image fields (automatically set when images are uploaded)
  image: "https://.../products/resurfacing-peel-main.jpg",
  hoverImage: "https://.../products/resurfacing-peel-hover.jpg",
  images: [
    "https://.../products/resurfacing-peel-main.jpg",
    "https://.../products/resurfacing-peel-hover.jpg"
  ]
}
```

---

## 🎯 Step-by-Step Guide

### 1. **Basic Information**
- Enter Product Name
- Select Category (Ever Youth, Hydra, Purité, or Nutri)
- Enter Price (format: `XX,XX €`)
- Enter Description

### 2. **Sizes & Stock**
- Click "+ Add size" to add a new size row
- For each size, enter:
  - **Size**: e.g., "50ml", "100ml", "1 Sheet"
  - **Price**: e.g., "45,00 €"
  - **Stock**: Number (e.g., 10, 5, 0)
- You can remove sizes by clicking "Remove size"
- **Important**: At least one size must have a price

### 3. **Optional Information**
- **Discount**: Enter percentage like "25% OFF"
- **Details**: Add additional product information
- **Ingredients**: Click "Add" to add each ingredient
- **How to Use**: Click "Add" to add each step
- **Delivery and Return**: Enter delivery/policy information

### 4. **Images** (Optional)
- Select 1-2 images from your computer
- If you select 1 image, it will be used for both normal and hover
- If you select 2 images:
  - First image = Normal/Display image
  - Second image = Hover image
- You can add images later when updating the product

### 5. **Submit**
- Click "Add Product" to save
- The product will be saved to Supabase database

---

## ⚠️ Important Notes

1. **Images are optional** - You can add products without images and add them later when updating
2. **At least one size with price is required** - Products need at least one size to be purchasable
3. **Price format** - Use European format: `XX,XX €` (comma as decimal separator)
4. **Discount** - Only enter percentage (e.g., "25% OFF"), the discounted price is calculated automatically
5. **Stock** - Set stock to 0 if out of stock; products with 0 stock cannot be purchased
6. **Categories** - Must match exactly: "Ever Youth", "Hydra", "Purité", or "Nutri"

---

## 📝 Quick Reference

| Field | Required | Type | Example |
|-------|----------|------|---------|
| Product Name | ✅ Yes | Text | `"Resurfacing Peel"` |
| Category | ✅ Yes | Dropdown | `"Ever Youth"` |
| Price | ✅ Yes | Text | `"45,00 €"` |
| Description | ✅ Yes | Textarea | `"Gentle resurfacing peel..."` |
| Sizes & Stock | ✅ Yes | Array | `[{size: "50ml", price: "45,00 €", stock: 10}]` |
| Discount | ❌ No | Text | `"25% OFF"` |
| Details | ❌ No | Textarea | `"A gentle melting peel..."` |
| Ingredients | ❌ No | Array | `["Rose Water", "AHA"]` |
| How to Use | ❌ No | Array | `["Use weekly", "Apply to face"]` |
| Delivery & Return | ❌ No | Textarea | `"Free delivery..."` |
| Images | ❌ No | Files | 1-2 image files |

