import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, Search, Star, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Products: React.FC = () => {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  // Component local filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state with URL params
  useEffect(() => {
    const searchUrl = searchParams.get('search');
    const categoryUrl = searchParams.get('category');
    
    if (searchUrl) {
      setSearchQuery(searchUrl);
    } else {
      setSearchQuery('');
    }

    if (categoryUrl) {
      setSelectedCategory(categoryUrl);
    } else {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  // Handle URL updates when state changes
  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(catId);
    const newParams = new URLSearchParams(searchParams);
    if (catId === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', catId);
    }
    setSearchParams(newParams);
  };

  // Filter and Sort calculation using useMemo
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Max Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Rating filter
    result = result.filter((p) => p.rating >= minRating);

    // Sorting block
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'reviews') {
      result.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    return result;
  }, [products, searchQuery, selectedCategory, maxPrice, minRating, sortBy]);

  // Reset all filters easily
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMaxPrice(1000);
    setMinRating(0);
    setSortBy('default');
    setSearchParams({}); // Clear params
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="products-catalog-view">
      {/* Search and Top Stats bar */}
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Explore Premium Products</h1>
      <p className="text-slate-500 mb-8 max-w-2xl text-sm md:text-base">
        Browse and narrow down high performance devices, productivity assets, and tailor outerwear.
      </p>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* SIDEBAR FILTER PANEL - DESKTOP ONLY */}
        <aside className="hidden lg:block w-64 bg-white border border-slate-200 rounded-xl p-6 shadow-sm shrink-0 self-start">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
            <h2 className="font-bold text-slate-800 text-sm tracking-wide uppercase flex items-center space-x-1.5">
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <span>Filter Assets</span>
            </h2>
            <button
              onClick={handleResetFilters}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold cursor-pointer py-1 px-2 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Reset
            </button>
          </div>

          <div className="space-y-6">
            {/* Search Input inline */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Search keyword</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Type to search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8.5 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Categories</label>
              <div className="space-y-1.5">
                <button
                  onClick={() => handleCategorySelect('all')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-blue-50 text-blue-700 font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Limit Slider */}
            <div className="space-y-2 pt-3 border-t border-slate-50">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 uppercase tracking-wider">
                <span>Maximum Price</span>
                <span className="font-mono text-blue-600">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="30"
                max="1000"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>$30</span>
                <span>$1000</span>
              </div>
            </div>

            {/* Minimum Star Rating */}
            <div className="space-y-2 pt-3 border-t border-slate-50">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Minimum Rating</label>
              <div className="grid grid-cols-5 gap-1">
                {[0, 4, 4.5, 4.7, 4.9].map((rating, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMinRating(rating)}
                    className={`py-1.5 px-0 rounded-lg text-[10px] sm:text-xs font-bold text-center border transition-all ${
                      minRating === rating
                        ? 'bg-blue-600 text-white border-blue-600 shadow'
                        : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'
                    }`}
                    title={rating === 0 ? 'All' : `${rating} stars+`}
                  >
                    {rating === 0 ? 'All' : rating}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* PRODUCTS AREA (MAIN GRID) */}
        <div className="flex-1 w-full space-y-6">
          {/* Controls Bar */}
          <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
            {/* Left summary info */}
            <span className="text-xs md:text-sm text-slate-600">
              Showing <span className="font-bold text-slate-900">{filteredProducts.length}</span> corresponding products
            </span>

            {/* Mobile filter toggle & sorting config */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-100 transition-all flex items-center space-x-1.5 text-xs font-bold cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              <div className="flex items-center space-x-1">
                <span className="text-xs text-slate-400 hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors py-1.5 px-2.5 text-xs rounded-lg text-slate-700 font-medium focus:outline-none"
                >
                  <option value="default">Best Match</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Customer Rated</option>
                  <option value="reviews">Most Reviewed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active list display */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl py-16 px-4 text-center mt-4"
              id="no-match-alert"
            >
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                  <RefreshCw className="w-6 h-6 animate-spin-slow" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">No assets match your search</h3>
                  <p className="text-slate-500 text-sm mt-1">
                    Try editing your keywords, adjusting the price sliders, or switching categories.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* MOBILE FILTERS SIDE DRAWER MODAL */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Sidebar drawer card */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-80 max-w-full bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                  <h2 className="font-bold text-slate-800 text-sm tracking-wide uppercase flex items-center space-x-1.5">
                    <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                    <span>Mobile Filters</span>
                  </h2>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1 rounded-full hover:bg-slate-100 text-slate-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Search */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Search</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search keyword..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8.5 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-slate-50"
                      />
                      <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Categories</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleCategorySelect('all')}
                        className={`text-center py-2 px-1 rounded-lg text-xs font-medium border ${
                          selectedCategory === 'all'
                            ? 'bg-blue-50 border-blue-200 text-blue-700 font-bold'
                            : 'bg-white border-slate-100 text-slate-600'
                        }`}
                      >
                        All
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => handleCategorySelect(cat.id)}
                          className={`text-center py-2 px-1 rounded-lg text-[11px] font-medium border truncate ${
                            selectedCategory === cat.id
                              ? 'bg-blue-50 border-blue-200 text-blue-700 font-bold'
                              : 'bg-white border-slate-100 text-slate-600'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Slider limits */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700 uppercase">
                      <span>Max Price</span>
                      <span className="font-mono text-blue-600">${maxPrice}</span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="1000"
                      step="10"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg"
                    />
                  </div>

                  {/* Rating selection */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <label className="text-xs font-bold text-slate-700 uppercase block">Min Rating</label>
                    <div className="grid grid-cols-5 gap-1">
                      {[0, 4, 4.5, 4.7, 4.9].map((rating, idx) => (
                        <button
                          key={idx}
                          onClick={() => setMinRating(rating)}
                          className={`py-1.5. px-1 rounded-lg text-[10px] text-center border transition-all ${
                            minRating === rating
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-slate-600 border-slate-100'
                          }`}
                        >
                          {rating === 0 ? 'All' : rating}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center space-x-3">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-700 rounded-lg text-xs font-bold text-center cursor-pointer hover:bg-slate-50"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg text-xs font-bold text-center cursor-pointer hover:bg-blue-700"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
