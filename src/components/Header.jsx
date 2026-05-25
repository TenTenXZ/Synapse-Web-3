import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="fixed z-50 bg-background/80 backdrop-blur-md full-width top-0 border-b border-outline-variant flex justify-between items-center w-full px-container-padding-mobile md:px-container-padding-desktop h-20 max-w-full mx-auto overflow-hidden">
      <Link to="/" className="flex items-center gap-4">
        <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          hub
        </span>
        <span className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-primary tracking-tighter">
          SynapseWeb3
        </span>
      </Link>
      
      {/* Desktop Navigation */}
      <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center h-full gap-8">
        <Link to="/solutions" className="font-button-text text-button-text uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors h-full flex items-center duration-300">Solutions</Link>
        <Link to="/learn" className="font-button-text text-button-text uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors h-full flex items-center duration-300">Learn</Link>
        <Link to="/community" className="font-button-text text-button-text uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors h-full flex items-center duration-300">Community</Link>
      </nav>
      
      <div className="flex items-center gap-4">
        <Link to="/dapp" className="hidden md:flex items-center justify-center gap-2 px-6 py-3 bg-primary text-background font-button-text text-button-text uppercase tracking-widest rounded-DEFAULT hover:bg-primary-fixed transition-colors border border-primary">
          Launch DApp
        </Link>
        <button className="md:hidden text-on-surface-variant" aria-label="Open mobile menu">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
