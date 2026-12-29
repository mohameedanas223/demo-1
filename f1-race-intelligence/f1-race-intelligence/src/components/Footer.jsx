import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-f1-darker border-t border-f1-border pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0 mb-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="bg-f1-red text-white font-bold px-2 py-0.5 rounded-sm italic text-sm tracking-tighter flex items-center justify-center">
                F1
              </div>
              <span className="text-white font-bold tracking-widest text-sm sm:text-base">
                RACE INTELLIGENCE
              </span>
            </div>
            <p className="text-f1-text-secondary text-sm max-w-sm">
              Built for fans who want to understand the race beyond the stopwatch.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <a href="#" className="text-sm font-medium text-f1-text-secondary hover:text-white transition-colors">
              About
            </a>
            <a href="#" className="text-sm font-medium text-f1-text-secondary hover:text-white transition-colors">
              Data
            </a>
            <a href="#" className="text-sm font-medium text-f1-text-secondary hover:text-white transition-colors">
              GitHub
            </a>
            <a href="#" className="text-sm font-medium text-f1-text-secondary hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="border-t border-f1-border-light pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-f1-text-muted">
            V1.0 — Demo data for demonstration purposes only. Not affiliated with Formula 1.
          </p>
          <p className="text-xs text-f1-text-muted">
            &copy; 2026 F1 Race Intelligence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
