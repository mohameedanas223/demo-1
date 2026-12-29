import React from 'react';
import { tyreCompounds, driverStrategies } from '../data/strategyData';

const TOTAL_LAPS = 51;

const TyreStrategy = () => {
  return (
    <div className="glass-card p-4 sm:p-6 flex flex-col gap-6 w-full max-w-full overflow-hidden">
      <div className="flex flex-col border-b border-f1-border-light pb-4">
        <h2 className="text-xl font-bold text-f1-text tracking-wider uppercase border-l-4 border-f1-red pl-3">
          Tyre Strategy
        </h2>
        <span className="text-sm text-f1-text-secondary mt-1 ml-4">Azerbaijan Grand Prix</span>
      </div>

      <div className="w-full max-w-full overflow-x-auto pb-4">
        <div className="min-w-[480px]">
          {driverStrategies.map((entry, idx) => (
            <div key={idx} className="flex items-center gap-4 mb-4">
              <div className="w-32 flex flex-col shrink-0">
                <span className="font-bold text-f1-text uppercase text-sm leading-tight">{entry.driver}</span>
                <span className="text-xs text-f1-text-secondary uppercase tracking-wider">{entry.team}</span>
              </div>

              <div className="flex-1 h-8 bg-f1-darker flex rounded overflow-hidden shadow-inner">
                {entry.stints.map((stint, sIdx) => {
                  const width = `${(stint.laps / TOTAL_LAPS) * 100}%`;
                  const compound = tyreCompounds[stint.compound];
                  const isHard = stint.compound === 'hard';

                  return (
                    <div
                      key={sIdx}
                      style={{
                        width,
                        backgroundColor: compound.color,
                        color: isHard ? '#111' : '#fff',
                      }}
                      className="h-full flex items-center justify-center font-bold font-mono text-sm border-r border-f1-darker last:border-r-0 relative group cursor-default"
                      title={`${compound.name} — Laps ${stint.startLap}–${stint.endLap} (${stint.laps} laps)`}
                    >
                      <span className="z-10 text-xs sm:text-sm">{compound.abbreviation}</span>
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Lap markers */}
          <div className="flex items-center gap-4 mt-2">
            <div className="w-32 shrink-0"></div>
            <div className="flex-1 relative h-6 font-mono text-xs text-f1-text-muted">
              {[1, 10, 20, 30, 40, 51].map((lap) => (
                <div
                  key={lap}
                  className="absolute flex flex-col items-center transform -translate-x-1/2"
                  style={{ left: `${((lap - 0.5) / TOTAL_LAPS) * 100}%` }}
                >
                  <div className="h-2 w-px bg-f1-border mb-1" />
                  <span>{lap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="text-xs text-f1-text-muted italic border-t border-f1-border pt-4">
        Strategy data shown is for demonstration purposes in V1.
      </div>
    </div>
  );
};

export default TyreStrategy;
