import React from 'react';
import { Gauge, Battery, Zap, ArrowDown, Activity, CircuitBoard } from 'lucide-react';
import { powerUnitData } from '../data/strategyData';

const PowerUnit = () => {
  const ice = powerUnitData.components.find((c) => c.name === 'ICE');
  const mguk = powerUnitData.components.find((c) => c.name === 'MGU-K');
  const battery = powerUnitData.components.find((c) => c.name === 'Battery');

  return (
    <div className="glass-card p-4 sm:p-6 flex flex-col gap-6 w-full max-w-full overflow-hidden">
      <div className="flex justify-between items-center border-b border-f1-border-light pb-4">
        <h2 className="text-xl font-bold text-f1-text tracking-wider uppercase border-l-4 border-f1-red pl-3 flex items-center gap-2">
          <CircuitBoard className="w-5 h-5 text-f1-red" />
          Power Unit Telemetry
        </h2>
        <span className="text-xs font-mono px-2 py-1 bg-f1-dark border border-f1-border text-f1-text-secondary rounded">V2 PREVIEW</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Section - Components */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* ICE Card */}
          <div className="bg-f1-dark border border-f1-border-light p-4 rounded-lg flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <span className="font-bold text-lg text-f1-text font-mono">{ice.name}</span>
                <span className="text-xs text-f1-text-secondary">{ice.fullName}</span>
              </div>
              <span className="text-xs px-2 py-1 bg-green-900/30 text-green-400 border border-green-800 rounded">
                Nominal
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-mono text-f1-text-muted">
                <span>Usage</span>
                <span>{ice.usage}%</span>
              </div>
              <div className="h-2 bg-f1-darker rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${ice.usage}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-2 text-f1-text-secondary font-mono text-sm mt-1">
              <Gauge className="w-4 h-4 text-f1-red" />
              <span>{ice.currentTemp}°C / {ice.maxTemp}°C</span>
            </div>
          </div>

          {/* MGU-K Card */}
          <div className="bg-f1-dark border border-f1-border-light p-4 rounded-lg flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <span className="font-bold text-lg text-f1-text font-mono">{mguk.name}</span>
                <span className="text-xs text-f1-text-secondary">{mguk.fullName}</span>
              </div>
              <span className="text-xs px-2 py-1 bg-green-900/30 text-green-400 border border-green-800 rounded">
                Nominal
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-mono text-f1-text-muted">
                <span>Usage</span>
                <span>{mguk.usage}%</span>
              </div>
              <div className="h-2 bg-f1-darker rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${mguk.usage}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-2 text-f1-text-secondary font-mono text-sm mt-1">
              <Activity className="w-4 h-4 text-purple-400" />
              <span>Deploy Rate: {mguk.deploymentRate}%</span>
            </div>
          </div>

          {/* Battery Card - spans full width */}
          <div className="bg-f1-dark border border-f1-border-light p-4 rounded-lg flex flex-col gap-3 sm:col-span-2">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <span className="font-bold text-lg text-f1-text font-mono">{battery.name}</span>
                <span className="text-xs text-f1-text-secondary">{battery.fullName}</span>
              </div>
              <span className="text-xs px-2 py-1 bg-green-900/30 text-green-400 border border-green-800 rounded">
                Nominal
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-mono text-f1-text-muted">
                <span>Charge</span>
                <span>{battery.charge}%</span>
              </div>
              <div className="h-3 bg-f1-darker rounded-full overflow-hidden border border-f1-border p-[1px]">
                <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${battery.charge}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-4 text-f1-text-secondary font-mono text-sm mt-1">
              <div className="flex items-center gap-2">
                <Battery className="w-4 h-4 text-yellow-500" />
                <span>{battery.charge}% SOC</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span>{battery.cycles} Cycles</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Energy Flow */}
        <div className="bg-f1-dark border border-f1-border-light rounded-lg p-6 flex flex-col items-center justify-center">
          <h3 className="text-sm font-bold text-f1-text-secondary uppercase tracking-widest mb-6 self-start">Energy Flow</h3>

          <div className="flex flex-col items-center gap-2 w-full max-w-[250px]">
            {powerUnitData.energyFlow.map((step, idx) => (
              <React.Fragment key={idx}>
                <div
                  className={`w-full bg-f1-darker border border-f1-border rounded-lg p-3 text-center text-sm font-mono text-f1-text ${
                    step.type === 'storage'
                      ? 'border-l-4 border-l-yellow-500'
                      : step.type === 'deployment'
                      ? 'border-l-4 border-l-purple-500'
                      : step.type === 'power'
                      ? 'border-l-4 border-l-green-500'
                      : ''
                  }`}
                >
                  {step.from}
                </div>
                {idx < powerUnitData.energyFlow.length - 1 && (
                  <ArrowDown className="w-5 h-5 text-f1-text-muted animate-pulse-slow" />
                )}
              </React.Fragment>
            ))}
            {/* Final destination */}
            <ArrowDown className="w-5 h-5 text-f1-text-muted animate-pulse-slow" />
            <div className="w-full bg-f1-darker border border-f1-border rounded-lg p-3 text-center text-sm font-mono text-f1-text border-l-4 border-l-f1-red">
              Rear Wheels
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-f1-red/10 border border-f1-red/30 p-3 rounded text-center text-sm text-f1-red mt-2">
        {powerUnitData.disclaimer}
      </div>
    </div>
  );
};

export default PowerUnit;
