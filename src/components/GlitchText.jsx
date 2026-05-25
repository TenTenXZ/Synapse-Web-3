import React, { useState, useEffect } from 'react';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>';

const GlitchText = ({ text, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');
  const [started, setStarted] = useState(false);
  
  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let iteration = 0;
    let interval = null;
    
    interval = setInterval(() => {
      setDisplayText(text.split('').map((letter, index) => {
        // preserve spaces
        if (letter === ' ') return ' ';
        
        if (index < iteration) {
          return text[index];
        }
        return characters[Math.floor(Math.random() * characters.length)];
      }).join(''));
      
      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplayText(text); // ensure exact match at the end
      }
      
      iteration += 1 / 3; // controls the speed of settling
    }, 30);
    
    return () => clearInterval(interval);
  }, [text, started]);

  if (!started) return <span> </span>; // empty space before delay

  return <span>{displayText}</span>;
};

export default GlitchText;
