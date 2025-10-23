import React from 'react';
import { Scores, Team } from '../types';

interface ScoreboardProps {
  scores: Scores;
  currentPlayer: Team;
  gamePhase: string;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ scores, currentPlayer, gamePhase }) => {
  
  const getTeamClasses = (team: Team) => {
      return `p-4 rounded-lg shadow-lg transition-all duration-300 w-48 text-center ${
        currentPlayer === team && gamePhase === 'aiming'
          ? 'bg-yellow-400 scale-105 border-2 border-yellow-500'
          : 'bg-white/80 backdrop-blur-sm'
      }`;
  }

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center justify-center gap-8 z-20">
      <div className={getTeamClasses('Team A')}>
        <h3 className="text-xl font-bold text-gray-800">Team A</h3>
        <p className="text-5xl font-bold text-blue-600 my-2">{scores['Team A']}</p>
      </div>
      
      <div className="text-4xl font-extrabold text-white/90">VS</div>
      
      <div className={getTeamClasses('Team B')}>
        <h3 className="text-xl font-bold text-gray-800">Team B</h3>
        <p className="text-5xl font-bold text-red-600 my-2">{scores['Team B']}</p>
      </div>
    </div>
  );
};

export default Scoreboard;
