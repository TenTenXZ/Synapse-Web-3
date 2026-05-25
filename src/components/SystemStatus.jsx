import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const SystemStatus = () => {
  const [latency, setLatency] = useState(12);
  const [nodes, setNodes] = useState(4092);

  // Simulate live data fluctuations
  useEffect(() => {
    const latencyInterval = setInterval(() => {
      // Fluctuate between 11 and 18
      setLatency(Math.floor(Math.random() * (18 - 11 + 1)) + 11);
    }, 2000);

    const nodesInterval = setInterval(() => {
      // Fluctuate between 4080 and 4110
      setNodes(Math.floor(Math.random() * (4110 - 4080 + 1)) + 4080);
    }, 4000);

    return () => {
      clearInterval(latencyInterval);
      clearInterval(nodesInterval);
    };
  }, []);

  return (
    <section className="py-12 px-container-padding-mobile md:px-container-padding-desktop overflow-hidden border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="font-label-mono text-label-mono text-center text-outline flex flex-col gap-3 p-6 rounded-xl bg-surface-container/20 border border-outline-variant/30 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_5px_rgba(208,188,255,1)] animate-pulse"></span>
            <span className="text-secondary">SYSTEM_STATUS: NOMINAL</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-12 mt-2">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-xs">speed</span>
              LATENCY: {latency}ms
            </span>
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-xs">lan</span>
              NODES_ACTIVE: {nodes.toLocaleString()}
            </span>
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-xs">security</span>
              ENCRYPTION: AES-256
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SystemStatus;
