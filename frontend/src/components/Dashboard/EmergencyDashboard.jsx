import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';
import { useSocket } from '../../hooks/useSocket';
import { fetchIncidents, fetchResources } from '../../services/api';
import IncidentList from './IncidentList';
import AlertsPanel from './AlertsPanel';
import ActivityFeed from './ActivityFeed';
import Loading from '../common/Loading';

export default function EmergencyDashboard() {
  useSocket();
  const { incidents, activeIncidents, criticalIncidents, resolvedIncidents, pendingIncidents, activityLog } = useStore();
  const setIncidents = useStore((s) => s.setIncidents);
  const setResources = useStore((s) => s.setResources);

  const { data: incidentsData, isLoading: incLoading } = useQuery({
    queryKey: ['incidents'],
    queryFn: fetchIncidents,
  });
  const { data: resourcesData, isLoading: resLoading } = useQuery({
    queryKey: ['resources'],
    queryFn: fetchResources,
  });

  useEffect(() => {
    if (incidentsData) setIncidents(incidentsData);
    if (resourcesData) setResources(resourcesData);
  }, [incidentsData, resourcesData, setIncidents, setResources]);

  if (incLoading || resLoading) return <Loading fullScreen />;

  const stats = [
    { label: 'Active', value: activeIncidents, color: 'text-red-400' },
    { label: 'Critical', value: criticalIncidents, color: 'text-purple-400' },
    { label: 'Resolved', value: resolvedIncidents, color: 'text-green-400' },
    { label: 'Pending', value: pendingIncidents, color: 'text-yellow-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-xl p-4"
          >
            <p className="text-sm text-gray-400">{stat.label} Incidents</p>
            <p className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Incidents list */}
        <div className="xl:col-span-2">
          <IncidentList incidents={incidents} />
        </div>
        {/* Alerts + Activity side */}
        <div className="space-y-6">
          <AlertsPanel />
          <ActivityFeed activities={activityLog} />
        </div>
      </div>
    </div>
  );
}