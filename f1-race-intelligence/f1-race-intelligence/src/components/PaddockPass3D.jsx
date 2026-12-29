import React, { useState, useRef } from 'react';
import { Shield, Cpu, Radio, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';

const PaddockPass3D = ({
  engineerName = 'P. BONNINGTON',
  callsign = 'CHIEF RACE ENGINEER',
  team = 'Mercedes',
  teamColor = '#27F4D2',
  clearanceLevel = 'LEVEL 4 // PIT WALL',
  isScanning = false,
  isAuthenticated = false,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Tilt limits: -18 to +18 deg
    const rotX = ((y - centerY) / centerY) * -16;
    const rotY = ((x - centerX) / centerX) * 16;

    setRotate({ x: rotX, y: rotY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.6,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm">
      {/* 3D Perspective Card Container */}
      <div
        className="w-full h-[460px] perspective-1200 cursor-pointer select-none"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div
          ref={cardRef}
          className="relative w-full h-full duration-200 ease-out preserve-3d rounded-2xl shadow-2xl transition-transform"
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${
              rotate.y + (isFlipped ? 180 : 0)
            }deg)`,
          }}
        >
          {/* ================= FRONT FACE ================= */}
          <div className="absolute inset-0 w-full h-full rounded-2xl p-6 carbon-pattern border-2 border-f1-border flex flex-col justify-between overflow-hidden backface-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
            {/* Holographic Specular Glare Layer */}
            <div
              className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300 hologram-sheen mix-blend-color-dodge"
              style={{
                opacity: glare.opacity,
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.4) 0%, rgba(255,0,80,0.2) 30%, rgba(0,240,255,0.25) 55%, transparent 80%)`,
              }}
            />

            {/* Laser Biometric Scanline (Active during auth) */}
            {isScanning && (
              <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-f1-red to-transparent shadow-[0_0_15px_#E10600] z-40 animate-scanline pointer-events-none" />
            )}

            {/* Top Security Banner */}
            <div className="flex justify-between items-start z-10" style={{ transform: 'translateZ(20px)' }}>
              <div className="flex items-center gap-2">
                <div className="bg-f1-red text-white font-black px-2 py-0.5 rounded-sm italic text-xs tracking-tighter flex items-center">
                  F1
                </div>
                <span className="text-[10px] font-mono tracking-widest text-white/90">
                  FIA SUPER LICENSE // PASS
                </span>
              </div>

              {/* Hologram Crest Badge */}
              <div className="relative flex items-center gap-1 px-2 py-1 rounded bg-gradient-to-r from-amber-500/20 via-cyan-500/20 to-purple-500/20 border border-white/20 text-[9px] font-mono text-f1-gold shadow-sm">
                <Sparkles className="w-3 h-3 text-f1-gold animate-spin" style={{ animationDuration: '6s' }} />
                <span>2026 OFFICIAL</span>
              </div>
            </div>

            {/* Center: Microchip & Biometric Credential */}
            <div className="flex items-center justify-between my-2 z-10" style={{ transform: 'translateZ(35px)' }}>
              {/* Gold Security Microchip */}
              <div className="relative w-14 h-11 rounded-md bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 border border-amber-300 p-1.5 shadow-md flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:4px_4px]" />
                <div className="w-full h-px bg-amber-800/60" />
                <div className="flex justify-between items-center">
                  <div className="w-3 h-3 rounded-full border border-amber-900/40" />
                  <Cpu className="w-3.5 h-3.5 text-amber-900" />
                  <div className="w-3 h-3 rounded-full border border-amber-900/40" />
                </div>
                <div className="w-full h-px bg-amber-800/60" />
              </div>

              {/* Status Badge */}
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-mono text-f1-text-muted">STATUS</span>
                {isAuthenticated ? (
                  <span className="flex items-center gap-1 text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40">
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED
                  </span>
                ) : isScanning ? (
                  <span className="flex items-center gap-1 text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/40 animate-pulse">
                    <Radio className="w-3 h-3 animate-ping" /> SCANNING...
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-mono font-bold text-f1-text-secondary bg-f1-dark px-2 py-0.5 rounded border border-f1-border">
                    <Shield className="w-3 h-3" /> ENCRYPTED
                  </span>
                )}
              </div>
            </div>

            {/* Engineer Profile Section */}
            <div className="flex flex-col gap-1.5 z-10" style={{ transform: 'translateZ(30px)' }}>
              <span className="text-[10px] font-mono tracking-widest text-f1-text-muted">
                CREDENTIAL HOLDER
              </span>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-lg border border-white/20"
                  style={{ backgroundColor: teamColor }}
                >
                  {engineerName.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-lg text-white truncate tracking-tight">
                    {engineerName}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: teamColor }}
                    />
                    <span className="text-xs font-semibold text-f1-text-secondary truncate">
                      {team} // {callsign}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clearance Level Pill */}
            <div
              className="py-2 px-3 rounded-lg bg-f1-dark/80 border border-f1-border flex items-center justify-between text-xs font-mono z-10"
              style={{ transform: 'translateZ(25px)' }}
            >
              <span className="text-f1-text-muted">CLEARANCE:</span>
              <span className="font-bold text-f1-red tracking-wider">{clearanceLevel}</span>
            </div>

            {/* Bottom Barcode and Radio Frequency */}
            <div
              className="flex justify-between items-end border-t border-f1-border-light/60 pt-3 z-10"
              style={{ transform: 'translateZ(20px)' }}
            >
              {/* Simulated High-Tech Barcode */}
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-[2px] h-6">
                  {[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4].map(
                    (val, idx) => (
                      <div
                        key={idx}
                        className="bg-white/80 h-full"
                        style={{ width: `${(val % 3) + 1}px` }}
                      />
                    )
                  )}
                </div>
                <span className="text-[8px] font-mono text-f1-text-muted tracking-widest">
                  868.450-SEC-FIA-2026
                </span>
              </div>

              <div className="text-right">
                <span className="text-[9px] font-mono text-f1-text-muted block">PIT WALL FREQ</span>
                <span className="text-xs font-mono text-cyan-400 font-bold">CH-01 LIVE</span>
              </div>
            </div>
          </div>

          {/* ================= BACK FACE ================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl p-6 carbon-pattern border-2 border-f1-border flex flex-col justify-between overflow-hidden backface-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
            style={{ transform: 'rotateY(180deg)' }}
          >
            {/* Top Back Header */}
            <div className="border-b border-f1-border pb-3">
              <span className="text-xs font-mono font-bold text-f1-red tracking-widest uppercase block">
                SECURITY REGULATION // ANNEX 7
              </span>
              <p className="text-[10px] text-f1-text-muted mt-1 leading-relaxed">
                This credential authorizes encrypted real-time access to car telemetry, power unit deployment maps, and live team radio data.
              </p>
            </div>

            {/* Authorized Pit Zones Matrix */}
            <div className="space-y-2 font-mono text-xs my-2">
              <span className="text-[10px] text-f1-text-muted uppercase tracking-wider block">
                AUTHORIZED ZONES
              </span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded bg-f1-dark border border-f1-border flex items-center justify-between">
                  <span>ZONE 1: PIT WALL</span>
                  <span className="text-emerald-400 font-bold">GRANTED</span>
                </div>
                <div className="p-2 rounded bg-f1-dark border border-f1-border flex items-center justify-between">
                  <span>ZONE 2: GARAGE</span>
                  <span className="text-emerald-400 font-bold">GRANTED</span>
                </div>
                <div className="p-2 rounded bg-f1-dark border border-f1-border flex items-center justify-between">
                  <span>ZONE 3: FIA SCU</span>
                  <span className="text-emerald-400 font-bold">GRANTED</span>
                </div>
                <div className="p-2 rounded bg-f1-dark border border-f1-border flex items-center justify-between">
                  <span>ZONE 4: DATA CTR</span>
                  <span className="text-cyan-400 font-bold">ACTIVE</span>
                </div>
              </div>
            </div>

            {/* Cryptographic Key Signature */}
            <div className="p-3 bg-f1-darker rounded-lg border border-f1-border font-mono">
              <span className="text-[9px] text-f1-text-muted block">TELEMETRY ENCRYPTION HASH:</span>
              <span className="text-[10px] text-f1-text-secondary break-all">
                SHA-256: 7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
              </span>
            </div>

            {/* Card Back Footer */}
            <div className="flex justify-between items-center text-[10px] font-mono text-f1-text-muted pt-2 border-t border-f1-border">
              <span>SERIES: 2026-F1-SEC</span>
              <span className="text-f1-gold font-bold">TAP TO FLIP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 3D Flip Action Hint */}
      <button
        type="button"
        onClick={() => setIsFlipped(!isFlipped)}
        className="inline-flex items-center gap-2 text-xs font-mono text-f1-text-secondary hover:text-white px-3 py-1.5 rounded-full bg-f1-card/90 border border-f1-border hover:border-f1-border-light transition-all shadow-md group"
      >
        <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500 text-f1-red" />
        <span>Click Pass or Button to Flip 3D View</span>
      </button>
    </div>
  );
};

export default PaddockPass3D;
