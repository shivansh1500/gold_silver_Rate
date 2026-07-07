import { FiGrid, FiClock, FiBarChart2, FiSettings } from 'react-icons/fi';
import { NAV_ITEMS } from '../../utils/constants';

const ICONS = {
  dashboard: FiGrid,
  history: FiClock,
  analytics: FiBarChart2,
  settings: FiSettings,
};

const Sidebar = ({ isOpen, onClose, activeSection, onNavigate }) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
          className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-border flex flex-col transition-transform duration-300 shadow-[0_18px_45px_rgba(15,23,42,0.08)] ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-[20px] flex items-center justify-center shadow-[0_10px_25px_rgba(249,115,22,0.25)]">
              <span className="text-white text-sm font-bold">M</span>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-900">Metal Market</h1>
              <p className="text-xs text-muted">Gold & Silver</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            const isActive = activeSection === item.sectionId;
            return (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => {
                  onNavigate(item.sectionId);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 px-4 py-2.5 rounded-[20px] text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-accent/10 text-accent shadow-[0_8px_22px_rgba(249,115,22,0.12)]'
                    : 'text-muted hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted text-center">
            Updates every 8 hours
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
