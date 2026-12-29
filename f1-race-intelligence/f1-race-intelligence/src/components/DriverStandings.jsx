import React from 'react';
import { Trophy } from 'lucide-react';
import { driverStandings } from '../data/driverData';

const getPositionColor = (pos) => {
  if (pos === 1) return 'text-f1-gold font-extrabold';
  if (pos === 2) return 'text-f1-silver font-extrabold';
  if (pos === 3) return 'text-f1-bronze font-extrabold';
  return 'text-f1-text-muted font-bold';
};

const DriverStandings = () => {
  const top10 = driverStandings?.slice(0, 10) || [];

  return (
    <div className="w-full glass-card rounded-xl border border-f1-border overflow-hidden">
      {/* Card Header */}
      <div className="p-4 sm:p-5 border-b border-f1-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-6 bg-f1-red rounded-full"></div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-f1-text tracking-tight flex items-center gap-2">
              DRIVER STANDINGS
            </h2>
            <p className="text-xs sm:text-sm text-f1-text-secondary">2026 Season</p>
          </div>
        </div>
        <div className="px-2.5 py-1 bg-f1-darker border border-f1-border rounded text-[11px] font-mono text-f1-text-muted">
          TOP 10
        </div>
      </div>

      {/* Standings Table with explicit column widths so PTS and WINS are fully visible */}
      <div className="w-full overflow-hidden">
        <table className="w-full text-left border-collapse table-fixed">
          <thead>
            <tr className="bg-f1-darker/90 text-f1-text-muted text-[11px] uppercase tracking-wider font-mono border-b border-f1-border">
              <th style={{ width: '40px' }} className="py-2.5 pl-2 text-center">Pos</th>
              <th className="py-2.5 px-2">Driver</th>
              <th style={{ width: '85px' }} className="py-2.5 px-2 hidden sm:table-cell">Team</th>
              <th style={{ width: '52px' }} className="py-2.5 px-1 text-right">Pts</th>
              <th style={{ width: '46px' }} className="py-2.5 pr-2 text-center">Wins</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-f1-border/40 text-xs sm:text-sm">
            {top10.map((driver, index) => (
              <tr
                key={driver.driver}
                className={`hover:bg-f1-card-hover transition-colors ${
                  index % 2 === 0 ? 'bg-f1-card' : 'bg-f1-darker/40'
                }`}
              >
                {/* Position */}
                <td className="py-2.5 pl-2 text-center font-black">
                  <span className={getPositionColor(driver.position)}>
                    {driver.position}
                  </span>
                </td>

                {/* Driver (with Team subtitle on mobile) */}
                <td className="py-2.5 px-2 overflow-hidden">
                  <div
                    className="pl-2 border-l-2"
                    style={{ borderColor: driver.color }}
                  >
                    <span className="font-bold text-f1-text block truncate leading-tight">
                      {driver.driver}
                    </span>
                    <span className="text-[10px] text-f1-text-muted block sm:hidden leading-tight mt-0.5 truncate">
                      {driver.team}
                    </span>
                  </div>
                </td>

                {/* Team (visible on sm and larger) */}
                <td className="py-2.5 px-2 text-xs text-f1-text-secondary truncate hidden sm:table-cell">
                  {driver.team}
                </td>

                {/* Points */}
                <td className="py-2.5 px-1 text-right font-mono font-bold text-f1-text tabular-nums">
                  {driver.points}
                </td>

                {/* Wins */}
                <td className="py-2.5 pr-2 text-center font-mono">
                  {driver.wins > 0 ? (
                    <span className="inline-flex items-center justify-center gap-0.5 px-1 py-0.5 rounded bg-f1-darker border border-f1-border text-[11px] text-f1-text-secondary">
                      <span>{driver.wins}</span>
                      <Trophy className="w-2.5 h-2.5 text-f1-gold" />
                    </span>
                  ) : (
                    <span className="text-f1-text-muted text-xs">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DriverStandings;
