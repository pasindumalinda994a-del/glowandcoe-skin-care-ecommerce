// Supabase Authentication Service
import supabase, { isSupabaseConfigured } from './supabase';

// Admin login
export const loginAdmin = async (email, password) => {
  try {
    if (!isSupabaseConfigured()) throw new Error('Supabase is not configured');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    const user = data.user;
    localStorage.setItem('adminAuth', 'true');
    localStorage.setItem('adminUser', JSON.stringify({
      uid: user.id,
      email: user.email,
      displayName: user.user_metadata?.display_name || user.user_metadata?.full_name || ''
    }));
    return { success: true, user };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: error.message };
  }
};

// Admin logout
export const logoutAdmin = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminUser');
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, error: error.message };
  }
};

// Create admin account (for initial setup)
export const createAdminAccount = async (email, password, displayName) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName }
      }
    });
    if (error) throw error;
    return { success: true, user: data.user };
  } catch (error) {
    console.error('Create admin error:', error);
    return { success: false, error: error.message };
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return localStorage.getItem('adminAuth') === 'true';
};

// Get current user
export const getCurrentUser = () => {
  const userData = localStorage.getItem('adminUser');
  return userData ? JSON.parse(userData) : null;
};

// Update current user's email
export const updateAdminEmail = async (newEmail) => {
  try {
    const { error } = await supabase.auth.updateUser({ email: newEmail });
    if (error) throw error;
    const current = getCurrentUser();
    if (current) {
      current.email = newEmail;
      localStorage.setItem('adminUser', JSON.stringify(current));
    }
    return { success: true };
  } catch (error) {
    console.error('Update email error:', error);
    return { success: false, error: error.message };
  }
};

// Update current user's password
export const updateAdminPassword = async (newPassword) => {
  try {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Update password error:', error);
    return { success: false, error: error.message };
  }
};

// Listen to auth state changes
export const onAuthStateChange = (callback) => {
  const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
    const user = session?.user ?? null;
    if (user) {
      localStorage.setItem('adminAuth', 'true');
      localStorage.setItem('adminUser', JSON.stringify({
        uid: user.id,
        email: user.email,
        displayName: user.user_metadata?.display_name || user.user_metadata?.full_name || ''
      }));
    } else {
      localStorage.removeItem('adminAuth');
      localStorage.removeItem('adminUser');
    }
    callback(user);
  });
  return () => listener.subscription?.unsubscribe();
};

// Check if Firebase is configured
export const isFirebaseAuthConfigured = () => {
  // Backwards-compatible API name used elsewhere; now checks Supabase
  return isSupabaseConfigured();
};
