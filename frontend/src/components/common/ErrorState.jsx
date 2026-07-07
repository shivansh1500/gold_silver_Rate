import { FiRefreshCw } from 'react-icons/fi';

const ErrorState = ({ message = 'Unable to load prices.', onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6">
      <div className="bg-white rounded-[20px] shadow-[0_18px_45px_rgba(15,23,42,0.06)] border border-border p-10 max-w-md text-center">
        <p className="text-slate-700 mb-6">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-white rounded-[20px] text-sm font-medium hover:bg-orange-600 transition-colors"
          >
            <FiRefreshCw size={16} />
            Retry
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorState;
