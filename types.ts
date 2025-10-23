export type Team = 'Team A' | 'Team B';
export type ShootingSide = 'left' | 'right';
export type GamePhase = 'aiming' | 'shooting' | 'walking' | 'gameOver' | 'start';

export interface Scores {
  'Team A': number;
  'Team B': number;
}

export interface StuckArrow {
  targetSide: ShootingSide;
  x: number; // percentage
  y: number; // percentage
  color: string;
}

export type ArrowFlightData = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  rotation: number;
  color: string;
  isVisible: boolean;
};
