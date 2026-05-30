import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300" id="main-footer-view">
      {/* Visual perks banner top */}
      <div className="border-b border-slate-800/80 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-4">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Ultra Fast Standard Delivery</h4>
                <p className="text-slate-400 text-xs mt-0.5">Complimentary express shipping on orders over $150</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-4">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Escrow Secure Transactions</h4>
                <p className="text-slate-400 text-xs mt-0.5">Dual-layer end-to-end payment encryption technology</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-4">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Seamless 30-Day Escrow Returns</h4>
                <p className="text-slate-400 text-xs mt-0.5">Quick hassle-free exchanges with pre-certified labels</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-1 space-y-5">
            <Link to="/" className="flex items-center space-x-2 text-white font-bold text-xl tracking-tight">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white shadow-md shadow-blue-500/20">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <span>CodeAlpha</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Curating high-specification hardware assets and premium apparel design. Re-engineering modern e-commerce through elite responsive UI design metrics.
            </p>
            <span className="text-slate-500 text-xs block">
              CodeAlpha E-Commerce System
            </span>
          </div>

          {/* Quick links */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:col-span-3 gap-8">
            <div className="space-y-4">
              <header className="text-white font-semibold text-xs tracking-wider uppercase">Shop Store</header>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/products?category=electronics" className="hover:text-blue-400 transition-colors">Premium Electronics</Link></li>
                <li><Link to="/products?category=apparel" className="hover:text-blue-400 transition-colors">Apparel & Watches</Link></li>
                <li><Link to="/products?category=home-office" className="hover:text-blue-400 transition-colors">Home & Workstations</Link></li>
                <li><Link to="/products?category=fitness" className="hover:text-blue-400 transition-colors">Fitness Outdoors</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <header className="text-white font-semibold text-xs tracking-wider uppercase">Your Profile</header>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/dashboard" className="hover:text-blue-400 transition-colors">Recent Orders</Link></li>
                <li><Link to="/cart" className="hover:text-blue-400 transition-colors">Shopping Cart</Link></li>
                <li><Link to="/login" className="hover:text-blue-400 transition-colors">Account Controls</Link></li>
                <li><Link to="/admin" className="hover:text-blue-400 transition-colors">Admin Panel</Link></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1 space-y-4">
              <header className="text-white font-semibold text-xs tracking-wider uppercase">Newsletter</header>
              <p className="text-slate-400 text-xs">Unlock access to early product drops and code events.</p>
              <form onSubmit={(e) => e.preventDefault()} className="flex space-x-2" id="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full min-w-0 bg-slate-800 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* copyright section */}
        <div className="border-t border-slate-800/80 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0 text-center">
          <span>&copy; {new Date().getFullYear()} CodeAlpha Store front. Built with clean React & Tailwind CSS.</span>
          <div className="flex space-x-6 text-slate-400">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link to="/authentic" className="hover:text-slate-300 transition-colors">Certified Authentic</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
