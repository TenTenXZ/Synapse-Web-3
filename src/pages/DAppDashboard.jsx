import React, { useState } from 'react';
import { motion } from 'framer-motion';

const DAppDashboard = () => {
  const [walletConnected, setWalletConnected] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Web3 AI Initialized. Ready to analyze smart contracts or query on-chain data. How can I assist you today?' }
  ]);

  const handleConnectWallet = () => {
    // Mock wallet connection
    setWalletConnected(true);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: chatInput }]);
    
    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: 'Analyzing request... Processing on-chain logic to verify optimal pathways.' }]);
    }, 1000);
    
    setChatInput('');
  };

  return (
    <main className="flex-grow pt-24 pb-12 px-4 md:px-8 bg-surface-container-lowest min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 h-[80vh]">
        
        {/* Sidebar / Left Column */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-3 flex flex-col gap-6"
        >
          {/* Wallet Status Card */}
          <div className="bg-surface-container/30 border border-outline-variant rounded-xl p-6 backdrop-blur-sm">
            <h3 className="font-label-mono text-outline text-sm mb-4">WALLET STATUS</h3>
            {walletConnected ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-secondary">
                  <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(208,188,255,0.8)] animate-pulse"></span>
                  <span className="font-bold text-sm">Connected</span>
                </div>
                <div className="font-label-mono text-primary text-xs bg-surface p-2 rounded border border-outline-variant mt-2 truncate">
                  0x71C...976F
                </div>
              </div>
            ) : (
              <button 
                onClick={handleConnectWallet}
                className="w-full py-3 bg-primary text-background font-button-text text-sm uppercase tracking-widest rounded hover:bg-primary-fixed transition-colors"
              >
                Connect Wallet
              </button>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-surface-container/30 border border-outline-variant rounded-xl p-6 backdrop-blur-sm flex-grow">
            <h3 className="font-label-mono text-outline text-sm mb-4">QUICK ACTIONS</h3>
            <ul className="flex flex-col gap-2 font-label-mono text-xs">
              <li className="flex items-center gap-3 p-3 bg-surface hover:bg-surface-container border border-outline-variant hover:border-primary/50 rounded cursor-pointer transition-colors text-primary">
                <span className="material-symbols-outlined text-sm">code</span>
                Audit Contract
              </li>
              <li className="flex items-center gap-3 p-3 bg-surface hover:bg-surface-container border border-outline-variant hover:border-primary/50 rounded cursor-pointer transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">swap_horiz</span>
                Cross-chain Swap
              </li>
              <li className="flex items-center gap-3 p-3 bg-surface hover:bg-surface-container border border-outline-variant hover:border-primary/50 rounded cursor-pointer transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">monitoring</span>
                Market Trends
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Main Content / Chat Interface */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-9 bg-surface-container/30 border border-outline-variant rounded-xl backdrop-blur-sm flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 border-b border-outline-variant bg-surface-container/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">smart_toy</span>
              <span className="font-bold text-primary">Web3 AI Terminal</span>
            </div>
            <span className="font-label-mono text-xs text-outline bg-surface px-2 py-1 rounded border border-outline-variant">
              MODEL: SYNAPSE-V2
            </span>
          </div>

          {/* Chat Messages */}
          <div className="flex-grow p-6 overflow-y-auto flex flex-col gap-6">
            {messages.map((msg, index) => (
              <div key={index} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-secondary text-background' : 'bg-primary text-background'}`}>
                  <span className="material-symbols-outlined text-sm">
                    {msg.role === 'user' ? 'person' : 'smart_toy'}
                  </span>
                </div>
                <div className={`p-4 rounded-xl max-w-[80%] ${msg.role === 'user' ? 'bg-secondary/10 border border-secondary/30 text-on-surface' : 'bg-surface border border-outline-variant text-on-surface-variant font-body-md'}`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-outline-variant bg-surface-container/50">
            <form onSubmit={handleSendMessage} className="relative flex items-center">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={walletConnected ? "Enter a smart contract address or ask a question..." : "Please connect wallet to interact with AI..."}
                disabled={!walletConnected}
                className="w-full bg-surface border border-outline-variant rounded-lg py-4 pl-4 pr-14 text-on-surface font-body-md focus:outline-none focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button 
                type="submit"
                disabled={!walletConnected || !chatInput.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-primary text-background rounded-md hover:bg-primary-fixed transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </main>
  );
};

export default DAppDashboard;
