import DashboardPage from './DashboardPage';
import HistoryPage from './HistoryPage';
import AnalyticsPage from './AnalyticsPage';
import SettingsPage from './SettingsPage';

const PageSection = ({ id, children }) => (
  <section data-section={id} className="scroll-mt-8">
    {children}
  </section>
);

const HomePage = () => {
  return (
    <div className="space-y-14">
      <PageSection id="dashboard">
        <DashboardPage />
      </PageSection>
      <PageSection id="history">
        <HistoryPage />
      </PageSection>
      <PageSection id="analytics">
        <AnalyticsPage />
      </PageSection>
      <PageSection id="settings">
        <SettingsPage />
      </PageSection>
    </div>
  );
};

export default HomePage;
