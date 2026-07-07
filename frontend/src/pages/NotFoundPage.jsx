import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <p className="text-7xl font-bold text-slate-200 mb-4">404</p>
        <h1 className="text-xl font-semibold text-slate-900 mb-2">
          Page not found
        </h1>
        <p className="text-sm text-muted mb-6">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-white rounded-[20px] text-sm font-medium hover:bg-orange-600 transition-colors"
        >
          <FiHome size={16} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
