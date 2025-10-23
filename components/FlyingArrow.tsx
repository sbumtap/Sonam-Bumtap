
import React, { useEffect, useState } from 'react';
import { ArrowFlightData } from '../types';
import AmericanArrow from './AmericanArrow';

interface FlyingArrowProps {
  flightData: ArrowFlightData | null;
}

const FlyingArrow: React.FC<FlyingArrowProps> = ({ flightData }) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (flightData && flightData.isVisible) {
      // Set initial position and make it visible
      setPosition({ top: flightData.startY, left: flightData.startX });
      setIsVisible(true);
      
      // Trigger the animation to the end position after a micro-task delay
      // This ensures the CSS transition applies correctly.
      const timer = setTimeout(() => {
        setPosition({ top: flightData.endY, left: flightData.endX });
      }, 50);

      return () => clearTimeout(timer);
    } else {
      // Hide the arrow when flight data is cleared or set to not visible
      setIsVisible(false);
    }
  }, [flightData]);

  if (!flightData || !isVisible) {
    return null;
  }

  return (
    <div
      className="fixed z-50" // Use fixed positioning to be relative to the viewport
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        // This transform correctly centers the arrow on the coordinates and then rotates it.
        transform: `translate(-50%, -50%) rotate(${flightData.rotation}deg)`,
        opacity: isVisible ? 1 : 0,
        transition: 'top 1.5s ease-out, left 1.5s ease-out, opacity 0.5s',
      }}
    >
      <AmericanArrow color={flightData.color} className="w-32 h-auto" />
    </div>
  );
};

export default FlyingArrow;
