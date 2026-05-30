import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { Cpu, Shirt, Home as HomeIcon, Flame, ArrowRight, Sparkles, Star, Award, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { products, categories } = useStore();
  const navigate = useNavigate();

  // Get active featured products
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);

  // Fallback if no featured products are available
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);

  // Helper to map icon names to Lucide icons
  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-blue-600" />;
      case 'Shirt':
        return <Shirt className="w-6 h-6 text-blue-600" />;
      case 'Home':
        return <HomeIcon className="w-6 h-6 text-blue-600" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-blue-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-16" id="home-page-view">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6">
        {/* Abstract design elements */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Call To Action */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Summer Launch Premium assets</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Next-Gen Tech & <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Elite Hardware</span>
              </h1>
              <p className="text-slate-400 text-base md:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Discover CodeAlpha curated, ultra-high specification workspace assets, developer peripherals, and tailored athletic apparel designed for professional performance and style.
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start pt-2">
                <Link
                  to="/products"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all flex items-center justify-center space-x-2 group cursor-pointer"
                  id="hero-cta-btn"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <button
                  onClick={() => {
                    const el = document.getElementById('categories-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-4 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl border border-white/10 transition-all cursor-pointer"
                >
                  Browse Categories
                </button>
              </div>
            </motion.div>

            {/* Banner Main Illustrative Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative flex justify-center"
            >
              <div className="relative w-full max-w-[450px] aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-slate-900 group">
                <img
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=700&auto=format&fit=crop"
                  alt="CodeAlpha Workstations"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex items-end p-6">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Featured Setup</span>
                    <h5 className="text-white font-bold text-lg md:text-xl">The Developer Master Suite</h5>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 scroll-mt-20" id="categories-section">
        <div className="text-center md:text-left flex justify-between items-end">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Browse Categories</h2>
            <p className="text-slate-500 text-sm md:text-base">Shop hardware, gear, and outerwear curated by standard classification tags.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => navigate(`/products?category=${cat.id}`)}
              className="group relative h-40 rounded-2xl overflow-hidden cursor-pointer shadow-xs border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all duration-300"
            >
              {/* Cover Background */}
              <img
                src={cat.image}
                alt={cat.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex items-end p-4">
                <div className="flex items-center space-x-3 text-white">
                  <div className="p-2.0 bg-white/15 backdrop-blur-md rounded-lg group-hover:bg-blue-600 transition-colors">
                    {renderCategoryIcon(cat.iconName)}
                  </div>
                  <span className="font-bold text-sm md:text-base tracking-tight leading-tight">
                    {cat.name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex items-center space-x-1.5 text-blue-600">
              <Award className="w-4.5 h-4.5" />
              <span className="text-xs font-bold uppercase tracking-wider">Top Recommendation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Best Selling Gear</h2>
            <p className="text-slate-500 text-sm md:text-base">Most requested items by our community this month, built to elite standards.</p>
          </div>
          <div>
            <Link
              to="/products"
              className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-bold text-sm transition-all group"
            >
              <span>Explore full library</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 4. VALUE ADD-ON SECTION ("Trust factors") */}
      <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-12 mx-4 sm:mx-6 lg:mx-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl space-y-4 text-center md:text-left">
          <div className="inline-flex items-center space-x-1 text-emerald-600">
            <Zap className="w-4.5 h-4.5 fill-current" />
            <span className="text-xs font-bold uppercase tracking-wider">The Alpha Guarantee</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Code Certified Hardware Integration</h3>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            All workspace keyboards, audio components, and laptops are tested and optimized for heavy cross-platform developers, content creators, and remote teams. No configuration lag, pure plug-and-play.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
          <Link
            to="/register"
            className="px-6 py-3.5 bg-slate-950 hover:bg-slate-900 text-white font-bold text-center text-sm rounded-xl transition-all shadow-md shadow-slate-950/10 cursor-pointer"
          >
            Create Free Profile
          </Link>
        </div>
      </section>
    </div>
  );
};
