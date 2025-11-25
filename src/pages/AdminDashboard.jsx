import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminProductList from '../components/AdminProductList';
import AdminProductForm from '../components/AdminProductForm';
import { isAuthenticated } from '../services/authService';
import AdminLayout from '../components/admin/AdminLayout';
import AdminAccount from '../components/admin/AdminAccount';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    if (!isAuthenticated()) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setActiveTab('add-product');
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setActiveTab('products');
  };

  return (
    <AdminLayout active={activeTab} onNavigate={(tab) => {
      if (tab === 'add-product') setEditingProduct(null);
      setActiveTab(tab);
    }}>
      {activeTab === 'products' && (
        <AdminProductList onEditProduct={handleEditProduct} />
      )}
      {activeTab === 'add-product' && (
        <AdminProductForm 
          product={editingProduct}
          onCancel={handleCancelEdit}
          onSave={() => setActiveTab('products')}
        />
      )}
      {activeTab === 'account' && (
        <AdminAccount />
      )}
    </AdminLayout>
  );
};

export default AdminDashboard;

