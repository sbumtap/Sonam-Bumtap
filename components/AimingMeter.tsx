import React from 'react';

interface AimingMeterProps {
  position: number;
}

const AimingMeter: React.FC<AimingMeterProps> = ({ position }) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-30">
      <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-2xl">
        <h3 className="text-center font-bold text-gray-700 mb-2">Aim Your Shot</h3>
        <p className="text-center text-sm text-gray-600 mb-2">Click the highlighted archer to shoot!</p>
        <div className="relative h-6 w-full bg-gray-300 rounded-full overflow-hidden">
          {/* Sweet spot */}
          <div className="absolute top-0 h-full bg-green-500/50" style={{ left: '40%', width: '20%' }} />
          <div className="absolute top-0 h-full bg-yellow-500/50" style={{ left: '25%', width: '15%' }} />
          <div className="absolute top-0 h-full bg-yellow-500/50" style={{ left: '60%', width: '15%' }} />
          {/* Indicator */}
          <div
            className="absolute top-0 h-full w-1 bg-red-600"
            style={{ left: `${position}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default AimingMeter;
