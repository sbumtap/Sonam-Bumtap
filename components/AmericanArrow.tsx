import React from 'react';

interface AmericanArrowProps {
  className?: string;
  style?: React.CSSProperties;
  color: string;
}

const AmericanArrow: React.FC<AmericanArrowProps> = ({ className, style, color }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 10"
      className={className}
      style={style}
      aria-label="Archery Arrow"
    >
      <title>Archery Arrow</title>
      {/* Arrowhead */}
      <polygon points="99,5 95,2 95,8" fill="#c0c0c0" />
      <line x1="95" y1="5" x2="100" y2="5" stroke="#c0c0c0" strokeWidth="0.5" />
      
      {/* Shaft */}
      <line x1="0" y1="5" x2="95" y2="5" stroke="#8B4513" strokeWidth="1" />
      
      {/* Fletching (Feathers) */}
      <polygon points="5,2 15,2 12,5 5,5" fill={color} />
      <polygon points="5,8 15,8 12,5 5,5" fill={color} />
      
      <polygon points="18,2 28,2 25,5 18,5" fill={color} />
      <polygon points="18,8 28,8 25,5 18,5" fill={color} />
      
      {/* Nock */}
      <path d="M 0 3 L 0 7 L 2 7 L 2 3 Z" fill="#ffffff" />
    </svg>
  );
};

export default AmericanArrow;
