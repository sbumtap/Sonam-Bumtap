

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Team, ShootingSide, GamePhase, Scores, StuckArrow, ArrowFlightData } from './types';
import GhoArcher from './components/GhoArcher';
import Scoreboard from './components/Scoreboard';
import AimingMeter from './components/AimingMeter';
import GameOverModal from './components/GameOverModal';
import Target from './components/Target';
import GhoArcherFemale from './components/GhoArcherFemale';
import FlyingArrow from './components/FlyingArrow';

const WINNING_SCORE = 25;
const HIT_SCORE = 2;
const TEAM_A_COLOR = '#3b82f6'; // Blue
const TEAM_B_COLOR = '#ef4444'; // Red
const BETS = [
    "100 cash",
    "200 cash",
    "a kiss",
    "a tasty lunch treat",
    "a case of lager beer",
    "to sing a song",
    "a round of drinks",
    "to do 20 pushups",
    "bragging rights",
];

const initialState = {
  scores: { 'Team A': 0, 'Team B': 0 },
  currentPlayer: 'Team A' as Team,
  arrowsShot: { 'Team A': 0, 'Team B': 0 },
  shootingFrom: 'left' as ShootingSide,
  gamePhase: 'start' as GamePhase,
  winner: null as Team | null,
  stuckArrows: [] as StuckArrow[],
  message: "Welcome to Bhutanese Archery!",
  meterPosition: 0,
  lastScoringTeam: null as Team | null,
  roundStarter: 'Team A' as Team,
  currentBet: '',
};

