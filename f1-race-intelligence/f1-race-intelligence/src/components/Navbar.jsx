import React, { useState } from 'react';
import { Menu, X, Lock, LogOut } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="bg-f1-red text-white font-bold px-2 py-0.5 rounded-sm italic text-sm tracking-tighter flex items-center justify-center">
      F1
    </div>
    <span className="text-white font-bold tracking-widest text-sm sm:text-base whitespace-nowrap">
      RACE INTELLIGENCE
    </span>
  </div>
);

const Navbar = ({ currentPage, setCurrentPage, currentUser, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'race-analysis', label: 'Race Analysis' },
    { id: 'driver-battle', label: 'Driver Battle' },
    { id: 'strategy', label: 'Strategy' },
    { id: 'power-unit', label: 'Power Unit' },
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-f1-darker/95 backdrop-blur-md border-b border-f1-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick('dashboard')}>
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            <div className="flex space-x-1 lg:space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 relative ${
                    currentPage === item.id
                      ? 'text-white'
                      : 'text-f1-text-secondary hover:text-white'
                  }`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <span className="absolute bottom-[-17px] left-0 w-full h-[2px] bg-f1-red"></span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Section: Auth & Live Indicator */}
          <div className="flex items-center gap-3">
            {/* Authenticated Engineer or Login CTA */}
            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-f1-card border border-f1-border text-xs font-mono">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: currentUser.teamColor || '#27F4D2' }}
                />
                <span className="text-white font-bold truncate max-w-[120px]">
                  {currentUser.name}
                </span>
                <button
                  onClick={onLogout}
                  className="ml-1 text-f1-text-muted hover:text-f1-red transition-colors p-0.5"
                  title="Disconnect Pit Wall Access"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
                  currentPage === 'login'
                    ? 'bg-f1-red text-white border-f1-red'
                    : 'bg-f1-card hover:bg-f1-card-hover border-f1-border text-f1-text hover:border-f1-red'
                }`}
              >
                <Lock className="w-3 h-3 text-f1-red" />
                <span>PIT WALL ACCESS</span>
              </button>
            )}

            {/* Live Indicator */}
            <div className="hidden md:flex flex-shrink-0 items-center gap-2 pl-1 border-l border-f1-border">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-mono text-xs text-green-500 tracking-wider">LIVE DATA</span>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-f1-text-secondary hover:text-white focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-f1-darker border-b border-f1-border">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2 text-base font-medium ${
                  currentPage === item.id
                    ? 'text-white bg-f1-card border-l-2 border-f1-red'
                    : 'text-f1-text-secondary hover:text-white hover:bg-f1-card-hover'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Mobile Auth Button */}
            <div className="pt-2 pb-1 border-t border-f1-border mt-2">
              {currentUser ? (
                <div className="flex items-center justify-between px-3 py-2 bg-f1-card rounded-lg border border-f1-border">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: currentUser.teamColor || '#27F4D2' }}
                    />
                    <div>
                      <span className="font-bold text-xs text-white block">{currentUser.name}</span>
                      <span className="text-[10px] text-f1-text-muted font-mono">{currentUser.team}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-xs font-mono text-f1-red flex items-center gap-1 hover:underline"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>EXIT</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleNavClick('login')}
                  className="w-full py-2.5 px-3 rounded-lg bg-f1-red text-white text-xs font-mono font-bold flex items-center justify-center gap-2"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>PIT WALL ACCESS (LOGIN)</span>
                </button>
              )}
            </div>

            <div className="px-3 py-2 flex items-center gap-2 border-t border-f1-border/50 mt-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-mono text-xs text-green-500 tracking-wider">LIVE DATA</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
