import DriverBattleCard from '../components/DriverBattleCard';
import PerformanceChart from '../components/PerformanceChart';
import TyreStrategy from '../components/TyreStrategy';

export default function DriverBattle() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-8 overflow-hidden">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
          DRIVER BATTLE
        </h1>
        <p className="text-f1-text-secondary mt-1">
          Head-to-head driver performance comparison
        </p>
      </div>

      <DriverBattleCard />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="min-w-0">
          <PerformanceChart />
        </div>
        <div className="min-w-0">
          <TyreStrategy />
        </div>
      </div>
    </div>
  );
}
