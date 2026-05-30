import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, CheckCircle2, ShieldCheck, CreditCard, Landmark, Coins, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Checkout: React.FC = () => {
  const { cart, checkout, currentUser } = useStore();
  const navigate = useNavigate();

  // Shipping details input states
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'crypto'>('card');
  const [errorMsg, setErrorMsg] = useState('');
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  // Guard: If cart is empty on mount, bounce back to cart page
  useEffect(() => {
    if (cart.length === 0 && !placedOrderId) {
      navigate('/cart');
    }
  }, [cart, placedOrderId, navigate]);

  // Autofill some mock criteria if logged in
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        fullName: currentUser.name,
      }));
    }
  }, [currentUser]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Form inputs validation check
    const { fullName, address, city, postalCode, phone } = formData;
    if (!fullName || !address || !city || !postalCode || !phone) {
      setErrorMsg('Please complete all standard shipping address fields to finalize checkout.');
      return;
    }

    // Process checkout context
    const response = await checkout({
      fullName,
      address,
      city,
      postalCode,
      phone,
    });

    if (response.success && response.orderId) {
      setPlacedOrderId(response.orderId);
    } else {
      setErrorMsg(response.error || 'Failed to place your order. Please check your inventory references.');
    }
  };

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shippingThreshold = 150;
  const shippingCost = subtotal >= shippingThreshold ? 0 : 15.0;
  const taxRate = 0.0825;
  const estTax = subtotal * taxRate;
  const cartTotal = subtotal + shippingCost + estTax;

  // On checkout success screen presentation
  if (placedOrderId) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center" id="checkout-success-view">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 bg-emerald-50/50 border border-emerald-100 rounded-3xl p-8 sm:p-12 shadow-sm"
        >
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-emerald-950">Receipt Certified & Placed!</h2>
            <p className="text-slate-600 text-sm">
              Thanks for purchasing with CodeAlpha Store. Your order code validation has completed.
            </p>
          </div>

          {/* Receipt card stats */}
          <div className="bg-white border border-slate-100 p-6 rounded-2xl text-left space-y-3.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Order Identification:</span>
              <span className="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded uppercase">
                {placedOrderId}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Delivery Mode:</span>
              <span className="font-bold text-slate-800">Complimentary Standard</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Simulated Transaction:</span>
              <span className="font-bold text-slate-800 uppercase font-mono">{paymentMethod} Payment</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 pt-4 justify-center">
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-slate-900 border border-slate-900 text-white font-bold rounded-xl text-center text-xs uppercase tracking-wider hover:bg-slate-800 cursor-pointer"
              id="success-view-orders-btn"
            >
              Verify Portal Orders
            </Link>
            <Link
              to="/products"
              className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl text-center text-xs uppercase tracking-wider hover:bg-slate-50 cursor-pointer"
            >
              Continue shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="checkout-view-panel">
      {/* Back button */}
      <Link
        to="/cart"
        className="inline-flex items-center space-x-1.5 text-slate-400 hover:text-slate-800 font-bold text-xs uppercase tracking-wider transition-all mb-8"
      >
        <ArrowLeft className="w-4 h-4 text-slate-400" />
        <span>Back to Shopping Cart</span>
      </Link>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Shipping & Billing details */}
        <div className="lg:col-span-7 space-y-8">
          {/* Shipping fields block */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-sm">
            <h2 className="text-lg font-black text-slate-900 border-b border-slate-200 pb-3 uppercase tracking-tight">
              1. Delivery Address Info
            </h2>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-semibold flex items-center space-x-2">
                <AlertCircle className="w-4.5 h-4.5 text-red-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-4 text-xs font-bold text-slate-700">
              {/* Full name */}
              <div className="space-y-1.5">
                <label className="uppercase tracking-wider">Recipient Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Exact Address */}
              <div className="space-y-1.5">
                <label className="uppercase tracking-wider">Street Address</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street and house number"
                  className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Row: City & Postal */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="e.g. San Francisco"
                    className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">Postal / Zip Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    required
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="94103"
                    className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Phone number */}
              <div className="space-y-1.5">
                <label className="uppercase tracking-wider">Primary Telephone Contact</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 019-2834"
                  className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Payment simulations tabs section */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-sm">
            <h2 className="text-lg font-black text-slate-900 border-b border-slate-200 pb-3 uppercase tracking-tight">
              2. Protected Payment Platform
            </h2>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-3 px-2 border rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'border-blue-500 bg-blue-50/40 text-blue-700'
                    : 'border-slate-150 hover:bg-slate-50 text-slate-500'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Credit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('paypal')}
                className={`py-3 px-2 border rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer transition-all ${
                  paymentMethod === 'paypal'
                    ? 'border-blue-500 bg-blue-50/40 text-blue-700'
                    : 'border-slate-150 hover:bg-slate-50 text-slate-500'
                }`}
              >
                <Landmark className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">PayPal</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('crypto')}
                className={`py-3 px-2 border rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer transition-all ${
                  paymentMethod === 'crypto'
                    ? 'border-blue-500 bg-blue-50/40 text-blue-700'
                    : 'border-slate-150 hover:bg-slate-50 text-slate-500'
                }`}
              >
                <Coins className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Crypto</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3.5 text-xs font-bold text-slate-700">
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="4111 2222 3333 4444"
                      className="w-full pl-4 pr-10 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <CreditCard className="w-4.5 h-4.5 text-slate-400 absolute right-3.5 top-3.5" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="uppercase tracking-wider">Expiration Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM / YY"
                      className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="uppercase tracking-wider">CVV / CVC Check</label>
                    <input
                      type="password"
                      required
                      placeholder="***"
                      className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'paypal' && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3.5 text-xs font-bold text-slate-700">
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">PayPal Registered Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    className="w-full px-4 h-11 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <p className="text-slate-500 font-medium text-[11px] leading-relaxed">
                  Upon clicking "Place Secure Order", you will be redirected to a secure, mock authorization sandbox to authenticate your PayPal transaction.
                </p>
              </div>
            )}

            {paymentMethod === 'crypto' && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3.5 text-xs font-bold text-slate-700">
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">Select Cryptocurrency</label>
                  <select className="w-full px-4 h-11 border border-slate-200 bg-white rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
                    <option value="usdc">USDC (USD Coin) — Ethereum (ERC-20)</option>
                    <option value="usdt">USDT (Tether) — Tron (TRC-20)</option>
                    <option value="btc">BTC (Bitcoin) — Native</option>
                    <option value="eth">ETH (Ethereum) — Native</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">Simulated Merchant Wallet</label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      readOnly
                      value="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
                      className="w-full px-4 h-11 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500 font-mono focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => navigator.clipboard.writeText("0x71C7656EC7ab88b098defB751B7401B5f6d8976F")}
                      className="px-4 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs cursor-pointer transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Explanatory subtitle */}
            <p className="text-slate-400 text-[10px] text-center italic mt-2">
              Note: Transactions are fully simulated. No real currency will be billed.
            </p>
          </div>
        </div>

        {/* Right Column (5 cols): Dynamic receipt summary order verification */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6 shadow-sm">
          <header className="text-slate-800 font-bold text-sm tracking-wide uppercase border-b border-slate-200 pb-3">
            In-Cart Review
          </header>

          {/* Cart items visual listings */}
          <div className="divide-y divide-slate-100/80 max-h-56 overflow-y-auto pr-1 space-y-3.5">
            {cart.map((item) => (
              <div key={item.product.id} className="pt-3 flex justify-between items-center text-xs">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 line-clamp-1">{item.product.name}</h5>
                    <span className="text-[10px] text-slate-500 block font-mono">Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-slate-900 font-mono">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <hr className="border-slate-200" />

          {/* Checkout specs prices */}
          <div className="space-y-3 text-xs font-medium text-slate-600">
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="font-bold text-slate-900 font-mono">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Cost</span>
              <span className="font-bold text-slate-900 font-mono">
                {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Sales Tax (8.25%)</span>
              <span className="font-bold text-slate-900 font-mono">${estTax.toFixed(2)}</span>
            </div>

            <hr className="border-slate-200" />

            <div className="flex justify-between items-end pb-4">
              <span className="text-xs font-black text-slate-800 uppercase">Payment Due</span>
              <span className="text-xl font-black text-slate-950 font-mono">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Checkout Placement Trigger Button */}
          <button
            type="submit"
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-blue-500/15 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            id="place-order-submit-btn"
          >
            <ShieldCheck className="w-4.5 h-4.5" />
            <span>Certify & Place Order</span>
          </button>
        </div>
      </form>
    </div>
  );
};
