import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart, HelpCircle, Truck, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export const Cart: React.FC = () => {
  const { cart, updateCartQty, removeFromCart, clearCart } = useStore();

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shippingThreshold = 150;
  const shippingCost = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 15.0;
  const taxRate = 0.0825; // 8.25% Est. Tax
  const estTax = subtotal * taxRate;
  const cartTotal = subtotal + shippingCost + estTax;

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center" id="empty-cart-view">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 bg-slate-50 border border-slate-100 rounded-3xl p-10"
        >
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
            <ShoppingCart className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">Your Shopping Cart is Empty</h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              You have not added any premium hardware or apparel assets to your list.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl shadow-lg shadow-blue-500/15 transition-all text-sm cursor-pointer"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="active-cart-view">
      <h1 className="text-3xl font-black text-slate-900 tracking-tight lg:mb-2">Your Shopping Cart</h1>
      <p className="text-slate-500 text-sm md:text-base mb-8">Review items, adjust quantities, and proceed to secure checkout.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Item list */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {cart.length} Asset Item Type(s)
            </span>
            <button
              onClick={clearCart}
              className="text-xs text-red-600 hover:text-red-700 font-bold hover:bg-red-50 py-1 px-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                id={`cart-item-row-${item.product.id}`}
              >
                {/* Product spec block info */}
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <Link
                      to={`/product/${item.product.id}`}
                      className="text-sm sm:text-base font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-1"
                    >
                      {item.product.name}
                    </Link>
                    <span className="text-xs text-slate-400 block uppercase font-medium mt-0.5">
                      {item.product.category.replace('-', ' ')}
                    </span>
                    <span className="text-sm font-semibold font-mono text-slate-600 sm:hidden block mt-1">
                      ${item.product.price.toFixed(2)} each
                    </span>
                  </div>
                </div>

                {/* Adjuster controls, pricing and actions */}
                <div className="flex items-center justify-between sm:justify-start sm:space-x-8">
                  {/* Quantity controls */}
                  <div className="flex items-center justify-between border border-slate-200 bg-white rounded-xl h-10 w-28 px-2.5">
                    <button
                      onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                      className="p-1 rounded-full text-slate-500 hover:bg-slate-50"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-slate-800 text-xs font-mono">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      className="p-1 rounded-full text-slate-500 hover:bg-slate-50 disabled:opacity-30"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Price aggregation */}
                  <div className="text-right hidden sm:block w-24">
                    <span className="text-[10px] text-slate-400 block leading-none mb-1 font-medium">Subtotal</span>
                    <span className="text-base font-bold font-mono text-slate-950">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 border border-slate-100 hover:border-red-100 rounded-xl hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                    title="Remove item"
                    id={`remove-item-btn-${item.product.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic Order Summary Section */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
          <header className="text-slate-800 font-bold text-sm tracking-wide uppercase border-b border-slate-200 pb-3">
            Summary Details
          </header>

          <div className="space-y-4 text-xs font-medium text-slate-600">
            {/* Subtotal */}
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="font-bold text-slate-900 font-mono">${subtotal.toFixed(2)}</span>
            </div>

            {/* Shipping row with free conditions */}
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-1">
                <span>Standard Delivery</span>
                <span className="text-[10px] text-blue-500 bg-blue-50 px-1 rounded font-bold">Over $150 Free</span>
              </div>
              <span className="font-bold text-slate-900 font-mono">
                {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>

            {/* Estimated Taxes */}
            <div className="flex justify-between">
              <span>Estimated Tax (8.25%)</span>
              <span className="font-bold text-slate-900 font-mono">${estTax.toFixed(2)}</span>
            </div>

            <hr className="border-slate-200" />

            {/* Total */}
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-slate-900">Final Order Total</span>
              <span className="text-2xl font-black text-slate-950 font-mono leading-none">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Secure details perks */}
          <div className="space-y-2 text-[10px] text-slate-400 mt-2">
            <div className="flex items-center space-x-1.5">
              <Truck className="w-3.5 h-3.5 text-slate-400" />
              <span>
                {subtotal >= shippingThreshold
                  ? 'Congratulations! Your order qualifies for Free Delivery.'
                  : `Add $${(shippingThreshold - subtotal).toFixed(2)} more for Free Shipping.`}
              </span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-slate-400" />
              <span>Full buyer protection applied to secure cart transitions.</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center justify-center space-x-2 cursor-pointer"
            id="checkout-proceed-btn"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
