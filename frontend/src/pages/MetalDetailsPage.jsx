import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { useMetal } from '../hooks/useMetal';
import { useHistory } from '../hooks/useHistory';
import { PriceLineChart, PeriodSelector } from '../components/charts/PriceLineChart';
import HistoricalTable from '../components/charts/HistoricalTable';
import CountdownTimer from '../components/common/CountdownTimer';
import { ChartSkeleton } from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';
import { DISPLAY_CURRENCY_CODE, DISPLAY_METAL_SYMBOLS, METAL_ICONS } from '../utils/constants';
import { formatPrice, formatDate, formatPercentage } from '../utils/formatters';

const StatCard = ({ label, value }) => (
  <div className="bg-white rounded-[20px] border border-border p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
    <p className="text-xs text-muted mb-1">{label}</p>
    <p className="text-lg font-semibold text-slate-900">{value}</p>
  </div>
);

const MetalDetailsPage = () => {
  const { symbol } = useParams();
  const [period, setPeriod] = useState('30d');
  const { data: metal, isLoading, isError, refetch } = useMetal(symbol);
  const { data: historyData, isLoading: historyLoading } = useHistory(symbol, period);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 skeleton rounded-lg" />
        <ChartSkeleton />
      </div>
    );
  }

  if (isError || !metal || !DISPLAY_METAL_SYMBOLS.includes(symbol)) {
    return <ErrorState message="Unable to load metal details." onRetry={refetch} />;
  }

  const isPositive = metal.change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
      >
        <FiArrowLeft size={16} />
        Back to Dashboard
      </Link>

      {/* Header */}
      <div className="bg-white rounded-[20px] border border-border p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <div className="flex items-start gap-4 mb-6">
          <span className="text-4xl">{METAL_ICONS[metal.symbol] || '⚡'}</span>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{metal.name}</h1>
            <p className="text-sm text-muted capitalize">{metal.category} metal · {metal.symbol}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
          <div>
            <p className="text-4xl font-bold text-slate-900 tracking-tight">
              {formatPrice(metal.price)}
            </p>
            <p className="text-sm text-muted mt-1">
              per {metal.unit} · {DISPLAY_CURRENCY_CODE}
            </p>
          </div>
          <div
            className={`inline-flex items-center gap-1.5 text-lg font-semibold ${
              isPositive ? 'text-success' : 'text-danger'
            }`}
          >
            {isPositive ? <FiArrowUpRight /> : <FiArrowDownRight />}
            {formatPercentage(metal.changePercentage)}
            <span className="text-sm font-normal">
              ({isPositive ? '+' : ''}{metal.change?.toFixed(4)})
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-muted pt-4 border-t border-border">
          <span>Last Updated: {formatDate(metal.lastUpdated)}</span>
          <CountdownTimer nextUpdateTime={metal.nextUpdateTime} />
        </div>
      </div>

      {/* Stats */}
      {metal.stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Highest (30d)" value={formatPrice(metal.stats.highest)} />
          <StatCard label="Lowest (30d)" value={formatPrice(metal.stats.lowest)} />
          <StatCard label="Average (30d)" value={formatPrice(metal.stats.average)} />
        </div>
      )}

      {/* Chart */}
      <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Price Chart</h2>
          <PeriodSelector period={period} onChange={setPeriod} />
        </div>
        {historyLoading ? (
          <ChartSkeleton />
        ) : (
          <PriceLineChart symbol={symbol} period={period} />
        )}
      </div>

      {/* History Table */}
      <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        {historyLoading ? (
          <ChartSkeleton />
        ) : (
          <HistoricalTable
            history={historyData?.history}
            symbol={symbol}
            name={metal.name}
          />
        )}
      </div>
    </motion.div>
  );
};

export default MetalDetailsPage;
