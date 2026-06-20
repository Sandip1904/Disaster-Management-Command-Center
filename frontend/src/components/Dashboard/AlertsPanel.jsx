import React from 'react';
import useStore from '../../store/useStore';
import { motion } from 'framer-motion';

export default function AlertsPanel() {
  const alerts = useStore((s) => s.alerts);

  return (
    <div className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-xl p-4">
      <h3 className="text-lg font-semibold mb-3">Alert Center</h3>
      {alerts.length === 0 ? (
        <p className="text-gray-500 text-sm">No alerts</p>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {alerts.slice(-5).map((alert) => (
            <motion.div
              key={alert._id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-2 bg-red-900/30 border border-red-500/30 rounded text-sm"
            >
              <p className="font-medium text-red-300">{alert.message}</p>
              <p className="text-xs text-gray-400 mt-1">{new Date(alert.createdAt).toLocaleTimeString()}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}