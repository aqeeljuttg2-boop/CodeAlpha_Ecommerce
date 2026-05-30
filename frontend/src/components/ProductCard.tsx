import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { Star, ShoppingCart, Eye, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product details
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="group relative bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col h-full"
      id={`product-card-${product.id}`}
    >
      {/* Target Link Wrapper around product contents */}
      <Link to={`/product/${product.id}`} className="block flex-1 flex flex-col">
        {/* Product Image Area */}
        <div className="relative aspect-square overflow-hidden bg-slate-50 border-b border-slate-200">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            id={`product-img-${product.id}`}
          />

          {/* Quick Category Badge */}
          <span className="absolute top-3.5 left-3.5 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            {product.category.replace('-', ' ')}
          </span>

          {/* Out of Stock banner */}
          {isOutOfStock ? (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center">
              <span className="bg-red-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase shadow">
                Out of Stock
              </span>
            </div>
          ) : product.stock <= 5 ? (
            <span className="absolute top-3.5 right-3.5 bg-amber-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse">
              Only {product.stock} Left
            </span>
          ) : null}

          {/* Overlay Quick-view Link icon */}
          <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
            <span className="p-3 bg-white hover:bg-slate-100 text-slate-800 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              <Eye className="w-5 h-5" />
            </span>
          </div>
        </div>

        {/* Info detail content */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            {/* Rating count block */}
            <div className="flex items-center space-x-1">
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-bold text-slate-800">{product.rating}</span>
              <span className="text-xs text-slate-400">({product.reviewsCount})</span>
            </div>

            {/* Title */}
            <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors text-sm md:text-base line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            {/* Price section */}
            <div>
              <span className="text-xs text-slate-400 block font-medium">Price</span>
              <span className="text-lg font-extrabold text-slate-950 font-mono">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Cart action trigger button inside */}
            {!isOutOfStock ? (
              <button
                onClick={handleAddToCart}
                disabled={added}
                aria-label="Add to cart"
                className={`p-2.5 rounded-xl border flex items-center justify-center cursor-pointer transition-all ${
                  added
                    ? 'bg-emerald-500 border-emerald-500 text-white w-28'
                    : 'bg-blue-600 border-blue-600 hover:bg-blue-700 text-white hover:shadow-lg hover:shadow-blue-500/10'
                }`}
                id={`add-to-cart-btn-${product.id}`}
              >
                {added ? (
                  <span className="flex items-center space-x-1 text-xs font-bold">
                    <Check className="w-4 h-4" />
                    <span>Added!</span>
                  </span>
                ) : (
                  <ShoppingCart className="w-4.5 h-4.5" />
                )}
              </button>
            ) : (
              <button
                disabled
                className="p-2.5 rounded-xl bg-slate-100 text-slate-400 border border-slate-100 cursor-not-allowed"
                id={`add-to-cart-btn-disabled-${product.id}`}
              >
                <ShoppingCart className="w-4.5 h-4.5" />
              </button>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
