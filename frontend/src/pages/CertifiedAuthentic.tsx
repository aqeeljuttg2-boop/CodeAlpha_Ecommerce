import React from 'react';
import { Award, CheckCircle, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

export const CertifiedAuthentic: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-10" id="certified-authentic-view">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4 text-center"
      >
        <div className="w-12 h-12 bg-blue-500/10 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <Award className="w-6 h-6" />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Certified Authentic</h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          Every hardware peripheral and apparel item in our catalog undergoes rigorous validation to guarantee authentic specifications.
        </p>
        <span className="text-slate-400 text-xs block font-medium">Verification Stamp: CodeAlpha Verified</span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3.5 text-center"
        >
          <div className="w-10 h-10 bg-emerald-500/10 text-emerald-600 rounded-xl flex items-center justify-center mx-auto">
            <CheckCircle className="w-5.5 h-5.5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Manufacturer Sourced</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            All microchips, keycaps, and sensor modules are obtained directly from licensed brand depots, bypassing third-party supply lines.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3.5 text-center"
        >
          <div className="w-10 h-10 bg-blue-500/10 text-blue-600 rounded-xl flex items-center justify-center mx-auto">
            <Cpu className="w-5.5 h-5.5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Spec-Tested Assets</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            Before listing, item models undergo structural quality checking, frequency range evaluations, and material weight validation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3.5 text-center"
        >
          <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-xl flex items-center justify-center mx-auto">
            <ShieldAlert className="w-5.5 h-5.5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Escrow Warranted</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            Purchases include a simulated cryptographic warranty receipt, certifying that item serial keys are fully authentic.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-slate-900 border border-slate-800 text-slate-300 rounded-2xl p-6 sm:p-10 text-center space-y-4 shadow-md"
      >
        <h2 className="text-white font-bold text-lg">Hardware Verification Protocol</h2>
        <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          Our verified standard integrates cryptographic ledger hashing for high-ticket electronics (like laptops and mechanical keyboards). Upon parcel processing, a certified digital token is dispatched to verify manufacture parameters.
        </p>
        <span className="inline-block px-4 py-1.5 bg-blue-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow shadow-blue-500/20">
          Secured by CodeAlpha Audit
        </span>
      </motion.div>
    </div>
  );
};
