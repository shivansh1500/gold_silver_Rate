import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboard } from '../hooks/useDashboard';
import { useHistory } from '../hooks/useHistory';
import HistoricalTable from '../components/charts/HistoricalTable';
import { PeriodSelector } from '../components/charts/PriceLineChart';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';
import { filterDisplayMetals, METAL_ICONS } from '../utils/constants';
import { formatPrice } from '../utils/formatters';

const HistoryPage = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('gold');
  const [period, setPeriod] = useState('30d');
  const { data: dashboard, isLoading: dashLoading, isError, refetch } = useDashboard();
  const { data: historyData, isLoading: historyLoading } = useHistory(selectedSymbol, period);

  if (dashLoading) return <LoadingSkeleton count={4} />;
  if (isError) return <ErrorState onRetry={refetch} />;

  const displayMetals = filterDisplayMetals(dashboard?.metals);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Price History</h1>
        <p className="text-sm text-muted mt-1">
          Browse historical INR price records for Gold and Silver
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {displayMetals.map((metal) => (
          <button
            key={metal.symbol}
            onClick={() => setSelectedSymbol(metal.symbol)}
            className={`p-4 rounded-[20px] border text-left transition-all ${
              selectedSymbol === metal.symbol
                ? 'border-accent bg-accent/5 shadow-[0_18px_45px_rgba(249,115,22,0.10)]'
                : 'border-border bg-white hover:shadow-[0_18px_45px_rgba(15,23,42,0.06)]'
            }`}
          >
            <span className="text-xl">{METAL_ICONS[metal.symbol]}</span>
            <p className="text-sm font-medium text-slate-900 mt-2">{metal.name}</p>
            <p className="text-xs text-muted">{formatPrice(metal.price)}</p>
          </button>
        ))}
      </div>

      <div className="flex justify-end">
        <PeriodSelector period={period} onChange={setPeriod} />
      </div>

      <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        {historyLoading ? (
          <LoadingSkeleton count={1} />
        ) : (
          <HistoricalTable
            history={historyData?.history}
            symbol={selectedSymbol}
            name={displayMetals.find((m) => m.symbol === selectedSymbol)?.name}
          />
        )}
      </div>
    </motion.div>
  );
};

export default HistoryPage;
