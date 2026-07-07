import { formatPrice, formatDate, formatPercentage } from '../../utils/formatters';
import CountdownTimer from '../common/CountdownTimer';

const SummaryItem = ({ label, value, subValue }) => (
  <div className="bg-white rounded-[20px] border border-border p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
    <p className="text-xs text-muted mb-2">{label}</p>
    <p className="text-base font-semibold text-slate-900 truncate">{value}</p>
    {subValue && (
      <p className="text-xs text-muted mt-1">{subValue}</p>
    )}
  </div>
);

const MarketSummary = ({ summary, lastUpdated, nextUpdateTime }) => {
  if (!summary) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-slate-900">Market Summary</h2>
        <div className="flex items-center gap-4 text-xs text-muted">
          <span>Last Updated: {formatDate(lastUpdated)}</span>
          <CountdownTimer nextUpdateTime={nextUpdateTime} />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <SummaryItem
          label="Highest Price"
          value={summary.highestPrice.name}
          subValue={formatPrice(summary.highestPrice.price)}
        />
        <SummaryItem
          label="Lowest Price"
          value={summary.lowestPrice.name}
          subValue={formatPrice(summary.lowestPrice.price)}
        />
        <SummaryItem
          label="Highest Gainer"
          value={summary.highestGainer.name}
          subValue={formatPercentage(summary.highestGainer.changePercentage)}
        />
        <SummaryItem
          label="Biggest Loser"
          value={summary.biggestLoser.name}
          subValue={formatPercentage(summary.biggestLoser.changePercentage)}
        />
        <SummaryItem
          label="Average Price"
          value={formatPrice(summary.averagePrice)}
        />
        <SummaryItem
          label="Next Update"
          value={<CountdownTimer nextUpdateTime={nextUpdateTime} compact />}
        />
      </div>
    </section>
  );
};

export default MarketSummary;
