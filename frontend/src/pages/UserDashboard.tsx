import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Key, ChevronRight, Package, Calendar, MapPin, DollarSign, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export const UserDashboard: React.FC = () => {
  const { currentUser, orders, logout } = useStore();

  // Guard: If not logged in, prompt user to log in
  if (!currentUser) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200 rounded-xl p-10 space-y-6 shadow-sm"
        >
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
            <Key className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">Authenticate session</h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Please sign in to CodeAlpha to trace your purchase orders history and settings.
            </p>
          </div>

          <Link
            to="/login"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all text-sm cursor-pointer"
            id="dashboard-login-now-btn"
          >
            <span>Log In Now</span>
            <ChevronRight className="w-4.5 h-4.5" />
          </Link>
        </motion.div>
      </div>
    );
  }

  // Get order statuses decoration
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Shipped':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'Processing':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10" id="user-dashboard-view">
      {/* Top Banner Profile Summary */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4 text-center md:text-left flex-col md:flex-row space-y-3 md:space-y-0">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl font-bold font-mono">
            {currentUser.name[0]}
          </div>
          <div>
            <div className="flex items-center space-x-2 justify-center md:justify-start">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">{currentUser.name}</h2>
              <span className="text-[9px] font-bold uppercase tracking-widest bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded-full">
                {currentUser.role} Account
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">{currentUser.email}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
          id="dashboard-logout-btn"
        >
          Sign Out Segment
        </button>
      </section>

      {/* Orders Grid/Histories */}
      <section className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Your Order History</h3>
            <p className="text-slate-500 text-xs mt-0.5">Track verification delivery steps on your placed orders.</p>
          </div>
          <Link
            to="/products"
            className="px-3.5 py-1.5 border border-slate-200 hover:border-slate-300 rounded-lg text-slate-700 text-xs font-bold transition-colors"
          >
            Continue shopping
          </Link>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-6" id="dashboard-orders-list">
            {orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Header Summary receipt bar */}
                <div className="bg-slate-50 border-b border-slate-100/80 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-xs font-medium text-slate-500">
                    <div>
                      <span className="block font-bold text-slate-700 uppercase tracking-widest text-[9px] mb-0.5">Order Code</span>
                      <span className="font-mono text-slate-800 font-bold bg-slate-200/60 px-1.5 py-0.5 rounded uppercase">
                        {order.id}
                      </span>
                    </div>
                    <div>
                      <span className="block font-bold text-slate-700 uppercase tracking-widest text-[9px] mb-0.5">Placed on</span>
                      <span className="text-slate-800 font-bold flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{order.date}</span>
                      </span>
                    </div>
                    <div>
                      <span className="block font-bold text-slate-700 uppercase tracking-widest text-[9px] mb-0.5">Final Total</span>
                      <span className="text-slate-950 font-extrabold font-mono text-sm leading-none">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="block font-bold text-slate-700 uppercase tracking-widest text-[9px] mb-0.5">Delivery Status</span>
                      <span className={`px-2.5 py-0.5 border text-[10px] font-bold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex md:items-center text-xs">
                    <span className="text-slate-400 font-medium">Auto-verification</span>
                  </div>
                </div>

                {/* Body items lists */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Column 1 & 2: Items list */}
                  <div className="md:col-span-2 divide-y divide-slate-200 max-h-40 overflow-y-auto">
                    {order.items.map((item, index) => (
                      <div key={index} className="py-2.5 flex items-center space-x-3 text-xs justify-between first:pt-0 last:pb-0">
                        <div className="flex items-center space-x-3 min-w-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-lg bg-slate-50"
                          />
                          <div className="min-w-0">
                            <h5 className="font-bold text-slate-800 truncate">{item.product.name}</h5>
                            <span className="text-[10px] text-slate-400 font-medium">Quantity: {item.quantity}</span>
                          </div>
                        </div>
                        <span className="font-mono text-slate-700 font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Column 3: Recipient summary */}
                  <div className="border-t md:border-t-0 md:border-l border-slate-200 pt-5 md:pt-0 md:pl-6 text-xs space-y-2">
                    <h5 className="font-bold text-slate-800 uppercase tracking-wider text-[9px]">Delivery Address</h5>
                    <div className="text-slate-500 space-y-1">
                      <span className="font-bold text-slate-700 block">{order.shippingAddress.fullName}</span>
                      <span className="block leading-relaxed">{order.shippingAddress.address}</span>
                      <span className="block">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</span>
                      <span className="block pt-1 text-slate-400 flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Phone: {order.shippingAddress.phone}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 border border-dashed border-slate-200 rounded-3xl py-16 px-4 text-center" id="empty-dashboard-orders">
            <div className="max-w-md mx-auto space-y-4">
              <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-5.5 h-5.5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base">No orders registered</h4>
                <p className="text-slate-500 text-xs mt-1">
                  You haven't placed any commercial orders yet. Once checked out, orders show here in real time!
                </p>
              </div>
              <Link
                to="/products"
                className="inline-flex px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all"
              >
                Assemble Your First Cart
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
