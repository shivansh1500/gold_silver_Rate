import { FiDownload } from 'react-icons/fi';
import { formatPrice, formatShortDate, formatPercentage } from '../../utils/formatters';
import { exportToCSV } from '../../utils/csvExport';
import toast from 'react-hot-toast';

const HistoricalTable = ({ history, symbol, name }) => {
  const handleExport = () => {
    const csvData = history.map((row) => ({
      Date: formatShortDate(row.date),
      'Price (INR)': row.price,
      Change: row.change,
      'Change %': row.changePercentage,
    }));
    exportToCSV(csvData, `${symbol}-history.csv`);
    toast.success('History exported as CSV');
  };

  if (!history?.length) {
    return (
      <div className="text-center py-10 text-muted text-sm">
        No historical data available
      </div>
    );
  }

  const reversed = [...history].reverse();

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-slate-900">
          Price History - {name}
        </h3>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-accent bg-accent/5 hover:bg-accent/10 rounded-[20px] transition-colors"
        >
          <FiDownload size={14} />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto rounded-[20px] border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left px-4 py-3 text-xs font-medium text-muted">Date</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-muted">Price (INR)</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-muted">Change</th>
            </tr>
          </thead>
          <tbody>
            {reversed.map((row, i) => (
              <tr
                key={i}
                className="border-t border-border hover:bg-slate-50 transition-colors"
              >
                <td className="px-4 py-3 text-slate-700">
                  {formatShortDate(row.date)}
                </td>
                <td className="px-4 py-3 text-right font-medium text-slate-900">
                  {formatPrice(row.price)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-medium ${
                    row.change >= 0 ? 'text-success' : 'text-danger'
                  }`}
                >
                  {formatPercentage(row.changePercentage)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoricalTable;
