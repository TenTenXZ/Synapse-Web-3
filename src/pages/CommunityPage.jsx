import React from 'react';
import { motion } from 'framer-motion';
import Counter from '../components/Counter';

const CommunityPage = () => {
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
            <span className="material-symbols-outlined text-primary text-sm">group</span>
            <span className="font-label-mono text-label-mono text-on-surface-variant">NODE_NETWORK</span>
          </div>
          <h1 className="font-display-xl text-headline-lg-mobile md:text-display-xl text-primary mb-6">Join The Network</h1>
          <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">
            Connect with thousands of developers, researchers, and traders building the future of decentralized AI intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Community Card 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group bg-surface-container/30 border border-outline-variant rounded-xl p-8 flex flex-col items-center text-center hover:border-primary transition-colors cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-[#5865F2]/10 border border-[#5865F2]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[#5865F2] text-3xl">forum</span>
            </div>
            <h3 className="font-headline-lg text-2xl font-bold text-primary mb-3">Discord Server</h3>
            <p className="font-body-md text-on-surface-variant text-sm mb-6">
              Join our active developer community. Ask questions, share your projects, and get support from the core team.
            </p>
            <button className="px-6 py-3 bg-surface border border-outline-variant hover:border-[#5865F2] text-primary font-button-text text-xs uppercase tracking-widest rounded transition-colors w-full">
              Join Discord
            </button>
          </motion.div>

          {/* Community Card 2 */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group bg-surface-container/30 border border-outline-variant rounded-xl p-8 flex flex-col items-center text-center hover:border-primary transition-colors cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[#1DA1F2] text-3xl">tag</span>
            </div>
            <h3 className="font-headline-lg text-2xl font-bold text-primary mb-3">Twitter (X)</h3>
            <p className="font-body-md text-on-surface-variant text-sm mb-6">
              Follow us for the latest protocol updates, feature releases, and research papers from our AI lab.
            </p>
            <button className="px-6 py-3 bg-surface border border-outline-variant hover:border-[#1DA1F2] text-primary font-button-text text-xs uppercase tracking-widest rounded transition-colors w-full">
              Follow Us
            </button>
          </motion.div>
        </div>

        {/* Global Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 bg-surface-container border border-outline-variant rounded-xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-around gap-8"
        >
          <div className="text-center">
            <div className="font-display-xl text-3xl text-primary mb-2">
              <Counter end={24.5} decimals={1} suffix="k+" duration={2.5} />
            </div>
            <div className="font-label-mono text-outline text-xs">ACTIVE MEMBERS</div>
          </div>
          <div className="w-full md:w-[1px] h-[1px] md:h-12 bg-outline-variant"></div>
          <div className="text-center">
            <div className="font-display-xl text-3xl text-primary mb-2">
              <Counter end={1200} suffix="+" duration={2} />
            </div>
            <div className="font-label-mono text-outline text-xs">DAPPS BUILT</div>
          </div>
          <div className="w-full md:w-[1px] h-[1px] md:h-12 bg-outline-variant"></div>
          <div className="text-center">
            <div className="font-display-xl text-3xl text-primary mb-2">
              <Counter end={98.9} decimals={1} suffix="%" duration={2.2} />
            </div>
            <div className="font-label-mono text-outline text-xs">MODEL ACCURACY</div>
          </div>
        </motion.div>

      </div>
    </main>
  );
};

export default CommunityPage;
