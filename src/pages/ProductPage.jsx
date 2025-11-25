import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import FooterAnimation from '../components/FooterAnimation';
import Navbar from '../components/Navbar';
import Image from '../components/Image';
import { useCart } from '../context/CartContext';
import { getProducts } from '../data/products';
import { computeDisplayPrice } from '../utils/price';
import { getProductById } from '../services/productService';
import { isFirebaseConfigured as isSupabaseConfigured } from '../services/productService';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [product, setProduct] = useState(null);
  const [openSections, setOpenSections] = useState({
    keyBenefits: true,
    activeIngredients: true,
    directions: true
  });
  const [errorMessage, setErrorMessage] = useState('');
  const { addItem, open, items } = useCart();

  // Load product from Supabase (if configured) or from shared list fallback
  useEffect(() => {
    const loadProduct = async () => {
      try {
        let foundProduct = null;
        if (isSupabaseConfigured()) {
          // Supabase uses bigint id; coerce numeric when possible
          const numericId = Number(id);
          const lookupId = Number.isNaN(numericId) ? id : numericId;
          foundProduct = await getProductById(lookupId);
        } else {
          const products = await getProducts();
          foundProduct = products.find(p => p.id == id) || null;
        }

        if (foundProduct) {
          const normalizedSkinTypes = Array.isArray(foundProduct.skinTypes)
            ? foundProduct.skinTypes
            : typeof foundProduct.skinTypes === 'string'
              ? foundProduct.skinTypes.split(',').map((type) => type.trim()).filter(Boolean)
              : [];

          const normalizedKeyBenefits = Array.isArray(foundProduct.keyBenefits)
            ? foundProduct.keyBenefits
            : [];

          const normalizedActiveIngredients = Array.isArray(foundProduct.activeIngredients)
            ? foundProduct.activeIngredients
            : [];

          const enhancedProduct = {
            ...foundProduct,
            subtitle: foundProduct.subtitle || foundProduct.tagline || '',
            skinTypes: normalizedSkinTypes,
            keyBenefits: normalizedKeyBenefits,
            activeIngredients: normalizedActiveIngredients,
            directions: foundProduct.directions || '',
            images: foundProduct.images && foundProduct.images.length > 0
              ? foundProduct.images
              : [foundProduct.image, foundProduct.hoverImage].filter(Boolean),
            sizes: foundProduct.sizes && foundProduct.sizes.length > 0 ? foundProduct.sizes : [
              { size: '50ml', price: foundProduct.price, stock: 10 },
              { size: '100ml', price: foundProduct.price, stock: 5 },
              { size: '150ml', price: foundProduct.price, stock: 0 }
            ]
          };
          setProduct(enhancedProduct);
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error('Error loading product:', error);
        setProduct(null);
      }
    };

    loadProduct();
  }, [id]);

  useEffect(() => {
    if (product && product.sizes && product.sizes.length > 0) {
      // Find first size with stock > 0; if none available, keep null to disable purchase
      const availableSize = product.sizes.find(size => size.stock > 0) || null;
      setSelectedSize(availableSize);
      // Reset quantity when size changes
      if (availableSize) {
        setQuantity(1);
      }
    }
  }, [product]);

  // Update quantity when selected size changes
  useEffect(() => {
    if (selectedSize) {
      // Get current quantity in cart for this product and size
      const cartKey = `${product?.id}:${selectedSize.size}`;
      const existingCartItem = items.find(item => item.key === cartKey);
      const alreadyInCart = existingCartItem ? existingCartItem.quantity : 0;
      const availableStock = selectedSize.stock - alreadyInCart;
      
      // Reset quantity to 1, but cap at available stock
      setQuantity(Math.min(1, Math.max(0, availableStock)));
      setErrorMessage('');
    }
  }, [selectedSize, product?.id, items]);

  if (!product) {
    return (
      <FooterAnimation>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-obsidian mb-4">Product Not Found</h1>
            <Link to="/shop" className="text-rose-luxe hover:underline">
              Return to Shop
            </Link>
          </div>
        </div>
      </FooterAnimation>
    );
  }

  const skinTypes = Array.isArray(product?.skinTypes)
    ? product.skinTypes
    : typeof product?.skinTypes === 'string'
      ? product.skinTypes.split(',').map((type) => type.trim()).filter(Boolean)
      : [];

  const keyBenefits = Array.isArray(product?.keyBenefits) ? product.keyBenefits : [];
  const activeIngredients = Array.isArray(product?.activeIngredients) ? product.activeIngredients : [];
  const subtitle = product?.subtitle || '';
  const directions = product?.directions || '';
  const priceSource = selectedSize ? selectedSize.price : product.price;
  const { finalText: displayPrice, hasDiscount: priceHasDiscount, baseText: regularPrice } = computeDisplayPrice(priceSource, product.discount);

  const handleAddToCart = async () => {
    if (!selectedSize) return;
    
    // Check stock availability
    const cartKey = `${product.id}:${selectedSize.size}`;
    const existingCartItem = items.find(item => item.key === cartKey);
    const alreadyInCart = existingCartItem ? existingCartItem.quantity : 0;
    const availableStock = selectedSize.stock - alreadyInCart;
    
    if (quantity > availableStock) {
      setErrorMessage(`Only ${availableStock} item${availableStock !== 1 ? 's' : ''} available in stock${alreadyInCart > 0 ? ` (${alreadyInCart} already in cart)` : ''}.`);
      return;
    }
    
    if (quantity <= 0) {
      setErrorMessage('Quantity must be at least 1.');
      return;
    }
    
    setIsAddingToCart(true);
    setErrorMessage('');
    addItem(product, { size: selectedSize.size, quantity, price: selectedSize.price });
    setIsAddingToCart(false);
    open();
  };

  const handleSizeChange = (size) => {
    setSelectedSize(size);
    setErrorMessage('');
    // Quantity will be reset in useEffect
  };

  // Get available stock for current selection
  const getAvailableStock = () => {
    if (!selectedSize) return 0;
    const cartKey = `${product?.id}:${selectedSize.size}`;
    const existingCartItem = items.find(item => item.key === cartKey);
    const alreadyInCart = existingCartItem ? existingCartItem.quantity : 0;
    return Math.max(0, selectedSize.stock - alreadyInCart);
  };

  const availableStock = getAvailableStock();

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const renderToggleHeader = (label, sectionKey, count) => {
    return (
      <button
        type="button"
        onClick={() => toggleSection(sectionKey)}
        className="w-full flex items-center justify-between text-left"
      >
        <span className="text-lg font-heading font-semibold text-obsidian">
          {label}
          {typeof count === 'number' && count > 0 ? ` (${count})` : ''}
        </span>
        <span className="text-rose-luxe text-xl font-semibold leading-none">
          {openSections[sectionKey] ? '−' : '+'}
        </span>
      </button>
    );
  };

  return (
    <FooterAnimation>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] pt-20">
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pt-8">
          <nav className="flex items-center space-x-2 text-sm text-platinum-grey">
            <Link to="/" className="hover:text-rose-luxe transition-colors">Home</Link>
            <span>{'>'}</span>
            <Link to="/shop" className="hover:text-rose-luxe transition-colors">Shop</Link>
            <span>{'>'}</span>
            <span className="text-obsidian underline">{product.category}</span>
            <span>{'>'}</span>
            <span className="text-obsidian underline">{product.title}</span>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Side - Product Images */}
            <div className="space-y-2">
              {/* Main Image Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="aspect-square relative">
                  <Image
                    src={product.images?.[selectedImage] || product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    lazy={false}
                  />
                  {/* Discount Badge */}
                  {product.discount && (
                    <div className="absolute top-4 right-4 bg-golden-serum text-pearl-white px-3 py-1 rounded-full text-sm font-medium">
                      {product.discount}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Thumbnail Images */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {product.images && product.images.length > 0 && product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-full aspect-square bg-white rounded-xl overflow-hidden border-2 transition-all duration-200 hover:shadow-md ${
                      selectedImage === index
                        ? 'border-rose-luxe shadow-lg scale-105' 
                        : 'border-silk-silver hover:border-rose-luxe/50'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                      lazy={false}
                    />
                  </button>
                ))}
              </div>
            </div>

             {/* Right Side - Product Details */}
            <div className="space-y-6">
               {/* Product Title and Price Card */}
              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-2xl font-bold text-golden-serum">
                    {displayPrice}
                  </span>
                  {priceHasDiscount && (
                    <span className="text-lg text-platinum-grey line-through">{regularPrice}</span>
                  )}
                  {product.discount && (
                    <span className="text-sm bg-golden-serum text-pearl-white px-2 py-1 rounded font-medium">
                      {product.discount}
                    </span>
                  )}
                </div>
                <div>
                  <h1 className="text-xl sm:text-3xl font-heading font-semibold text-obsidian">
                    {product.title}
                  </h1>
                  {(subtitle || product.tagline) && (
                    <p className="text-platinum-grey/80 text-sm sm:text-base font-medium italic mt-2">
                      {subtitle || product.tagline}
                    </p>
                  )}
                </div>
                {/* Subscription Discount Notice */}
                <div className="mt-4 p-4 bg-gradient-to-r from-rose-luxe/10 via-rose-luxe/5 to-rose-luxe/10 rounded-xl border border-rose-luxe/20">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      <svg className="w-5 h-5 text-rose-luxe" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-sm text-obsidian">
                      <span className="font-semibold text-rose-luxe">Automated subscriptions</span> <span className="text-rose-luxe">get</span> <span className="font-bold text-rose-luxe">10% off</span>
                    </p>
                  </div>
                </div>
              </div>

               {/* Description Card */}
              <div className="p-6 pt-0">
                 <p className="text-platinum-grey leading-relaxed whitespace-pre-line">{product.description}</p>
               </div>

               {/* Skin Type */}
              {skinTypes.length > 0 && (
                <div className="p-6 pt-0 space-y-2">
                  <h3 className="text-lg font-heading font-semibold text-obsidian">Skin Type</h3>
                  <p className="text-sm text-platinum-grey leading-relaxed">
                    {skinTypes.join(', ')}
                  </p>
                </div>
              )}

               {/* Size Selection */}
              {Array.isArray(product.sizes) && product.sizes.length > 0 && (
                <div className="p-6 pt-0">
                  <h3 className="text-lg font-heading font-semibold text-obsidian mb-4">Available Sizes</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size.size}
                        onClick={() => handleSizeChange(size)}
                        disabled={size.stock <= 0}
                        className={`
                          px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-300 text-pearl-white
                          ${selectedSize?.size === size.size 
                            ? 'bg-rose-luxe' 
                            : size.stock > 0
                            ? 'bg-obsidian hover:bg-obsidian/80'
                            : 'bg-obsidian/50 cursor-not-allowed opacity-50'
                          }
                        `}
                      >
                        {size.size}
                      </button>
                    ))}
                  </div>
                  {(!selectedSize || selectedSize.stock <= 0) && (
                    <p className="mt-2 text-sm text-red-600">Selected size is out of stock.</p>
                  )}
                </div>
              )}

               {/* Quantity and Add to Cart Card */}
              <div className="p-6">
                 <h3 className="text-lg font-heading font-semibold text-obsidian mb-4">Quantity & Add to Cart</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center space-x-6">
                     <button
                       onClick={() => setQuantity(Math.max(1, quantity - 1))}
                       disabled={quantity <= 1}
                       className="w-10 h-10 rounded-xl border-2 border-silk-silver flex items-center justify-center hover:border-rose-luxe hover:bg-rose-luxe/5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       -
                     </button>
                     <span className="text-lg font-bold text-obsidian min-w-[2rem] text-center">
                       {quantity}
                     </span>
                     <button
                       onClick={() => setQuantity(Math.min(availableStock, quantity + 1))}
                       disabled={quantity >= availableStock}
                       className="w-10 h-10 rounded-xl border-2 border-silk-silver flex items-center justify-center hover:border-rose-luxe hover:bg-rose-luxe/5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       +
                     </button>
                     <span className="text-sm text-platinum-grey ml-2">
                       {availableStock > 0 ? `${availableStock} available` : 'Out of stock'}
                     </span>
                   </div>

                    {errorMessage && (
                      <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                        {errorMessage}
                      </div>
                    )}

                    <button
                      onClick={handleAddToCart}
                      disabled={!selectedSize || availableStock <= 0 || isAddingToCart || quantity > availableStock}
                      className="w-full bg-obsidian hover:bg-rose-luxe text-pearl-white py-3 px-6 rounded-full font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       {isAddingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                     </button>
                     <p className="text-center text-sm text-platinum-grey mt-3">
                       <Link to="/privacy-policy" className="hover:text-rose-luxe underline transition-colors">
                         Returns & Refunds Policy
                       </Link>
                     </p>
                 </div>
               </div>

              {/* Toggle Boxes */}
              <div className="space-y-6">
                {/* Key Benefits */}
                {keyBenefits.length > 0 && (
                  <div className="p-6 bg-silk-silver/40 rounded-2xl space-y-3">
                    {renderToggleHeader('Key Benefits', 'keyBenefits', keyBenefits.length)}
                    {openSections.keyBenefits && (
                      <ul className="space-y-2">
                        {keyBenefits.map((benefit, index) => (
                          <li key={index} className="text-sm text-platinum-grey leading-relaxed">
                            – {benefit}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Active Ingredients */}
                {activeIngredients.length > 0 && (
                  <div className="p-6 bg-white rounded-2xl border border-silk-silver/40 space-y-3">
                    {renderToggleHeader(
                      'Active Ingredients',
                      'activeIngredients',
                      activeIngredients.length
                    )}
                    {openSections.activeIngredients && (
                      <div className="space-y-3">
                        {activeIngredients.map((ingredient, index) => {
                          const name = typeof ingredient === 'string' ? ingredient : ingredient.name;
                          const description =
                            typeof ingredient === 'string' ? null : ingredient.description;
                          return (
                            <p key={index} className="text-sm text-platinum-grey leading-relaxed">
                              <span className="font-semibold text-obsidian">{name}</span>
                              {description ? ` – ${description}` : ''}
                            </p>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Directions */}
                {directions && (
                  <div className="p-6 rounded-2xl bg-white border border-silk-silver/40 space-y-3">
                    {renderToggleHeader('Directions', 'directions')}
                    {openSections.directions && (
                      <p className="text-sm text-platinum-grey leading-relaxed whitespace-pre-line">
                        {directions}
                      </p>
                    )}
                  </div>
                )}
              </div>

             </div>
          </div>

        </div>
      </div>
    </FooterAnimation>
  );
};

export default ProductPage;
