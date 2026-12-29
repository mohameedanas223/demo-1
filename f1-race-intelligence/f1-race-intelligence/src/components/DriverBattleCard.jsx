import React from 'react';
import { Swords } from 'lucide-react';
import { driverBattleData } from '../data/driverData';

const statLabels = {
  qualifyingPace: 'Qualifying Pace',
  racePace: 'Race Pace',
  tyreManagement: 'Tyre Management',
  overtaking: 'Overtaking',
  consistency: 'Consistency',
  energyManagement: 'Energy Management',
};

const DriverBattleCard = () => {
  const { driver1, driver2 } = driverBattleData;
  const statKeys = Object.keys(statLabels);

  return (
    <div className="glass-card p-4 sm:p-6 flex flex-col gap-6 w-full max-w-full overflow-hidden">
      <div className="flex justify-between items-center border-b border-f1-border-light pb-4">
        <h2 className="text-xl font-bold text-f1-text tracking-wider uppercase border-l-4 border-f1-red pl-3 flex items-center gap-2">
          <Swords className="w-5 h-5 text-f1-red" />
          Driver Battle
        </h2>
        <span className="text-xs font-mono px-2 py-1 bg-f1-red text-white rounded">DEMO DATA</span>
      </div>

      {/* Driver Headers */}
      <div className="flex flex-col sm:flex-row justify-between items-center px-2 sm:px-4 gap-4">
        <div className="flex flex-col items-center gap-2 sm:w-1/3">
          <span className="text-xs sm:text-sm text-f1-text-secondary uppercase tracking-widest">{driver1.team}</span>
          <span className="text-xl sm:text-3xl font-black text-f1-text uppercase tracking-tight text-center">{driver1.name}</span>
          <div className="px-4 py-1 rounded font-black text-xl" style={{ backgroundColor: driver1.color, color: '#fff' }}>
            {driver1.number}
          </div>
        </div>

        <div className="flex justify-center">
          <span className="text-3xl sm:text-4xl font-black text-f1-red italic">VS</span>
        </div>

        <div className="flex flex-col items-center gap-2 sm:w-1/3">
          <span className="text-xs sm:text-sm text-f1-text-secondary uppercase tracking-widest">{driver2.team}</span>
          <span className="text-xl sm:text-3xl font-black text-f1-text uppercase tracking-tight text-center">{driver2.name}</span>
          <div className="px-4 py-1 rounded font-black text-xl" style={{ backgroundColor: driver2.color, color: '#fff' }}>
            {driver2.number}
          </div>
        </div>
      </div>

      {/* Comparison Bars */}
      <div className="flex flex-col gap-4 mt-4">
        {statKeys.map((key) => {
          const d1Value = driver1.stats[key];
          const d2Value = driver2.stats[key];

          return (
            <div key={key} className="flex flex-col gap-1">
              <div className="text-center text-xs text-f1-text-secondary uppercase tracking-wider mb-1">
                {statLabels[key]}
              </div>
              <div className="flex justify-center items-center w-full gap-2 sm:gap-4">
                {/* Driver 1 bar (right-aligned, extends left) */}
                <div className="flex-1 flex justify-end items-center gap-2">
                  <span className="font-mono text-sm text-f1-text min-w-[28px] text-right">{d1Value}</span>
                  <div className="h-5 bg-f1-darker w-full max-w-[220px] flex justify-end rounded-l overflow-hidden">
                    <div
                      className="h-full rounded-l transition-all duration-500"
                      style={{
                        width: `${d1Value}%`,
                        backgroundColor: driver1.color,
                        opacity: d1Value >= d2Value ? 1 : 0.5,
                        boxShadow: d1Value > d2Value ? `0 0 12px ${driver1.color}60` : 'none',
                      }}
                    />
                  </div>
                </div>

                <div className="w-px h-6 bg-f1-border-light flex-shrink-0" />

                {/* Driver 2 bar (left-aligned, extends right) */}
                <div className="flex-1 flex justify-start items-center gap-2">
                  <div className="h-5 bg-f1-darker w-full max-w-[220px] rounded-r overflow-hidden">
                    <div
                      className="h-full rounded-r transition-all duration-500"
                      style={{
                        width: `${d2Value}%`,
                        backgroundColor: driver2.color,
                        opacity: d2Value >= d1Value ? 1 : 0.5,
                        boxShadow: d2Value > d1Value ? `0 0 12px ${driver2.color}60` : 'none',
                      }}
                    />
                  </div>
                  <span className="font-mono text-sm text-f1-text min-w-[28px]">{d2Value}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 text-center text-xs text-f1-text-muted italic border-t border-f1-border pt-4">
        Performance ratings are simulated demo data for V1.
      </div>
    </div>
  );
};

export default DriverBattleCard;
