
import React from 'react';

interface GhoArcherFemaleProps {
  className?: string;
  isFlipped?: boolean;
  dressColor?: string;
}

const GhoArcherFemale: React.FC<GhoArcherFemaleProps> = ({ className, isFlipped = false, dressColor = '#ef4444' }) => {
  const transform = isFlipped ? 'scale(-1, 1)' : '';
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 200" 
      className={className}
      style={{ transform }}
    >
      <title>Female Archer in Kira</title>
      {/* Head */}
      <circle cx="50" cy="25" r="15" fill="#f0c2a2"/>
      {/* Long Hair */}
      <path d="M 35,25 a 15,15 0 0,1 30,0 v -5 a 15,15 0 0,0 -30,0 z" fill="#333"/>
      <path d="M 60,25 C 65,35 65,45 60,55 L 55,55 C 60,45 60,35 55,25 Z" fill="#333" />
      
      {/* Body */}
      {/* Kira (main dress) */}
      <rect x="25" y="40" width="50" height="120" fill="#a855f7" />
      {/* Tego (jacket) */}
      <path d="M 50,40 L 70,50 L 75,90 L 25,90 L 30,50 L 50,40 Z" fill={dressColor}/>
      {/* Wonju Sleeves (blouse) */}
      <rect x="65" y="50" width="30" height="20" fill="white" transform="rotate(20, 70, 50)"/>
      <rect x="5" y="50" width="30" height="20" fill="white" transform="rotate(-20, 30, 50)"/>
      {/* Koma (Belt) */}
      <rect x="25" y="85" width="50" height="8" fill="#facc15"/>

      {/* Feet/Shoes */}
      <rect x="30" y="160" width="15" height="10" fill="#222"/>
      <rect x="55" y="160" width="15" height="10" fill="#222"/>

      {/* Bow & Arrow */}
      <path d="M 80 10 C 20 50, 20 150, 80 190" stroke="#5c3a21" strokeWidth="5" fill="none" />
      <line x1="80" y1="100" x2="20" y2="100" stroke="#78553a" strokeWidth="2" />
    </svg>
  );
};

export default GhoArcherFemale;
