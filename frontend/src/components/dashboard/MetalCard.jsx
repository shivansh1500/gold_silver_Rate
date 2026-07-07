import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { DISPLAY_CURRENCY_CODE, METAL_ICONS } from '../../utils/constants';
import { formatPrice, formatDate, formatPercentage } from '../../utils/formatters';
import CountdownTimer from '../common/CountdownTimer';

const MetalCard = ({ metal, nextUpdateTime }) => {
  const isPositive = metal.change >= 0;

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_55px_rgba(15,23,42,0.10)] transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{METAL_ICONS[metal.symbol] || '⚡'}</span>
          <div>
            <h3 className="font-semibold text-slate-900">{metal.name}</h3>
            <span className="text-xs text-muted uppercase">{metal.symbol}</span>
          </div>
        </div>
        <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 text-muted rounded-full">
          Updates every 8 hours
        </span>
      </div>

      <div className="mb-3">
        <p className="text-2xl font-bold text-slate-900 tracking-tight">
          {formatPrice(metal.price)}
        </p>
        <p className="text-xs text-muted mt-0.5">
          per {metal.unit} · {DISPLAY_CURRENCY_CODE}
        </p>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span
          className={`inline-flex items-center gap-1 text-sm font-medium ${
            isPositive ? 'text-success' : 'text-danger'
          }`}
        >
          {isPositive ? <FiArrowUpRight size={14} /> : <FiArrowDownRight size={14} />}
          {formatPercentage(metal.changePercentage)}
        </span>
        <span className={`text-xs ${isPositive ? 'text-success' : 'text-danger'}`}>
          ({isPositive ? '+' : ''}{metal.change?.toFixed(4)})
        </span>
      </div>

      <div className="space-y-2 mb-5 pt-4 border-t border-border">
        <div className="flex justify-between text-xs">
          <span className="text-muted">Last Updated</span>
          <span className="text-slate-700">{formatDate(metal.lastUpdated)}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-muted">Next Update</span>
          <CountdownTimer nextUpdateTime={nextUpdateTime} compact />
        </div>
      </div>

      <Link
        to={`/metal/${metal.symbol}`}
        className="block w-full text-center py-2.5 text-sm font-medium text-accent bg-accent/5 hover:bg-accent/10 rounded-[20px] transition-colors"
      >
        View Details
      </Link>
    </motion.div>
  );
};

export default MetalCard;
