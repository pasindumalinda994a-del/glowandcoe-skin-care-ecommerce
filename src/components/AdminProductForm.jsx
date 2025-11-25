import React, { useState, useEffect } from 'react';
import { addProduct, updateProduct } from '../data/products';
import { uploadImage } from '../services/productService';
import { getCanonicalCategory } from '../utils/catalog';

const AdminProductForm = ({ product, onCancel, onSave }) => {
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    subtitle: '',
    price: '',
    discount: '',
    category: 'Hydra',
    description: '',
    images: [],
    image: '',
    hoverImage: '',
    skinTypes: [],
    keyBenefits: [],
    activeIngredients: [],
    directions: '',
    sizes: [
      { size: '50ml', price: '', stock: 0 },
      { size: '100ml', price: '', stock: 0 },
      { size: '150ml', price: '', stock: 0 }
    ]
  });

  const [newSkinType, setNewSkinType] = useState('');
  const [newBenefit, setNewBenefit] = useState('');
  const [newActiveIngredient, setNewActiveIngredient] = useState({ name: '', description: '' });
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const categories = ['Anti Age', 'Hydra', 'Purite', 'Nutri'];

  useEffect(() => {
    if (product) {
      const {
        id,
        title = '',
        subtitle = '',
        price = '',
        discount = '',
        category = 'Hydra',
        description = '',
        skinTypes = [],
        keyBenefits = [],
        activeIngredients = [],
        directions = '',
        sizes = [],
        images = [],
        image = '',
        hoverImage = ''
      } = product;

      const normalizedSkinTypes = Array.isArray(skinTypes)
        ? skinTypes
        : typeof skinTypes === 'string'
          ? skinTypes.split(',').map((type) => type.trim()).filter(Boolean)
          : [];

      const canonicalCategory = getCanonicalCategory(category) || 'Hydra';

      setFormData({
        id,
        title,
        subtitle: subtitle || product.tagline || '',
        price,
        discount,
        category: canonicalCategory,
        description,
        skinTypes: normalizedSkinTypes,
        keyBenefits: Array.isArray(keyBenefits) ? keyBenefits : [],
        activeIngredients: Array.isArray(activeIngredients) ? activeIngredients : [],
        directions,
        images: images || [],
        image,
        hoverImage,
        sizes: Array.isArray(sizes) && sizes.length > 0
          ? sizes
          : [
              { size: '50ml', price: '', stock: 0 },
              { size: '100ml', price: '', stock: 0 },
              { size: '150ml', price: '', stock: 0 }
            ]
      });
      setImagePreviews(images || []);
    } else {
      // Generate new ID for new product
      const newId = Date.now();
      setFormData(prev => ({ ...prev, id: newId }));
    }
  }, [product]);

  // Cleanup blob URLs when component unmounts
  useEffect(() => {
    return () => {
      imagePreviews.forEach(url => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [imagePreviews]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSizeChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.map((size, i) => 
        i === index ? { ...size, [field]: value } : size
      )
    }));
  };

  const addSize = () => {
    setFormData(prev => ({
      ...prev,
      sizes: [...(prev.sizes || []), { size: '', price: '', stock: 0 }]
    }));
  };

  const removeSizeRow = (index) => {
    setFormData(prev => ({
      ...prev,
      sizes: (prev.sizes || []).filter((_, i) => i !== index)
    }));
  };

  const addSkinType = () => {
    if (newSkinType.trim()) {
      setFormData(prev => ({
        ...prev,
        skinTypes: [...(prev.skinTypes || []), newSkinType.trim()]
      }));
      setNewSkinType('');
    }
  };

  const removeSkinType = (index) => {
    setFormData(prev => ({
      ...prev,
      skinTypes: (prev.skinTypes || []).filter((_, i) => i !== index)
    }));
  };

  const addBenefit = () => {
    if (newBenefit.trim()) {
      setFormData(prev => ({
        ...prev,
        keyBenefits: [...(prev.keyBenefits || []), newBenefit.trim()]
      }));
      setNewBenefit('');
    }
  };

  const removeBenefit = (index) => {
    setFormData(prev => ({
      ...prev,
      keyBenefits: (prev.keyBenefits || []).filter((_, i) => i !== index)
    }));
  };

  const addActiveIngredient = () => {
    if (newActiveIngredient.name.trim()) {
      setFormData(prev => ({
        ...prev,
        activeIngredients: [
          ...(prev.activeIngredients || []),
          {
            name: newActiveIngredient.name.trim(),
            description: newActiveIngredient.description.trim()
          }
        ]
      }));
      setNewActiveIngredient({ name: '', description: '' });
    }
  };

  const removeActiveIngredient = (index) => {
    setFormData(prev => ({
      ...prev,
      activeIngredients: (prev.activeIngredients || []).filter((_, i) => i !== index)
    }));
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) {
      alert('Please select at least 1 image');
      return;
    }
    const picked = files.slice(0, 2);
    setImageFiles(picked);
    const previews = picked.map(file => URL.createObjectURL(file));
    setImagePreviews(previews);
    setFormData(prev => ({
      ...prev,
      image: previews[0],
      hoverImage: previews[1] || previews[0],
      images: previews
    }));
  };

  const removeImage = (index) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
    setImageFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || !formData.price || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    // Validate sizes have prices
    const hasValidSizes = formData.sizes.some(size => size.price && size.price.trim() !== '');
    if (!hasValidSizes) {
      alert('Please set at least one size with price');
      return;
    }

    // Images are optional; you can add them later during update

    try {
      let uploadedImages = [];
      
      // Try to upload images to Firebase Storage
      try {
        if (imageFiles && imageFiles.length > 0) {
          for (let i = 0; i < imageFiles.length; i++) {
            const imageUrl = await uploadImage(imageFiles[i], formData.id);
            uploadedImages.push(imageUrl);
          }
        }
      } catch (uploadError) {
        console.warn('Firebase Storage upload failed, using blob URLs:', uploadError);
        // Fallback to blob URLs if upload fails (if any were selected)
        uploadedImages = imagePreviews;
      }

      // Prepare product data with uploaded image URLs
      const productData = {
        ...formData,
        ...(uploadedImages.length > 0 ? { image: uploadedImages[0] } : {}),
        ...(uploadedImages.length > 1 ? { hoverImage: uploadedImages[1] } : uploadedImages.length === 1 ? { hoverImage: uploadedImages[0] } : {}),
        ...(uploadedImages.length > 0 ? { images: uploadedImages } : {})
      };

      if (product) {
        // Update existing product
        await updateProduct(product.id, productData);
        alert('Product updated successfully!');
      } else {
        // Add new product
        await addProduct(productData);
        alert('Product added successfully!');
      }
      
      onSave();
    } catch (error) {
      console.error('Error saving product:', error);
      alert(`Error saving product: ${error.message}`);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-obsidian">
          {product ? 'Edit Product' : 'Add New Product'}
        </h2>
        <button
          onClick={onCancel}
          className="text-platinum-grey hover:text-obsidian transition-colors"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-obsidian mb-2">
              Product Name *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-obsidian mb-2">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-obsidian mb-2">
              Price *
            </label>
            <input
              type="text"
              value={formData.price}
              onChange={(e) => handleInputChange('price', e.target.value)}
              placeholder="$45.00 AUD (45.00 AUD)"
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-obsidian mb-2">
              Discount Percentage
            </label>
            <input
              type="text"
              value={formData.discount}
              onChange={(e) => handleInputChange('discount', e.target.value)}
              placeholder="25% OFF"
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-obsidian mb-2">
              Product Subtitle / Tagline
            </label>
            <input
              type="text"
              value={formData.subtitle}
              onChange={(e) => handleInputChange('subtitle', e.target.value)}
              placeholder="Resurface + Glow"
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            />
          </div>

        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-obsidian mb-2">
            Description *
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            required
          />
        </div>

        {/* Skin Types */}
        <div>
          <label className="block text-sm font-medium text-obsidian mb-2">
            Skin Types
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {(formData.skinTypes || []).map((type, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-luxe/10 text-rose-luxe text-sm font-medium"
              >
                {type}
                <button
                  type="button"
                  onClick={() => removeSkinType(index)}
                  className="text-rose-luxe/80 hover:text-rose-luxe"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newSkinType}
              onChange={(e) => setNewSkinType(e.target.value)}
              placeholder="Add skin type (e.g., Combination)"
              className="flex-1 px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            />
            <button
              type="button"
              onClick={addSkinType}
              className="bg-rose-luxe text-pearl-white px-4 py-3 rounded-lg hover:bg-rose-luxe/90 transition-all duration-200"
            >
              Add
            </button>
          </div>
        </div>

        {/* Key Benefits */}
        <div>
          <label className="block text-sm font-medium text-obsidian mb-2">
            Key Benefits
          </label>
          <div className="space-y-2 mb-3">
            {(formData.keyBenefits || []).map((benefit, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-rose-luxe rounded-full"></div>
                <span className="text-platinum-grey">{benefit}</span>
                <button
                  type="button"
                  onClick={() => removeBenefit(index)}
                  className="text-red-600 hover:text-red-700 ml-auto"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newBenefit}
              onChange={(e) => setNewBenefit(e.target.value)}
              placeholder="Add key benefit"
              className="flex-1 px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            />
            <button
              type="button"
              onClick={addBenefit}
              className="bg-rose-luxe text-pearl-white px-4 py-3 rounded-lg hover:bg-rose-luxe/90 transition-all duration-200"
            >
              Add
            </button>
          </div>
        </div>

        {/* Active Ingredients */}
        <div>
          <label className="block text-sm font-medium text-obsidian mb-2">
            Active Ingredients
          </label>
          <div className="space-y-3 mb-4">
            {(formData.activeIngredients || []).map((ingredient, index) => (
              <div key={index} className="rounded-lg border border-silk-silver/50 bg-silk-silver/20 p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-obsidian">{ingredient.name}</h4>
                  <button
                    type="button"
                    onClick={() => removeActiveIngredient(index)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
                {ingredient.description && (
                  <p className="text-xs text-platinum-grey leading-relaxed">{ingredient.description}</p>
                )}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={newActiveIngredient.name}
              onChange={(e) => setNewActiveIngredient(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Ingredient name"
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            />
            <input
              type="text"
              value={newActiveIngredient.description}
              onChange={(e) => setNewActiveIngredient(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Short description (optional)"
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
            />
          </div>
          <button
            type="button"
            onClick={addActiveIngredient}
            className="mt-3 bg-rose-luxe text-pearl-white px-4 py-3 rounded-lg hover:bg-rose-luxe/90 transition-all duration-200"
          >
            Add Ingredient
          </button>
        </div>

        {/* Sizes with Stock */}
        <div>
          <label className="block text-sm font-medium text-obsidian mb-2">
            Sizes & Stock *
          </label>
          <div className="space-y-4">
            {(formData.sizes || []).map((size, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-silk-silver rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-obsidian mb-1">
                    Size
                  </label>
                  <input
                    type="text"
                    value={size.size}
                    onChange={(e) => handleSizeChange(index, 'size', e.target.value)}
                    className="w-full px-3 py-2 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-obsidian mb-1">
                    Price
                  </label>
                  <input
                    type="text"
                    value={size.price}
                    onChange={(e) => handleSizeChange(index, 'price', e.target.value)}
                    placeholder="$45.00 AUD (45.00 AUD)"
                    className="w-full px-3 py-2 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-obsidian mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={size.stock}
                    onChange={(e) => handleSizeChange(index, 'stock', parseInt(e.target.value) || 0)}
                    min="0"
                    className="w-full px-3 py-2 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeSizeRow(index)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove size
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addSize}
              className="mt-3 px-4 py-2 border border-silk-silver rounded-lg text-sm hover:bg-silk-silver transition"
            >
              + Add size
            </button>
          </div>
        </div>


        {/* Images */}
        <div>
          <label className="block text-sm font-medium text-obsidian mb-2">
            Product Images * (Select exactly 2 images)
          </label>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {imagePreviews.map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={image}
                  alt={index === 0 ? 'Normal Image' : 'Hover Image'}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                  {index === 0 ? 'Normal Image' : 'Hover Image'}
                </div>
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
          />
          <p className="text-sm text-platinum-grey mt-2">
            Please select exactly 2 images: Normal image and Hover image
          </p>
        </div>


        {/* Directions */}
        <div>
          <label className="block text-sm font-medium text-obsidian mb-2">
            Directions
          </label>
          <textarea
            value={formData.directions}
            onChange={(e) => handleInputChange('directions', e.target.value)}
            rows={4}
            placeholder="Pamper your skin once or twice a week..."
            className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
          />
        </div>


        {/* Submit Button */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-silk-silver">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-silk-silver text-obsidian rounded-lg hover:bg-silk-silver transition-all duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-rose-luxe text-pearl-white rounded-lg hover:bg-rose-luxe/90 transition-all duration-200"
          >
            {product ? 'Update Product' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;

