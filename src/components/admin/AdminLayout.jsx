import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutAdmin, getCurrentUser } from '../../services/authService';

const NavItem = ({ active, children, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
      active ? 'bg-rose-luxe text-pearl-white' : 'text-obsidian hover:bg-silk-silver'
    }`}
  >
    {children}
  </button>
);

const AdminLayout = ({ active, onNavigate, children }) => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      navigate('/admin/login');
    } catch (e) {
      localStorage.removeItem('adminAuth');
      localStorage.removeItem('adminUser');
      navigate('/admin/login');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA]">
      {/* Top bar */}
      <div className="bg-white shadow-sm border-b border-silk-silver">
        <div className="max-w-8xl mx-auto px-6 lg:px-16 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-obsidian">Valcena Admin</h1>
            <div className="h-6 w-px bg-silk-silver" />
            <p className="text-platinum-grey">Management Console</p>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <span className="text-sm text-platinum-grey hidden sm:block">{user.email}</span>
            )}
            <button
              onClick={handleLogout}
              className="bg-rose-luxe text-pearl-white px-4 py-2 rounded-lg hover:bg-rose-luxe/90 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-6 lg:px-16 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-white rounded-2xl shadow p-4 h-fit">
          <div className="space-y-2">
            <NavItem active={active === 'products'} onClick={() => onNavigate('products')}>Products</NavItem>
            <NavItem active={active === 'add-product'} onClick={() => onNavigate('add-product')}>Add product</NavItem>
            <div className="h-px bg-silk-silver my-2" />
            <NavItem active={active === 'account'} onClick={() => onNavigate('account')}>Account</NavItem>
          </div>
        </aside>

        {/* Main content */}
        <main className="lg:col-span-9">
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;


