import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import GlitchText from './GlitchText';

const Hero = () => {
  const splineRef = useRef(null);

  // Hack to remove the Spline watermark from the shadow DOM
  useEffect(() => {
    let checks = 0;
    const interval = setInterval(() => {
      const shadowRoot = splineRef.current?.shadowRoot;
      if (shadowRoot) {
        const logo = shadowRoot.querySelector('#logo');
        if (logo) {
          logo.remove();
          clearInterval(interval);
        }
      }
      checks++;
      if (checks > 50) clearInterval(interval); // Give up after 5 seconds
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-container-padding-mobile md:px-container-padding-desktop border-b border-outline-variant">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
              }
            }
          }}
          className="flex flex-col gap-6 lg:pr-12 relative pointer-events-auto"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="inline-flex items-center gap-2 px-3 py-1 border border-outline-variant rounded-DEFAULT w-fit bg-surface-container/50 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(208,188,255,0.8)] animate-pulse"></span>
            <span className="font-label-mono text-label-mono text-on-surface-variant">SYS_ONLINE_V2.4</span>
          </motion.div>
          
          <h1 className="font-display-xl text-headline-lg-mobile md:text-display-xl text-primary max-w-2xl leading-tight">
            <span className="overflow-hidden inline-block">
              <motion.span variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="inline-block mr-3">Your</motion.span>
            </span>
            <span className="overflow-hidden inline-block">
              <motion.span variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="inline-block mr-3">Gateway</motion.span>
            </span>
            <span className="overflow-hidden inline-block">
              <motion.span variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="inline-block">To</motion.span>
            </span>
            <br />
            <span className="overflow-hidden inline-block">
              <motion.span variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="inline-block mr-3 text-transparent bg-clip-text bg-web3-gradient">Web3</motion.span>
            </span>
            <span className="overflow-hidden inline-block">
              <motion.span variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="inline-block text-transparent bg-clip-text bg-ai-gradient">AI</motion.span>
            </span>
          </h1>
          
          <motion.p variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }} className="font-body-md text-body-md text-on-surface-variant max-w-xl border-l-2 border-outline-variant pl-4">
            Harness the power of decentralized intelligence. Secure, transparent, and autonomous market analytics at your fingertips.
          </motion.p>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="flex flex-wrap items-center gap-4 mt-4">
            <button className="relative group px-8 py-4 bg-primary text-background font-button-text text-button-text uppercase tracking-widest rounded-DEFAULT overflow-hidden hover:bg-primary-fixed transition-colors">
              <span className="relative z-10">Explore Solutions</span>
            </button>
            <button className="px-8 py-4 bg-transparent text-primary border border-outline-variant hover:border-primary font-button-text text-button-text uppercase tracking-widest rounded-DEFAULT transition-colors duration-300">
              View Documentation
            </button>
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 1 } } }} className="mt-8 font-label-mono text-label-mono text-outline flex items-center gap-4">
            <span>&gt; <GlitchText text="INITIALIZING_CORE..." delay={1500} /></span>
            <span className="w-1.5 h-4 bg-primary animate-pulse"></span>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center items-center h-[500px] lg:h-[700px] w-full"
        >
          {/* Glowing background highlight for the model */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] lg:w-[600px] h-[400px] lg:h-[600px] bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="absolute inset-0 w-full h-full z-10 [&>spline-viewer]:w-full [&>spline-viewer]:h-full [&>spline-viewer]:block">
            {/* Using events-target="global" allows global mouse tracking without making it full screen */}
            <spline-viewer ref={splineRef} events-target="global" url="https://prod.spline.design/wzOdr6UlpTbfxdCZ/scene.splinecode"></spline-viewer>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
