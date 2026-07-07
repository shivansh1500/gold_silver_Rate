import { FiSearch, FiX } from 'react-icons/fi';
import { METALS } from '../../utils/constants';

const SearchBar = ({ value, onChange, onSelect, placeholder = 'Search metals...' }) => {
  const filtered = value
    ? METALS.filter(
        (m) =>
          m.name.toLowerCase().includes(value.toLowerCase()) ||
          m.symbol.toLowerCase().includes(value.toLowerCase())
      )
    : [];

  return (
    <div className="relative w-full max-w-xs">
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-border rounded-[20px] focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-slate-700"
        >
          <FiX size={14} />
        </button>
      )}
      {filtered.length > 0 && value && (
        <div className="absolute top-full mt-2 w-full bg-white border border-border rounded-[20px] shadow-[0_18px_45px_rgba(15,23,42,0.12)] z-50 overflow-hidden">
          {filtered.map((metal) => (
            <button
              key={metal.symbol}
              onClick={() => onSelect(metal.symbol)}
              className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 transition-colors"
            >
              {metal.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
