import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import DriverBattle from './pages/DriverBattle';
import ComingSoon from './pages/ComingSoon';
import Login from './pages/Login';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.replace(/^#/, '');
    return hash || 'dashboard';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('f1_pitwall_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.location.hash = page;
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('f1_pitwall_user', JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
    handlePageChange('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('f1_pitwall_user');
    } catch {
      // Ignore storage errors
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'driver-battle':
        return <DriverBattle />;
      case 'login':
        return (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onCancel={() => handlePageChange('dashboard')}
          />
        );
      case 'race-analysis':
        return <ComingSoon title="Race Analysis" description="Deep dive into race strategy, sector times, and performance metrics. Advanced analysis tools coming in V2." />;
      case 'strategy':
        return <ComingSoon title="Strategy" description="Real-time strategy simulation and prediction engine. AI-powered strategy recommendations coming in V2." />;
      case 'power-unit':
        return <ComingSoon title="Power Unit" description="Detailed power unit telemetry, energy deployment maps, and component lifecycle tracking. Full telemetry integration coming in V2." />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-f1-darker flex flex-col overflow-x-hidden">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={handlePageChange}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="flex-1 w-full min-w-0">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
