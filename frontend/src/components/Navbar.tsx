import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, User as UserIcon, Search, Menu, X, LogOut, LayoutDashboard, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { cart, currentUser, logout } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Hook into URL search params for category navigation highlighting
  const searchParams = new URLSearchParams(location.search);
  const activeCategory = location.pathname === '/products' ? (searchParams.get('category') || 'all') : '';

  const categoriesList = [
    { id: 'all', name: 'All Products' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'home-office', name: 'Home & Office' },
    { id: 'apparel', name: 'Computing & Fashion' },
    { id: 'fitness', name: 'Fitness & Outdoors' },
  ];

  return (
    <div className="w-full flex flex-col shrink-0" id="main-nav-wrapper">
      {/* TOP UTILITY BAR FROM DESIGN PROTOCOL */}
      <div className="bg-slate-900 text-slate-300 text-[11px] px-6 py-2 flex justify-between items-center w-full" id="top-utility-bar">
        <div className="flex gap-4">
          <span>Free shipping on orders over $50</span>
          <span className="text-slate-600">|</span>
          <span>Customer Support: 1-800-ALPHA</span>
        </div>
        <div className="hidden sm:flex gap-4">
          <span>Track Order</span>
          <span className="text-slate-600">|</span>
          <span>Store Locator</span>
        </div>
      </div>

      {/* MAIN NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-2 flex flex-col w-full" id="main-nav-bar">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center h-14">
          {/* Logo with α design accent */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 text-slate-900 font-bold text-xl tracking-tight" id="nav-brand-logo">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg select-none">
                α
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">CodeAlpha</span>
            </Link>
          </div>

          {/* Center Search Bar from Design Specification */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-8 relative" id="desktop-search-form">
            <input
              type="text"
              placeholder="Search for products, brands and categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border-none rounded-md py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 text-slate-800 transition-all focus:bg-white border-slate-200"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <button type="submit" className="hidden">Search</button>
          </form>

          {/* Right Navigation Controls */}
          <div className="hidden md:flex items-center gap-6" id="desktop-nav-links">
            <Link to="/products" className="text-slate-600 hover:text-blue-600 font-medium text-sm transition-colors">
              Explore
            </Link>

            {/* Auth Dependent Links */}
            {currentUser ? (
              <div className="flex items-center gap-4">
                {currentUser.role === 'admin' ? (
                  <Link
                    to="/admin"
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-medium text-xs transition-colors"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Admin Controls</span>
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs transition-colors"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-slate-500" />
                    <span>Dashboard</span>
                  </Link>
                )}

                <div className="flex items-center space-x-2 border-l border-slate-200 pl-4">
                  <span className="text-slate-700 font-medium text-xs hidden lg:inline max-w-[100px] truncate">
                    Hi, {currentUser.name.split(' ')[0]}
                  </span>
                  <button
                    onClick={logout}
                    title="Logout"
                    className="p-1.5 rounded-full hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors cursor-pointer"
                    id="logout-btn-desktop"
                  >
                    <LogOut className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
                id="login-btn-desktop"
              >
                <div className="w-5 h-5 border-2 border-slate-400 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                </div>
                <span>Login</span>
              </Link>
            )}

            {/* Cart Icon with design styling */}
            <Link
              to="/cart"
              className="relative cursor-pointer text-slate-700 hover:text-blue-600 transition-colors"
              id="cart-icon-desktop"
            >
              <ShoppingCart className="w-6 h-6 text-slate-700 hover:text-blue-600" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full">
                  {totalCartItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu & Cart Button Column */}
          <div className="flex md:hidden items-center space-x-3" id="mobile-nav-buttons">
            <Link
              to="/cart"
              className="relative p-2 rounded-full border border-slate-100 bg-slate-50 text-slate-700"
              id="cart-icon-mobile"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white font-bold text-[9px] w-4.5 h-4.5 flex items-center justify-center rounded-full">
                  {totalCartItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              aria-label="Toggle menu"
              id="menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* CATEGORY BAR WITH DESIGN SPECIFICATION */}
      <div className="bg-white border-b border-slate-200 px-6 py-2.5 flex gap-8 text-[13px] font-medium text-slate-600 shrink-0 overflow-x-auto select-none" id="nav-category-bar">
        <div className="max-w-7xl mx-auto w-full flex gap-8">
          {categoriesList.map((cat) => {
            const isHighlighted = activeCategory === cat.id;
            return (
              <Link
                key={cat.id}
                to={cat.id === 'all' ? '/products' : `/products?category=${cat.id}`}
                className={`transition-all pb-1 hover:text-blue-600 whitespace-nowrap ${
                  isHighlighted
                    ? 'text-blue-600 border-b-2 border-blue-600 font-semibold'
                    : 'text-slate-600'
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
          <Link to="/products?search=hot" className="text-red-500 hover:text-red-600 whitespace-nowrap ml-auto">
            Hot Deals
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4 shadow-inner" id="mobile-drawer">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search premium products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-800"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          </form>

          {/* Links */}
          <div className="flex flex-col space-y-2.5">
            {categoriesList.map((cat) => (
              <Link
                key={cat.id}
                onClick={() => setMobileMenuOpen(false)}
                to={cat.id === 'all' ? '/products' : `/products?category=${cat.id}`}
                className="block px-3 py-1.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 text-xs font-medium"
              >
                {cat.name}
              </Link>
            ))}

            <hr className="border-slate-100 my-1" />

            {currentUser ? (
              <>
                {currentUser.role === 'admin' ? (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-indigo-50/70 text-indigo-700 text-sm font-medium"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Admin Controls</span>
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-slate-50 text-slate-700 text-sm font-medium"
                  >
                    <UserIcon className="w-4 h-4" />
                    <span>User Dashboard</span>
                  </Link>
                )}

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between px-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold font-mono">
                      {currentUser.name[0]}
                    </div>
                    <div>
                      <header className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name}</header>
                      <span className="text-[10px] text-slate-500 block leading-tight">{currentUser.email}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center space-x-1 px-2.5 py-1.5 rounded-md text-red-600 hover:bg-red-50 text-xs font-medium"
                    id="logout-btn-mobile"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-2 w-full mt-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold text-center"
                id="login-btn-mobile"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In to Account</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
