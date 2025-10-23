import React from 'react';
import { StuckArrow } from '../types';
import AmericanArrow from './AmericanArrow';

interface TargetProps {
  targetSide: 'left' | 'right';
  stuckArrows: StuckArrow[];
}

const Target: React.FC<TargetProps> = ({ targetSide, stuckArrows }) => {
  return (
    <div className="relative w-full h-full">
      <svg
        viewBox="0 0 100 200"
        className="w-full h-full drop-shadow-lg"
        aria-label="Bhutanese archery target"
      >
        {/* Main board */}
        <path d="M10 0 H90 V170 L50 200 L10 170 V0 Z" fill="#f0e6d2" stroke="#6b4a39" strokeWidth="2" />

        {/* Target Rings */}
        <circle cx="50" cy="60" r="35" fill="#f4a2b8" /> {/* Outer pinkish ring */}
        <circle cx="50" cy="60" r="25" fill="#60a5fa" /> {/* Blue ring */}
        <circle cx="50" cy="60" r="15" fill="#ef4444" /> {/* Red center */}
        <circle cx="50" cy="60" r="5" fill="#ffffff" />  {/* White bullseye */}

        {/* Decorative Base */}
        <path d="M15 120 C 30 100, 70 100, 85 120 L 85 165 L 50 190 L 15 165 Z" fill="#fde047" />
        <path d="M20 125 C 35 110, 65 110, 80 125" fill="none" stroke="#ef4444" strokeWidth="3" />
        <path d="M30 140 C 40 130, 60 130, 70 140" fill="none" stroke="#60a5fa" strokeWidth="3" />
      </svg>
      
      {/* Stuck Arrows */}
      {stuckArrows.map((arrow, index) => (
        <div
            key={`${targetSide}-arrow-${index}`}
            className="absolute"
            style={{
                left: `${arrow.x}%`,
                top: `${arrow.y}%`,
            }}
        >
            <AmericanArrow 
              color={arrow.color} 
              className="w-20 h-auto"
              style={{
                transform: `translate(-50%, -50%) rotate(${targetSide === 'left' ? -45 : 135}deg)`
              }}
            />
        </div>
      ))}
    </div>
  );
};

export default Target;
