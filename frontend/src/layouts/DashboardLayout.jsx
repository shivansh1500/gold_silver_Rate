import { useEffect, useRef, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [activeSection, setActiveSection] = useState('dashboard');
  const mainRef = useRef(null);
  const navigate = useNavigate();

  const handleSearchSelect = (symbol) => {
    setSearchValue('');
    navigate(`/metal/${symbol}`);
  };

  const scrollToSection = (sectionId) => {
    const container = mainRef.current;
    const section = container?.querySelector(`[data-section="${sectionId}"]`);

    if (!container || !section) return;

    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  };

  useEffect(() => {
    const container = mainRef.current;
    if (!container) return undefined;

    const handleScroll = () => {
      const sections = Array.from(container.querySelectorAll('[data-section]'));
      const current = sections.reduce((active, section) => {
        const top = section.getBoundingClientRect().top - container.getBoundingClientRect().top;
        if (top <= 140) return section.dataset.section;
        return active;
      }, sections[0]?.dataset.section || 'dashboard');

      setActiveSection(current);
    };

    handleScroll();
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          onSearchSelect={handleSearchSelect}
        />
        <main ref={mainRef} className="flex-1 p-6 lg:p-8 overflow-auto scroll-smooth">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
