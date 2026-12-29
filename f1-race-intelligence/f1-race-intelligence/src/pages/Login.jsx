import React, { useState } from 'react';
import {
  Lock,
  Radio,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  X,
  Zap,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import Telemetry3DCanvas from '../components/Telemetry3DCanvas';
import PaddockPass3D from '../components/PaddockPass3D';
import RpmShiftLights from '../components/RpmShiftLights';

const DEMO_PERSONAS = [
  {
    id: 'mercedes',
    name: 'Peter Bonnington',
    callsign: 'CHIEF RACE ENGINEER',
    team: 'Mercedes AMG Petronas',
    teamColor: '#27F4D2',
    passcode: 'HAM-RUS-2026',
    clearance: 'LEVEL 4 // PIT WALL',
  },
  {
    id: 'redbull',
    name: 'Gianpiero Lambiase',
    callsign: 'HEAD OF RACE ENGINEERING',
    team: 'Red Bull Racing',
    teamColor: '#3671C6',
    passcode: 'MAX-VER-2026',
    clearance: 'LEVEL 4 // PIT WALL',
  },
  {
    id: 'ferrari',
    name: 'Riccardo Adami',
    callsign: 'SENIOR RACE STRATEGIST',
    team: 'Scuderia Ferrari',
    teamColor: '#E8002D',
    passcode: 'LEC-SAI-2026',
    clearance: 'LEVEL 4 // PIT WALL',
  },
];

const Login = ({ onLoginSuccess, onCancel }) => {
  const [selectedPersona, setSelectedPersona] = useState(DEMO_PERSONAS[0]);
  const [engineerName, setEngineerName] = useState(DEMO_PERSONAS[0].name);
  const [callsign, setCallsign] = useState(DEMO_PERSONAS[0].callsign);
  const [team, setTeam] = useState(DEMO_PERSONAS[0].team);
  const [teamColor, setTeamColor] = useState(DEMO_PERSONAS[0].teamColor);
  const [passcode, setPasscode] = useState(DEMO_PERSONAS[0].passcode);
  const [showPassword, setShowPassword] = useState(false);

  // Auth flow states
  const [authStep, setAuthStep] = useState('idle'); // 'idle' | 'scanning' | 'verifying' | 'success' | 'error'
  const [authStatusMessage, setAuthStatusMessage] = useState('');

  // Calculate form completion percentage for RPM lights
  const calcProgress = () => {
    let p = 0;
    if (engineerName.length > 2) p += 30;
    if (callsign.length > 2) p += 20;
    if (passcode.length > 3) p += 50;
    return Math.min(100, p);
  };

  const handleSelectPersona = (persona) => {
    setSelectedPersona(persona);
    setEngineerName(persona.name);
    setCallsign(persona.callsign);
    setTeam(persona.team);
    setTeamColor(persona.teamColor);
    setPasscode(persona.passcode);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!engineerName || !passcode) {
      setAuthStep('error');
      setAuthStatusMessage('Please enter valid telemetry engineer credentials.');
      return;
    }

    // Step 1: Laser Scan pass
    setAuthStep('scanning');
    setAuthStatusMessage('ESTABLISHING ENCRYPTED PIT WALL LINK...');

    setTimeout(() => {
      // Step 2: Verifying with FIA SCU
      setAuthStep('verifying');
      setAuthStatusMessage('VERIFYING FIA LICENSE & TELEMETRY ACCESS...');

      setTimeout(() => {
        // Step 3: Success
        setAuthStep('success');
        setAuthStatusMessage('ACCESS GRANTED // TELEMETRY CH-01 UNLOCKED');

        const authenticatedUser = {
          name: engineerName,
          callsign,
          team,
          teamColor,
          clearance: 'LEVEL 4 // PIT WALL',
          loginTime: new Date().toLocaleTimeString(),
        };

        setTimeout(() => {
          if (onLoginSuccess) {
            onLoginSuccess(authenticatedUser);
          }
        }, 1100);
      }, 1200);
    }, 1200);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 overflow-hidden bg-f1-darker">
      {/* 3D Interactive Telemetry Canvas Background */}
      <Telemetry3DCanvas />

      {/* Ambient Red Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-f1-red/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl glass-card rounded-2xl border border-f1-border shadow-2xl p-6 sm:p-8 backdrop-blur-xl bg-f1-dark/90">
        {/* Top Header & Close button */}
        <div className="flex justify-between items-center pb-4 mb-6 border-b border-f1-border">
          <div className="flex items-center gap-3">
            <div className="bg-f1-red text-white font-black px-2.5 py-1 rounded-sm italic text-sm tracking-tighter flex items-center justify-center">
              F1
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-f1-text tracking-tight flex items-center gap-2">
                PIT WALL AUTHENTICATION
              </h1>
              <p className="text-xs text-f1-text-secondary font-mono">
                FIA SECURE ENCRYPTION GATEWAY // 2026 REGULATION
              </p>
            </div>
          </div>

          {onCancel && (
            <button
              onClick={onCancel}
              className="p-2 rounded-lg bg-f1-darker border border-f1-border text-f1-text-muted hover:text-white hover:border-f1-red transition-colors"
              title="Return to Dashboard"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Steering Wheel RPM Rev Limiter Lights */}
        <div className="mb-8">
          <RpmShiftLights
            progress={calcProgress()}
            isAuthenticating={authStep === 'scanning' || authStep === 'verifying'}
          />
        </div>

        {/* Quick Role Persona Switcher */}
        <div className="mb-8">
          <span className="text-xs font-mono uppercase text-f1-text-muted tracking-wider block mb-2.5">
            ONE-CLICK PIT WALL PROFILES (DEMO ACCESS)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {DEMO_PERSONAS.map((persona) => {
              const isSelected = selectedPersona.id === persona.id;
              return (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => handleSelectPersona(persona)}
                  className={`p-3 rounded-xl border text-left transition-all duration-200 flex items-center justify-between ${
                    isSelected
                      ? 'bg-f1-card-hover border-f1-red shadow-[0_0_15px_rgba(225,6,0,0.25)]'
                      : 'bg-f1-darker/80 border-f1-border hover:border-f1-border-light'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-3.5 h-3.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: persona.teamColor }}
                    />
                    <div className="min-w-0">
                      <span className="font-bold text-xs text-white block truncate">
                        {persona.name}
                      </span>
                      <span className="text-[10px] text-f1-text-muted block truncate font-mono">
                        {persona.team}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <UserCheck className="w-4 h-4 text-f1-red flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Grid: 3D Holographic Pass on Left, Credentials on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Column: Interactive 3D Paddock Pass */}
          <div className="flex justify-center items-center py-2">
            <PaddockPass3D
              engineerName={engineerName || 'RACE ENGINEER'}
              callsign={callsign || 'TELEMETRY OFFICER'}
              team={team}
              teamColor={teamColor}
              clearanceLevel="LEVEL 4 // PIT WALL"
              isScanning={authStep === 'scanning' || authStep === 'verifying'}
              isAuthenticated={authStep === 'success'}
            />
          </div>

          {/* Right Column: Authentication Form */}
          <div className="bg-f1-darker/90 p-6 sm:p-7 rounded-xl border border-f1-border shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-f1-border">
              <span className="text-xs font-mono font-bold text-f1-text flex items-center gap-2">
                <Lock className="w-4 h-4 text-f1-red" />
                SECURITY CREDENTIAL ENTRY
              </span>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                AES-256
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Engineer Name Field */}
              <div>
                <label className="text-[11px] font-mono text-f1-text-secondary uppercase tracking-wider block mb-1.5">
                  Engineer Name / Callout
                </label>
                <input
                  type="text"
                  value={engineerName}
                  onChange={(e) => setEngineerName(e.target.value)}
                  placeholder="e.g. Peter Bonnington"
                  className="w-full bg-f1-dark border border-f1-border text-white text-sm px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-f1-red font-mono transition-colors"
                  required
                />
              </div>

              {/* Callsign / Position */}
              <div>
                <label className="text-[11px] font-mono text-f1-text-secondary uppercase tracking-wider block mb-1.5">
                  Role / Pit Wall Station
                </label>
                <input
                  type="text"
                  value={callsign}
                  onChange={(e) => setCallsign(e.target.value)}
                  placeholder="e.g. Chief Race Engineer"
                  className="w-full bg-f1-dark border border-f1-border text-white text-sm px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-f1-red font-mono transition-colors"
                  required
                />
              </div>

              {/* Team Selector */}
              <div>
                <label className="text-[11px] font-mono text-f1-text-secondary uppercase tracking-wider block mb-1.5">
                  Constructor Team
                </label>
                <select
                  value={team}
                  onChange={(e) => {
                    const newTeam = e.target.value;
                    setTeam(newTeam);
                    if (newTeam.includes('Mercedes')) setTeamColor('#27F4D2');
                    else if (newTeam.includes('Red Bull')) setTeamColor('#3671C6');
                    else if (newTeam.includes('Ferrari')) setTeamColor('#E8002D');
                    else if (newTeam.includes('McLaren')) setTeamColor('#FF8000');
                    else if (newTeam.includes('Williams')) setTeamColor('#1868DB');
                    else setTeamColor('#6692FF');
                  }}
                  className="w-full bg-f1-dark border border-f1-border text-white text-sm px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-f1-red font-mono cursor-pointer transition-colors"
                >
                  <option value="Mercedes AMG Petronas">Mercedes AMG Petronas</option>
                  <option value="Red Bull Racing">Red Bull Racing</option>
                  <option value="Scuderia Ferrari">Scuderia Ferrari</option>
                  <option value="McLaren F1 Team">McLaren F1 Team</option>
                  <option value="Williams Racing">Williams Racing</option>
                  <option value="Racing Bulls">Racing Bulls</option>
                </select>
              </div>

              {/* Encryption Key / Passcode */}
              <div>
                <label className="text-[11px] font-mono text-f1-text-secondary uppercase tracking-wider block mb-1.5">
                  Encryption Key / Passcode
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter team passcode"
                    className="w-full bg-f1-dark border border-f1-border text-white text-sm px-3.5 py-2.5 pr-10 rounded-lg focus:outline-none focus:border-f1-red font-mono transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-f1-text-muted hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Status Message Banner */}
              {authStatusMessage && (
                <div
                  className={`p-3 rounded-lg border text-xs font-mono flex items-center gap-2 ${
                    authStep === 'success'
                      ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300'
                      : authStep === 'error'
                      ? 'bg-red-950/70 border-red-500/60 text-red-300'
                      : 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                  }`}
                >
                  {authStep === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  ) : authStep === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  ) : (
                    <Radio className="w-4 h-4 text-amber-400 animate-spin flex-shrink-0" />
                  )}
                  <span className="truncate">{authStatusMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={authStep === 'scanning' || authStep === 'verifying' || authStep === 'success'}
                className="w-full py-3 px-4 rounded-xl font-black text-sm tracking-wider uppercase text-white bg-f1-red hover:bg-f1-red-dark transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-red-600/30 disabled:opacity-50 disabled:cursor-not-allowed group mt-2"
              >
                {authStep === 'scanning' || authStep === 'verifying' ? (
                  <>
                    <Zap className="w-4 h-4 animate-bounce" />
                    <span>AUTHENTICATING TELEMETRY...</span>
                  </>
                ) : authStep === 'success' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>PIT WALL ACCESS GRANTED</span>
                  </>
                ) : (
                  <>
                    <span>INITIALIZE PIT WALL ACCESS</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Bottom info */}
            <div className="mt-5 pt-3 border-t border-f1-border text-center">
              <p className="text-[10px] font-mono text-f1-text-muted">
                DEMO SIMULATION // NO CREDENTIALS STORED EXTERNALLY
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
