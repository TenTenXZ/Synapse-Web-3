import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
  return (
    <section className="py-section-margin px-container-padding-mobile md:px-container-padding-desktop">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Core Systems</h2>
          <span className="font-label-mono text-label-mono text-outline hidden md:inline-block">ID: MODULES_0x99</span>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative bg-surface-container/30 backdrop-blur-md border border-outline-variant p-6 flex flex-col gap-4 hover:border-primary transition-colors duration-300 rounded-DEFAULT overflow-hidden"
          >
            <div className="w-10 h-10 rounded-DEFAULT bg-surface border border-outline-variant flex items-center justify-center mb-2 group-hover:border-secondary-container transition-colors">
              <span className="material-symbols-outlined text-primary text-sm">monitoring</span>
            </div>
            <div className="font-label-mono text-label-mono text-outline mb-1">01 // ANALYTICS</div>
            <h3 className="font-headline-lg text-2xl font-bold text-primary">Blockchain & Market Analytics</h3>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              High-fidelity data visualization and real-time insights derived from decentralized networks.
            </p>
            <div className="w-full h-[1px] bg-outline-variant mt-4"></div>
          </motion.div>
          
          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative bg-surface-container/30 backdrop-blur-md border border-outline-variant p-6 flex flex-col gap-4 hover:border-primary transition-colors duration-300 rounded-DEFAULT overflow-hidden"
          >
            <div className="w-10 h-10 rounded-DEFAULT bg-surface border border-outline-variant flex items-center justify-center mb-2 group-hover:border-secondary-container transition-colors">
              <span className="material-symbols-outlined text-primary text-sm">verified_user</span>
            </div>
            <div className="font-label-mono text-label-mono text-outline mb-1">02 // SECURITY</div>
            <h3 className="font-headline-lg text-2xl font-bold text-primary">Code Auditor</h3>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              AI-driven smart contract security and optimization, ensuring robust and exploit-resistant logic.
            </p>
            <div className="w-full h-[1px] bg-outline-variant mt-4"></div>
          </motion.div>
          
          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group relative bg-surface-container/30 backdrop-blur-md border border-outline-variant p-6 flex flex-col gap-4 hover:border-primary transition-colors duration-300 rounded-DEFAULT overflow-hidden"
          >
            <div className="w-10 h-10 rounded-DEFAULT bg-surface border border-outline-variant flex items-center justify-center mb-2 group-hover:border-secondary-container transition-colors">
              <span className="material-symbols-outlined text-primary text-sm">candlestick_chart</span>
            </div>
            <div className="font-label-mono text-label-mono text-outline mb-1">03 // TRADING</div>
            <h3 className="font-headline-lg text-2xl font-bold text-primary">Technical Charts</h3>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              Advanced charting tools and predictive indicators designed for the modern algorithmic trader.
            </p>
            <div className="w-full h-[1px] bg-outline-variant mt-4"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;
