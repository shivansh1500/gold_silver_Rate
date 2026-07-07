import { FiMenu } from 'react-icons/fi';
import { getCurrentDate } from '../../utils/formatters';
import SearchBar from '../common/SearchBar';

const Navbar = ({ onMenuClick, searchValue, onSearchChange, onSearchSelect }) => {
  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between gap-4 px-6 lg:px-8 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-[20px] hover:bg-white transition-colors"
          >
            <FiMenu size={20} className="text-slate-700" />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Gold & Silver Dashboard
            </h2>
            <p className="text-xs text-muted hidden sm:block">
              {getCurrentDate()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <SearchBar
            value={searchValue}
            onChange={onSearchChange}
            onSelect={onSearchSelect}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
