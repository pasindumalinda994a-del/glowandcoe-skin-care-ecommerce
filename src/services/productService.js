// Production-ready product service using Supabase
import supabase, { isSupabaseConfigured, getPublicUrl } from './supabase';

const PRODUCTS_TABLE = 'products';
const PRODUCTS_BUCKET = 'products';

// Transform app (camelCase) -> DB (snake_case)
// If you've added the optional columns to your DB, they will be included automatically when present
const toDbProduct = (p = {}) => {
  const columnMap = {
    // minimal whitelisted columns
    title: p.title,
    price: p.price,
    category: p.category,
    description: p.description,
    image: p.image,
    hover_image: p.hoverImage,
  };
  // Optional columns (require you to create them in Supabase first)
  columnMap.discount = p.discount;
  columnMap.subtitle = p.subtitle;
  columnMap.skin_types = p.skinTypes;
  columnMap.key_benefits = p.keyBenefits;
  columnMap.active_ingredients = p.activeIngredients;
  columnMap.directions = p.directions;
  columnMap.ingredients = p.ingredients;
  columnMap.how_to_use = p.howToUse;
  columnMap.delivery_and_return = p.deliveryAndReturn;
  columnMap.images = p.images;
  columnMap.sizes = p.sizes;

  // Remove undefined keys
  return Object.fromEntries(
    Object.entries(columnMap).filter(([, v]) => v !== undefined)
  );
};

// Transform DB (snake_case) -> app (camelCase)
const fromDbProduct = (p = {}) => {
  return {
    id: p.id,
    title: p.title,
    price: p.price,
    discount: p.discount,
    category: p.category,
    description: p.description,
    subtitle: p.subtitle,
    skinTypes: p.skin_types,
    keyBenefits: p.key_benefits,
    activeIngredients: p.active_ingredients,
    directions: p.directions,
    ingredients: p.ingredients,
    howToUse: p.how_to_use,
    deliveryAndReturn: p.delivery_and_return,
    images: p.images,
    image: p.image,
    hoverImage: p.hover_image,
    sizes: p.sizes,
  };
};

// Get all products
export const getProducts = async () => {
  try {
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select('*');
    if (error) throw error;
    return (data || []).map(fromDbProduct);
  } catch (error) {
    console.error('Error getting products:', error);
    throw error;
  }
};

// Get product by ID
export const getProductById = async (id) => {
  try {
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return fromDbProduct(data);
  } catch (error) {
    console.error('Error getting product:', error);
    throw error;
  }
};

// Add new product
export const addProduct = async (productData) => {
  try {
    const { id: _ignoreId, ...rest } = productData || {};
    const payload = toDbProduct(rest);
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .insert(payload)
      .select()
      .single();
    if (error) throw error;
    return fromDbProduct(data);
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
};

// Update product
export const updateProduct = async (id, productData) => {
  try {
    const payload = toDbProduct(productData);
    const { data, error } = await supabase
      .from(PRODUCTS_TABLE)
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return fromDbProduct(data);
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
};

// Delete product
export const deleteProduct = async (id) => {
  try {
    if (id === null || id === undefined) {
      throw new Error('Product ID cannot be null or undefined');
    }
    const { error } = await supabase
      .from(PRODUCTS_TABLE)
      .delete()
      .eq('id', id);
    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
};

// Upload image to Supabase Storage
export const uploadImage = async (file, productId) => {
  try {
    const safeName = `${productId}_${Date.now()}_${file.name}`.replace(/[^a-zA-Z0-9_.-]/g, '_');
    const path = `products/${safeName}`;
    const { error } = await supabase.storage.from(PRODUCTS_BUCKET).upload(path, file, {
      upsert: false
    });
    if (error) throw error;
    return getPublicUrl(path);
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};

// Delete image from Firebase Storage
export const deleteImage = async (imageUrl) => {
  try {
    // Convert public URL to storage path
    const url = new URL(imageUrl);
    const parts = url.pathname.split('/');
    const pathIndex = parts.findIndex(p => p === PRODUCTS_BUCKET);
    const path = parts.slice(pathIndex + 1).join('/');
    const { error } = await supabase.storage.from(PRODUCTS_BUCKET).remove([path]);
    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting image:', error);
    throw error;
  }
};
export { isSupabaseConfigured as isFirebaseConfigured };
