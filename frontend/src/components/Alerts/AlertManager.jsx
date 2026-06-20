import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchAlerts, createAlert } from '../../services/api';
import useStore from '../../store/useStore';
import Loading from '../common/Loading';

export default function AlertManager() {
  const queryClient = useQueryClient();
  const alerts = useStore((s) => s.alerts);
  const setAlerts = useStore((s) => s.setAlerts);
  const { data, isLoading } = useQuery({ queryKey: ['alerts'], queryFn: fetchAlerts });
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState('medium');

  const mutation = useMutation({
    mutationFn: createAlert,
    onSuccess: () => {
      queryClient.invalidateQueries(['alerts']);
      setMessage('');
    },
  });

  React.useEffect(() => {
    if (data) setAlerts(data);
  }, [data, setAlerts]);

  const handleSend = (e) => {
    e.preventDefault();
    mutation.mutate({ message, severity });
  };

  if (isLoading) return <Loading />;

  return (
    <div className="space-y-6">
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Send Alert</h2>
        <form onSubmit={handleSend} className="space-y-3">
          <textarea
            className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white"
            rows={3}
            placeholder="Alert message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <div className="flex items-center gap-4">
            <select
              className="bg-gray-900 border border-gray-600 rounded p-2 text-white"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-medium"
            >
              Send Alert
            </button>
          </div>
        </form>
      </div>

      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Recent Alerts</h2>
        <div className="space-y-2">
          {alerts.map((alert) => (
            <div key={alert._id} className="p-3 bg-gray-900/50 rounded border border-gray-700/50">
              <p className="font-medium">{alert.message}</p>
              <p className="text-xs text-gray-400">
                {new Date(alert.createdAt).toLocaleString()} — Severity: {alert.severity}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}