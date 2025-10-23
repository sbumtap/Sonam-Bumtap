
import React from 'react';

interface GhoArcherProps {
  className?: string;
  isFlipped?: boolean;
  dressColor?: string;
}

const GhoArcher: React.FC<GhoArcherProps> = ({ className, isFlipped = false, dressColor = '#8c3b3b' }) => {
  const transform = isFlipped ? 'scale(-1, 1)' : '';
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 200" 
      className={className}
      style={{ transform }}
    >
      <title>Archer in Gho</title>
      {/* Head */}
      <circle cx="50" cy="25" r="15" fill="#f0c2a2"/>
      {/* Hair */}
      <path d="M 35,25 a 15,15 0 0,1 30,0 v -5 a 15,15 0 0,0 -30,0 z" fill="#333"/>
      {/* Body/Gho */}
      <path d="M 50,40 L 70,50 L 80,150 L 20,150 L 30,50 L 50,40 Z" fill={dressColor}/>
      {/* Gho Sleeves */}
      <rect x="65" y="50" width="30" height="20" fill="white" transform="rotate(20, 70, 50)"/>
      <rect x="5" y="50" width="30" height="20" fill="white" transform="rotate(-20, 30, 50)"/>
      {/* Kera (Belt) */}
      <rect x="25" y="90" width="50" height="8" fill="#facc15"/>
      {/* Legs/Boots */}
      <rect x="30" y="150" width="15" height="40" fill="#222"/>
      <rect x="55" y="150" width="15" height="40" fill="#222"/>
      {/* Bow */}
      <path d="M 80 10 C 20 50, 20 150, 80 190" stroke="#5c3a21" strokeWidth="5" fill="none" />
      {/* Arrow - conceptual */}
      <line x1="80" y1="100" x2="20" y2="100" stroke="#78553a" strokeWidth="2" />
    </svg>
  );
};

export default GhoArcher;
