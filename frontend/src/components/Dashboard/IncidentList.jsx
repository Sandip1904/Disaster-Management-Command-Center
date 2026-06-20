import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import clsx from 'clsx';

const severityColors = {
  critical: 'bg-red-900/50 text-red-300 border-red-500/50',
  high: 'bg-orange-900/50 text-orange-300 border-orange-500/50',
  medium: 'bg-yellow-900/50 text-yellow-300 border-yellow-500/50',
  low: 'bg-green-900/50 text-green-300 border-green-500/50',
};

export default function IncidentList({ incidents }) {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Active Incidents</h3>
        <button
          onClick={() => navigate('/incidents')}
          className="text-sm text-blue-400 hover:underline"
        >
          View all
        </button>
      </div>
      {incidents.length === 0 ? (
        <p className="text-gray-500 text-sm">No active incidents</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {incidents.slice(0, 10).map((incident) => (
            <motion.div
              key={incident._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700/50 hover:border-gray-600 transition cursor-pointer"
              onClick={() => navigate(`/incidents`)}
            >
              <div>
                <p className="font-medium">{incident.title}</p>
                <p className="text-xs text-gray-400">
                  {incident.location?.address || 'Unknown'} •{' '}
                  {incident.createdAt &&
                    formatDistanceToNow(new Date(incident.createdAt), { addSuffix: true })}
                </p>
              </div>
              <span
                className={clsx(
                  'px-2 py-0.5 rounded text-xs font-medium border',
                  severityColors[incident.severity] || 'bg-gray-700 text-gray-300'
                )}
              >
                {incident.severity}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}