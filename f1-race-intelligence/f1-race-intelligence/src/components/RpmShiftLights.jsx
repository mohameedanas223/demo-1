import React from 'react';

const RpmShiftLights = ({ progress = 0, isAuthenticating = false }) => {
  // 15 LEDs: 5 Green, 5 Red, 5 Blue
  const totalLeds = 15;
  const activeCount = isAuthenticating
    ? 15
    : Math.min(totalLeds, Math.max(0, Math.round((progress / 100) * totalLeds)));

  const currentRpm = isAuthenticating
    ? 15000
    : Math.round(4200 + (progress / 100) * (15000 - 4200));

  const getLedColor = (index) => {
    if (index < 5) return 'green';
    if (index < 10) return 'red';
    return 'blue';
  };

  const getLedClass = (index, isActive) => {
    const color = getLedColor(index);
    if (!isActive) {
      return 'bg-gray-800/80 border-gray-700/60 shadow-inner';
    }

    if (isAuthenticating) {
      // Blinking rev-limiter mode
      if (color === 'green') return 'bg-emerald-400 border-emerald-300 shadow-[0_0_12px_#34d399] animate-pulse';
      if (color === 'red') return 'bg-red-500 border-red-400 shadow-[0_0_14px_#ef4444] animate-pulse';
      return 'bg-cyan-400 border-cyan-300 shadow-[0_0_16px_#22d3ee] animate-pulse';
    }

    // Normal active state
    if (color === 'green') return 'bg-emerald-400 border-emerald-300 shadow-[0_0_10px_#10b981]';
    if (color === 'red') return 'bg-red-500 border-red-400 shadow-[0_0_12px_#ef4444]';
    return 'bg-cyan-400 border-cyan-300 shadow-[0_0_14px_#06b6d4]';
  };

  return (
    <div className="w-full flex flex-col items-center gap-2 px-2 py-2 bg-f1-darker/90 rounded-lg border border-f1-border">
      {/* Telemetry info header */}
      <div className="w-full flex justify-between items-center text-[10px] font-mono tracking-widest text-f1-text-muted px-1">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-f1-red animate-ping" />
          SEC-LINK // TELEMETRY
        </span>
        <span className="text-f1-text font-bold tabular-nums">
          {currentRpm.toLocaleString()} <span className="text-f1-text-muted font-normal">RPM</span>
        </span>
      </div>

      {/* 15-LED Shift Light Bar */}
      <div className="flex items-center justify-center gap-1 sm:gap-1.5 w-full py-1">
        {Array.from({ length: totalLeds }).map((_, idx) => {
          const isActive = idx < activeCount;
          return (
            <div
              key={idx}
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full border transition-all duration-150 ${getLedClass(
                idx,
                isActive
              )}`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default RpmShiftLights;
