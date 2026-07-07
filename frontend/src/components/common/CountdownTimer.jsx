import { useCountdown } from '../../hooks/useCountdown';

const CountdownTimer = ({ nextUpdateTime, compact = false }) => {
  const { formatted, expired } = useCountdown(nextUpdateTime);

  if (compact) {
    return (
      <span className="text-xs text-muted font-mono">
        {expired ? 'Updating soon...' : formatted}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm text-muted">
      <span>⏳</span>
      <div>
        <span className="text-xs block">Next Update</span>
        <span className="font-mono font-medium text-slate-700">
          {expired ? 'Updating soon...' : formatted}
        </span>
      </div>
    </div>
  );
};

export default CountdownTimer;
