
import React from 'react';
import { Team } from '../types';

interface GameOverModalProps {
  winner: Team | null;
  onReset: () => void;
  bet: string;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ winner, onReset, bet }) => {
  if (!winner) return null;

  const loser = winner === 'Team A' ? 'Team B' : 'Team A';
  const winnerColor = winner === 'Team A' ? 'text-blue-600' : 'text-red-600';
  const loserColor = loser === 'Team A' ? 'text-blue-600' : 'text-red-600';

  const isPunishment = bet.startsWith('to ');
  const betText = isPunishment ? bet.substring(3) : bet; // remove "to "
  const verb = isPunishment ? 'has to' : 'owes the winner';


  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 text-center animate-fade-in-up w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-600 mb-2">Game Over!</h2>
        <p className="text-4xl font-extrabold mb-4">
          <span className={winnerColor}>
            {winner}
          </span> wins!
        </p>
        <div className="text-lg text-gray-700 mb-6 border-t border-b py-4">
          <span className="text-gray-500 text-sm uppercase font-semibold">The Bet Was...</span><br/>
          <span className={`font-bold ${loserColor}`}>{loser}</span> {verb} <br/> <span className="font-bold text-green-600 text-2xl animate-pulse">{betText}</span>!
        </div>
        <button
          onClick={onReset}
          className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-600 transition-transform duration-200 hover:scale-105"
        >
          Play Again
        </button>
      </div>
      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.9; }
            50% { transform: scale(1.05); opacity: 1; }
        }
        .animate-pulse { animation: pulse 1.5s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default GameOverModal;
