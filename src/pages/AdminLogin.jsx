import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginAdmin } from '../services/authService';

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await loginAdmin(credentials.email, credentials.password);
    if (res.success) navigate('/admin');
    else setError(res.error || 'Login failed');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] via-[#F7F7F7] to-[#FAFAFA] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-obsidian mb-2">Valcena</h1>
        
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-obsidian mb-2 text-center">Admin Login</h2>
          <p className="text-center text-platinum-grey mb-6 text-sm">Use your admin email and password</p>
          
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-obsidian mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent transition-all duration-200"
                placeholder="Enter email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-obsidian mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent transition-all duration-200"
                placeholder="Enter password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-luxe text-pearl-white py-3 px-6 rounded-lg font-semibold hover:bg-rose-luxe/90 transition-all duration-200"
            >
              Login
            </button>
          </form>

          
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

