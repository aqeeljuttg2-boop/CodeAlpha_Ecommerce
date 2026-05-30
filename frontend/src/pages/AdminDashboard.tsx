import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import API from '../services/api';
import {
  Sparkles,
  LayoutGrid,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  Package,
  Layers,
  AlertTriangle,
  X,
  CheckCircle2,
  Laptop
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AdminDashboard: React.FC = () => {
  const { products, categories, addProduct, updateProduct, deleteProduct, currentUser, orders } = useStore();

  // Guard: Restrict access to administrators
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center" id="admin-unauthorized-view">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50 text-red-950 border border-red-200 rounded-xl p-10 space-y-6 shadow-sm"
        >
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-black text-red-950">Unauthorized Administrative Entry</h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Your profile does not hold administrative access credentials. Please sign in with an administrator account.
            </p>
          </div>

          <LinkToLogin />
        </motion.div>
      </div>
    );
  }

  // Calculate high level metrics
  const totalProductsCount = products.length;
  const totalStockVolume = products.reduce((sum, p) => sum + p.stock, 0);
  const totalSalesSimulated = orders.reduce((sum, o) => sum + o.total, 0);

  // Modal / Form input states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 39.99,
    category: 'electronics',
    image: '',
    stock: 20,
    isFeatured: false,
  });

  const [notifMsg, setNotifMsg] = useState('');

  const [users, setUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'users'>('products');

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await API.get('/auth/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      triggerMessage('Failed to load user accounts.');
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    }
  }, [activeTab]);

  const handleDeleteUser = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user account?')) {
      try {
        await API.delete(`/auth/users/${userId}`);
        setUsers((prev) => prev.filter((u) => u._id !== userId && u.id !== userId));
        triggerMessage('Successfully deleted user account.');
      } catch (err: any) {
        console.error(err);
        triggerMessage(err.response?.data || 'Failed to delete user.');
      }
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: 49.99,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
      stock: 25,
      isFeatured: false,
    });
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock,
      isFeatured: !!product.isFeatured,
    });
    setModalOpen(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: isCheckbox ? checked : name === 'price' || name === 'stock' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description || formData.price <= 0) {
      setNotifMsg('Form fields are invalid! Verify pricing values and titles.');
      return;
    }

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...formData,
      });
      triggerMessage('Successfully updated inventory card.');
    } else {
      addProduct(formData);
      triggerMessage('Added brand new commercial product to catalogue.');
    }

    setModalOpen(false);
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you absolutely sure you want to delete this product? This will also remove matches from current active shopping carts.')) {
      deleteProduct(productId);
      triggerMessage('Removed product from active listings.');
    }
  };

  const triggerMessage = (msg: string) => {
    setNotifMsg(msg);
    setTimeout(() => {
      setNotifMsg('');
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10" id="admin-workspace-view">
      {/* Top Title controls panel */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Store Management Studio</h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">Control product parameters, stocks, prices, and monitor user sales flows.</p>
        </div>
        <button
          onClick={openAddModal}
          className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center justify-center space-x-2 cursor-pointer"
          id="add-new-product-btn"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Asset</span>
        </button>
      </section>

      {/* Admin Notification Banner */}
      {notifMsg && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center space-x-2"
          id="admin-status-toast"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{notifMsg}</span>
        </motion.div>
      )}

      {/* Tab Selectors */}
      <div className="flex border-b border-slate-200 gap-6 text-xs sm:text-sm font-bold">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'products'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Inventory List
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`pb-3 uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'users'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Registered Users
        </button>
      </div>

      {activeTab === 'products' && (
        <>
          {/* STATS OVERVIEW DECK */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Gross Sales Simulated</span>
                <header className="text-2xl font-black text-slate-950 font-mono mt-0.5">${totalSalesSimulated.toFixed(2)}</header>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Catalogue Items Count</span>
                <header className="text-2xl font-black text-slate-950 mt-0.5">{totalProductsCount} ranges</header>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inventory Volumes</span>
                <header className="text-2xl font-black text-slate-950 font-mono mt-0.5">{totalStockVolume} units</header>
              </div>
            </div>
          </section>

          {/* CRUD TABLE GRID */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm" id="admin-inventory-table-panel">
            <header className="bg-slate-50 border-b border-slate-200 px-6 py-4">
              <h3 className="font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wider">Inventory List Editor</h3>
            </header>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse" id="admin-crud-table">
                <thead>
                  <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                    <th className="px-6 py-3.5">Product Item Name</th>
                    <th className="px-6 py-3.5">Category Class</th>
                    <th className="px-6 py-3.5">Unit Price</th>
                    <th className="px-6 py-3.5">Stock availability</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/40 transition-colors" id={`admin-row-${p.id}`}>
                      {/* Image & Title */}
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3 max-w-sm">
                          <img
                            src={p.image}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                          />
                          <div>
                            <h4 className="font-bold text-slate-800 truncate">{p.name}</h4>
                            {p.isFeatured && (
                              <span className="text-[9px] bg-amber-100 border border-amber-200 text-amber-800 font-bold px-1.5 py-0.5 rounded-md mt-0.5 inline-block uppercase">
                                Featured
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 uppercase font-semibold text-[10px] text-slate-500">
                        {p.category.replace('-', ' ')}
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 font-bold font-mono text-slate-900 text-sm">
                        ${p.price.toFixed(2)}
                      </td>

                      {/* Stock */}
                      <td className="px-6 py-4">
                        {p.stock <= 0 ? (
                          <span className="text-red-600 font-bold">Sold Out</span>
                        ) : p.stock <= 5 ? (
                          <span className="text-amber-500 font-bold font-mono">{p.stock} critical</span>
                        ) : (
                          <span className="text-emerald-600 font-bold font-mono">{p.stock} units</span>
                        )}
                      </td>

                      {/* Edit action buttons */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => openEditModal(p)}
                            className="p-1.5 border border-slate-100 hover:border-slate-200 hover:bg-slate-100/50 rounded-lg text-slate-600 transition-colors cursor-pointer"
                            title="Edit specifications"
                            id={`edit-item-row-btn-${p.id}`}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 border border-slate-100 hover:border-red-150 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                            title="Delete product"
                            id={`delete-item-row-btn-${p.id}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {activeTab === 'users' && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm" id="admin-users-table-panel">
          <header className="bg-slate-50 border-b border-slate-200 px-6 py-4">
            <h3 className="font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wider">Registered User Accounts</h3>
          </header>

          <div className="overflow-x-auto">
            {loadingUsers ? (
              <div className="p-10 text-center text-slate-400 text-xs font-medium">
                Loading database accounts...
              </div>
            ) : users.length === 0 ? (
              <div className="p-10 text-center text-slate-400 text-xs font-medium">
                No users found in database.
              </div>
            ) : (
              <table className="w-full text-left border-collapse" id="admin-users-table">
                <thead>
                  <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                    <th className="px-6 py-3.5">User Name</th>
                    <th className="px-6 py-3.5">Email Address</th>
                    <th className="px-6 py-3.5">System Access Role</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                  {users.map((u) => (
                    <tr key={u._id || u.id} className="hover:bg-slate-50/40 transition-colors" id={`admin-user-row-${u._id || u.id}`}>
                      <td className="px-6 py-4 font-bold text-slate-800">
                        {u.name}
                      </td>
                      <td className="px-6 py-4 font-mono text-slate-600 text-xs">
                        {u.email}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          u.role === 'admin'
                            ? 'bg-indigo-50 border border-indigo-150 text-indigo-700'
                            : 'bg-slate-100 border border-slate-200 text-slate-600'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteUser(u._id || u.id)}
                          className="p-1.5 border border-slate-100 hover:border-red-150 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                          title="Delete user profile"
                          disabled={currentUser?.id === (u._id || u.id) || currentUser?.email === u.email}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      )}

      {/* CRUD EDIT MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] z-10 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="font-black text-slate-900 text-lg uppercase tracking-tight flex items-center space-x-1.5">
                  <Laptop className="w-4.5 h-4.5 text-blue-600" />
                  <span>{editingProduct ? 'Edit Asset Profile' : 'Add New Commercial Asset'}</span>
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-4 text-xs font-bold text-slate-700">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="uppercase tracking-wider">Product Asset Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. UltraStrike Mechanical Keyboard"
                      className="w-full px-4 h-11 border border-slate-200 rounded-xl font-medium text-slate-800"
                    />
                  </div>

                  {/* Dual Grid: Price & Stock */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="uppercase tracking-wider">Unit Price ($)</label>
                      <input
                        type="number"
                        name="price"
                        required
                        min="1"
                        step="0.01"
                        value={formData.price}
                        onChange={handleInputChange}
                        className="w-full px-4 h-11 border border-slate-200 rounded-xl font-medium font-mono text-slate-800"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="uppercase tracking-wider">Initial Stock Units</label>
                      <input
                        type="number"
                        name="stock"
                        required
                        min="0"
                        value={formData.stock}
                        onChange={handleInputChange}
                        className="w-full px-4 h-11 border border-slate-200 rounded-xl font-medium font-mono text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Dropdown Category select */}
                  <div className="space-y-1.5">
                    <label className="uppercase tracking-wider">Category Classification</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 h-11 border border-slate-200 rounded-xl font-semibold text-slate-800 bg-white"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Image Unsplash URL input */}
                  <div className="space-y-1.5">
                    <label className="uppercase tracking-wider">Cover Image URL</label>
                    <input
                      type="url"
                      name="image"
                      required
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full px-4 h-11 border border-slate-200 rounded-xl font-medium text-slate-800"
                    />
                  </div>

                  {/* Description long text */}
                  <div className="space-y-1.5">
                    <label className="uppercase tracking-wider">Specifications Details Description</label>
                    <textarea
                      name="description"
                      required
                      rows={3}
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Write precise developer guidelines or size measurements details..."
                      className="w-full p-4 border border-slate-200 rounded-xl font-medium text-slate-800 resize-none"
                    />
                  </div>

                  {/* Checkbox features */}
                  <div className="flex items-center space-x-2 pt-2">
                    <input
                      type="checkbox"
                      name="isFeatured"
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onChange={handleInputChange}
                      className="w-4.5 h-4.5 accent-blue-600 rounded border-slate-200 cursor-pointer"
                    />
                    <label htmlFor="isFeatured" className="select-none cursor-pointer text-slate-700">
                      Promote as Featured Item on Home Showcase Banner
                    </label>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 h-11 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold font-sans cursor-pointer uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold font-sans cursor-pointer uppercase tracking-wider"
                  >
                    {editingProduct ? 'Save Changes' : 'Confirm Addition'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Internal isolated LoginPage links
const LinkToLogin = () => (
  <Link
    to="/login"
    className="inline-flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-sm"
  >
    <span>Sign In as Administrator</span>
  </Link>
);
