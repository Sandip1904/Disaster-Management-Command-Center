import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/common/ErrorBoundary';
import Loading from './components/common/Loading';
import OfflineNotice from './components/common/OfflineNotice';
import DashboardLayout from './components/Dashboard/DashboardLayout';

const EmergencyDashboard = lazy(() => import('./components/Dashboard/EmergencyDashboard'));
const MapView = lazy(() => import('./components/Map/MapView'));
const IncidentManager = lazy(() => import('./components/Incidents/IncidentManager'));
const ResourceAllocation = lazy(() => import('./components/Resources/ResourceAllocation'));
const AlertManager = lazy(() => import('./components/Alerts/AlertManager'));
const AnalyticsView = lazy(() => import('./components/Analytics/AnalyticsView'));
const ReportGenerator = lazy(() => import('./components/Reports/ReportGenerator'));

function App() {
  return (
    <ErrorBoundary>
      <OfflineNotice />
      <DashboardLayout>
        <Suspense fallback={<Loading fullScreen />}>
          <Routes>
            <Route path="/" element={<EmergencyDashboard />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/incidents" element={<IncidentManager />} />
            <Route path="/resources" element={<ResourceAllocation />} />
            <Route path="/alerts" element={<AlertManager />} />
            <Route path="/analytics" element={<AnalyticsView />} />
            <Route path="/reports" element={<ReportGenerator />} />
          </Routes>
        </Suspense>
      </DashboardLayout>
    </ErrorBoundary>
  );
}

export default App;