import { motion } from 'framer-motion';
import { useDashboard } from '../hooks/useDashboard';
import { formatPrice, formatPercentage } from '../utils/formatters';
import { filterDisplayMetals, METAL_ICONS } from '../utils/constants';
import LoadingSkeleton, { SummarySkeleton } from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';

const AnalyticsPage = () => {
  const { data, isLoading, isError, refetch } = useDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <SummarySkeleton />
        <LoadingSkeleton count={4} />
      </div>
    );
  }

  if (isError) return <ErrorState onRetry={refetch} />;

  const displayMetals = filterDisplayMetals(data?.metals);
  const sortedByGain = [...displayMetals].sort(
    (a, b) => b.changePercentage - a.changePercentage
  );
  const sortedByPrice = [...displayMetals].sort((a, b) => b.price - a.price);
  const averagePrice =
    displayMetals.reduce((sum, metal) => sum + metal.price, 0) / (displayMetals.length || 1);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="text-sm text-muted mt-1">
          Gold and Silver performance insights in INR
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Price Rankings */}
        <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Price Rankings
          </h2>
          <div className="space-y-3">
            {sortedByPrice.map((metal, i) => (
              <div
                key={metal.symbol}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted w-5">{i + 1}</span>
                  <span>{METAL_ICONS[metal.symbol]}</span>
                  <span className="text-sm font-medium text-slate-900">
                    {metal.name}
                  </span>
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  {formatPrice(metal.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Rankings */}
        <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Performance Rankings
          </h2>
          <div className="space-y-3">
            {sortedByGain.map((metal, i) => (
              <div
                key={metal.symbol}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted w-5">{i + 1}</span>
                  <span>{METAL_ICONS[metal.symbol]}</span>
                  <span className="text-sm font-medium text-slate-900">
                    {metal.name}
                  </span>
                </div>
                <span
                  className={`text-sm font-semibold ${
                    metal.changePercentage >= 0 ? 'text-success' : 'text-danger'
                  }`}
                >
                  {formatPercentage(metal.changePercentage)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <h3 className="text-base font-semibold text-slate-900 mb-4">
            Gold & Silver Average
          </h3>
          <p className="text-2xl font-bold text-slate-900 mb-1">
            {formatPrice(averagePrice)}
          </p>
          <p className="text-xs text-muted">Average INR price · {displayMetals.length} metals</p>
        </div>
        <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <h3 className="text-base font-semibold text-slate-900 mb-4">
            Coverage
          </h3>
          <p className="text-2xl font-bold text-slate-900 mb-1">
            Gold & Silver
          </p>
          <p className="text-xs text-muted">Dashboard scope focused on precious metals</p>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalyticsPage;
