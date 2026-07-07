import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useDashboard } from '../hooks/useDashboard';
import MetalCard from '../components/dashboard/MetalCard';
import MarketSummary from '../components/dashboard/MarketSummary';
import ChartsSection from '../components/charts/PriceLineChart';
import LoadingSkeleton, { SummarySkeleton } from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';
import { buildDisplaySummary, filterDisplayMetals } from '../utils/constants';

const DashboardPage = () => {
  const { data, isLoading, isError, refetch } = useDashboard();
  const [sortBy, setSortBy] = useState('name');
  const [filter, setFilter] = useState('all');

  const sortedMetals = useMemo(() => {
    if (!data?.metals) return [];
    let metals = filterDisplayMetals(data.metals);

    if (filter === 'gold') metals = metals.filter((m) => m.symbol === 'gold');
    if (filter === 'silver') metals = metals.filter((m) => m.symbol === 'silver');

    switch (sortBy) {
      case 'price':
        return metals.sort((a, b) => b.price - a.price);
      case 'change':
        return metals.sort((a, b) => b.changePercentage - a.changePercentage);
      default:
        return metals.sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [data?.metals, sortBy, filter]);

  const displaySummary = useMemo(
    () => buildDisplaySummary(filterDisplayMetals(data?.metals)),
    [data?.metals]
  );

  if (isLoading) {
    return (
      <div className="space-y-8">
        <SummarySkeleton />
        <LoadingSkeleton />
      </div>
    );
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Live Gold & Silver Prices
            </h1>
            <p className="text-sm text-muted mt-1">
              Real-time INR market data · Updated every 8 hours
            </p>
          </div>
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="text-xs px-3 py-2 bg-white border border-border rounded-[20px] focus:outline-none focus:ring-2 focus:ring-accent/20"
            >
              <option value="all">Gold & Silver</option>
              <option value="gold">Gold</option>
              <option value="silver">Silver</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs px-3 py-2 bg-white border border-border rounded-[20px] focus:outline-none focus:ring-2 focus:ring-accent/20"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="change">Sort by Gain</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-5">
          {sortedMetals.map((metal) => (
            <MetalCard
              key={metal.symbol}
              metal={metal}
              nextUpdateTime={data.nextUpdateTime}
            />
          ))}
        </div>
      </section>

      {/* Market Summary */}
      <MarketSummary
        summary={displaySummary}
        lastUpdated={data.lastUpdated}
        nextUpdateTime={data.nextUpdateTime}
      />

      {/* Charts */}
      <ChartsSection />
    </motion.div>
  );
};

export default DashboardPage;
