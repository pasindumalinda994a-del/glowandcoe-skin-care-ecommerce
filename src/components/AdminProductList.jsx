import React, { useState, useEffect } from 'react';
import { getProducts, deleteProduct as removeProduct, saveProducts } from '../data/products';
import Image from './Image';
import { computeDisplayPrice } from '../utils/price';
import { getCanonicalCategory, categoryMatches } from '../utils/catalog';

const AdminProductList = ({ onEditProduct }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Predefined categories matching AdminProductForm
  const allCategories = ['Anti Age', 'Hydra', 'Purite', 'Nutri'];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const productsData = await getProducts();
      setProducts(productsData);
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts([]);
    }
  };

  const deleteProduct = async (productId) => {
    if (!productId) {
      alert('Invalid product ID. Cannot delete product.');
      return;
    }

    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        // Ensure productId is properly formatted
        const id = String(productId);
        await removeProduct(id);
        await loadProducts(); // Reload products after deletion
        alert('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
        alert(`Error deleting product: ${error.message || 'Please try again.'}`);
      }
    }
  };

  const exportProducts = () => {
    const dataStr = JSON.stringify(products, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'valcena-products.json';
    link.click();
  };

  const importProducts = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedProducts = JSON.parse(e.target.result);
          setProducts(importedProducts);
          saveProducts(importedProducts);
          alert('Products imported successfully!');
        } catch (error) {
          alert('Error importing products. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  // Get unique categories from products (for backward compatibility with old categories)
  const productCategories = [
    ...new Set(
      products
        .map(p => getCanonicalCategory(p.category || '') || p.category)
        .filter(Boolean)
    )
  ];
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         false;
    const matchesCategory =
      selectedCategory === 'all' ||
      categoryMatches(product.category, [selectedCategory]);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-obsidian">Products</h2>
          <p className="text-platinum-grey">Manage your product catalog</p>
        </div>
        <div className="flex space-x-3">
          <input
            type="file"
            accept=".json"
            onChange={importProducts}
            className="hidden"
            id="import-file"
          />
          <label
            htmlFor="import-file"
            className="bg-silk-silver text-obsidian px-4 py-2 rounded-lg hover:bg-silk-silver/80 cursor-pointer transition-all duration-200"
          >
            Import
          </label>
          <button
            onClick={exportProducts}
            className="bg-golden-serum text-pearl-white px-4 py-2 rounded-lg hover:bg-golden-serum/90 transition-all duration-200"
          >
            Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent bg-white min-w-[200px]"
        >
          <option value="all">All Categories</option>
          {allCategories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
          {/* Show any additional categories from products that aren't in the predefined list */}
          {productCategories.filter(cat => !allCategories.includes(cat)).map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-silk-silver">
              <th className="text-left py-3 px-4 font-semibold text-obsidian">Product</th>
              <th className="text-left py-3 px-4 font-semibold text-obsidian">Category</th>
              <th className="text-left py-3 px-4 font-semibold text-obsidian">Price</th>
              <th className="text-left py-3 px-4 font-semibold text-obsidian">Stock</th>
              <th className="text-left py-3 px-4 font-semibold text-obsidian">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-b border-silk-silver hover:bg-silk-silver/20">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={product.image || product.images?.[0] || '/placeholder-image.jpg'}
                      alt={product.title}
                      className="w-12 h-12 object-cover rounded-lg"
                      lazy={false}
                    />
                    <div>
                      <div className="font-medium text-obsidian">{product.title}</div>
                      <div className="text-sm text-platinum-grey">
                        {product.sizes?.map(size => size.size).join(', ') || 'No sizes'}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="bg-rose-luxe/10 text-rose-luxe px-2 py-1 rounded text-sm">
                    {getCanonicalCategory(product.category || '') || product.category || 'Uncategorized'}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="font-medium text-golden-serum">
                    {(() => {
                      const priceSource = product.price;
                      const { finalText } = computeDisplayPrice(priceSource, product.discount);
                      return finalText;
                    })()}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="space-y-1">
                    {product.sizes?.map((size, index) => (
                      <div key={index} className="text-sm">
                        {size.size}: 
                        <span className={size.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                          {size.stock > 0 ? ` ${size.stock} in stock` : ' Out of Stock'}
                        </span>
                      </div>
                    )) || <span className="text-sm text-platinum-grey">No sizes</span>}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onEditProduct(product)}
                      className="text-rose-luxe hover:text-rose-luxe/80 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-platinum-grey">No products found</p>
        </div>
      )}
    </div>
  );
};

export default AdminProductList;

