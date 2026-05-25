import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest full-width bottom border-t border-outline-variant flex flex-col md:flex-row justify-between items-center py-6 px-container-padding-desktop w-full mt-auto">
      <div className="flex items-center gap-2 mb-4 md:mb-0">
        <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          hub
        </span>
        <span className="font-label-mono text-label-mono font-bold text-primary">
          SynapseWeb3
        </span>
      </div>
      
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-4 md:mb-0">
        <a className="font-label-mono text-label-mono text-on-surface-variant hover:text-primary transition-colors" href="#">Documentation</a>
        <a className="font-label-mono text-label-mono text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
        <a className="font-label-mono text-label-mono text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
        <a className="font-label-mono text-label-mono text-on-surface-variant hover:text-primary transition-colors" href="#">Security Audit</a>
      </div>
      
      <div className="font-label-mono text-label-mono text-on-surface-variant text-center md:text-right">
        © 2024 SYNAPSEWEB3 PROTOCOL. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

export default Footer;
