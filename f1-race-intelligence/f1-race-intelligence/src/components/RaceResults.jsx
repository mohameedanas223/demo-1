import React from 'react';
import { Zap, Calendar } from 'lucide-react';
import { recentRaces } from '../data/raceData';

const RaceResults = () => {
  return (
    <div className="w-full mt-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1.5 h-6 bg-f1-red rounded-full"></div>
        <h2 className="text-xl font-black text-f1-text tracking-tight">RECENT RESULTS</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentRaces?.map((race, idx) => (
          <div
            key={idx}
            className="glass-card rounded-xl p-5 border border-f1-border hover:border-f1-border-light transition-all duration-300 hover:shadow-lg flex flex-col h-full group"
          >
            {/* Card Header */}
            <div className="flex justify-between items-start mb-4 pb-4 border-b border-f1-border-light">
              <div>
                <h3 className="font-bold text-lg text-f1-text flex items-center gap-2">
                  <span>{race.flag}</span> {race.name}
                </h3>
                <p className="text-sm text-f1-text-secondary">{race.country}</p>
              </div>
              <div className="bg-f1-darker px-2 py-1 rounded text-xs font-bold text-f1-text border border-f1-border-light group-hover:border-f1-red transition-colors">
                R{race.round}
              </div>
            </div>

            {/* Podium Results */}
            <div className="flex-1 space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-f1-gold"></div>
                  <span className="font-bold text-f1-text text-sm">{race.winner}</span>
                </div>
                <span className="text-xs text-f1-text-secondary">{race.winnerTeam}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-f1-silver"></div>
                  <span className="font-semibold text-f1-text text-sm">{race.second}</span>
                </div>
                <span className="text-xs text-f1-text-secondary">{race.secondTeam}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-f1-bronze"></div>
                  <span className="font-semibold text-f1-text text-sm">{race.third}</span>
                </div>
                <span className="text-xs text-f1-text-secondary">{race.thirdTeam}</span>
              </div>
            </div>

            {/* Card Footer */}
            <div className="mt-auto pt-4 border-t border-f1-border-light flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-f1-text-secondary bg-f1-darker p-2 rounded border border-f1-border-light">
                <Zap className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span className="truncate">
                  Fastest: <span className="font-medium text-f1-text">{race.fastestLap}</span> ({race.fastestLapTime})
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-f1-text-muted mt-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{race.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RaceResults;
