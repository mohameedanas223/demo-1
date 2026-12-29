import RaceHeader from '../components/RaceHeader';
import DriverStandings from '../components/DriverStandings';
import PerformanceChart from '../components/PerformanceChart';
import TyreStrategy from '../components/TyreStrategy';
import PowerUnit from '../components/PowerUnit';
import RaceResults from '../components/RaceResults';

export default function Dashboard() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-8 overflow-hidden">
      <RaceHeader />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 min-w-0 space-y-8">
          <PerformanceChart />
          <TyreStrategy />
        </div>
        <div className="min-w-0 space-y-8">
          <DriverStandings />
        </div>
      </div>

      <PowerUnit />
      <RaceResults />
    </div>
  );
}
