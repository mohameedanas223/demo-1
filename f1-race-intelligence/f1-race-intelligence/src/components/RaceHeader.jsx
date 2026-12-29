import React from 'react';
import { Trophy, MapPin, Timer, ChevronDown } from 'lucide-react';
import { currentRace } from '../data/raceData';

const RaceHeader = () => {
  const p1 = currentRace.podium.find(p => p.position === 1) || currentRace.podium[0];
  const p2 = currentRace.podium.find(p => p.position === 2) || currentRace.podium[1];
  const p3 = currentRace.podium.find(p => p.position === 3) || currentRace.podium[2];

  return (
    <div className="w-full mb-8">
      {/* Title Section */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-f1-text uppercase">
          F1 Race Intelligence
        </h1>
        <p className="text-f1-text-secondary italic mt-1 text-lg">
          Analyze the race like an engineer.
        </p>
      </div>

      {/* Race Selector Row */}
      <div className="glass-card p-4 rounded-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-f1-border">
        <div className="relative">
          <select className="appearance-none bg-f1-darker border border-f1-border text-f1-text py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:border-f1-red cursor-pointer font-bold w-full md:w-auto">
            <option>2026 Azerbaijan Grand Prix</option>
            <option>2026 Italian Grand Prix</option>
            <option>2026 Dutch Grand Prix</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-f1-text-muted w-5 h-5 pointer-events-none" />
        </div>
        
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-f1-text-secondary">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-f1-text-muted" />
            <span>Circuit: {currentRace.circuit} | {currentRace.country}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Timer className="w-4 h-4 text-f1-text-muted" />
            <span>Laps: {currentRace.totalLaps}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-f1-darker px-3 py-1 rounded-full border border-f1-border">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-f1-text">{currentRace.status}</span>
          </div>
        </div>
      </div>

      {/* Podium Results */}
      <div className="flex flex-col md:flex-row justify-center items-stretch md:items-end gap-4 md:gap-6 pt-4 w-full">
        {/* P2 */}
        <div 
          className="order-2 md:order-1 glass-card p-4 rounded-xl border-t-2 border-t-f1-silver w-full md:flex-1 relative flex flex-col items-center min-h-[140px] justify-end"
          style={{ borderLeft: `4px solid ${p2.color || '#3671C6'}` }}
        >
          <div className="absolute top-0 right-0 bg-f1-darker text-f1-silver font-black px-3 py-1 rounded-bl-lg border-b border-l border-f1-border">
            2ND
          </div>
          <div className="text-center w-full mt-6">
            <h3 className="font-bold text-f1-text text-lg">{p2.driver}</h3>
            <p className="text-f1-text-secondary text-sm">{p2.team}</p>
            <p className="text-f1-text-muted text-xs mt-2 font-mono">{p2.time}</p>
          </div>
        </div>

        {/* P1 */}
        <div 
          className="order-1 md:order-2 glass-card p-5 rounded-xl border-t-4 border-t-f1-gold w-full md:flex-[1.2] relative flex flex-col items-center min-h-[160px] justify-end shadow-lg shadow-f1-gold/10 z-10"
          style={{ borderLeft: `4px solid ${p1.color || '#27F4D2'}` }}
        >
          <div className="absolute -top-6 bg-f1-gold text-f1-darker font-black px-4 py-1 rounded-full flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            1ST
          </div>
          <div className="text-center w-full mt-4">
            <h3 className="font-black text-f1-text text-xl">{p1.driver}</h3>
            <p className="text-f1-text-secondary text-sm">{p1.team}</p>
            <p className="text-f1-gold font-bold text-sm mt-2 font-mono">{p1.time}</p>
          </div>
        </div>

        {/* P3 */}
        <div 
          className="order-3 glass-card p-4 rounded-xl border-t-2 border-t-f1-bronze w-full md:flex-1 relative flex flex-col items-center min-h-[130px] justify-end"
          style={{ borderLeft: `4px solid ${p3.color || '#6692FF'}` }}
        >
          <div className="absolute top-0 right-0 bg-f1-darker text-f1-bronze font-black px-3 py-1 rounded-bl-lg border-b border-l border-f1-border">
            3RD
          </div>
          <div className="text-center w-full mt-6">
            <h3 className="font-bold text-f1-text text-lg">{p3.driver}</h3>
            <p className="text-f1-text-secondary text-sm">{p3.team}</p>
            <p className="text-f1-text-muted text-xs mt-2 font-mono">{p3.time}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaceHeader;
