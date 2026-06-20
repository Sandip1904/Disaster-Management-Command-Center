import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

const useStore = create(
  subscribeWithSelector((set) => ({
    // UI state
    sidebarOpen: true,
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    theme: 'dark',
    setTheme: (theme) => set({ theme }),

    // Incidents
    incidents: [],
    activeIncidents: 0,
    criticalIncidents: 0,
    resolvedIncidents: 0,
    pendingIncidents: 0,
    setIncidents: (incidents) =>
      set({
        incidents,
        activeIncidents: incidents.filter((i) => i.status === 'active').length,
        criticalIncidents: incidents.filter((i) => i.severity === 'critical').length,
        resolvedIncidents: incidents.filter((i) => i.status === 'resolved').length,
        pendingIncidents: incidents.filter((i) => i.status === 'pending').length,
      }),

    // Resources
    resources: [],
    setResources: (resources) => set({ resources }),

    // Alerts
    alerts: [],
    setAlerts: (alerts) => set({ alerts }),

    // Teams
    teams: [],
    setTeams: (teams) => set({ teams }),

    // Real-time updates
    activityLog: [],
    addActivity: (activity) =>
      set((state) => ({ activityLog: [activity, ...state.activityLog].slice(0, 50) })),
  }))
);

export default useStore;