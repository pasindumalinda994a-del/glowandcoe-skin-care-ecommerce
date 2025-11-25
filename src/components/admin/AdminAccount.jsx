import React, { useState } from 'react';
import { getCurrentUser, updateAdminEmail, updateAdminPassword } from '../../services/authService';

const AdminAccount = () => {
  const user = getCurrentUser();
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    const res = await updateAdminEmail(email);
    setLoading(false);
    setMessage(res.success ? 'Email updated successfully.' : res.error);
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    const res = await updateAdminPassword(password);
    setLoading(false);
    setMessage(res.success ? 'Password updated successfully.' : res.error);
    if (res.success) setPassword('');
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-obsidian mb-4">Update Email</h2>
          <form onSubmit={handleEmailUpdate} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
              placeholder="admin@example.com"
              required
            />
            <button disabled={loading} className="bg-rose-luxe text-pearl-white px-4 py-2 rounded-lg disabled:opacity-60">Save Email</button>
          </form>
        </div>
      </div>
      <div className="bg-white">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-obsidian mb-4">Update Password</h2>
          <form onSubmit={handlePasswordUpdate} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-silk-silver rounded-lg focus:ring-2 focus:ring-rose-luxe focus:border-transparent"
              placeholder="New password (min 6 chars)"
              required
            />
            <button disabled={loading} className="bg-rose-luxe text-pearl-white px-4 py-2 rounded-lg disabled:opacity-60">Save Password</button>
          </form>
        </div>
      </div>
      {message && (
        <div className="md:col-span-2 px-6">
          <div className="p-4 bg-silk-silver rounded-lg text-obsidian">{message}</div>
        </div>
      )}
    </div>
  );
};

export default AdminAccount;


