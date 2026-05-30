import React from 'react';
import { Shield, Eye, Lock, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-10" id="privacy-policy-view">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4 text-center"
      >
        <div className="w-12 h-12 bg-blue-500/10 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <Shield className="w-6 h-6" />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Privacy Policy</h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          Your privacy, security, and authorization integrity are our absolute highest priority. Review how we protect and process your user data credentials.
        </p>
        <span className="text-slate-400 text-xs block font-medium">Last updated: May 27, 2026</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8 shadow-sm text-slate-700 leading-relaxed text-sm"
      >
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Eye className="w-5 h-5 text-blue-500 shrink-0" />
            <span>1. Information Collection and Scoping</span>
          </h2>
          <p>
            We collect personal identity indicators necessary to fulfill e-commerce transactions, including your full name, shipping coordinates, telephone contact details, and account email. This collection processes strictly to secure authentic parcel delivery metrics.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Lock className="w-5 h-5 text-blue-500 shrink-0" />
            <span>2. Data Integrity and Payment Escrow</span>
          </h2>
          <p>
            All payment details processed through our checkout endpoints are fully encrypted. We maintain dual-layer data masking. Transaction credentials are used only to validate catalog purchases and are never stored in plain-text arrays inside Mongoose schemas.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <RefreshCw className="w-5 h-5 text-blue-500 shrink-0" />
            <span>3. Cookies and Browser Session Storage</span>
          </h2>
          <p>
            We utilize persistent local storage identifiers (such as session tokens) to maintain cart inventories, authenticate dashboard sessions, and remember your interface settings. No tracker tracking metrics are sold to external advertising clusters.
          </p>
        </section>

        <footer className="border-t border-slate-100 pt-6 mt-6 text-xs text-slate-400 text-center">
          For further inquiries regarding details processing, contact our certified customer support at support@codealpha.com.
        </footer>
      </motion.div>
    </div>
  );
};
