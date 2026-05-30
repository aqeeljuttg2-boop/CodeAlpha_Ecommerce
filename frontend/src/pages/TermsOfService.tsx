import React from 'react';
import { FileText, Award, AlertTriangle, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const TermsOfService: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-10" id="terms-of-service-view">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4 text-center"
      >
        <div className="w-12 h-12 bg-blue-500/10 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <FileText className="w-6 h-6" />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Terms of Service</h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          Please review the regulations, conditions, and escrow provisions governing all purchases and catalog operations at CodeAlpha.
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
            <Award className="w-5 h-5 text-blue-500 shrink-0" />
            <span>1. Catalog Accounts and Authentication</span>
          </h2>
          <p>
            Users registering an account on our store front are responsible for safeguarding their login credentials and auth tokens. Any transactions placed under your profile will be registered as authorized catalog purchases.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-blue-500 shrink-0" />
            <span>2. Purchasing and Simulated Currency</span>
          </h2>
          <p>
            While items display real-world pricing and process through checkout, all transaction payments are simulated. No actual credit card billing or crypto network transfers will be executed. All completed checkout receipts are simulated mock entries.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <HelpCircle className="w-5 h-5 text-blue-500 shrink-0" />
            <span>3. Limitation of Liability and Escrow Policy</span>
          </h2>
          <p>
            CodeAlpha distributes items strictly "as-is". We present elite responsive designs. Any shipping guarantees, standard product claims, and stock indications are mock evaluations and hold no liability limits on actual physical assets.
          </p>
        </section>

        <footer className="border-t border-slate-100 pt-6 mt-6 text-xs text-slate-400 text-center">
          Purchasing catalog items constitutes full acceptance of these simulated system terms.
        </footer>
      </motion.div>
    </div>
  );
};
