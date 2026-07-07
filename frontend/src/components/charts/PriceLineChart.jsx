import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useHistory } from '../../hooks/useHistory';
import { METALS, PERIODS } from '../../utils/constants';
import { formatPrice, formatShortDate } from '../../utils/formatters';
import { ChartSkeleton } from '../common/LoadingSkeleton';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-border rounded-[20px] px-4 py-3 shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
      <p className="text-xs text-muted mb-1">{label}</p>
      <p className="text-sm font-semibold text-slate-900">
        {formatPrice(payload[0].value)}
      </p>
    </div>
  );
};

const PriceLineChart = ({ symbol, period, height = 320 }) => {
  const { data, isLoading, isError } = useHistory(symbol, period);

  if (isLoading) return <ChartSkeleton />;
  if (isError || !data?.history?.length) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm">
        No chart data available
      </div>
    );
  }

  const chartData = data.history.map((item) => ({
    date: formatShortDate(item.date),
    price: item.price,
  }));

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={period}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${v}`}
              width={74}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#2563EB"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#2563EB', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </AnimatePresence>
  );
};

const PeriodSelector = ({ period, onChange }) => (
  <div className="flex gap-1 bg-slate-100 p-1 rounded-[20px]">
    {PERIODS.map((p) => (
      <button
        key={p.value}
        onClick={() => onChange(p.value)}
        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
          period === p.value
            ? 'bg-white text-accent shadow-sm'
            : 'text-muted hover:text-slate-700'
        }`}
      >
        {p.label}
      </button>
    ))}
  </div>
);

const ChartsSection = ({ defaultSymbol = 'gold' }) => {
  const [period, setPeriod] = useState('7d');
  const [selectedSymbol, setSelectedSymbol] = useState(defaultSymbol);

  return (
    <section className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Price Trends</h2>
          <p className="text-xs text-muted mt-1">Historical price movement in INR</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="text-sm px-3 py-2 bg-slate-50 border border-border rounded-[20px] focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {METALS.map((metal) => (
              <option key={metal.symbol} value={metal.symbol}>
                {metal.name}
              </option>
            ))}
          </select>
          <PeriodSelector period={period} onChange={setPeriod} />
        </div>
      </div>
      <PriceLineChart symbol={selectedSymbol} period={period} />
    </section>
  );
};

export { PriceLineChart, PeriodSelector };
export default ChartsSection;
