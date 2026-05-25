import React from 'react';
import { motion } from 'framer-motion';

const LearnPage = () => {
  return (
    <main className="flex-grow pt-24 pb-20 px-container-padding-mobile md:px-container-padding-desktop min-h-screen bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-outline-variant rounded-DEFAULT w-fit bg-surface-container/50 backdrop-blur-sm mb-6">
            <span className="material-symbols-outlined text-primary text-sm">library_books</span>
            <span className="font-label-mono text-label-mono text-on-surface-variant">KNOWLEDGE_BASE</span>
          </div>
          <h1 className="font-display-xl text-headline-lg-mobile md:text-display-xl text-primary mb-6">Learn & Build</h1>
          <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">
            Explore comprehensive documentation, interactive tutorials, and deep architectural dives into the SynapseWeb3 ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Doc Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group bg-surface-container/30 border border-outline-variant rounded-xl p-8 hover:border-primary transition-colors cursor-pointer"
          >
            <div className="w-12 h-12 rounded-lg bg-surface border border-outline-variant flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-primary">menu_book</span>
            </div>
            <h3 className="font-headline-lg text-xl font-bold text-primary mb-3">Documentation</h3>
            <p className="font-body-md text-on-surface-variant text-sm mb-6">
              Complete reference guides for integrating our AI analysis models into your smart contracts.
            </p>
            <div className="font-label-mono text-primary text-xs flex items-center gap-2 group-hover:gap-3 transition-all">
              START READING <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </motion.div>

          {/* Doc Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group bg-surface-container/30 border border-outline-variant rounded-xl p-8 hover:border-primary transition-colors cursor-pointer"
          >
            <div className="w-12 h-12 rounded-lg bg-surface border border-outline-variant flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-primary">terminal</span>
            </div>
            <h3 className="font-headline-lg text-xl font-bold text-primary mb-3">API Reference</h3>
            <p className="font-body-md text-on-surface-variant text-sm mb-6">
              REST and GraphQL endpoints for querying on-chain predictive data and analytics.
            </p>
            <div className="font-label-mono text-primary text-xs flex items-center gap-2 group-hover:gap-3 transition-all">
              VIEW ENDPOINTS <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </motion.div>

          {/* Doc Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group bg-surface-container/30 border border-outline-variant rounded-xl p-8 hover:border-primary transition-colors cursor-pointer"
          >
            <div className="w-12 h-12 rounded-lg bg-surface border border-outline-variant flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-primary">school</span>
            </div>
            <h3 className="font-headline-lg text-xl font-bold text-primary mb-3">Interactive Tutorials</h3>
            <p className="font-body-md text-on-surface-variant text-sm mb-6">
              Step-by-step guides for building your first Web3 AI dApp from scratch.
            </p>
            <div className="font-label-mono text-primary text-xs flex items-center gap-2 group-hover:gap-3 transition-all">
              START LEARNING <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default LearnPage;
