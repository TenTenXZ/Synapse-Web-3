import React from 'react';
import { motion } from 'framer-motion';

const SolutionsPage = () => {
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
            <span className="material-symbols-outlined text-primary text-sm">widgets</span>
            <span className="font-label-mono text-label-mono text-on-surface-variant">ENTERPRISE_SUITE</span>
          </div>
          <h1 className="font-display-xl text-headline-lg-mobile md:text-display-xl text-primary mb-6">Our Solutions</h1>
          <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">
            Harness the full power of the SynapseWeb3 ecosystem. Discover how our AI-driven tools can secure, analyze, and automate your decentralized workflows.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12 max-w-5xl mx-auto">
          {/* Solution 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center gap-8 bg-surface-container/30 border border-outline-variant rounded-2xl p-8 hover:border-primary/50 transition-colors"
          >
            <div className="md:w-1/3 flex justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center bg-surface border border-outline-variant rounded-full shadow-[0_0_30px_rgba(208,188,255,0.1)]">
                <span className="material-symbols-outlined text-primary text-6xl">verified_user</span>
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-secondary animate-pulse"></span>
              </div>
            </div>
            <div className="md:w-2/3">
              <div className="font-label-mono text-outline mb-2">01 // SECURITY</div>
              <h3 className="font-headline-lg text-2xl font-bold text-primary mb-4">Smart Contract Auditing</h3>
              <p className="font-body-md text-on-surface-variant mb-6">
                Deploy with confidence. Our AI models scan thousands of lines of Solidity and Rust code in seconds, identifying vulnerabilities, reentrancy attacks, and logic flaws before they hit the mainnet.
              </p>
              <button className="px-6 py-2 bg-primary/10 border border-primary text-primary font-button-text text-sm uppercase tracking-widest rounded hover:bg-primary hover:text-background transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Solution 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col md:flex-row-reverse items-center gap-8 bg-surface-container/30 border border-outline-variant rounded-2xl p-8 hover:border-primary/50 transition-colors"
          >
            <div className="md:w-1/3 flex justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center bg-surface border border-outline-variant rounded-full shadow-[0_0_30px_rgba(208,188,255,0.1)]">
                <span className="material-symbols-outlined text-primary text-6xl">monitoring</span>
                <span className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-secondary animate-pulse"></span>
              </div>
            </div>
            <div className="md:w-2/3 md:text-right">
              <div className="font-label-mono text-outline mb-2">02 // DATA</div>
              <h3 className="font-headline-lg text-2xl font-bold text-primary mb-4">Predictive Analytics</h3>
              <p className="font-body-md text-on-surface-variant mb-6">
                Stay ahead of the market. SynapseWeb3 ingests terabytes of on-chain data to provide real-time sentiment analysis, whale tracking, and liquidity predictions across multiple blockchains.
              </p>
              <button className="px-6 py-2 bg-primary/10 border border-primary text-primary font-button-text text-sm uppercase tracking-widest rounded hover:bg-primary hover:text-background transition-colors">
                View Charts
              </button>
            </div>
          </motion.div>

          {/* Solution 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:flex-row items-center gap-8 bg-surface-container/30 border border-outline-variant rounded-2xl p-8 hover:border-primary/50 transition-colors"
          >
            <div className="md:w-1/3 flex justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center bg-surface border border-outline-variant rounded-full shadow-[0_0_30px_rgba(208,188,255,0.1)]">
                <span className="material-symbols-outlined text-primary text-6xl">smart_toy</span>
                <span className="absolute top-1/2 -right-4 w-4 h-4 rounded-full bg-secondary animate-pulse"></span>
              </div>
            </div>
            <div className="md:w-2/3">
              <div className="font-label-mono text-outline mb-2">03 // AUTOMATION</div>
              <h3 className="font-headline-lg text-2xl font-bold text-primary mb-4">Algorithmic Trading Bots</h3>
              <p className="font-body-md text-on-surface-variant mb-6">
                Execute complex DeFi strategies effortlessly. Set up AI-driven agents that automatically balance your portfolio, snipe liquidity pools, and perform arbitrage 24/7 without human intervention.
              </p>
              <button className="px-6 py-2 bg-primary/10 border border-primary text-primary font-button-text text-sm uppercase tracking-widest rounded hover:bg-primary hover:text-background transition-colors">
                Start Automating
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
};

export default SolutionsPage;