const App: React.FC = () => {
  const [scores, setScores] = useState<Scores>(initialState.scores);
  const [currentPlayer, setCurrentPlayer] = useState<Team>(initialState.currentPlayer);
  const [arrowsShot, setArrowsShot] = useState<Scores>(initialState.arrowsShot);
  const [shootingFrom, setShootingFrom] = useState<ShootingSide>(initialState.shootingFrom);
  const [gamePhase, setGamePhase] = useState<GamePhase>(initialState.gamePhase);
  const [winner, setWinner] = useState<Team | null>(initialState.winner);
  const [stuckArrows, setStuckArrows] = useState<StuckArrow[]>(initialState.stuckArrows);
  const [message, setMessage] = useState<string>(initialState.message);
  const [meterPosition, setMeterPosition] = useState(initialState.meterPosition);
  const [lastScoringTeam, setLastScoringTeam] = useState<Team | null>(initialState.lastScoringTeam);
  const [roundStarter, setRoundStarter] = useState<Team>(initialState.roundStarter);
  const [currentBet, setCurrentBet] = useState<string>(initialState.currentBet);
  const [arrowFlightData, setArrowFlightData] = useState<ArrowFlightData | null>(null);

  const meterDirectionRef = useRef(1);
  const meterAnimationRef = useRef<number>();
  const archerA_Ref = useRef<HTMLDivElement>(null);
  const archerB_Ref = useRef<HTMLDivElement>(null);
  const targetLeft_Ref = useRef<HTMLDivElement>(null);
  const targetRight_Ref = useRef<HTMLDivElement>(null);

  // Fix: Memoize selectNewBet with useCallback to give it a stable identity.
  const selectNewBet = useCallback(() => {
      const randomBet = BETS[Math.floor(Math.random() * BETS.length)];
      setCurrentBet(randomBet);
  }, []);

  // Fix: Add `selectNewBet` to the dependency array to avoid a stale closure.
  const resetGame = useCallback(() => {
    setScores(initialState.scores);
    setCurrentPlayer(initialState.currentPlayer);
    setArrowsShot(initialState.arrowsShot);
    setShootingFrom(initialState.shootingFrom);
    setWinner(initialState.winner);
    setStuckArrows(initialState.stuckArrows);
    setMessage("A new game has started! Click Team A's archer to shoot!");
    setMeterPosition(initialState.meterPosition);
    setLastScoringTeam(initialState.lastScoringTeam);
    setRoundStarter(initialState.roundStarter);
    setArrowFlightData(null);
    selectNewBet();
    setGamePhase('aiming');
  }, [selectNewBet]);
  
  const startGame = () => {
      selectNewBet();
      setGamePhase('aiming');
      setMessage("Team A, click your archer to shoot!");
  }

  const handleShoot = () => {
    if (gamePhase !== 'aiming') return;

    const accuracy = 1 - Math.abs(meterPosition - 50) / 50;
    const arrowColor = currentPlayer === 'Team A' ? TEAM_A_COLOR : TEAM_B_COLOR;
    setGamePhase('shooting');
    
    const shooterRef = currentPlayer === 'Team A' ? archerA_Ref : archerB_Ref;
    const targetRef = shootingFrom === 'left' ? targetRight_Ref : targetLeft_Ref;

    if (shooterRef.current && targetRef.current) {
        const shooterRect = shooterRef.current.getBoundingClientRect();
        const targetRect = targetRef.current.getBoundingClientRect();

        const startX = shootingFrom === 'left' ? shooterRect.right - 20 : shooterRect.left + 20;
        const startY = shooterRect.top + shooterRect.height / 2;
        
        const isHit = Math.random() < (accuracy * 0.85);
        
        const endX = targetRect.left + targetRect.width / 2;
        const endY = isHit 
            ? targetRect.top + targetRect.height * (0.3 + Math.random() * 0.4) // Hit somewhere on the target
            : targetRect.bottom + 50; // Miss below the target

        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const rotation = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

        setArrowFlightData({
            startX, startY, endX, endY, rotation, color: arrowColor, isVisible: true,
        });

        setTimeout(() => {
          if (isHit) {
            const opponent = currentPlayer === 'Team A' ? 'Team B' : 'Team A';
            let newScores = { ...scores };
            let hitMessage: string;
    
            if (lastScoringTeam === opponent && newScores[opponent] > 0) {
              newScores[opponent] = Math.max(0, newScores[opponent] - HIT_SCORE);
              hitMessage = `${currentPlayer} scores and nullifies ${opponent}'s point!`;
            } else {
              hitMessage = `${currentPlayer} scores a hit!`;
            }
    
            const newCurrentPlayerScore = newScores[currentPlayer] + HIT_SCORE;
            newScores[currentPlayer] = newCurrentPlayerScore;
    
            setMessage(hitMessage);
            setScores(newScores);
            setLastScoringTeam(currentPlayer);
    
            if (newCurrentPlayerScore >= WINNING_SCORE) {
              setWinner(currentPlayer);
              setGamePhase('gameOver');
            }
    
            const targetSide = shootingFrom === 'left' ? 'right' : 'left';
            setStuckArrows(prev => [
              ...prev,
              {
                targetSide,
                x: 50 + (Math.random() - 0.5) * 40,
                y: 30 + (Math.random() - 0.5) * 40,
                color: arrowColor,
              },
            ]);
    
          } else {
            setMessage("A miss!");
          }
          
          setArrowsShot(prev => ({...prev, [currentPlayer]: prev[currentPlayer] + 1}));
    
          setTimeout(() => {
            setArrowFlightData(prev => prev ? { ...prev, isVisible: false } : null);
          }, 1000);
    
        }, 1500);
    }
  };
  
  // Effect for aiming meter animation
  useEffect(() => {
    const animate = () => {
      setMeterPosition(prev => {
        let newPos = prev + 1.5 * meterDirectionRef.current;
        if (newPos > 100 || newPos < 0) {
          meterDirectionRef.current *= -1;
          newPos = prev + 1.5 * meterDirectionRef.current;
        }
        return newPos;
      });
      meterAnimationRef.current = requestAnimationFrame(animate);
    };

    if (gamePhase === 'aiming') {
      meterAnimationRef.current = requestAnimationFrame(animate);
    } else {
      if(meterAnimationRef.current) cancelAnimationFrame(meterAnimationRef.current);
    }

    return () => {
      if(meterAnimationRef.current) cancelAnimationFrame(meterAnimationRef.current);
    };
  }, [gamePhase]);

  // Effect for turn logic
  useEffect(() => {
    if (gamePhase !== 'shooting' || winner) return;

    const nextTurn = () => {
        if(arrowsShot['Team A'] >= 2 && arrowsShot['Team B'] >= 2) {
            setGamePhase('walking');
            setMessage('Changing ends...');
            return;
        }
        
        const nextPlayer = currentPlayer === 'Team A' ? 'Team B' : 'Team A';
        setCurrentPlayer(nextPlayer);
        setGamePhase('aiming');
        setMessage(`Click ${nextPlayer}'s archer to shoot!`);
    };
    
    const timeoutId = setTimeout(nextTurn, 2500);
    return () => clearTimeout(timeoutId);
  }, [arrowsShot, currentPlayer, gamePhase, winner]);

  // Effect for "walking" phase
  useEffect(() => {
    if (gamePhase === 'walking') {
      const timeoutId = setTimeout(() => {
        const nextStarter = roundStarter === 'Team A' ? 'Team B' : 'Team A';
        setRoundStarter(nextStarter);
        setShootingFrom(prev => prev === 'left' ? 'right' : 'left');
        setArrowsShot({ 'Team A': 0, 'Team B': 0 });
        setCurrentPlayer(nextStarter);
        setStuckArrows([]);
        setLastScoringTeam(null);
        setMessage(`${nextStarter} starts the new round! Click the archer to shoot!`);
        setGamePhase('aiming');
      }, 2000);
      return () => clearTimeout(timeoutId);
    }
  }, [gamePhase, roundStarter]);
  
  const archerPositions = {
    left: { a: 'left-16', b: 'left-28' },
    right: { a: 'right-28', b: 'right-16' },
  }
  
  const PlayerIndicator = () => {
    if (gamePhase !== 'aiming') return null;
    const isTeamA = currentPlayer === 'Team A';
    const basePosition = shootingFrom === 'left' 
      ? (isTeamA ? archerPositions.left.a : archerPositions.left.b)
      : (isTeamA ? archerPositions.right.a : archerPositions.right.b);

    return (
        <div className={`absolute top-1/2 -mt-28 text-4xl text-yellow-400 animate-bounce transition-all duration-1000 ${basePosition}`}>
            ▼
        </div>
    )
  }
  
  if (gamePhase === 'start') {
      return (
          <div className="h-screen w-screen flex flex-col items-center justify-center bg-cover bg-center" style={{backgroundImage: "url('https://i.pinimg.com/originals/a6/8c/97/a68c974cd84c60144817d337f7584144.jpg')"}}>
              <div className="bg-white/70 backdrop-blur-md p-10 rounded-xl text-center shadow-2xl">
                  <h1 className="text-5xl font-extrabold text-gray-800 mb-4">Bhutanese Archery</h1>
                  <p className="text-lg text-gray-600 mb-8">First team to score 25 points wins!</p>
                  <button onClick={startGame} className="bg-green-600 text-white font-bold py-4 px-10 rounded-lg text-xl shadow-lg hover:bg-green-700 transition-transform duration-200 hover:scale-105">
                      Start Game
                  </button>
                    <div className="absolute bottom-4 right-4 text-white text-sm font-semibold">Developed by Sonam Bumtap</div>
              </div>
          </div>
      )
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-green-400">
        <div className="absolute top-0 left-0 w-full h-2/3 bg-gradient-to-b from-blue-400 to-blue-200" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-green-600 to-green-400" />

        <Scoreboard scores={scores} currentPlayer={currentPlayer} gamePhase={gamePhase} />
        
        <div className="absolute top-[80%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white bg-black/40 px-4 py-2 rounded-lg shadow-lg">
          {message}
        </div>

        <div ref={targetLeft_Ref} className="absolute left-8 top-1/2 -translate-y-1/2 w-20 h-40">
            <Target targetSide="left" stuckArrows={stuckArrows.filter(a => a.targetSide === 'left')} />
        </div>
        <div ref={targetRight_Ref} className="absolute right-8 top-1/2 -translate-y-1/2 w-20 h-40">
            <Target targetSide="right" stuckArrows={stuckArrows.filter(a => a.targetSide === 'right')} />
        </div>

        <PlayerIndicator />

        {/* Archers */}
        <div 
          ref={archerA_Ref}
          className={`absolute top-1/2 -translate-y-1/2 h-40 w-20 transition-all duration-1000 ${archerPositions[shootingFrom].a} ${currentPlayer === 'Team A' && gamePhase === 'aiming' ? 'cursor-pointer' : 'cursor-default'}`}
          onClick={() => currentPlayer === 'Team A' && handleShoot()}
          aria-label="Team A Archer"
        >
          <GhoArcher dressColor={TEAM_A_COLOR} isFlipped={shootingFrom === 'right'} className={`h-full w-full`} />
          <div className="absolute -bottom-2 w-full text-center text-white font-bold text-sm bg-blue-600/80 rounded-full">Team A</div>
        </div>
        <div 
          ref={archerB_Ref}
          className={`absolute top-1/2 -translate-y-1/2 h-40 w-20 transition-all duration-1000 ${archerPositions[shootingFrom].b} ${currentPlayer === 'Team B' && gamePhase === 'aiming' ? 'cursor-pointer' : 'cursor-default'}`}
          onClick={() => currentPlayer === 'Team B' && handleShoot()}
          aria-label="Team B Archer"
        >
          <GhoArcherFemale dressColor={TEAM_B_COLOR} isFlipped={shootingFrom === 'right'} className={`h-full w-full`} />
          <div className="absolute -bottom-2 w-full text-center text-white font-bold text-sm bg-red-600/80 rounded-full">Team B</div>
        </div>
        
        <div className="absolute bottom-4 right-4 text-white text-sm font-semibold">Developed by Sonam Bumtap</div>

        <FlyingArrow flightData={arrowFlightData} />

        {gamePhase === 'aiming' && <AimingMeter position={meterPosition} />}
        <GameOverModal winner={winner} onReset={resetGame} bet={currentBet} />
    </div>
  );
};

export default App;