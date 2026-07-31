import React from 'react';

const Logo = ({ className = "" }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 200 200" 
      className={className} 
      style={{ width: '100%', height: '100%' }}
    >
      {/* Background (Optional, using transparent here) */}
      
      {/* Diamond Shape */}
      <path 
        d="M60 40 L140 40 L160 80 L100 130 L40 80 Z" 
        fill="#FF0000" 
      />
      <path 
        d="M60 40 L80 80 L40 80 Z" 
        fill="#E60000" 
      />
      <path 
        d="M80 80 L100 130 L40 80 Z" 
        fill="#CC0000" 
      />
      <path 
        d="M80 80 L120 80 L100 130 Z" 
        fill="#FF3333" 
      />
      <path 
        d="M120 80 L160 80 L100 130 Z" 
        fill="#CC0000" 
      />
      <path 
        d="M140 40 L120 80 L160 80 Z" 
        fill="#E60000" 
      />
      <path 
        d="M60 40 L100 40 L80 80 Z" 
        fill="#FF4D4D" 
      />
      <path 
        d="M100 40 L140 40 L120 80 Z" 
        fill="#FF4D4D" 
      />
      <path 
        d="M80 80 L100 40 L120 80 Z" 
        fill="#FF6666" 
      />

      {/* Ring / Circle */}
      <circle 
        cx="100" 
        cy="120" 
        r="70" 
        fill="none" 
        stroke="#FF0000" 
        strokeWidth="12" 
      />

      {/* Stylized RJ */}
      <text 
        x="100" 
        y="150" 
        fontFamily="Georgia, serif" 
        fontWeight="bold" 
        fontSize="60" 
        fill="#FF0000" 
        textAnchor="middle"
      >
        RJ
      </text>
    </svg>
  );
};

export default Logo;
