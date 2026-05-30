import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Star, ShoppingCart, Plus, Minus, ArrowLeft, Shield, Award, HelpCircle, CheckCircle2 } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [successMsg, setSuccessMsg] = useState(false);

  // Retrieve current active product
  const product = products.find((p) => p.id === id);

  // Reset quantity when id changes
  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Product Asset Not Found</h2>
        <p className="text-slate-500 mt-2 mb-6 text-sm">The requested product ID does not exist in our catalog list.</p>
        <Link
          to="/products"
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all text-sm shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalog</span>
        </Link>
      </div>
    );
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const incrementQty = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
    }, 2000);
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16" id="product-details-view">
      {/* Back to Products navigation */}
      <Link
        to="/products"
        className="inline-flex items-center space-x-1 text-slate-500 hover:text-slate-900 font-bold text-xs uppercase tracking-wider transition-all"
      >
        <ArrowLeft className="w-4 h-4 text-slate-400" />
        <span>Back to explore products</span>
      </Link>

      {/* Main product core card layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Column: Image wrapper */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden aspect-square shadow-sm relative group"
        >
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
            id={`details-img-${product.id}`}
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-xs flex items-center justify-center">
              <span className="bg-red-500 text-white text-sm font-bold px-5 py-2 rounded-full uppercase tracking-wider shadow">
                Out Of Stock
              </span>
            </div>
          )}
        </motion.div>

        {/* Right Column: Info block */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Category, Rating row */}
          <div className="space-y-3">
            <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider">
              {product.category.replace('-', ' ')}
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center space-x-2">
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-current text-amber-400" />
              </div>
              <span className="text-sm font-bold text-slate-800">{product.rating} / 5.0</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs text-slate-500 font-medium">{product.reviewsCount} Certified Customer Reviews</span>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Pricing tag */}
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Price Value</span>
            <span className="text-3xl font-black text-slate-950 font-mono">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <hr className="border-slate-100" />

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Asset Details</h4>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Stock display */}
          <div className="flex items-center space-x-2 text-sm bg-slate-50 border border-slate-100 p-3.5 rounded-xl">
            {isOutOfStock ? (
              <span className="text-red-500 font-bold">● Sold Out</span>
            ) : product.stock <= 5 ? (
              <span className="text-amber-500 font-bold">● Low inventory: Only {product.stock} units left!</span>
            ) : (
              <span className="text-emerald-500 font-bold">● Available in Stock ({product.stock} units ready)</span>
            )}
          </div>

          {/* Buy actions */}
          <div className="space-y-4 pt-2">
            {!isOutOfStock ? (
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Quantity adjuster */}
                <div className="flex items-center justify-between border border-slate-200 rounded-xl bg-white h-13 w-full sm:w-36 px-4">
                  <button
                    onClick={decrementQty}
                    disabled={quantity <= 1}
                    className="p-1 rounded-full text-slate-500 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-slate-800 font-mono text-sm">{quantity}</span>
                  <button
                    onClick={incrementQty}
                    disabled={quantity >= product.stock}
                    className="p-1 rounded-full text-slate-500 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add To Cart button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-13 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center justify-center space-x-2 text-sm cursor-pointer"
                  id="add-to-cart-details-page-btn"
                >
                  <ShoppingCart className="w-4.5 h-4.5" />
                  <span>Add {quantity} to Cart</span>
                </button>
              </div>
            ) : (
              <button
                disabled
                className="w-full h-13 bg-slate-100 border border-slate-100 text-slate-400 font-semibold rounded-xl cursor-not-allowed text-sm flex items-center justify-center"
              >
                Unavailable
              </button>
            )}

            {/* Micro banner dynamic confirmation */}
            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center space-x-2"
                id="cart-add-success-banner"
              >
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                <span>Successfully added {quantity} item(s) to your shopping cart.</span>
              </motion.div>
            )}
          </div>

          <hr className="border-slate-100" />

          {/* Secure details tags */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center space-y-1">
              <Shield className="w-5 h-5 text-blue-500" />
              <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider">Escrow Shield</span>
              <span className="text-[9px] text-slate-400">Buyer Protection</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <Award className="w-5 h-5 text-blue-500" />
              <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider">Premium Build</span>
              <span className="text-[9px] text-slate-400">Tested Quality</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <HelpCircle className="w-5 h-5 text-blue-500" />
              <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider">24/7 Support</span>
              <span className="text-[9px] text-slate-400">Instant Chat</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-12 border-t border-slate-100">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">You May Also Like</h2>
            <p className="text-slate-500 text-xs sm:text-sm">Explore related assets matching category tags.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
